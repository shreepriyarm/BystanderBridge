import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class HospitalMatcher {

    private static final int PORT = 8080;
    private static final String GEMINI_MODEL = "gemini-2.5-flash";
    private static final double EARTH_RADIUS_KM = 6371.0;

    // ---------------------------------------------------------
    // OOP Model 1: Encapsulates Hospital Data & Routing Score
    // ---------------------------------------------------------
    static class Hospital implements Comparable<Hospital> {
        private final String id;
        private final String name;
        private final double lat;
        private final double lng;
        private final String traumaLevel;
        private final boolean hasCT;
        private final boolean hasICU;
        private final boolean hasBurnUnit;
        private final String emergencyPhone;

        private double distanceKm;
        private double routingScore;

        public Hospital(String id, String name, double lat, double lng, String traumaLevel,
                        boolean hasCT, boolean hasICU, boolean hasBurnUnit, String emergencyPhone) {
            this.id = id;
            this.name = name;
            this.lat = lat;
            this.lng = lng;
            this.traumaLevel = traumaLevel;
            this.hasCT = hasCT;
            this.hasICU = hasICU;
            this.hasBurnUnit = hasBurnUnit;
            this.emergencyPhone = emergencyPhone;
        }

        public void evaluateFor(double crashLat, double crashLng, TriageProfile triage) {
            this.distanceKm = haversineDistance(crashLat, crashLng, this.lat, this.lng);

            double capabilityPoints = 0.0;
            if ("LEVEL_1".equalsIgnoreCase(traumaLevel)) {
                capabilityPoints += 60.0;
            } else if ("LEVEL_2".equalsIgnoreCase(traumaLevel)) {
                capabilityPoints += 35.0;
            } else {
                capabilityPoints += 5.0;
            }

            if (triage.needsCT) {
                capabilityPoints += this.hasCT ? 45.0 : -80.0;
            }
            if (triage.needsICU) {
                capabilityPoints += this.hasICU ? 50.0 : -90.0;
            }
            if (triage.needsBurnUnit) {
                capabilityPoints += this.hasBurnUnit ? 65.0 : -70.0;
            }

            double distancePenalty = this.distanceKm * 6.0;
            this.routingScore = capabilityPoints - distancePenalty;
        }

        public int estimateEtaMinutes() {
            return Math.max(3, (int) Math.round((this.distanceKm / 32.0) * 60.0) + 2);
        }

        @Override
        public int compareTo(Hospital other) {
            return Double.compare(other.routingScore, this.routingScore);
        }
    }

    // ---------------------------------------------------------
    // OOP Model 2: Structured Trauma Assessment Profile
    // ---------------------------------------------------------
    static class TriageProfile {
        final String severity;
        final boolean needsCT;
        final boolean needsICU;
        final boolean needsBurnUnit;
        final String erAlert;
        final String engineSource;

        public TriageProfile(String severity, boolean needsCT, boolean needsICU,
                             boolean needsBurnUnit, String erAlert, String engineSource) {
            this.severity = severity;
            this.needsCT = needsCT;
            this.needsICU = needsICU;
            this.needsBurnUnit = needsBurnUnit;
            this.erAlert = erAlert;
            this.engineSource = engineSource;
        }
    }

    // ---------------------------------------------------------
    // Main Entry Point: Loads Fallback Data & Starts Server
    // ---------------------------------------------------------
    public static void main(String[] args) throws IOException {
        List<Hospital> fallbackHospitals = loadHospitals("hospitals_sample.json");
        System.out.println("====================================================");
        System.out.println(" BystanderBridge Core Java Engine Started");
        System.out.println(" Live OpenStreetMap Overpass Lookup: ENABLED (15 km)");
        System.out.println(" Offline Fallback Dataset: " + fallbackHospitals.size() + " facilities");
        System.out.println(" Listening on http://localhost:" + PORT + "/api/triage");
        System.out.println(" Gemini API Key Detected: " + (getApiKey() != null ? "YES" : "NO (Offline Fallback Ready)"));
        System.out.println("====================================================");

        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.createContext("/api/triage", exchange -> handleTriageRequest(exchange, fallbackHospitals));
        server.setExecutor(null);
        server.start();
    }

    private static void handleTriageRequest(HttpExchange exchange, List<Hospital> fallbackList) throws IOException {
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "POST, OPTIONS");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");

        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            return;
        }

        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendJson(exchange, 405, "{\"error\":\"Only POST supported\"}");
            return;
        }

        String body = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);

        double lat = extractDouble(body, "lat", 13.0780);
        double lng = extractDouble(body, "lng", 77.5930);
        boolean useDemoPreset = extractBoolean(body, "useDemoPreset", false);
        String conscious = extractString(body, "conscious", "Unsure");
        String bleeding = extractString(body, "bleeding", "No");
        String helmetOrTrapped = extractString(body, "helmetOrTrapped", "Neither");
        String hazards = extractString(body, "hazards", "");
        String voiceNote = extractString(body, "voiceNote", "");

        // Step 1: Classify trauma via Gemini AI (with deterministic Java fallback)
        TriageProfile profile = classifyTrauma(conscious, bleeding, helmetOrTrapped, hazards, voiceNote);

        // Step 2: Fetch live nearby hospitals via OpenStreetMap Overpass API (anywhere in India)
        List<Hospital> candidateList = new ArrayList<>();
        String dataSource = "Sample Dataset (Bengaluru NH-44)";

        if (!useDemoPreset) {
            try {
                candidateList = fetchLiveNearbyHospitals(lat, lng, 15000);
                if (!candidateList.isEmpty()) {
                    dataSource = "Live OpenStreetMap Overpass (" + candidateList.size() + " nearby)";
                }
            } catch (Exception e) {
                System.out.println("[WARN] Live OSM lookup failed (" + e.getMessage() + "). Using sample dataset.");
            }
        }

        if (candidateList.isEmpty()) {
            candidateList = fallbackList;
        }

        // Step 3: Score & rank hospitals
        List<Hospital> ranked = new ArrayList<>();
        for (Hospital h : candidateList) {
            Hospital copy = new Hospital(h.id, h.name, h.lat, h.lng, h.traumaLevel,
                    h.hasCT, h.hasICU, h.hasBurnUnit, h.emergencyPhone);
            copy.evaluateFor(lat, lng, profile);
            ranked.add(copy);
        }
        Collections.sort(ranked);

        Hospital bestMatch = ranked.get(0);
        Hospital nearestRaw = findNearestRaw(ranked);

        System.out.printf(Locale.US,
                "\n[INCIDENT @ %.4f, %.4f] Severity: %s | Source: %s\n -> Matched: %s (%.1f km, Score: %.1f)\n -> Nearest Raw Facility: %s (%.1f km)\n",
                lat, lng, profile.severity, dataSource,
                bestMatch.name, bestMatch.distanceKm, bestMatch.routingScore,
                nearestRaw.name, nearestRaw.distanceKm);

        String responseJson = String.format(Locale.US,
                "{" +
                "\"severity\":\"%s\"," +
                "\"needsCT\":%b," +
                "\"needsICU\":%b," +
                "\"needsBurnUnit\":%b," +
                "\"erAlert\":\"%s\"," +
                "\"engineSource\":\"%s | %s\"," +
                "\"matchedHospital\":{" +
                    "\"name\":\"%s\"," +
                    "\"traumaLevel\":\"%s\"," +
                    "\"distanceKm\":%.1f," +
                    "\"etaMinutes\":%d," +
                    "\"hasCT\":%b," +
                    "\"hasICU\":%b," +
                    "\"hasBurnUnit\":%b," +
                    "\"emergencyPhone\":\"%s\"" +
                "}," +
                "\"bypassedClinic\":{" +
                    "\"name\":\"%s\"," +
                    "\"distanceKm\":%.1f," +
                    "\"reason\":\"Lacks required trauma/CT/ICU facilities\"" +
                "}" +
                "}",
                escapeJson(profile.severity), profile.needsCT, profile.needsICU, profile.needsBurnUnit,
                escapeJson(profile.erAlert), escapeJson(profile.engineSource), escapeJson(dataSource),
                escapeJson(bestMatch.name), escapeJson(bestMatch.traumaLevel),
                bestMatch.distanceKm, bestMatch.estimateEtaMinutes(),
                bestMatch.hasCT, bestMatch.hasICU, bestMatch.hasBurnUnit,
                escapeJson(bestMatch.emergencyPhone),
                escapeJson(nearestRaw.name), nearestRaw.distanceKm
        );

        sendJson(exchange, 200, responseJson);
    }

    // ---------------------------------------------------------
    // Live Anywhere-in-India Hospital Lookup (OpenStreetMap Overpass)
    // ---------------------------------------------------------
    private static List<Hospital> fetchLiveNearbyHospitals(double lat, double lng, int radiusMeters) throws Exception {
        String overpassQuery = String.format(Locale.US,
                "[out:json][timeout:6];(node[\"amenity\"~\"hospital|clinic\"](around:%d,%.5f,%.5f);way[\"amenity\"~\"hospital|clinic\"](around:%d,%.5f,%.5f););out center 25;",
                radiusMeters, lat, lng, radiusMeters, lat, lng
        );

        String formBody = "data=" + URLEncoder.encode(overpassQuery, StandardCharsets.UTF_8);

        HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://overpass-api.de/api/interpreter"))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .timeout(Duration.ofSeconds(7))
                .POST(HttpRequest.BodyPublishers.ofString(formBody))
                .build();

        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() != 200) {
            throw new RuntimeException("OSM HTTP " + response.statusCode());
        }

        return parseOverpassElements(response.body());
    }

    private static List<Hospital> parseOverpassElements(String json) {
        List<Hospital> hospitals = new ArrayList<>();
        Set<String> seenNames = new LinkedHashSet<>();

        String[] chunks = json.split("\"type\"\\s*:\\s*\"(node|way)\"");
        for (int i = 1; i < chunks.length; i++) {
            String block = chunks[i];
            String name = extractString(block, "name", "");
            if (name.isBlank() || seenNames.contains(name.toLowerCase())) {
                continue;
            }

            double hLat = extractDouble(block, "lat", Double.NaN);
            double hLng = extractDouble(block, "lon", Double.NaN);
            if (Double.isNaN(hLat) || Double.isNaN(hLng)) {
                continue;
            }

            seenNames.add(name.toLowerCase());
            String lowerName = name.toLowerCase();
            String amenity = extractString(block, "amenity", "hospital").toLowerCase();
            String emergencyTag = extractString(block, "emergency", "").toLowerCase();

            // Infer clinical capability tier from OSM tags & Indian hospital naming conventions
            boolean isClinic = "clinic".equals(amenity) || lowerName.contains("clinic") || lowerName.contains("polyclinic") || lowerName.contains("dispensary") || lowerName.contains("nursing home");
            boolean isMajorHospital = !isClinic && (
                    "yes".equals(emergencyTag) ||
                    lowerName.contains("trauma") || lowerName.contains("apollo") ||
                    lowerName.contains("manipal") || lowerName.contains("aster") ||
                    lowerName.contains("fortis") || lowerName.contains("narayana") ||
                    lowerName.contains("aiims") || lowerName.contains("medical college") ||
                    lowerName.contains("government") || lowerName.contains("general hospital") ||
                    lowerName.contains("multi") || lowerName.contains("super") ||
                    lowerName.contains("sparsh") || lowerName.contains("hospital")
            );

            String traumaLevel = isMajorHospital ? "LEVEL_1" : (isClinic ? "BASIC" : "LEVEL_2");
            boolean hasCT = isMajorHospital;
            boolean hasICU = isMajorHospital;
            boolean hasBurn = lowerName.contains("burn") || lowerName.contains("medical college") || lowerName.contains("government") || lowerName.contains("manipal") || lowerName.contains("sparsh");

            String phone = extractString(block, "phone", extractString(block, "contact:phone", "112"));

            hospitals.add(new Hospital(
                    "OSM-" + i, name, hLat, hLng,
                    traumaLevel, hasCT, hasICU, hasBurn, phone
            ));
        }
        return hospitals;
    }

    // ---------------------------------------------------------
    // Hybrid AI + Deterministic Rule-Based Classification
    // ---------------------------------------------------------
    private static TriageProfile classifyTrauma(String conscious, String bleeding,
                                                String helmetOrTrapped, String hazards, String voiceNote) {
        String apiKey = getApiKey();
        if (apiKey != null && !apiKey.isBlank()) {
            try {
                return callGeminiApi(apiKey, conscious, bleeding, helmetOrTrapped, hazards, voiceNote);
            } catch (Exception e) {
                System.out.println("[WARN] Gemini API unavailable (" + e.getMessage() + "). Switching to Core Java Fallback.");
            }
        }
        return deterministicFallbackTriage(conscious, bleeding, helmetOrTrapped, hazards, voiceNote);
    }

    private static TriageProfile callGeminiApi(String apiKey, String conscious, String bleeding,
                                               String helmetOrTrapped, String hazards, String voiceNote) throws Exception {
        String prompt = String.format(
                "You are an Indian emergency trauma triage classifier. Analyze this crash report and reply ONLY with raw JSON (no markdown, no backticks) using exact keys: severity (CRITICAL, MODERATE, or MINOR), needsCT (boolean), needsICU (boolean), needsBurnUnit (boolean), erAlert (max 14 words clinical handover note). " +
                "Inputs -> Conscious & Breathing: %s | Heavy Bleeding: %s | Helmet/Trapped: %s | Hazards: %s | Bystander Note: %s",
                conscious, bleeding, helmetOrTrapped, hazards, voiceNote
        );

        String requestPayload = "{\"contents\":[{\"parts\":[{\"text\":\"" + escapeJson(prompt) + "\"}]}]}";

        HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent?key=" + apiKey))
                .header("Content-Type", "application/json")
                .timeout(Duration.ofSeconds(6))
                .POST(HttpRequest.BodyPublishers.ofString(requestPayload))
                .build();

        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() != 200) {
            throw new RuntimeException("HTTP " + response.statusCode());
        }

        String rawBody = response.body();
        String aiText = extractString(rawBody, "text", "");
        aiText = aiText.replace("\\n", " ").replace("\\\"", "\"");

        String severity = extractString(aiText, "severity", "CRITICAL").toUpperCase();
        boolean needsCT = extractBoolean(aiText, "needsCT", true);
        boolean needsICU = extractBoolean(aiText, "needsICU", true);
        boolean needsBurn = extractBoolean(aiText, "needsBurnUnit", false);
        String erAlert = extractString(aiText, "erAlert", "Activate Trauma Bay; prepare rapid airway and CT imaging.");

        return new TriageProfile(severity, needsCT, needsICU, needsBurn, erAlert, "Gemini-2.5-Flash AI");
    }

    private static TriageProfile deterministicFallbackTriage(String conscious, String bleeding,
                                                             String helmetOrTrapped, String hazards, String voiceNote) {
        String combined = (conscious + " " + bleeding + " " + helmetOrTrapped + " " + hazards + " " + voiceNote).toLowerCase();

        boolean unconscious = "no".equalsIgnoreCase(conscious) || "unsure".equalsIgnoreCase(conscious) || combined.contains("unconscious");
        boolean heavyBleed = "yes".equalsIgnoreCase(bleeding) || combined.contains("bleed") || combined.contains("blood");
        boolean headOrHelmet = "helmet on".equalsIgnoreCase(helmetOrTrapped) || combined.contains("head") || combined.contains("fracture");
        boolean trapped = "trapped".equalsIgnoreCase(helmetOrTrapped) || combined.contains("trap") || combined.contains("crush");
        boolean fireOrBurn = combined.contains("fire") || combined.contains("fuel") || combined.contains("burn");
        boolean multiOrPregnant = combined.contains("multiple") || combined.contains("pregnant") || combined.contains("child");

        boolean needsCT = unconscious || headOrHelmet || trapped;
        boolean needsICU = unconscious || heavyBleed || trapped || fireOrBurn || multiOrPregnant;
        boolean needsBurnUnit = fireOrBurn;

        String severity;
        if (needsICU || needsCT) {
            severity = "CRITICAL";
        } else if (multiOrPregnant || !"neither".equalsIgnoreCase(helmetOrTrapped)) {
            severity = "MODERATE";
        } else {
            severity = "MINOR";
        }

        List<String> alerts = new ArrayList<>();
        if (unconscious) alerts.add("Airway/GCS check");
        if (heavyBleed) alerts.add("Hemorrhage control");
        if (headOrHelmet) alerts.add("C-spine & CT head");
        if (fireOrBurn) alerts.add("Burn/smoke airway protocol");
        if (alerts.isEmpty()) alerts.add("Standard trauma vitals & ortho check");

        String alertSummary = "Prep Trauma Team: " + String.join(", ", alerts) + ".";
        return new TriageProfile(severity, needsCT, needsICU, needsBurnUnit, alertSummary, "Deterministic Core Java Fallback");
    }

    // ---------------------------------------------------------
    // Haversine Great-Circle Distance Formula (in km)
    // ---------------------------------------------------------
    public static double haversineDistance(double lat1, double lon1, double lat2, double lon2) {
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return EARTH_RADIUS_KM * c;
    }

    private static Hospital findNearestRaw(List<Hospital> hospitals) {
        Hospital nearest = hospitals.get(0);
        for (Hospital h : hospitals) {
            if (h.distanceKm < nearest.distanceKm) {
                nearest = h;
            }
        }
        return nearest;
    }

    // ---------------------------------------------------------
    // Zero-Dependency JSON File Loader & Helpers
    // ---------------------------------------------------------
    private static List<Hospital> loadHospitals(String fileName) throws IOException {
        Path path = Path.of(fileName);
        if (!Files.exists(path)) {
            path = Path.of("backend", fileName);
        }
        String json = Files.readString(path, StandardCharsets.UTF_8);

        List<Hospital> list = new ArrayList<>();
        Matcher objMatcher = Pattern.compile("\\{[^{}]*\\}").matcher(json);
        while (objMatcher.find()) {
            String block = objMatcher.group();
            list.add(new Hospital(
                    extractString(block, "id", "HOSP-00"),
                    extractString(block, "name", "Unknown Hospital"),
                    extractDouble(block, "lat", 13.05),
                    extractDouble(block, "lng", 77.59),
                    extractString(block, "traumaLevel", "BASIC"),
                    extractBoolean(block, "hasCT", false),
                    extractBoolean(block, "hasICU", false),
                    extractBoolean(block, "hasBurnUnit", false),
                    extractString(block, "emergencyPhone", "112")
            ));
        }
        return list;
    }

    private static String extractString(String json, String key, String def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]*)\"").matcher(json);
        return m.find() ? m.group(1) : def;
    }

    private static double extractDouble(String json, String key, double def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*(-?[0-9]+(?:\\.[0-9]+)?)").matcher(json);
        return m.find() ? Double.parseDouble(m.group(1)) : def;
    }

    private static boolean extractBoolean(String json, String key, boolean def) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*(true|false)", Pattern.CASE_INSENSITIVE).matcher(json);
        return m.find() ? Boolean.parseBoolean(m.group(1)) : def;
    }

    private static String escapeJson(String text) {
        if (text == null) return "";
        return text.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", " ").replace("\r", "");
    }

    private static String getApiKey() {
        return System.getenv("GEMINI_API_KEY");
    }

    private static void sendJson(HttpExchange exchange, int status, String json) throws IOException {
        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().add("Content-Type", "application/json; charset=UTF-8");
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }
}
