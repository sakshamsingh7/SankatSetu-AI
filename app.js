// SankatSetu AI — Frontend-Only Multimodal Emergency Triage & Action Bridge
// Uses Google Gemini 2.5 Flash REST API directly from browser with Structured JSON Output

const VERIFIED_HELPLINES = {
  erss: {
    number: "112",
    name: "National Emergency Response (ERSS)",
    desc: "Unified Police, Fire & Ambulance dispatch across India (24x7).",
    tags: ["all", "flood", "accident", "medical", "missing", "safety"]
  },
  ambulance: {
    number: "108",
    name: "Emergency Ambulance & Trauma",
    desc: "Free 24x7 emergency medical transport & critical care ambulance.",
    tags: ["all", "accident", "medical", "flood"]
  },
  ndma: {
    number: "1077",
    name: "District Disaster Control Room (DDMA)",
    desc: "Flood rescue boats, relief camps, waterlogging & NDRF/SDRF coordination (State: 1070).",
    tags: ["flood", "safety"]
  },
  childline: {
    number: "1098",
    name: "CHILDLINE India Emergency",
    desc: "24x7 national helpline for stranded, distressed, or missing children.",
    tags: ["flood", "missing"]
  },
  highway: {
    number: "1073",
    name: "Road Accident Emergency Helpline",
    desc: "Traffic police & highway trauma response (NHAI Toll-Free: 1033).",
    tags: ["accident"]
  },
  food: {
    number: "1967",
    name: "National Food Security / Relief Helpline",
    desc: "State/National ration & emergency food distribution grievance desk.",
    tags: ["missing", "flood"]
  }
};

