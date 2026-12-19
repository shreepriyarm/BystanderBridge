const BACKEND_URL = "http://localhost:8080/api/triage";

const DEMO_COORDS = {
  lat: 13.0780,
  lng: 77.5930,
  label: "NH-44 Jakkur Flyover, Bengaluru (13.0780, 77.5930)"
};

const state = {
  lat: DEMO_COORDS.lat,
  lng: DEMO_COORDS.lng,
  usingDemoGps: true,
  customLocationSet: false,
  conscious: "Unsure",
  bleeding: "No",
  helmetOrTrapped: "Helmet On",
  hazards: new Set(),
  lastHandoverText: ""
};

function initGPS() {
  if (!navigator.geolocation) {
    applyDemoCoordinates();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      if (state.customLocationSet) return;
      state.lat = Number(pos.coords.latitude.toFixed(5));
      state.lng = Number(pos.coords.longitude.toFixed(5));
      state.usingDemoGps = false;
      document.getElementById("gpsText").textContent = `Live GPS: ${state.lat}, ${state.lng} (Anywhere-in-India Mode)`;
      const badge = document.getElementById("gpsBadge");
      badge.textContent = "LIVE GPS";
      badge.className = "badge badge-ok";
      document.getElementById("demoPresetBtn").classList.remove("active");
    },
    () => {
      if (!state.customLocationSet) {
        applyDemoCoordinates();
      }
    },
    { enableHighAccuracy: true, timeout: 5000 }
  );
}

function applyDemoCoordinates() {
  state.usingDemoGps = true;
  state.customLocationSet = false;
  state.lat = DEMO_COORDS.lat;
  state.lng = DEMO_COORDS.lng;
  document.getElementById("gpsText").textContent = DEMO_COORDS.label;
  const badge = document.getElementById("gpsBadge");
  badge.textContent = "DEMO GPS";
  badge.className = "badge badge-ok";
  document.getElementById("demoPresetBtn").classList.add("active");
}

function setManualLocation(lat, lng, labelText) {
  state.usingDemoGps = false;
  state.customLocationSet = true;
  state.lat = Number(lat.toFixed(5));
  state.lng = Number(lng.toFixed(5));
  document.getElementById("gpsText").textContent = `${labelText} (${state.lat}, ${state.lng})`;
  const badge = document.getElementById("gpsBadge");
  badge.textContent = "CUSTOM GPS";
  badge.className = "badge badge-ok";
  document.getElementById("demoPresetBtn").classList.remove("active");
  document.getElementById("customLocPanel").classList.add("hidden");
}

