const BACKEND_URL = "http://localhost:8080/api/triage";

const DEMO_COORDS = {
  lat: 13.0780,
  lng: 77.5930,
  label: "NH-44 Jakkur Flyover, Bengaluru"
};

const TRANSLATIONS = {
  "en-IN": {
    subtitle: "Golden Hour Crash Triage",
    changeLoc: "Change Location",
    lblLocation: "CRASH LOCATION",
    detectingGps: "Detecting your GPS location automatically...",
    placePlaceholder: "Type any landmark, area, or city (e.g., Vidyaranyapura, Hebbal, Chennai)...",
    setAddress: "Set Address",
    useLiveGps: "Use My Live Auto-GPS",
    useDemoGps: "Use NH-44 Bengaluru Demo",
    q1Title: "1. Conscious & Breathing?",
    q2Title: "2. Heavy Bleeding?",
    q3Title: "3. Helmet On / Trapped?",
    yes: "Yes",
    no: "No",
    unsure: "Unsure",
    yesHeavy: "Yes (Heavy)",
    noMinor: "No / Minor",
    helmetOn: "Helmet On",
    trapped: "Trapped",
    neither: "Neither",
    lblHazards: "OPTIONAL HAZARDS (TAP ALL THAT APPLY)",
    hazMulti: "Multiple Victims (2+)",
    hazFire: "Vehicle Fire / Fuel Leak",
    hazHead: "Head / Fracture Trauma",
    hazPreg: "Pregnant / Child",
    lblNote: "ANYTHING MORE TO ADD? (VOICE OR TEXT NOTE)",
    notePlaceholder: "e.g., Bike hit divider, rider unconscious...",
    submitBtn: "SUBMIT TRIAGE & FIND TRAUMA HOSPITAL",
    searchingBtn: "FINDING TRAUMA HOSPITAL...",
    lblAudio: "FIRST-AID GUIDANCE (SPOKEN ALOUD)",
    replayVoice: "Replay Voice",
    lblErCard: "PRE-ARRIVAL ER HANDOVER CARD",
    lblDist: "DISTANCE",
    lblEta: "EST. ETA",
    lblTier: "TRAUMA TIER",
    lblAlert: "REQUIRED ER READINESS ALERT",
    callEr: "Call Hospital ER",
    shareCard: "Copy / Share ER Card",
    copiedCard: "Copied ER Summary!",
    guideFire: "Danger! Fire or fuel leak. Move victim away from the vehicle immediately before giving first aid.",
    guideUnconscious: "Victim is unconscious. Check breathing, keep airway open, do not give water, and do not remove the helmet.",
    guideBleeding: "Apply firm, direct pressure on the bleeding wound using a clean cloth. Do not remove soaked cloth.",
    guideHelmet: "Do not remove the helmet. Support the head and neck in place to prevent spinal cord injury.",
    guideTrapped: "Do not pull trapped limbs forcefully. Turn off vehicle ignition and wait for 112 rescue.",
    guideGeneral: "Keep the victim still and warm. Do not give food or water. Watch breathing until ambulance arrives."
  },
  "hi-IN": {
    subtitle: "गोल्डन आवर दुर्घटना ट्राइएज",
    changeLoc: "स्थान बदलें",
    lblLocation: "दुर्घटना का स्थान",
    detectingGps: "आपका GPS स्थान अपने आप खोजा जा रहा है...",
    placePlaceholder: "कोई भी जगह, क्षेत्र या शहर लिखें (जैसे: विड्यारण्यपुरा, हेब्बाल, दिल्ली)...",
    setAddress: "पता चुनें",
    useLiveGps: "मेरा लाइव GPS उपयोग करें",
    useDemoGps: "NH-44 बेंगलुरु डेमो",
    q1Title: "1. क्या घायल होश में है और सांस ले रहा है?",
    q2Title: "2. क्या भारी खून बह रहा है?",
    q3Title: "3. क्या हेलमेट पहना है या फंसा हुआ है?",
    yes: "हाँ",
    no: "नहीं",
    unsure: "पता नहीं",
    yesHeavy: "हाँ (ज्यादा खून)",
    noMinor: "नहीं / हल्का",
    helmetOn: "हेलमेट पहना है",
    trapped: "फंसा हुआ है",
    neither: "कुछ नहीं",
    lblHazards: "अन्य खतरे (जो लागू हो चुनें)",
    hazMulti: "एक से अधिक घायल (2+)",
    hazFire: "वाहन में आग / ईंधन रिसाव",
    hazHead: "सिर / हड्डी में चोट",
    hazPreg: "गर्भवती महिला / बच्चा",
    lblNote: "कुछ और जोड़ना है? (बोलें या लिखें)",
    notePlaceholder: "जैसे: बाइक डिवाइडर से टकराई, चालक बेहोश है...",
    submitBtn: "सबमिट करें और ट्रॉमा अस्पताल खोजें",
    searchingBtn: "नजदीकी ट्रॉमा अस्पताल खोज रहे हैं...",
    lblAudio: "प्राथमिक उपचार निर्देश (आवाज़ में)",
    replayVoice: "आवाज़ दोबारा सुनें",
    lblErCard: "अस्पताल के लिए इमरजेंसी कार्ड",
    lblDist: "दूरी",
    lblEta: "अनुमानित समय",
    lblTier: "ट्रॉमा स्तर",
    lblAlert: "अस्पताल तैयारी अलर्ट",
    callEr: "अस्पताल को कॉल करें",
    shareCard: "कार्ड कॉपी / शेयर करें",
    copiedCard: "कार्ड कॉपी हो गया!",
    guideFire: "खतरा! वाहन में आग या तेल रिसाव है। प्राथमिक उपचार से पहले घायल को तुरंत वाहन से दूर ले जाएं।",
    guideUnconscious: "घायल बेहोश है। सांस की जांच करें, पानी न पिलाएं और हेलमेट बिल्कुल न उतारें।",
    guideBleeding: "साफ कपड़े से घाव पर सीधा और मजबूत दबाव डालें। खून से भीगा कपड़ा न हटाएं।",
    guideHelmet: "हेलमेट बिल्कुल न उतारें। रीढ़ की हड्डी की चोट से बचाने के लिए सिर और गर्दन को स्थिर रखें।",
    guideTrapped: "फंसे हुए अंगों को जबरदस्ती न खींचें। वाहन बंद करें और 112 बचाव दल की प्रतीक्षा करें।",
    guideGeneral: "घायल को शांत और स्थिर रखें। खाने या पीने के लिए कुछ न दें। एम्बुलेंस आने तक सांस पर ध्यान दें।"
  },
  "kn-IN": {
    subtitle: "ಗೋಲ್ಡನ್ ಅವರ್ ಅಪಘಾತ ತುರ್ತು ನೆರವು",
    changeLoc: "ಸ್ಥಳ ಬದಲಾಯಿಸಿ",
    lblLocation: "ಅಪಘಾತದ ಸ್ಥಳ",
    detectingGps: "ನಿಮ್ಮ GPS ಸ್ಥಳವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    placePlaceholder: "ಯಾವುದೇ ಏರಿಯಾ ಅಥವಾ ನಗರದ ಹೆಸರು ಬರೆಯಿರಿ (ಉದಾ: ವಿದ್ಯಾರಣ್ಯಪುರ, ಹೆಬ್ಬಾಳ)...",
    setAddress: "ಸ್ಥಳ ಹೊಂದಿಸಿ",
    useLiveGps: "ನನ್ನ ಲೈವ್ GPS ಬಳಸಿ",
    useDemoGps: "NH-44 ಬೆಂಗಳೂರು ಡೆಮೊ",
    q1Title: "1. ಗಾಯಾಳು ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?",
    q2Title: "2. ತೀವ್ರ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆಯೇ?",
    q3Title: "3. ಹೆಲ್ಮೆಟ್ ಧರಿಸಿದ್ದಾರೆಯೇ ಅಥವಾ ಸಿಲುಕಿಕೊಂಡಿದ್ದಾರೆಯೇ?",
    yes: "ಹೌದು",
    no: "ಇಲ್ಲ",
    unsure: "ಖಚಿತವಿಲ್ಲ",
    yesHeavy: "ಹೌದು (ತೀವ್ರ)",
    noMinor: "ಇಲ್ಲ / ಸಣ್ಣಪುಟ್ಟ",
    helmetOn: "ಹೆಲ್ಮೆಟ್ ಇದೆ",
    trapped: "ಸಿಲುಕಿಕೊಂಡಿದ್ದಾರೆ",
    neither: "ಯಾವುದೂ ಇಲ್ಲ",
    lblHazards: "ಇತರ ಅಪಾಯಗಳು (ಅನ್ವಯಿಸುವುದನ್ನು ಒತ್ತಿರಿ)",
    hazMulti: "ಹೆಚ್ಚಿನ ಗಾಯಾಳುಗಳು (2+)",
    hazFire: "ವಾಹನಕ್ಕೆ ಬೆಂಕಿ / ಇಂಧನ ಸೋರಿಕೆ",
    hazHead: "ತಲೆ / ಮೂಳೆ ಮುರಿತ",
    hazPreg: "ಗರ್ಭಿಣಿ / ಮಗು",
    lblNote: "ಇನ್ನೂ ಏನಾದರೂ ಸೇರಿಸಬೇಕೇ? (ಮಾತನಾಡಿ ಅಥವಾ ಬರೆಯಿರಿ)",
    notePlaceholder: "ಉದಾ: ಬೈಕ್ ಡಿವೈಡರ್‌ಗೆ ಡಿಕ್ಕಿಯಾಗಿದೆ, ಸವಾರ ಪ್ರಜ್ಞೆ ತಪ್ಪಿದ್ದಾರೆ...",
    submitBtn: "ಸಲ್ಲಿಸಿ ಮತ್ತು ಟ್ರಾಮಾ ಆಸ್ಪತ್ರೆ ಹುಡುಕಿ",
    searchingBtn: "ಹತ್ತಿರದ ಟ್ರಾಮಾ ಆಸ್ಪತ್ರೆ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    lblAudio: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಮಾರ್ಗದರ್ಶನ (ಧ್ವನಿ)",
    replayVoice: "ಮತ್ತೆ ಕೇಳಿ",
    lblErCard: "ಆಸ್ಪತ್ರೆ ತುರ್ತು ಹಸ್ತಾಂತರ ಕಾರ್ಡ್",
    lblDist: "ದೂರ",
    lblEta: "ತಲುಪುವ ಸಮಯ",
    lblTier: "ಟ್ರಾಮಾ ಮಟ್ಟ",
    lblAlert: "ಆಸ್ಪತ್ರೆ ಸಿದ್ಧತಾ ಎಚ್ಚರಿಕೆ",
    callEr: "ಆಸ್ಪತ್ರೆಗೆ ಕರೆ ಮಾಡಿ",
    shareCard: "ಕಾರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ",
    copiedCard: "ಕಾರ್ಡ್ ಕಾಪಿ ಆಗಿದೆ!",
    guideFire: "ಅಪಾಯ! ವಾಹನಕ್ಕೆ ಬೆಂಕಿ ಅಥವಾ ಇಂಧನ ಸೋರಿಕೆಯಾಗಿದೆ. ಮೊದಲು ಗಾಯಾಳುವನ್ನು ವಾಹನದಿಂದ ದೂರ ಸರಿಸಿ.",
    guideUnconscious: "ಗಾಯಾಳು ಪ್ರಜ್ಞಾಹೀನರಾಗಿದ್ದಾರೆ. ಉಸಿರಾಟ ಗಮನಿಸಿ, ನೀರು ಕುಡಿಸಬೇಡಿ ಮತ್ತು ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ.",
    guideBleeding: "ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆಯಿಂದ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿರುವ ಜಾಗವನ್ನು ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.",
    guideHelmet: "ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ. ಬೆನ್ನುಹುರಿ ಗಾಯವನ್ನು ತಡೆಯಲು ತಲೆ ಮತ್ತು ಕುತ್ತಿಗೆಯನ್ನು ಅಲುಗಾಡದಂತೆ ಹಿಡಿದುಕೊಳ್ಳಿ.",
    guideTrapped: "ಸಿಲುಕಿಕೊಂಡಿರುವ ಕೈಕಾಲುಗಳನ್ನು ಬಲವಂತವಾಗಿ ಎಳೆಯಬೇಡಿ. ವಾಹನ ಆಫ್ ಮಾಡಿ 112 ಸಹಾಯಕ್ಕಾಗಿ ಕಾಯಿರಿ.",
    guideGeneral: "ಗಾಯಾಳುವನ್ನು ಅಲುಗಾಡದಂತೆ ಇರಿಸಿ. ಆಹಾರ ಅಥವಾ ನೀರು ನೀಡಬೇಡಿ. ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ಉಸಿರಾಟ ಗಮನಿಸಿ."
  },
  "ta-IN": {
    subtitle: "கோல்டன் ஹவர் விபத்து முதலுதவி",
    changeLoc: "இடத்தை மாற்று",
    lblLocation: "விபத்து நடந்த இடம்",
    detectingGps: "உங்கள் GPS இருப்பிடம் தானாக கண்டறியப்படுகிறது...",
    placePlaceholder: "இடம் அல்லது நகரத்தின் பெயரை தட்டச்சு செய்க (எ.கா: சென்னை, கோயம்புத்தூர்)...",
    setAddress: "இடத்தை அமை",
    useLiveGps: "நேரடி GPS பயன்படுத்து",
    useDemoGps: "NH-44 பெங்களூரு டெமோ",
    q1Title: "1. காயமடைந்தவர் சுயநினைவுடன் மூச்சு விடுகிறாரா?",
    q2Title: "2. அதிக இரத்தப்போக்கு உள்ளதா?",
    q3Title: "3. ஹெல்மெட் அணிந்துள்ளாரா அல்லது சிக்கியுள்ளாரா?",
    yes: "ஆம்",
    no: "இல்லை",
    unsure: "தெரியவில்லை",
    yesHeavy: "ஆம் (அதிகம்)",
    noMinor: "இல்லை / சிறியது",
    helmetOn: "ஹெல்மெட் உள்ளது",
    trapped: "சிக்கியுள்ளார்",
    neither: "எதுவுமில்லை",
    lblHazards: "கூடுதல் ஆபத்துகள் (தேவைப்பட்டால் தேர்ந்தெடுக்கவும்)",
    hazMulti: "பலர் காயம் (2+)",
    hazFire: "வாகன தீ / எரிபொருள் கசிவு",
    hazHead: "தலை / எலும்பு முறிவு",
    hazPreg: "கர்ப்பிணி / குழந்தை",
    lblNote: "வேறு ஏதேனும் சேர்க்க வேண்டுமா? (குரல் அல்லது உரை)",
    notePlaceholder: "எ.கா: பைக் தடுப்பில் மோதியது, ஓட்டுநர் மயக்கத்தில் உள்ளார்...",
    submitBtn: "சமர்ப்பித்து ட்ராமா மருத்துவமனையைத் தேடு",
    searchingBtn: "அருகிலுள்ள மருத்துவமனையைத் தேடுகிறது...",
    lblAudio: "முதலுதவி வழிகாட்டுதல் (குரல்)",
    replayVoice: "மீண்டும் கேள்",
    lblErCard: "அவசர சிகிச்சை அனுமதி அட்டை",
    lblDist: "தூரம்",
    lblEta: "நேரம்",
    lblTier: "சிகிச்சை நிலை",
    lblAlert: "மருத்துவமனை தயார் எச்சரிக்கை",
    callEr: "மருத்துவமனையை அழை",
    shareCard: "அட்டையைப் பகிர்",
    copiedCard: "நகலெடுக்கப்பட்டது!",
    guideFire: "ஆபத்து! தீ அல்லது எரிபொருள் கசிவு உள்ளது. முதலுதவிக்கு முன் காயமடைந்தவரை உடனடியாக வாகனத்திலிருந்து அப்புறப்படுத்தவும்.",
    guideUnconscious: "காயமடைந்தவர் மயக்கத்தில் உள்ளார். மூச்சை கவனிக்கவும், தண்ணீர் கொடுக்க வேண்டாம், ஹெல்மெட்டை கழற்ற வேண்டாம்.",
    guideBleeding: "சுத்தமான துணியால் இரத்தம் வரும் இடத்தை அழுத்திப் பிடிக்கவும்.",
    guideHelmet: "ஹெல்மெட்டை கழற்ற வேண்டாம். தண்டுவட காயத்தைத் தவிர்க்க தலை மற்றும் கழுத்தை அசையாமல் தாங்கிப் பிடிக்கவும்.",
    guideTrapped: "சிக்கியுள்ள கை கால்களை பலமாக இழுக்க வேண்டாம். வாகனத்தை அணைத்து 112 மீட்புக் குழுவிற்கு காத்திருக்கவும்.",
    guideGeneral: "காயமடைந்தவரை அசையாமல் வைத்திருக்கவும். உணவு அல்லது தண்ணீர் கொடுக்க வேண்டாம்."
  },
  "te-IN": {
    subtitle: "గోల్డెన్ అవర్ ప్రమాద అత్యవసర సహాయం",
    changeLoc: "స్థలాన్ని మార్చండి",
    lblLocation: "ప్రమాదం జరిగిన ప్రదేశం",
    detectingGps: "మీ GPS లొకేషన్ ఆటోమేటిక్‌గా గుర్తించబడుతోంది...",
    placePlaceholder: "ఏదైనా ప్రాంతం లేదా నగరం పేరు రాయండి (ఉదా: హైదరాబాద్, విజయవాడ)...",
    setAddress: "చిరునామా ఎంచుకోండి",
    useLiveGps: "నా లైవ్ GPS వాడండి",
    useDemoGps: "NH-44 బెంగళూరు డెమో",
    q1Title: "1. బాధితుడు స్పృహలో ఉండి శ్వాస తీసుకుంటున్నారా?",
    q2Title: "2. అధిక రక్తస్రావం అవుతోందా?",
    q3Title: "3. హెల్మెట్ ఉందా లేదా వాహనంలో ఇరుక్కున్నారా?",
    yes: "అవును",
    no: "లేదు",
    unsure: "తెలియదు",
    yesHeavy: "అవును (అధికం)",
    noMinor: "లేదు / స్వల్పం",
    helmetOn: "హెల్మెట్ ఉంది",
    trapped: "ఇరుక్కున్నారు",
    neither: "ఏదీ లేదు",
    lblHazards: "ఇతర ప్రమాదాలు (అవసరమైతే ఎంచుకోండి)",
    hazMulti: "ఎక్కువ మంది గాయపడ్డారు (2+)",
    hazFire: "వాహనంలో మంటలు / ఇంధన లీకేజీ",
    hazHead: "తల / ఎముక విరిగిన గాయం",
    hazPreg: "గర్భిణి / చిన్న పిల్లలు",
    lblNote: "ఇంకా ఏమైనా చెప్పాలా? (వాయిస్ లేదా టెక్స్ట్)",
    notePlaceholder: "ఉదా: బైక్ డివైడర్‌ను ఢీకొట్టింది, వ్యక్తి స్పృహలో లేరు...",
    submitBtn: "సమర్పించి ట్రామా ఆసుపత్రిని వెతకండి",
    searchingBtn: "సమీప ట్రామా ఆసుపత్రిని వెతుకుతోంది...",
    lblAudio: "ప్రథమ చికిత్స సూచనలు (వాయిస్)",
    replayVoice: "మళ్ళీ వినండి",
    lblErCard: "ఆసుపత్రి అత్యవసర హ్యాండోవర్ కార్డ్",
    lblDist: "దూరం",
    lblEta: "చేరుకునే సమయం",
    lblTier: "ట్రామా స్థాయి",
    lblAlert: "ఆసుపత్రి ముందస్తు హెచ్చరిక",
    callEr: "ఆసుపత్రికి కాల్ చేయండి",
    shareCard: "కార్డ్ షేర్ చేయండి",
    copiedCard: "కాపీ చేయబడింది!",
    guideFire: "ప్రమాదం! మంటలు లేదా ఇంధన లీకేజీ ఉంది. ప్రథమ చికిత్స కంటే ముందు బాధితుడిని వెంటనే వాహనం నుండి దూరంగా తీసుకెళ్లండి.",
    guideUnconscious: "బాధితుడు స్పృహలో లేరు. శ్వాసను గమనించండి, నీరు తాగించవద్దు మరియు హెల్మెట్ తీయవద్దు.",
    guideBleeding: "శుభ్రమైన గుడ్డతో రక్తస్రావం అవుతున్న చోట గట్టిగా నొక్కి పట్టండి.",
    guideHelmet: "హెల్మెట్ తీయవద్దు. వెన్నెముకకు గాయం కాకుండా తల మరియు మెడను కదలకుండా పట్టుకోండి.",
    guideTrapped: "ఇరుక్కున్న కాళ్లు చేతులను బలంగా లాగవద్దు. వాహనం ఆఫ్ చేసి 112 సహాయం కోసం వేచి ఉండండి.",
    guideGeneral: "బాధితుడిని కదలకుండా ఉంచండి. ఆహారం లేదా నీరు ఇవ్వవద్దు. అంబులెన్స్ వచ్చేవరకు శ్వాసను గమనించండి."
  }
};