const PRESETS = {
  flood: {
    location: "Near Riverside Primary School, Sector 18",
    text: "Children are stuck near the school, roads are blocked and water levels are rising.",
    canvasLabel: "EVIDENCE PREVIEW: Flooded School Access Road (Water Rising)",
    canvasColor: "#0c4a6e",
    analysis: {
      incident_id: "SS-FLD-2026-841",
      category: "Urban Flood & Child Stranding",
      category_key: "flood",
      urgency: "CRITICAL",
      urgency_label: "CRITICAL · P1 IMMEDIATE",
      headline_en: "Flash Flood Stranding Near School — Immediate Evacuation & Rescue Required",
      headline_hi: "स्कूल के पास बाढ़ का पानी भरा — बच्चों की तत्काल सुरक्षा और रेस्क्यू आवश्यक",
      summary_en: "Rising floodwater has blocked surrounding roads near the school while children remain stranded on-site. Immediate vertical evacuation to upper floors and coordinated rescue via 112 and District Disaster Management (1077) are critical.",
      summary_hi: "स्कूल के आसपास की सड़कें पानी भरने से बंद हो गई हैं और बच्चे अंदर फंसे हैं। बच्चों को तुरंत ऊपरी मंजिल पर सुरक्षित पहुंचाएं और 112 तथा जिला आपदा नियंत्रण कक्ष (1077) को सूचित करें।",
      confirmed_facts: [
        "Children are currently stranded near/inside the school premises.",
        "Surrounding approach roads are blocked due to flooding.",
        "Water levels are actively rising at the reported location."
      ],
      inferred_risks: [
        "[AI-Assessed] Risk of ground-floor inundation if drainage remains blocked.",
        "[AI-Assessed] Potential electrocution hazard from submerged street poles or open wiring.",
        "[AI-Assessed] Standard ambulances/cars may be unable to reach without high-clearance or boat rescue."
      ],
      missing_info: [
        "Approximate count of stranded children and supervising adults",
        "Exact school name, landmark, and floor level where children are gathered",
        "Current water depth (ankle, knee, or waist-deep) and presence of live electric wires"
      ],
      action_steps: [
        {
          phase: "Immediate (0–5 Mins)",
          en: "Move all children and staff to the highest concrete floor or terrace away from glass windows and electrical panels.",
          hi: "सभी बच्चों और स्टाफ को बिजली के पैनल से दूर सबसे ऊपरी पक्की मंजिल या छत पर ले जाएं।"
        },
        {
          phase: "Immediate (0–5 Mins)",
          en: "Dial 112 and 1077 (DDMA) with exact school GPS coordinates and headcount of stranded children.",
          hi: "112 और 1077 (जिला आपदा नियंत्रण) पर कॉल करें और स्कूल की सटीक लोकेशन व बच्चों की संख्या बताएं।"
        },
        {
          phase: "Short-Term (5–20 Mins)",
          en: "Switch off the building's main electrical MCB breaker if water approaches ground-floor sockets.",
          hi: "यदि पानी ग्राउंड फ्लोर के सॉकेट तक पहुंच रहा है, तो इमारत का मुख्य बिजली MCB तुरंत बंद कर दें।"
        },
        {
          phase: "Short-Term (15–30 Mins)",
          en: "Keep children together in supervised groups, ration drinking water, and prevent anyone from wading into moving water.",
          hi: "बच्चों को शिक्षकों की निगरानी में एक साथ रखें, पीने का पानी सुरक्षित रखें और किसी को भी बहते पानी में न उतरने दें।"
        }
      ],
      safety_dos: [
        "Stay on upper floors until official NDRF/SDRF or fire rescue teams arrive.",
        "Keep at least one mobile phone on battery-saver mode for emergency callbacks.",
        "Share live location pin with local authorities and school administration."
      ],
      safety_donts: [
        "Do NOT attempt to walk or drive children through fast-flowing or knee-deep water.",
        "Do NOT touch metal gates, electric poles, or wet switches.",
        "Do NOT spread unverified rumors or unconfirmed helpline numbers on WhatsApp."
      ]
    }
  },
  accident: {
    location: "NH-48 Flyover Exit, Near Toll Plaza",
    text: "भयानक एक्सीडेंट हुआ है हाइवे पर, दो गाड़ियां टकराई हैं, 3 लोग घायल हैं और एक व्यक्ति गाड़ी के अंदर फंसा है। ट्रैफिक पूरी तरह जाम है।",
    canvasLabel: "EVIDENCE PREVIEW: Multi-Vehicle Highway Collision & Traffic Gridlock",
    canvasColor: "#7f1d1d",
    analysis: {
      incident_id: "SS-ACC-2026-309",
      category: "Road Traffic Collision & Entrapment",
      category_key: "accident",
      urgency: "CRITICAL",
      urgency_label: "CRITICAL · P1 GOLDEN HOUR",
      headline_en: "Highway Multi-Vehicle Crash with Victim Entrapment — Golden Hour Trauma Response",
      headline_hi: "हाइवे पर दो गाड़ियों की टक्कर, 3 घायल और 1 व्यक्ति फंसा — तत्काल रेस्क्यू आवश्यक",
      summary_en: "Two vehicles collided on the highway leaving 3 people injured and 1 person trapped inside a vehicle amid heavy traffic blockage. Immediate trauma ambulance (108), highway patrol (1073/1033), and extrication support are required.",
      summary_hi: "हाइवे पर दो वाहनों की टक्कर में 3 लोग घायल हुए हैं और 1 व्यक्ति गाड़ी में फंसा है। गोल्डन आवर में जान बचाने के लिए तुरंत 108 एम्बुलेंस और 1073 हाइवे पुलिस को बुलाएं।",
      confirmed_facts: [
        "Two vehicles involved in a collision on the highway.",
        "Three individuals reported injured at the scene.",
        "One victim is physically trapped inside a damaged vehicle.",
        "Highway traffic is completely blocked."
      ],
      inferred_risks: [
        "[AI-Assessed] High risk of secondary rear-end collisions due to highway traffic blockage.",
        "[AI-Assessed] Possible fuel leakage or vehicle fire hazard from engine impact.",
        "[AI-Assessed] Severe internal bleeding or spinal injury risk if trapped victim is pulled out improperly."
      ],
      missing_info: [
        "Exact kilometer marker or flyover direction (towards which city)",
        "Whether any vehicle is leaking fuel or smoking",
        "Consciousness and breathing status of the 3 injured persons"
      ],
      action_steps: [
        {
          phase: "Immediate (0–3 Mins)",
          en: "Call 108 (Ambulance) and 112 / 1073 immediately; state '1 person trapped — hydraulic cutter/rescue needed'.",
          hi: "तुरंत 108 (एम्बुलेंस) और 112 / 1073 पर कॉल करें और बताएं कि 1 व्यक्ति गाड़ी में फंसा है।"
        },
        {
          phase: "Immediate (0–5 Mins)",
          en: "Place hazard triangles, branches, or bystanders with flashlights 50–100 meters behind the crash to warn oncoming traffic.",
          hi: "आने वाले वाहनों को सावधान करने के लिए दुर्घटना स्थल से 50-100 मीटर पीछे चेतावनी संकेत या टॉर्च दिखाएं।"
        },
        {
          phase: "Short-Term (5–15 Mins)",
          en: "Turn off vehicle ignitions if accessible, check for fuel smell, and apply firm clean cloth pressure to external bleeding.",
          hi: "यदि संभव हो तो गाड़ियों का इग्निशन बंद करें और बाहरी रक्तस्राव पर साफ कपड़े से दबाव बनाएं।"
        },
        {
          phase: "Short-Term (10–25 Mins)",
          en: "Clear the leftmost shoulder lane with volunteer bystanders so the 108 ambulance can bypass jammed traffic.",
          hi: "स्वयंसेवकों की मदद से बाईं ओर की लेन खाली कराएं ताकि 108 एम्बुलेंस जाम से निकलकर पहुंच सके।"
        }
      ],
      safety_dos: [
        "Keep the trapped person calm, conscious, and verbally responsive until paramedics arrive.",
        "Keep bystanders away from leaking fuel or battery sparks.",
        "Note vehicle registration numbers for police/hospital trauma intake."
      ],
      safety_donts: [
        "Do NOT forcefully yank or twist a trapped victim's neck/spine unless the vehicle is on fire.",
        "Do NOT crowd around the injured person, blocking fresh air and ambulance access.",
        "Do NOT give water or food to an unconscious or severely injured trauma victim."
      ]
    }
  },
  medical: {
    location: "Block C Apartments, Indirapuram",
    text: "My 72-year-old father is having severe chest pain, sweating heavily, and feeling dizzy for the last 15 minutes. He has a history of high BP. Please help!",
    canvasLabel: "EVIDENCE PREVIEW: Cardiac Symptom & Vitals Note",
    canvasColor: "#4c1d95",
    analysis: {
      incident_id: "SS-MED-2026-512",
      category: "Acute Cardiac / Medical Emergency",
      category_key: "medical",
      urgency: "CRITICAL",
      urgency_label: "CRITICAL · P1 CARDIAC ALERT",
      headline_en: "Suspected Acute Cardiac Event in 72-Year-Old — Immediate Ambulance Dispatch",
      headline_hi: "72 वर्षीय बुजुर्ग को सीने में तेज दर्द और पसीना — तत्काल कार्डियक एम्बुलेंस आवश्यक",
      summary_en: "A 72-year-old male with hypertension history is experiencing acute chest pain, diaphoresis (heavy sweating), and dizziness for 15 minutes. Immediate ALS ambulance (108/112) transport to an emergency cardiac care hospital is critical.",
      summary_hi: "हाई बीपी के इतिहास वाले 72 वर्षीय व्यक्ति को 15 मिनट से सीने में तेज दर्द, पसीना और चक्कर आ रहे हैं। तुरंत 108/112 एम्बुलेंस बुलाएं और नजदीकी कार्डियक अस्पताल ले जाएं।",
      confirmed_facts: [
        "Patient is a 72-year-old male.",
        "Experiencing severe chest pain, heavy sweating, and dizziness for ~15 minutes.",
        "Documented history of high blood pressure (hypertension)."
      ],
      inferred_risks: [
        "[AI-Assessed] High clinical suspicion of acute myocardial infarction (heart attack) — time-critical.",
        "[AI-Assessed] Risk of sudden syncope (fainting) or arrhythmia while standing or walking."
      ],
      missing_info: [
        "Whether patient has prescribed emergency medication (e.g., aspirin/sorbitrate) from his cardiologist",
        "Current blood pressure or pulse reading if home monitor is available",
        "Exact apartment tower/floor and gate entry details for ambulance crew"
      ],
      action_steps: [
        {
          phase: "Immediate (0–2 Mins)",
          en: "Dial 108 and 112 immediately and request an Advanced Life Support (ALS) cardiac ambulance.",
          hi: "तुरंत 108 और 112 पर कॉल करें और कार्डियक (ALS) एम्बुलेंस भेजने को कहें।"
        },
        {
          phase: "Immediate (0–3 Mins)",
          en: "Have the patient sit upright or semi-reclined with back support, loosen tight clothing, and ensure fresh airflow.",
          hi: "मरीज को सहारा देकर आराम से बैठाएं, तंग कपड़े ढीले करें और कमरे में ताजी हवा आने दें।"
        },
        {
          phase: "Short-Term (3–10 Mins)",
          en: "Gather his current prescription file, Aadhaar/insurance card, and send someone to the society main gate to guide the ambulance.",
          hi: "मरीज की पुरानी दवाइयों की फाइल और आईडी तैयार रखें तथा एम्बुलेंस को रास्ता दिखाने के लिए किसी को मेन गेट पर भेजें।"
        }
      ],
      safety_dos: [
        "Stay beside the patient continuously and monitor breathing and responsiveness.",
        "Consult a licensed doctor or 108 tele-physician before administering any unprescribed medicine.",
        "Unlock apartment doors and hold the lift ready for paramedics."
      ],
      safety_donts: [
        "Do NOT let the patient walk down stairs or exert himself.",
        "Do NOT give food, heavy liquids, or unverified home remedies.",
        "Do NOT delay hospital transfer waiting for symptoms to subside on their own."
      ]
    }
  },
  missing: {
    location: "Central Bus Stand & Metro Gate 2",
    text: "8 साल का बच्चा आरव दोपहर 2 बजे से बस स्टैंड के पास से लापता है। नीली टी-शर्ट और काली पैंट पहनी है। परिवार बहुत परेशान है।",
    canvasLabel: "EVIDENCE PREVIEW: Missing Child Identification Brief (Aarav, 8 yrs)",
    canvasColor: "#78350f",
    analysis: {
      incident_id: "SS-MIS-2026-194",
      category: "Missing Child Alert",
      category_key: "missing",
      urgency: "HIGH",
      urgency_label: "HIGH · P2 URGENT SEARCH",
      headline_en: "Missing 8-Year-Old Boy Near Transit Hub — Immediate Police & CCTV Alert",
      headline_hi: "बस स्टैंड के पास से 8 वर्षीय बालक लापता — तत्काल पुलिस और CCTV जांच आवश्यक",
      summary_en: "An 8-year-old boy named Aarav wearing a blue T-shirt and black pants has been missing since 2:00 PM near the Bus Stand / Metro Gate 2. Immediate reporting to 112, 1098 (Childline), and transit security is required.",
      summary_hi: "8 वर्षीय आरव (नीली टी-शर्ट, काली पैंट) दोपहर 2 बजे से बस स्टैंड के पास लापता है। तुरंत 112, चाइल्डलाइन 1098 और मेट्रो/बस स्टैंड सुरक्षा को सूचित करें।",
      confirmed_facts: [
        "Child's name: Aarav, age 8 years.",
        "Last seen around 2:00 PM near the Bus Stand / Metro Gate 2.",
        "Wearing a blue T-shirt and black pants."
      ],
      inferred_risks: [
        "[AI-Assessed] High transit mobility risk due to proximity to bus routes and metro gates.",
        "[AI-Assessed] CCTV footage at transit gates may overwrite or become harder to trace if delayed."
      ],
      missing_info: [
        "Recent clear photograph of Aarav",
        "Languages spoken by the child and whether he knows parents' phone numbers",
        "Contact phone number of the reporting guardian for police coordination"
      ],
      action_steps: [
        {
          phase: "Immediate (0–5 Mins)",
          en: "Call 112 (Police) and 1098 (CHILDLINE) immediately to log a missing child alert and request CCTV check at Metro Gate 2 and Bus Stand.",
          hi: "तुरंत 112 (पुलिस) और 1098 (चाइल्डलाइन) पर कॉल करें और मेट्रो गेट 2 व बस स्टैंड के CCTV फुटेज चेक करने का अनुरोध करें।"
        },
        {
          phase: "Immediate (5–15 Mins)",
          en: "Alert the Bus Stand announcement booth, Metro CISF security desk, and local PCR van with the child's photo and clothing details.",
          hi: "बस स्टैंड अनाउंसमेंट बूथ, मेट्रो सुरक्षा डेस्क और नजदीकी पुलिस चौकी को बच्चे की फोटो और कपड़ों का विवरण दें।"
        },
        {
          phase: "Short-Term (15–45 Mins)",
          en: "File a formal Missing Person FIR (mandatory Supreme Court directive for missing children) and register on the official TrackTheMissingChild portal.",
          hi: "नजदीकी थाने में औपचारिक गुमशुदगी की FIR दर्ज कराएं और सरकारी TrackTheMissingChild पोर्टल पर विवरण अपलोड करें।"
        }
      ],
      safety_dos: [
        "Station one family member at the exact last-seen spot in case the child returns.",
        "Share only verified police/guardian contact numbers on official missing posters.",
        "Check nearby shops, platform waiting areas, and automated ticket counters."
      ],
      safety_donts: [
        "Do NOT wait 24 hours to file a police report for a missing child.",
        "Do NOT share sensitive home address details publicly on social media forwards."
      ]
    }
  }
};