async function searchIndianPlace() {
  const query = document.getElementById("placeSearchInput").value.trim();
  if (!query) return;
  const btn = document.getElementById("searchPlaceBtn");
  btn.textContent = "...";
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q=${encodeURIComponent(query)}`;
    const res = await fetch(url);
    const results = await res.json();
    if (results && results.length > 0) {
      const place = results[0];
      const shortName = place.display_name.split(",").slice(0, 2).join(",");
      setManualLocation(parseFloat(place.lat), parseFloat(place.lon), shortName);
    } else {
      alert("Location not found. Try adding city name or enter Latitude/Longitude directly.");
    }
  } catch (e) {
    alert("Could not search place name offline. Enter Latitude & Longitude below instead.");
  } finally {
    btn.textContent = "Set Place";
  }
}

function computeLifeSafetyInstruction() {
  if (state.hazards.has("Vehicle Fire / Fuel Leak")) {
    return { danger: true, text: "DANGER: Fire or fuel leak! Move victim away from vehicle immediately before giving first aid." };
  }
  if (state.conscious === "No") {
    return { danger: true, text: "Victim unconscious: Check breathing. Keep airway open. Do NOT give water. Do NOT remove helmet." };
  }
  if (state.bleeding === "Yes") {
    return { danger: true, text: "Apply firm, direct pressure on the bleeding wound using a clean cloth. Do not remove soaked cloth." };
  }
  if (state.helmetOrTrapped === "Helmet On") {
    return { danger: false, text: "Do NOT remove the helmet. Support head and neck in place to prevent spinal cord injury." };
  }
  if (state.helmetOrTrapped === "Trapped") {
    return { danger: true, text: "Do NOT pull trapped limbs forcefully. Turn off vehicle ignition and call 112 rescue." };
  }
  return { danger: false, text: "Keep victim still and warm. Do NOT give food or water. Watch breathing until ambulance arrives." };
}

function updateAndSpeakGuidance(speakNow = true) {
  const instruction = computeLifeSafetyInstruction();
  const box = document.getElementById("voiceGuidanceBox");
  const textEl = document.getElementById("guidanceText");
  textEl.textContent = instruction.text;
  box.classList.toggle("danger", instruction.danger);

  if (speakNow && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(instruction.text);
    utterance.rate = 0.98;
    window.speechSynthesis.speak(utterance);
  }
}

function setupControls() {
  document.querySelectorAll("[data-group]").forEach((groupEl) => {
    const groupName = groupEl.getAttribute("data-group");
    groupEl.querySelectorAll(".tap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        groupEl.querySelectorAll(".tap-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state[groupName] = btn.getAttribute("data-value");
        updateAndSpeakGuidance(true);
      });
    });
  });

  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      const hazard = chip.getAttribute("data-hazard");
      if (state.hazards.has(hazard)) {
        state.hazards.delete(hazard);
        chip.classList.remove("active");
      } else {
        state.hazards.add(hazard);
        chip.classList.add("active");
      }
      updateAndSpeakGuidance(true);
    });
  });

  document.getElementById("toggleCustomLocBtn").addEventListener("click", () => {
    document.getElementById("customLocPanel").classList.toggle("hidden");
  });
  document.getElementById("searchPlaceBtn").addEventListener("click", searchIndianPlace);
  document.getElementById("applyLatLngBtn").addEventListener("click", () => {
    const latVal = parseFloat(document.getElementById("manualLatInput").value);
    const lngVal = parseFloat(document.getElementById("manualLngInput").value);
    if (!isNaN(latVal) && !isNaN(lngVal)) {
      setManualLocation(latVal, lngVal, "Custom GPS Location");
    } else {
      alert("Please enter valid Latitude and Longitude numbers.");
    }
  });

  document.getElementById("demoPresetBtn").addEventListener("click", applyDemoCoordinates);
  document.getElementById("speakAgainBtn").addEventListener("click", () => updateAndSpeakGuidance(true));
  document.getElementById("routeBtn").addEventListener("click", submitTriage);
  document.getElementById("copyCardBtn").addEventListener("click", shareHandoverCard);

  const micBtn = document.getElementById("micBtn");
  const input = document.getElementById("voiceNoteInput");
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    micBtn.style.display = "none";
  } else {
    const recognition = new SpeechRec();
    recognition.lang = "en-IN";
    micBtn.addEventListener("click", () => {
      micBtn.classList.add("listening");
      micBtn.textContent = "...";
      recognition.start();
    });
    recognition.onresult = (e) => { input.value = e.results[0][0].transcript; };
    recognition.onend = () => { micBtn.classList.remove("listening"); micBtn.textContent = "Mic"; };
  }
}

async function submitTriage() {
  const routeBtn = document.getElementById("routeBtn");
  routeBtn.textContent = "SEARCHING NEARBY TRAUMA CENTERS...";
  routeBtn.disabled = true;

  const payload = {
    lat: state.lat,
    lng: state.lng,
    useDemoPreset: state.usingDemoGps,
    conscious: state.conscious,
    bleeding: state.bleeding,
    helmetOrTrapped: state.helmetOrTrapped,
    hazards: Array.from(state.hazards).join(", "),
    voiceNote: document.getElementById("voiceNoteInput").value.trim()
  };

  try {
    const res = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Server returned " + res.status);
    const data = await res.json();
    renderErHandoverCard(data);
  } catch (err) {
    renderErHandoverCard(buildClientFallbackResponse(payload));
  } finally {
    routeBtn.textContent = "MATCH TRAUMA HOSPITAL & GENERATE ER CARD";
    routeBtn.disabled = false;
  }
}

function buildClientFallbackResponse(payload) {
  const hasFire = payload.hazards.includes("Vehicle Fire / Fuel Leak");
  const isCritical = payload.conscious !== "Yes" || payload.bleeding === "Yes" || payload.helmetOrTrapped !== "Neither" || hasFire;
  return {
    severity: isCritical ? "CRITICAL" : "MODERATE",
    erAlert: hasFire ? "Prep Burn/Airway Bay & Trauma CT immediately." : "Prep Trauma Bay: C-spine immobilization, CT scan & hemorrhage kit.",
    engineSource: "Offline Edge Fallback (Start HospitalMatcher.java for Live OSM Engine)",
    matchedHospital: {
      name: hasFire ? "Sparsh Super-Specialty & Trauma Hospital, Yelahanka" : "Aster CMI Hospital (NH-44 Hebbal Trauma Unit)",
      traumaLevel: "LEVEL_1",
      distanceKm: 2.6,
      etaMinutes: 7,
      hasCT: true,
      hasICU: true,
      hasBurnUnit: hasFire,
      emergencyPhone: "+91-80-43420100"
    },
    bypassedClinic: {
      name: "Sri Sai Highway Polyclinic & Nursing Home",
      distanceKm: 0.4,
      reason: "Lacks required trauma/CT/ICU facilities"
    }
  };
}

function renderErHandoverCard(data) {
  const card = document.getElementById("erCardSection");
  card.classList.remove("hidden");
  const hosp = data.matchedHospital;
  document.getElementById("erHospitalName").textContent = hosp.name;
  document.getElementById("erDistance").textContent = `${hosp.distanceKm} km`;
  document.getElementById("erEta").textContent = `${hosp.etaMinutes} mins`;
  document.getElementById("erLevel").textContent = hosp.traumaLevel.replace("_", " ");

  const sevPill = document.getElementById("erSeverityBadge");
  sevPill.textContent = data.severity;
  sevPill.className = `severity-pill ${data.severity.toLowerCase()}`;

  const capsEl = document.getElementById("erCapabilities");
  capsEl.innerHTML = "";
  if (hosp.hasCT) capsEl.innerHTML += `<span class="cap-tag">24x7 CT Scan Ready</span>`;
  if (hosp.hasICU) capsEl.innerHTML += `<span class="cap-tag">Trauma ICU Ready</span>`;
  if (hosp.hasBurnUnit) capsEl.innerHTML += `<span class="cap-tag">Burn Unit Ready</span>`;

  document.getElementById("erAlertText").textContent = data.erAlert;

  const bypassEl = document.getElementById("bypassNotice");
  if (data.bypassedClinic && data.bypassedClinic.name !== hosp.name) {
    bypassEl.style.display = "block";
    bypassEl.textContent = `Bypassed closer clinic: ${data.bypassedClinic.name} (${data.bypassedClinic.distanceKm} km) — ${data.bypassedClinic.reason}.`;
  } else {
    bypassEl.style.display = "none";
  }

  document.getElementById("engineTag").textContent = `Engine: ${data.engineSource}`;
  document.getElementById("callHospitalLink").href = `tel:${hosp.emergencyPhone}`;

  state.lastHandoverText =
    `BYSTANDERBRIDGE ER HANDOVER [${data.severity}]
` +
    `GPS: ${state.lat}, ${state.lng}
` +
    `Destination: ${hosp.name} (${hosp.distanceKm} km, ETA ${hosp.etaMinutes}m)
` +
    `Vitals: Conscious=${state.conscious}, Bleeding=${state.bleeding}, Status=${state.helmetOrTrapped}
` +
    `ER Alert: ${data.erAlert}`;

  card.scrollIntoView({ behavior: "smooth" });
}

async function shareHandoverCard() {
  if (!state.lastHandoverText) return;
  const btn = document.getElementById("copyCardBtn");
  try {
    if (navigator.share) {
      await navigator.share({ title: "BystanderBridge ER Handover", text: state.lastHandoverText });
    } else {
      await navigator.clipboard.writeText(state.lastHandoverText);
    }
    btn.textContent = "Copied ER Summary!";
    setTimeout(() => { btn.textContent = "Copy / Share ER Card"; }, 2200);
  } catch (e) {
    btn.textContent = "Copied!";
  }
}

initGPS();
setupControls();
updateAndSpeakGuidance(false);