const state = {
  lang: "en-IN",
  lat: DEMO_COORDS.lat,
  lng: DEMO_COORDS.lng,
  locationLabel: DEMO_COORDS.label,
  usingDemoGps: false,
  customLocationSet: false,
  conscious: "Unsure",
  bleeding: "No",
  helmetOrTrapped: "Helmet On",
  hazards: new Set(),
  lastHandoverText: ""
};

function t(key, langOverride) {
  const activeLang = langOverride || state.lang;
  return (TRANSLATIONS[activeLang] && TRANSLATIONS[activeLang][key]) || TRANSLATIONS["en-IN"][key] || key;
}

function applyLanguageUI() {
  document.getElementById("uiSubtitle").textContent = t("subtitle");
  document.getElementById("toggleCustomLocBtn").textContent = t("changeLoc");
  document.getElementById("lblLocation").textContent = t("lblLocation");
  document.getElementById("placeSearchInput").placeholder = t("placePlaceholder");
  document.getElementById("searchPlaceBtn").textContent = t("setAddress");
  document.getElementById("retryAutoGpsBtn").textContent = t("useLiveGps");
  document.getElementById("demoPresetBtn").textContent = t("useDemoGps");

  document.getElementById("q1Title").textContent = t("q1Title");
  document.getElementById("q2Title").textContent = t("q2Title");
  document.getElementById("q3Title").textContent = t("q3Title");
  document.getElementById("lblHazards").textContent = t("lblHazards");
  document.getElementById("lblNote").textContent = t("lblNote");
  document.getElementById("voiceNoteInput").placeholder = t("notePlaceholder");
  document.getElementById("routeBtn").textContent = t("submitBtn");

  document.getElementById("lblAudio").textContent = t("lblAudio");
  document.getElementById("speakAgainBtn").textContent = t("replayVoice");
  document.getElementById("lblErCard").textContent = t("lblErCard");
  document.getElementById("lblDist").textContent = t("lblDist");
  document.getElementById("lblEta").textContent = t("lblEta");
  document.getElementById("lblTier").textContent = t("lblTier");
  document.getElementById("lblAlert").textContent = t("lblAlert");
  document.getElementById("callHospitalLink").textContent = t("callEr");
  document.getElementById("copyCardBtn").textContent = t("shareCard");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  if (!document.getElementById("voiceGuidanceBox").classList.contains("hidden")) {
    const instruction = computeLifeSafetyInstruction();
    document.getElementById("guidanceText").textContent = instruction.text;
  }
}