// State
let currentAnalysis = null;
let uploadedImageBase64 = null;
let uploadedImageMime = null;
let recordedAudioBase64 = null;
let recordedAudioMime = null;
let mediaRecorder = null;
let audioChunks = [];
let timerInterval = null;
let recordingSeconds = 0;
let currentLangMode = "both";

// DOM Elements
const geminiApiKeyInput = document.getElementById("geminiApiKey");
const saveKeyBtn = document.getElementById("saveKeyBtn");
const toggleKeyVisibilityBtn = document.getElementById("toggleKeyVisibility");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");

const locationInput = document.getElementById("locationInput");
const detectGpsBtn = document.getElementById("detectGpsBtn");
const incidentText = document.getElementById("incidentText");
const detectedLangHint = document.getElementById("detectedLangHint");

const imageInput = document.getElementById("imageInput");
const imageDropZone = document.getElementById("imageDropZone");
const imagePlaceholder = document.getElementById("imagePlaceholder");
const imagePreview = document.getElementById("imagePreview");
const removeImageBtn = document.getElementById("removeImageBtn");

const recordBtn = document.getElementById("recordBtn");
const recordBtnLabel = document.getElementById("recordBtnLabel");
const audioFileInput = document.getElementById("audioFileInput");
const recordingTimer = document.getElementById("recordingTimer");
const audioPreview = document.getElementById("audioPreview");
const removeAudioBtn = document.getElementById("removeAudioBtn");
const voiceStatusText = document.getElementById("voiceStatusText");

