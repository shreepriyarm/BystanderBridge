# BystanderBridge 🚑

**Zero-Install Golden Hour Crash Triage, Multilingual Hands-Free First Aid & Trauma-Capable Hospital Routing**

*Built for the **IIT Madras Road Safety Innovation Challenge & Hackathon 2027 (CoERS & PanIIT)** — Theme 03: Emergency Care That Saves Crash Victims.*

---

## 1. Problem Statement
Every year on Indian highways and urban roads, thousands of preventable crash fatalities occur during the critical **"Golden Hour"** due to three systemic bottlenecks:
1. **Landmark Confusion:** Panicked Good Samaritans waste 5–10 critical minutes trying to describe unfamiliar highway locations over phone calls.
2. **Preventable Secondary Trauma:** Without immediate hands-free audio guidance, well-meaning bystanders accidentally worsen spinal cord injuries (e.g., removing helmets) or fail to control severe bleeding.
3. **Fatal Secondary Referrals:** Rushing critical victims to the closest basic clinic lacking a 24x7 CT scan, ICU, or Burn Unit forces 30+ minute inter-hospital transfers.

---

## 2. Core Solution
**BystanderBridge** turns any smartphone browser (opened via web link or highway milestone QR code) into a 15-second emergency triage and hospital-matching bridge:
* **Zero App Install & Auto-GPS Lock:** Immediately captures GPS coordinates via the W3C Geolocation API and converts them into a plain Indian area/landmark (with address search and an NH-44 Bengaluru demo preset).
* **5-Second Multilingual Triage:** 3 high-contrast tap buttons (*Conscious & Breathing?*, *Heavy Bleeding?*, *Helmet On / Trapped?*) plus hazard chips and voice/text notes across **5 Indian languages (English, हिन्दी, ಕನ್ನಡ, தமிழ், తెలుగు)**.
* **Submit-Triggered Hands-Free First Aid:** Uses the W3C Web Speech API (`speechSynthesis`) to speak life-safety instructions aloud upon submission (prioritizing fire evacuation, spinal/helmet stabilization, or direct cloth pressure) with automatic voice-pack fallback.
* **Hybrid AI + Core Java Trauma Routing:** Combines **Google Gemini (`gemini-2.5-flash`)** with a zero-dependency **Core Java (`HospitalMatcher.java`)** engine that computes Haversine distances and capability-weighted trauma scores—ensuring critical patients are routed to CT/ICU-equipped trauma centers rather than inadequate nearby clinics.

---

## 3. System Architecture

```mermaid
flowchart LR
    A[Mobile Browser UI<br/>HTML5 / CSS3 / Vanilla JS] -->|Auto-GPS + 5-Lang Triage| B[Core Java Server<br/>HospitalMatcher.java :8080]
    A -->|Submit Trigger| C[W3C Web Speech Audio<br/>Hands-Free First Aid]
    B -->|Primary AI Triage| D[Google Gemini API<br/>gemini-2.5-flash]
    B -->|Offline / Timeout Safety Net| E[Deterministic Java Rules<br/>100% Rule-Based Fallback]
    D --> F[Capability-Weighted Scorer<br/>Haversine + OSM Overpass / Sample DB]
    E --> F
    F -->|JSON Response| G[Pre-Arrival ER Handover Card<br/>Hospital, ETA, CT/ICU Alerts & 1-Tap Share]
```

---

## 4. Differentiation vs. Existing Solutions

| Platform / App | Zero App Install? | No Victim Pre-Registration QR Needed? | Multilingual Hands-Free Spoken First Aid? | Capability-Weighted Trauma Routing (CT/ICU)? |
| :--- | :---: | :---: | :---: | :---: |
| **BystanderBridge (Ours)** | **Yes (Browser / Highway QR)** | **Yes (Works for any stranger)** | **Yes (5 Indian languages)** | **Yes (Bypasses basic clinics)** |
| **112 India / Dial 108** | No (Requires app or voice call) | Yes | No (Call-center dependent) | Nearest dispatch; no pre-arrival CT/ICU card |
| **Rajmargyatra (NHAI)** | No (Native app install) | Yes | No | Limited to NHAI toll/highway helpline |
| **Red Cross First Aid** | No (Native app install) | Yes | Manual reading/navigation | No hospital capability matching |
| **Nek Insan QR** | Scan-based | **No** (Requires sticker on victim/vehicle) | No | Contact alert only; no clinical trauma triage |

---

## 5. Project Structure

```text
BystanderBridge/
├── backend/
│   ├── HospitalMatcher.java      # JDK 11+ HTTP server, Gemini AI client, OSM Overpass & Haversine scorer
│   └── hospitals_sample.json     # Structured NH-44 Bengaluru trauma & basic clinic dataset
├── frontend/
│   ├── index.html                # Progressive-disclosure 5-second mobile triage UI
│   ├── style.css                 # High-contrast emergency theme & large touch targets
│   └── app.js                    # Auto-GPS, Nominatim geocoding, 5-language i18n & Web Speech audio
├── LICENSE                       # MIT License
└── README.md                     # Documentation, architecture & attributions
```

---

## 6. Quick Start (Local Run)

### Prerequisites
* **Java Development Kit (JDK 11 or higher)** — uses 100% built-in `java.net.http` and `com.sun.net.httpserver` packages (zero external `.jar` dependencies).
* *(Optional)* `GEMINI_API_KEY` environment variable for live `gemini-2.5-flash` triage classification (automatically uses the deterministic Java fallback if unset or offline).

### Steps
1. **Start the Core Java Routing Engine:**
   ```bash
   cd backend
   javac HospitalMatcher.java
   java HospitalMatcher
   ```
   *(Server starts on `http://localhost:8080/api/triage`.)*

2. **Launch the Frontend:**
   * Open `frontend/index.html` directly in Chrome/Edge (or deploy `frontend/` via GitHub Pages for mobile HTTPS GPS testing).

---

## 7. Open-Source, API & Data Attributions
* **Core Java Runtime:** OpenJDK (GPLv2 with Classpath Exception) — standard library HTTP server and HTTP client.
* **AI Triage Layer:** Google Gemini API (`gemini-2.5-flash`) for structured clinical flag extraction.
* **Browser Standards:** W3C Geolocation API & W3C Web Speech API (`speechSynthesis` and `SpeechRecognition`).
* **Geospatial & Hospital Data:** OpenStreetMap Overpass API & Nominatim Geocoding (© OpenStreetMap contributors, ODbL). Sample records in `backend/hospitals_sample.json` are synthetic/representative benchmarks modeled along the Bengaluru NH-44 corridor for reproducible offline testing.
* **Domain Context:** Road crash Golden Hour context informed by Ministry of Road Transport and Highways (MoRTH) India road accident reports and CoERS (IIT Madras) road safety frameworks.

---

## 8. License
Released under the **MIT License** — see [`LICENSE`](./LICENSE) for full details.