async function reverseGeocodeName(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.address) {
      const area = data.address.suburb || data.address.neighbourhood || data.address.road || data.address.town || data.address.city || "";
      const city = data.address.city || data.address.state_district || data.address.state || "";
      if (area && city && area !== city) return `${area}, ${city}`;
      if (area || city) return area || city;
    }
  } catch (e) {
    // Fallback if offline
  }
  return `Detected Area (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
}

function initAutoGPS() {
  state.customLocationSet = false;
  state.usingDemoGps = false;
  document.getElementById("gpsText").textContent = t("detectingGps");
  const badge = document.getElementById("gpsBadge");
  badge.textContent = "LOCATING...";
  badge.className = "badge badge-wait";

  if (!navigator.geolocation) {
    applyDemoCoordinates();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      if (state.customLocationSet) return;
      state.lat = Number(pos.coords.latitude.toFixed(5));
      state.lng = Number(pos.coords.longitude.toFixed(5));
      state.usingDemoGps = false;

      const readablePlace = await reverseGeocodeName(state.lat, state.lng);
      state.locationLabel = readablePlace;
      document.getElementById("gpsText").textContent = readablePlace;
      badge.textContent = "AUTO GPS";
      badge.className = "badge badge-ok";
    },
    () => {
      if (!state.customLocationSet) {
        applyDemoCoordinates();
      }
    },
    { enableHighAccuracy: true, timeout: 6000 }
  );
}

function applyDemoCoordinates() {
  state.usingDemoGps = true;
  state.customLocationSet = false;
  state.lat = DEMO_COORDS.lat;
  state.lng = DEMO_COORDS.lng;
  state.locationLabel = DEMO_COORDS.label;
  document.getElementById("gpsText").textContent = DEMO_COORDS.label;
  const badge = document.getElementById("gpsBadge");
  badge.textContent = "DEMO GPS";
  badge.className = "badge badge-ok";
}

async function searchIndianAddress() {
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
      const shortName = place.display_name.split(",").slice(0, 3).join(",");
      state.usingDemoGps = false;
      state.customLocationSet = true;
      state.lat = Number(parseFloat(place.lat).toFixed(5));
      state.lng = Number(parseFloat(place.lon).toFixed(5));
      state.locationLabel = shortName;

      document.getElementById("gpsText").textContent = shortName;
      const badge = document.getElementById("gpsBadge");
      badge.textContent = "ADDRESS SET";
      badge.className = "badge badge-ok";
      document.getElementById("customLocPanel").classList.add("hidden");
    } else {
      alert("Address not found. Please include the area or city name (e.g., Vidyaranyapura, Bengaluru).");
    }
  } catch (e) {
    alert("Could not search address while offline. Click 'Use NH-44 Bengaluru Demo' for offline testing.");
  } finally {
    btn.textContent = t("setAddress");
  }
}

// 2. Multilingual First-Aid Guidance with Smart Voice-Pack Fallback
function computeLifeSafetyInstruction(langOverride) {
  if (state.hazards.has("Vehicle Fire / Fuel Leak")) {
    return { danger: true, key: "guideFire", text: t("guideFire", langOverride) };
  }
  if (state.conscious === "No") {
    return { danger: true, key: "guideUnconscious", text: t("guideUnconscious", langOverride) };
  }
  if (state.bleeding === "Yes") {
    return { danger: true, key: "guideBleeding", text: t("guideBleeding", langOverride) };
  }
  if (state.helmetOrTrapped === "Helmet On") {
    return { danger: false, key: "guideHelmet", text: t("guideHelmet", langOverride) };
  }
  if (state.helmetOrTrapped === "Trapped") {
    return { danger: true, key: "guideTrapped", text: t("guideTrapped", langOverride) };
  }
  return { danger: false, key: "guideGeneral", text: t("guideGeneral", langOverride) };
}

function showAndSpeakGuidance() {
  const instruction = computeLifeSafetyInstruction();
  const box = document.getElementById("voiceGuidanceBox");
  const textEl = document.getElementById("guidanceText");
  const labelEl = document.getElementById("lblAudio");

  box.classList.remove("hidden");
  textEl.textContent = instruction.text;
  box.classList.toggle("danger", instruction.danger);

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const targetPrefix = state.lang.split("-")[0].toLowerCase();
    const nativeVoice = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));

    const utterance = new SpeechSynthesisUtterance();
    utterance.rate = 0.96;

    if (nativeVoice) {
      // Native regional voice is installed on this device!
      utterance.voice = nativeVoice;
      utterance.lang = state.lang;
      utterance.text = instruction.text;
      labelEl.textContent = t("lblAudio");
    } else {
      // Device lacks regional voice pack (common on Windows for kn/ta/te):
      // Keep regional script on screen, but speak clear English/Hindi audio so it is NEVER silent!
      const fallbackVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith("en-in")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("hi"));

      if (fallbackVoice) utterance.voice = fallbackVoice;
      utterance.lang = fallbackVoice && fallbackVoice.lang.toLowerCase().startsWith("hi") ? "hi-IN" : "en-IN";
      utterance.text = t(instruction.key, utterance.lang);
      labelEl.textContent = `${t("lblAudio")} (Audio Fallback: ${utterance.lang})`;
    }

    window.speechSynthesis.speak(utterance);
  }
}

function setupControls() {
  document.getElementById("langSelect").addEventListener("change", (e) => {
    state.lang = e.target.value;
    applyLanguageUI();
  });

  document.querySelectorAll("[data-group]").forEach((groupEl) => {
    const groupName = groupEl.getAttribute("data-group");
    groupEl.querySelectorAll(".tap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        groupEl.querySelectorAll(".tap-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state[groupName] = btn.getAttribute("data-value");
      });
    });
  });

  document.querySelectorAll(".chip-btn[data-hazard]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const hazard = chip.getAttribute("data-hazard");
      if (state.hazards.has(hazard)) {
        state.hazards.delete(hazard);
        chip.classList.remove("active");
      } else {
        state.hazards.add(hazard);
        chip.classList.add("active");
      }
    });
  });

  document.getElementById("toggleCustomLocBtn").addEventListener("click", () => {
    document.getElementById("customLocPanel").classList.toggle("hidden");
  });
  document.getElementById("searchPlaceBtn").addEventListener("click", searchIndianAddress);
  document.getElementById("retryAutoGpsBtn").addEventListener("click", () => {
    document.getElementById("customLocPanel").classList.add("hidden");
    initAutoGPS();
  });
  document.getElementById("demoPresetBtn").addEventListener("click", () => {
    applyDemoCoordinates();
    document.getElementById("customLocPanel").classList.add("hidden");
  });

  document.getElementById("routeBtn").addEventListener("click", submitTriage);
  document.getElementById("speakAgainBtn").addEventListener("click", showAndSpeakGuidance);
  document.getElementById("copyCardBtn").addEventListener("click", shareHandoverCard);

  const micBtn = document.getElementById("micBtn");
  const input = document.getElementById("voiceNoteInput");
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    micBtn.style.display = "none";
  } else {
    const recognition = new SpeechRec();
    micBtn.addEventListener("click", () => {
      recognition.lang = state.lang;
      micBtn.classList.add("listening");
      micBtn.textContent = "...";
      recognition.start();
    });
    recognition.onresult = (e) => { input.value = e.results[0][0].transcript; };
    recognition.onend = () => { micBtn.classList.remove("listening"); micBtn.textContent = "Mic"; };
  }
}

async function submitTriage() {
  showAndSpeakGuidance();

  const routeBtn = document.getElementById("routeBtn");
  routeBtn.textContent = t("searchingBtn");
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
    routeBtn.textContent = t("submitBtn");
    routeBtn.disabled = false;
  }
}

function buildClientFallbackResponse(payload) {
  const hasFire = payload.hazards.includes("Vehicle Fire / Fuel Leak");
  const isCritical = payload.conscious !== "Yes" || payload.bleeding === "Yes" || payload.helmetOrTrapped !== "Neither" || hasFire;
  return {
    severity: isCritical ? "CRITICAL" : "MODERATE",
    erAlert: hasFire ? "Prep Burn/Airway Bay & Trauma CT immediately." : "Prep Trauma Bay: C-spine immobilization, CT scan & hemorrhage kit.",
    engineSource: "Offline Edge Fallback (Start HospitalMatcher.java for Live Engine)",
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
    `Location: ${state.locationLabel} (${state.lat}, ${state.lng})
` +
    `Destination: ${hosp.name} (${hosp.distanceKm} km, ETA ${hosp.etaMinutes}m)
` +
    `Vitals: Conscious=${state.conscious}, Bleeding=${state.bleeding}, Status=${state.helmetOrTrapped}
` +
    `ER Alert: ${data.erAlert}`;

  document.getElementById("voiceGuidanceBox").scrollIntoView({ behavior: "smooth" });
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
    btn.textContent = t("copiedCard");
    setTimeout(() => { btn.textContent = t("shareCard"); }, 2200);
  } catch (e) {
    btn.textContent = t("copiedCard");
  }
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
initAutoGPS();
setupControls();
applyLanguageUI();