const analyzeBtn = document.getElementById("analyzeBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const errorBanner = document.getElementById("errorBanner");
const loadingState = document.getElementById("loadingState");
const resultsContainer = document.getElementById("resultsContainer");

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  const savedKey = localStorage.getItem("sankatsetu_gemini_key") || "";
  if (savedKey) {
    geminiApiKeyInput.value = savedKey;
  }
  updateApiStatus();
  loadPreset("flood");
  bindEvents();
});

function updateApiStatus() {
  const key = geminiApiKeyInput.value.trim();
  if (key.length > 10) {
    statusDot.className = "status-dot live";
    statusText.textContent = "Live Gemini API";
  } else {
    statusDot.className = "status-dot demo";
    statusText.textContent = "Demo Mode";
  }
}

function bindEvents() {
  saveKeyBtn.addEventListener("click", () => {
    const key = geminiApiKeyInput.value.trim();
    if (key) {
      localStorage.setItem("sankatsetu_gemini_key", key);
    } else {
      localStorage.removeItem("sankatsetu_gemini_key");
    }
    updateApiStatus();
    saveKeyBtn.textContent = "Saved ✓";
    setTimeout(() => (saveKeyBtn.textContent = "Save"), 1500);
  });

  geminiApiKeyInput.addEventListener("input", updateApiStatus);

  toggleKeyVisibilityBtn.addEventListener("click", () => {
    geminiApiKeyInput.type = geminiApiKeyInput.type === "password" ? "text" : "password";
  });

  // Language Toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLangMode = btn.dataset.lang;
      applyLanguageVisibility();
    });
  });

  // Preset Chips
  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      loadPreset(chip.dataset.preset);
    });
  });

  // Auto-detect Hindi vs English typing
  incidentText.addEventListener("input", () => {
    const hasDevanagari = /[\u0900-\u097F]/.test(incidentText.value);
    detectedLangHint.textContent = hasDevanagari ? "Detected: हिंदी (Hindi)" : "Detected: English / Hinglish";
  });

  // GPS Location
  detectGpsBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      showError("Geolocation is not supported by this browser.");
      return;
    }
    detectGpsBtn.textContent = "Locating...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lon = pos.coords.longitude.toFixed(5);
        locationInput.value = `GPS (${lat}, ${lon})`;
        detectGpsBtn.textContent = "📍 GPS ✓";
        setTimeout(() => (detectGpsBtn.textContent = "📍 GPS"), 2000);
      },
      () => {
        detectGpsBtn.textContent = "📍 GPS";
        showError("Location permission denied. You can type your landmark or city manually.");
      }
    );
  });

  // Image Upload & Drag/Drop
  imageInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      handleImageFile(e.target.files[0]);
    }
  });

  imageDropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    imageDropZone.style.borderColor = "#3b82f6";
  });

  imageDropZone.addEventListener("dragleave", () => {
    imageDropZone.style.borderColor = "#475569";
  });

  imageDropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    imageDropZone.style.borderColor = "#475569";
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  });

  removeImageBtn.addEventListener("click", clearImage);

  // Voice Recording & Audio File Upload
  recordBtn.addEventListener("click", toggleVoiceRecording);
  audioFileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      handleAudioFile(e.target.files[0]);
    }
  });
  removeAudioBtn.addEventListener("click", clearAudio);

  // Analyze & Reset
  analyzeBtn.addEventListener("click", runAnalysis);
  clearAllBtn.addEventListener("click", () => {
    incidentText.value = "";
    locationInput.value = "";
    clearImage();
    clearAudio();
    hideError();
  });

  // Result Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Report Actions
  document.getElementById("copyEnReportBtn").addEventListener("click", () => copyReport("en"));
  document.getElementById("copyHiReportBtn").addEventListener("click", () => copyReport("hi"));
  document.getElementById("whatsappShareBtn").addEventListener("click", shareOnWhatsApp);
  document.getElementById("downloadReportBtn").addEventListener("click", downloadReportTxt);

  // Responder Co-Pilot Follow-up
  document.getElementById("followupBtn").addEventListener("click", runFollowup);
  document.getElementById("followupInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runFollowup();
  });
}

function generateSampleEvidenceCanvas(label, bgColor) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grid pattern
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px Inter, sans-serif";
  ctx.fillText("SANKATSETU AI · SAMPLE SCENARIO EVIDENCE", 28, 52);

  ctx.fillStyle = "#bae6fd";
  ctx.font = "18px Inter, sans-serif";
  ctx.fillText(label, 28, 96);

  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "14px Inter, sans-serif";
  ctx.fillText("Replace with a real photo/screenshot anytime to test live Gemini Vision.", 28, 320);

  const dataUrl = canvas.toDataURL("image/png");
  uploadedImageBase64 = dataUrl.split(",")[1];
  uploadedImageMime = "image/png";
  imagePreview.src = dataUrl;
  imagePreview.classList.remove("hidden");
  imagePlaceholder.classList.add("hidden");
  removeImageBtn.classList.remove("hidden");
}

function loadPreset(key) {
  const preset = PRESETS[key];
  if (!preset) return;
  hideError();
  locationInput.value = preset.location;
  incidentText.value = preset.text;
  const hasDevanagari = /[\u0900-\u097F]/.test(preset.text);
  detectedLangHint.textContent = hasDevanagari ? "Detected: हिंदी (Hindi)" : "Detected: English / Hinglish";
  generateSampleEvidenceCanvas(preset.canvasLabel, preset.canvasColor);
  renderAnalysis(preset.analysis, false);
}

function handleImageFile(file) {
  if (!file.type.startsWith("image/")) {
    showError("Please upload a valid image file (JPG, PNG, WEBP).");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    uploadedImageBase64 = dataUrl.split(",")[1];
    uploadedImageMime = file.type;
    imagePreview.src = dataUrl;
    imagePreview.classList.remove("hidden");
    imagePlaceholder.classList.add("hidden");
    removeImageBtn.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
}

function clearImage() {
  uploadedImageBase64 = null;
  uploadedImageMime = null;
  imageInput.value = "";
  imagePreview.src = "";
  imagePreview.classList.add("hidden");
  imagePlaceholder.classList.remove("hidden");
  removeImageBtn.classList.add("hidden");
}

async function toggleVoiceRecording() {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      clearInterval(timerInterval);
      recordingTimer.classList.add("hidden");
      recordBtn.classList.remove("recording");
      recordBtnLabel.textContent = "Record Voice SOS";

      const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      const url = URL.createObjectURL(blob);
      audioPreview.src = url;
      audioPreview.classList.remove("hidden");
      removeAudioBtn.classList.remove("hidden");
      voiceStatusText.textContent = "Voice recording attached! Gemini will transcribe & analyze audio directly.";

      const reader = new FileReader();
      reader.onloadend = () => {
        recordedAudioBase64 = reader.result.split(",")[1];
        recordedAudioMime = blob.type || "audio/webm";
      };
      reader.readAsDataURL(blob);

      stream.getTracks().forEach((t) => t.stop());
    };

    mediaRecorder.start();
    recordBtn.classList.add("recording");
    recordBtnLabel.textContent = "Stop Recording";
    recordingSeconds = 0;
    recordingTimer.textContent = "Recording: 00:00";
    recordingTimer.classList.remove("hidden");

    timerInterval = setInterval(() => {
      recordingSeconds++;
      const mins = String(Math.floor(recordingSeconds / 60)).padStart(2, "0");
      const secs = String(recordingSeconds % 60).padStart(2, "0");
      recordingTimer.textContent = `Recording: ${mins}:${secs}`;
    }, 1000);
  } catch (err) {
    showError("Microphone access unavailable or blocked. You can upload an audio file or type/paste text.");
  }
}

function handleAudioFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    recordedAudioBase64 = dataUrl.split(",")[1];
    recordedAudioMime = file.type || "audio/mp3";
    audioPreview.src = dataUrl;
    audioPreview.classList.remove("hidden");
    removeAudioBtn.classList.remove("hidden");
    voiceStatusText.textContent = `Attached audio: ${file.name}`;
  };
  reader.readAsDataURL(file);
}

function clearAudio() {
  recordedAudioBase64 = null;
  recordedAudioMime = null;
  audioFileInput.value = "";
  audioPreview.src = "";
  audioPreview.classList.add("hidden");
  removeAudioBtn.classList.add("hidden");
  voiceStatusText.textContent = "Record live mic audio (sent directly to Gemini multimodal) or upload a voice note.";
}

async function runAnalysis() {
  hideError();
  const text = incidentText.value.trim();
  const location = locationInput.value.trim();
  const apiKey = geminiApiKeyInput.value.trim();

  if (!text && !uploadedImageBase64 && !recordedAudioBase64) {
    showError("Please enter a description, upload an image/screenshot, or record a voice note first.");
    return;
  }

  loadingState.classList.remove("hidden");
  resultsContainer.classList.add("hidden");

  try {
    if (apiKey.length > 10) {
      const liveData = await callGeminiTriageAPI(apiKey, text, location);
      renderAnalysis(liveData, true);
    } else {
      await new Promise((r) => setTimeout(r, 750));
      const simulated = buildSmartDemoFallback(text, location);
      renderAnalysis(simulated, false);
    }
  } catch (err) {
    showError(`Gemini API Error: ${err.message}. Falling back to local demo analysis.`);
    const simulated = buildSmartDemoFallback(text, location);
    renderAnalysis(simulated, false);
  } finally {
    loadingState.classList.add("hidden");
    resultsContainer.classList.remove("hidden");
  }
}

async function callGeminiTriageAPI(apiKey, text, location) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  const systemInstruction = `You are SankatSetu AI, an emergency triage and crisis response assistant for India.
Analyze unstructured user inputs (text, images, or voice recordings in English, Hindi, or Hinglish) and return strictly valid JSON matching the schema.

CRITICAL SAFETY & ANTI-HALLUCINATION RULES:
1. NEVER fabricate phone numbers, NGO contacts, hospital addresses, or unverified facts.
2. Strictly separate "confirmed_facts" (explicitly stated or visible in user input) from "inferred_risks" (prefix each with "[AI-Assessed] ").
3. Provide clear, calm, practical step-by-step actions in BOTH English and Hindi (Devanagari).
4. Set "category_key" to one of: "flood", "accident", "medical", "missing", "safety".
5. Set "urgency" to one of: "CRITICAL", "HIGH", "MODERATE".`;

  const parts = [
    {
      text: `Reported Location Context: ${location || "Not specified"}\nUser Report / Transcript: ${text || "(See attached image/audio)"}`
    }
  ];

  if (uploadedImageBase64 && uploadedImageMime) {
    parts.push({
      inlineData: {
        mimeType: uploadedImageMime,
        data: uploadedImageBase64
      }
    });
  }

  if (recordedAudioBase64 && recordedAudioMime) {
    parts.push({
      inlineData: {
        mimeType: recordedAudioMime,
        data: recordedAudioBase64
      }
    });
  }

  const responseSchema = {
    type: "OBJECT",
    properties: {
      incident_id: { type: "STRING" },
      category: { type: "STRING" },
      category_key: { type: "STRING", enum: ["flood", "accident", "medical", "missing", "safety"] },
      urgency: { type: "STRING", enum: ["CRITICAL", "HIGH", "MODERATE"] },
      urgency_label: { type: "STRING" },
      headline_en: { type: "STRING" },
      headline_hi: { type: "STRING" },
      summary_en: { type: "STRING" },
      summary_hi: { type: "STRING" },
      confirmed_facts: { type: "ARRAY", items: { type: "STRING" } },
      inferred_risks: { type: "ARRAY", items: { type: "STRING" } },
      missing_info: { type: "ARRAY", items: { type: "STRING" } },
      action_steps: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            phase: { type: "STRING" },
            en: { type: "STRING" },
            hi: { type: "STRING" }
          },
          required: ["phase", "en", "hi"]
        }
      },
      safety_dos: { type: "ARRAY", items: { type: "STRING" } },
      safety_donts: { type: "ARRAY", items: { type: "STRING" } }
    },
    required: [
      "incident_id",
      "category",
      "category_key",
      "urgency",
      "urgency_label",
      "headline_en",
      "headline_hi",
      "summary_en",
      "summary_hi",
      "confirmed_facts",
      "inferred_risks",
      "missing_info",
      "action_steps",
      "safety_dos",
      "safety_donts"
    ]
  };

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: "user", parts }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema
      }
    })
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`HTTP ${res.status}: ${errBody.slice(0, 180)}`);
  }

  const data = await res.json();
  const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawJson) throw new Error("Empty response from Gemini API.");
  return JSON.parse(rawJson);
}

function buildSmartDemoFallback(text, location) {
  const lower = text.toLowerCase();
  for (const key of Object.keys(PRESETS)) {
    if (PRESETS[key].text.trim() === text.trim()) {
      return PRESETS[key].analysis;
    }
  }

  let matchedKey = "safety";
  if (/flood|water|rain|बाढ़|पानी|जलभराव|school/.test(lower)) matchedKey = "flood";
  else if (/accident|crash|highway|collision|एक्सीडेंट|टक्कर|दुर्घटना/.test(lower)) matchedKey = "accident";
  else if (/chest|pain|doctor|hospital|oxygen|bp|मेडिकल|दर्द|अस्पताल/.test(lower)) matchedKey = "medical";
  else if (/missing|lost|child|kid|लापता|गुमशुदा|बच्चा/.test(lower)) matchedKey = "missing";

  if (matchedKey !== "safety") {
    const clone = JSON.parse(JSON.stringify(PRESETS[matchedKey].analysis));
    if (text) {
      clone.confirmed_facts = [
        `User report (${location || "location unspecified"}): "${text}"`,
        ...(uploadedImageBase64 ? ["Visual evidence image attached for review."] : []),
        ...(recordedAudioBase64 ? ["Voice recording attached for audio verification."] : [])
      ];
    }
    return clone;
  }

  return {
    incident_id: `SS-GEN-2026-${Math.floor(100 + Math.random() * 899)}`,
    category: "Public Safety / Civic Emergency",
    category_key: "safety",
    urgency: "HIGH",
    urgency_label: "HIGH · P2 URGENT ACTION",
    headline_en: "Unstructured Emergency Alert Triaged — Coordinated Response Recommended",
    headline_hi: "आपातकालीन स्थिति का विश्लेषण पूरा — त्वरित सुरक्षा कदम आवश्यक",
    summary_en: `Incident reported${location ? ` near ${location}` : ""}. Immediate verification with Emergency Response (112) and structured ground safety precautions are advised.`,
    summary_hi: `${location || "रिपोर्ट किए गए स्थान"} पर आपातकालीन स्थिति दर्ज की गई है। तुरंत 112 पर संपर्क करें और सुरक्षा निर्देशों का पालन करें।`,
    confirmed_facts: [
      text ? `Reported message: "${text}"` : "Multimodal evidence uploaded without text caption.",
      location ? `Reported location: ${location}` : "Exact location not provided in text."
    ],
    inferred_risks: [
      "[AI-Assessed] Situation may escalate if local authorities are not alerted promptly.",
      "[AI-Assessed] Add a live Gemini API Key in the top bar to run full custom multimodal AI analysis on novel scenarios."
    ],
    missing_info: [
      "Exact street address or GPS pin",
      "Number of people affected and immediate medical needs"
    ],
    action_steps: [
      {
        phase: "Immediate (0–5 Mins)",
        en: "Move to a safe, well-lit location away from immediate physical hazards and dial 112.",
        hi: "तुरंत सुरक्षित स्थान पर जाएं और 112 पर कॉल करके स्थिति की जानकारी दें।"
      },
      {
        phase: "Short-Term (5–20 Mins)",
        en: "Share the generated SITREP report below with local RWA, volunteers, or authorities.",
        hi: "नीचे तैयार की गई SITREP रिपोर्ट को स्थानीय प्रशासन या स्वयंसेवकों के साथ साझा करें।"
      }
    ],
    safety_dos: [
      "Keep phone battery conserved and location services active.",
      "Verify all emergency numbers against official government directories."
    ],
    safety_donts: [
      "Do NOT enter unsafe structures, live electrical zones, or blocked roadways.",
      "Do NOT treat unverified AI assessments as confirmed ground truth."
    ]
  };
}

function renderAnalysis(data, isLive) {
  currentAnalysis = data;
  const banner = document.getElementById("triageBanner");
  const urgencyClass = (data.urgency || "CRITICAL").toLowerCase();
  banner.className = `triage-banner ${urgencyClass}`;

  const uBadge = document.getElementById("urgencyBadge");
  uBadge.className = `urgency-badge ${urgencyClass}`;
  uBadge.textContent = data.urgency_label || data.urgency;

  document.getElementById("categoryBadge").textContent = data.category;
  const modeBadge = document.getElementById("resultModeBadge");
  modeBadge.textContent = isLive ? "✦ Live Gemini 2.5 Flash" : "Demo Simulation";
  modeBadge.className = isLive ? "mode-badge live" : "mode-badge";

  document.getElementById("analysisTimestamp").textContent = `ID: ${data.incident_id} · ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  document.getElementById("outputHeading").textContent = data.headline_en;
  document.getElementById("summaryEn").textContent = data.summary_en;
  document.getElementById("summaryHi").textContent = data.summary_hi;

  // Fact vs Risk Lists
  renderList("confirmedFactsList", data.confirmed_facts);
  renderList("inferredRisksList", data.inferred_risks);
  renderList("missingInfoList", data.missing_info);

  // Action Checklist
  const stepsContainer = document.getElementById("actionStepsContainer");
  stepsContainer.innerHTML = "";
  (data.action_steps || []).forEach((step, idx) => {
    const label = document.createElement("label");
    label.className = "action-item";
    label.innerHTML = `
      <input type="checkbox" data-step="${idx}" />
      <div>
        <span class="action-phase">${escapeHtml(step.phase)}</span>
        <div class="action-text-en en-block">${escapeHtml(step.en)}</div>
        <div class="action-text-hi hi-block">${escapeHtml(step.hi)}</div>
      </div>
    `;
    const checkbox = label.querySelector("input");
    checkbox.addEventListener("change", () => {
      label.classList.toggle("completed", checkbox.checked);
      updateChecklistProgress();
    });
    stepsContainer.appendChild(label);
  });
  updateChecklistProgress();

  renderList("safetyDosList", data.safety_dos);
  renderList("safetyDontsList", data.safety_donts);

  // Verified Helplines
  renderHelplines(data.category_key || "all");

  // Shareable SITREP
  document.getElementById("sitrepPreview").textContent = formatSitrepText(data, "both");

  applyLanguageVisibility();
}

function renderList(elementId, items) {
  const ul = document.getElementById(elementId);
  ul.innerHTML = "";
  (items || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

function updateChecklistProgress() {
  const checkboxes = document.querySelectorAll("#actionStepsContainer input[type='checkbox']");
  const checked = document.querySelectorAll("#actionStepsContainer input[type='checkbox']:checked");
  const total = checkboxes.length;
  const done = checked.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("checklistProgressText").textContent = `${done} / ${total} Completed`;
  document.getElementById("checklistProgressBar").style.width = `${pct}%`;
}

function renderHelplines(categoryKey) {
  const grid = document.getElementById("helplinesGrid");
  grid.innerHTML = "";

  const matched = Object.values(VERIFIED_HELPLINES).filter(
    (h) => h.tags.includes("all") || h.tags.includes(categoryKey)
  );

  matched.forEach((h) => {
    const card = document.createElement("div");
    card.className = "helpline-card";
    card.innerHTML = `
      <div>
        <div class="helpline-top">
          <span class="helpline-number">${h.number}</span>
          <span class="verified-tag">✓ GOVT VERIFIED</span>
        </div>
        <div class="helpline-name">${escapeHtml(h.name)}</div>
        <p class="helpline-desc">${escapeHtml(h.desc)}</p>
      </div>
      <a href="tel:${h.number}" class="call-btn">📞 Call ${h.number}</a>
    `;
    grid.appendChild(card);
  });

  const loc = encodeURIComponent(locationInput.value.trim() || "near me");
  const mapLinks = document.getElementById("mapLookupLinks");
  mapLinks.innerHTML = `
    <a class="map-link-pill" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/hospital+emergency+${loc}">🏥 Nearest Hospitals</a>
    <a class="map-link-pill" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/police+station+${loc}">🚓 Nearest Police Stations</a>
    <a class="map-link-pill" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/relief+shelter+community+center+${loc}">⛺ Relief Shelters</a>
  `;
}

function formatSitrepText(data, lang = "both") {
  const loc = locationInput.value.trim() || "Unspecified Location";
  const now = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  const facts = (data.confirmed_facts || []).map((f) => `  • ${f}`).join("\n");
  const risks = (data.inferred_risks || []).map((r) => `  • ${r}`).join("\n");
  const actionsEn = (data.action_steps || []).map((s, i) => `  ${i + 1}. [${s.phase}] ${s.en}`).join("\n");
  const actionsHi = (data.action_steps || []).map((s, i) => `  ${i + 1}. ${s.hi}`).join("\n");

  if (lang === "hi") {
    return `🚨 संकटसेतु AI — आपातकालीन स्थिति रिपोर्ट (SITREP)
ID: ${data.incident_id} | समय: ${now}
गंभीरता: ${data.urgency_label}
श्रेणी: ${data.category}
स्थान: ${loc}

सारांश:
${data.summary_hi}

तत्काल कार्य योजना:
${actionsHi}

सत्यापित आपातकालीन नंबर (भारत):
  • राष्ट्रीय आपातकाल (ERSS): 112
  • एम्बुलेंस: 108 | जिला आपदा नियंत्रण: 1077 | चाइल्डलाइन: 1098

अस्वीकरण: AI द्वारा तैयार रिपोर्ट — जमीनी स्तर पर पुष्टि आवश्यक।`;
  }

  let report = `🚨 SANKATSETU AI — STRUCTURED INCIDENT REPORT (SITREP)
Incident ID : ${data.incident_id}
Timestamp   : ${now}
Urgency     : ${data.urgency_label}
Category    : ${data.category}
Location    : ${loc}

EXECUTIVE SUMMARY (EN):
${data.summary_en}
`;

  if (lang === "both") {
    report += `\nसारांश (हिंदी):\n${data.summary_hi}\n`;
  }

  report += `\nCONFIRMED FACTS (FROM USER INPUT):
${facts}

AI-ASSESSED RISKS (UNVERIFIED — CONFIRM ON GROUND):
${risks}

RECOMMENDED ACTION PLAN:
${actionsEn}

VERIFIED OFFICIAL HELPLINES (INDIA):
  • National Emergency (Police/Fire/Medical): 112
  • Ambulance: 108 | Disaster Control (DDMA): 1077 | Childline: 1098
`;

  return report;
}

function applyLanguageVisibility() {
  document.querySelectorAll(".en-block").forEach((el) => {
    el.style.display = currentLangMode === "hi" ? "none" : "block";
  });
  document.querySelectorAll(".hi-block").forEach((el) => {
    el.style.display = currentLangMode === "en" ? "none" : "block";
  });
}

async function copyReport(lang) {
  if (!currentAnalysis) return;
  const text = formatSitrepText(currentAnalysis, lang);
  await navigator.clipboard.writeText(text);
  const btnId = lang === "hi" ? "copyHiReportBtn" : "copyEnReportBtn";
  const btn = document.getElementById(btnId);
  const old = btn.textContent;
  btn.textContent = "Copied ✓";
  setTimeout(() => (btn.textContent = old), 1600);
}

function shareOnWhatsApp() {
  if (!currentAnalysis) return;
  const text = formatSitrepText(currentAnalysis, currentLangMode === "hi" ? "hi" : "both");
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

function downloadReportTxt() {
  if (!currentAnalysis) return;
  const text = formatSitrepText(currentAnalysis, "both");
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${currentAnalysis.incident_id || "SankatSetu-Report"}.txt`;
  a.click();
}

async function runFollowup() {
  const q = document.getElementById("followupInput").value.trim();
  const replyBox = document.getElementById("followupResponse");
  if (!q) return;

  const apiKey = geminiApiKeyInput.value.trim();
  replyBox.classList.remove("hidden");
  replyBox.textContent = "Thinking...";

  if (apiKey.length <= 10) {
    await new Promise((r) => setTimeout(r, 450));
    const loc = locationInput.value.trim() || "the reported area";
    replyBox.textContent =
      `[Demo Co-Pilot Draft — Add Gemini API Key for live custom answers]\n\n` +
      `🚨 ALERT (${loc}): ${currentAnalysis?.headline_en || "Emergency reported"}. ` +
      `Please keep access roads clear for 112 / 108 emergency responders. ` +
      `Verify updates only through official authorities.`;
    return;
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const prompt = `Context Incident JSON:\n${JSON.stringify(currentAnalysis)}\n\nLocation: ${locationInput.value}\nResponder Follow-Up Question: ${q}\n\nProvide a concise, accurate, safety-verified response (do not invent any phone numbers).`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3 }
      })
    });
    const data = await res.json();
    replyBox.textContent = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
  } catch (err) {
    replyBox.textContent = `Error: ${err.message}`;
  }
}

function showError(msg) {
  errorBanner.textContent = msg;
  errorBanner.classList.remove("hidden");
}

function hideError() {
  errorBanner.classList.add("hidden");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
