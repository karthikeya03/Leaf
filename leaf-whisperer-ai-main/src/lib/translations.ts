export type Language = "english" | "telugu" | "hindi" | "tamil" | "kannada";

export interface Translations {
  // Header & Title
  appTitle: string;
  appSubtitle: string;
  poweredBy: string;

  // Intro
  introText: string;

  // Language Selector
  responseLanguage: string;
  selectLanguage: string;

  // Image Upload
  uploadTitle: string;
  uploadSubtitle: string;
  dragDropText: string;
  orClickBrowse: string;
  maxFileSize: string;
  uploadedLeafAlt: string;

  // Analysis Button
  analyzeButton: string;
  analyzing: string;

  // Analysis Results
  analysisResults: string;
  download: string;
  leafDetected: string;
  yes: string;
  no: string;
  observedFeatures: string;
  possibleCondition: string;
  
  // Empty State
  uploadToSeeResults: string;

  // Disclaimer
  educationalPrototype: string;
  disclaimerText: string;

  // Footer
  prototypeNotice: string;
  footerDisclaimer: string;

  // Download Report
  reportTitle: string;
  reportGenerated: string;
  reportLanguage: string;
  reportDisclaimer: string;

  // Sample Images
  sampleImagesTitle: string;
}

export const translations: Record<Language, Translations> = {
  english: {
    appTitle: "AI Crop Analysis Assistant",
    appSubtitle: "Educational Demonstration",
    poweredBy: "Powered by AI",

    introText: "Upload a plant leaf image to receive AI-powered visual analysis. Select your preferred language for the response.",

    responseLanguage: "Response Language",
    selectLanguage: "Select language",

    uploadTitle: "Upload Image",
    uploadSubtitle: "Upload a clear photo of a plant leaf for analysis",
    dragDropText: "Drag & drop your leaf image here",
    orClickBrowse: "or click to browse (JPG, PNG, WEBP)",
    maxFileSize: "Maximum file size: 10MB",
    uploadedLeafAlt: "Uploaded leaf",

    analyzeButton: "Analyze Leaf",
    analyzing: "Analyzing...",

    analysisResults: "Analysis Results",
    download: "Download",
    leafDetected: "Leaf Detected",
    yes: "Yes",
    no: "No",
    observedFeatures: "Observed Features:",
    possibleCondition: "Possible Condition:",

    uploadToSeeResults: 'Upload an image and click "Analyze" to see results',

    educationalPrototype: "Educational Prototype:",
    disclaimerText: "This analysis is for demonstration purposes only and should not be used for actual diagnosis. Consult qualified experts for real assessments.",

    prototypeNotice: "Prototype Notice:",
    footerDisclaimer: "This is an educational demonstration only. Do not use for actual medical or agricultural diagnosis. Always consult qualified experts for real plant health assessments.",

    reportTitle: "AI Crop Analysis Report",
    reportGenerated: "Generated",
    reportLanguage: "Language",
    reportDisclaimer: "DISCLAIMER: This is an educational prototype only. This analysis is for demonstration purposes and should NOT be used for actual medical or agricultural diagnosis. Always consult with qualified agricultural experts for real plant health assessments.",
  },

  telugu: {
    appTitle: "AI పంట విశ్లేషణ సహాయకం",
    appSubtitle: "విద్యా ప్రదర్శన",
    poweredBy: "AI ద్వారా శక్తివంతం",

    introText: "AI-ఆధారిత దృశ్య విశ్లేషణను పొందడానికి మొక్క ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి. ప్రతిస్పందన కోసం మీ ఇష్టమైన భాషను ఎంచుకోండి.",

    responseLanguage: "ప్రతిస్పందన భాష",
    selectLanguage: "భాషను ఎంచుకోండి",

    uploadTitle: "చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadSubtitle: "విశ్లేషణ కోసం మొక్క ఆకు యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి",
    dragDropText: "మీ ఆకు చిత్రాన్ని ఇక్కడ డ్రాగ్ & డ్రాప్ చేయండి",
    orClickBrowse: "లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి (JPG, PNG, WEBP)",
    maxFileSize: "గరిష్ట ఫైల్ పరిమాణం: 10MB",
    uploadedLeafAlt: "అప్‌లోడ్ చేసిన ఆకు",

    analyzeButton: "ఆకును విశ్లేషించండి",
    analyzing: "విశ్లేషిస్తోంది...",

    analysisResults: "విశ్లేషణ ఫలితాలు",
    download: "డౌన్‌లోడ్",
    leafDetected: "ఆకు గుర్తించబడింది",
    yes: "అవును",
    no: "కాదు",
    observedFeatures: "గమనించిన లక్షణాలు:",
    possibleCondition: "సాధ్యమైన పరిస్థితి:",

    uploadToSeeResults: 'ఫలితాలను చూడటానికి చిత్రాన్ని అప్‌లోడ్ చేసి "విశ్లేషించండి" క్లిక్ చేయండి',

    educationalPrototype: "విద్యా నమూనా:",
    disclaimerText: "ఈ విశ్లేషణ ప్రదర్శన ప్రయోజనాల కోసం మాత్రమే మరియు వాస్తవ రోగ నిర్ధారణ కోసం ఉపయోగించకూడదు. నిజమైన అంచనాల కోసం అర్హత కలిగిన నిపుణులను సంప్రదించండి.",

    prototypeNotice: "నమూనా నోటీసు:",
    footerDisclaimer: "ఇది విద్యా ప్రదర్శన మాత్రమే. వాస్తవ వైద్య లేదా వ్యవసాయ రోగ నిర్ధారణ కోసం ఉపయోగించవద్దు. నిజమైన మొక్క ఆరోగ్య అంచనాల కోసం ఎల్లప్పుడూ అర్హత కలిగిన నిపుణులను సంప్రదించండి.",

    reportTitle: "AI పంట విశ్లేషణ నివేదిక",
    reportGenerated: "రూపొందించబడింది",
    reportLanguage: "భాష",
    reportDisclaimer: "హెచ్చరిక: ఇది విద్యా నమూనా మాత్రమే. ఈ విశ్లేషణ ప్రదర్శన ప్రయోజనాల కోసం మరియు వాస్తవ వైద్య లేదా వ్యవసాయ రోగ నిర్ధారణ కోసం ఉపయోగించకూడదు. నిజమైన మొక్క ఆరోగ్య అంచనాల కోసం ఎల్లప్పుడూ అర్హత కలిగిన వ్యవసాయ నిపుణులను సంప్రదించండి.",
  },

  hindi: {
    appTitle: "AI फसल विश्लेषण सहायक",
    appSubtitle: "शैक्षिक प्रदर्शन",
    poweredBy: "AI द्वारा संचालित",

    introText: "AI-संचालित दृश्य विश्लेषण प्राप्त करने के लिए पौधे की पत्ती की छवि अपलोड करें। प्रतिक्रिया के लिए अपनी पसंदीदा भाषा चुनें।",

    responseLanguage: "प्रतिक्रिया भाषा",
    selectLanguage: "भाषा चुनें",

    uploadTitle: "छवि अपलोड करें",
    uploadSubtitle: "विश्लेषण के लिए पौधे की पत्ती की स्पष्ट तस्वीर अपलोड करें",
    dragDropText: "अपनी पत्ती की छवि यहाँ खींचें और छोड़ें",
    orClickBrowse: "या ब्राउज़ करने के लिए क्लिक करें (JPG, PNG, WEBP)",
    maxFileSize: "अधिकतम फ़ाइल आकार: 10MB",
    uploadedLeafAlt: "अपलोड की गई पत्ती",

    analyzeButton: "पत्ती का विश्लेषण करें",
    analyzing: "विश्लेषण कर रहे हैं...",

    analysisResults: "विश्लेषण परिणाम",
    download: "डाउनलोड",
    leafDetected: "पत्ती का पता चला",
    yes: "हाँ",
    no: "नहीं",
    observedFeatures: "देखी गई विशेषताएं:",
    possibleCondition: "संभावित स्थिति:",

    uploadToSeeResults: 'परिणाम देखने के लिए छवि अपलोड करें और "विश्लेषण करें" पर क्लिक करें',

    educationalPrototype: "शैक्षिक प्रोटोटाइप:",
    disclaimerText: "यह विश्लेषण केवल प्रदर्शन उद्देश्यों के लिए है और वास्तविक निदान के लिए उपयोग नहीं किया जाना चाहिए। वास्तविक मूल्यांकन के लिए योग्य विशेषज्ञों से परामर्श करें।",

    prototypeNotice: "प्रोटोटाइप सूचना:",
    footerDisclaimer: "यह केवल एक शैक्षिक प्रदर्शन है। वास्तविक चिकित्सा या कृषि निदान के लिए उपयोग न करें। वास्तविक पौधों के स्वास्थ्य मूल्यांकन के लिए हमेशा योग्य विशेषज्ञों से परामर्श लें।",

    reportTitle: "AI फसल विश्लेषण रिपोर्ट",
    reportGenerated: "उत्पन्न",
    reportLanguage: "भाषा",
    reportDisclaimer: "अस्वीकरण: यह केवल एक शैक्षिक प्रोटोटाइप है। यह विश्लेषण प्रदर्शन उद्देश्यों के लिए है और वास्तविक चिकित्सा या कृषि निदान के लिए उपयोग नहीं किया जाना चाहिए। वास्तविक पौधों के स्वास्थ्य मूल्यांकन के लिए हमेशा योग्य कृषि विशेषज्ञों से परामर्श लें।",
  },

  tamil: {
    appTitle: "AI பயிர் பகுப்பாய்வு உதவியாளர்",
    appSubtitle: "கல்வி ஆர்ப்பாட்டம்",
    poweredBy: "AI மூலம் இயக்கப்படுகிறது",

    introText: "AI-இயக்கப்படும் காட்சி பகுப்பாய்வைப் பெற தாவர இலை படத்தைப் பதிவேற்றவும். பதிலுக்கு உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.",

    responseLanguage: "பதில் மொழி",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",

    uploadTitle: "படத்தைப் பதிவேற்றவும்",
    uploadSubtitle: "பகுப்பாய்விற்காக தாவர இலையின் தெளிவான புகைப்படத்தைப் பதிவேற்றவும்",
    dragDropText: "உங்கள் இலை படத்தை இங்கே இழுத்து விடவும்",
    orClickBrowse: "அல்லது உலாவ கிளிக் செய்க (JPG, PNG, WEBP)",
    maxFileSize: "அதிகபட்ச கோப்பு அளவு: 10MB",
    uploadedLeafAlt: "பதிவேற்றப்பட்ட இலை",

    analyzeButton: "இலையை பகுப்பாய்வு செய்யவும்",
    analyzing: "பகுப்பாய்வு செய்கிறது...",

    analysisResults: "பகுப்பாய்வு முடிவுகள்",
    download: "பதிவிறக்கம்",
    leafDetected: "இலை கண்டறியப்பட்டது",
    yes: "ஆம்",
    no: "இல்லை",
    observedFeatures: "கவனிக்கப்பட்ட அம்சங்கள்:",
    possibleCondition: "சாத்தியமான நிலை:",

    uploadToSeeResults: 'முடிவுகளைக் காண படத்தைப் பதிவேற்றி "பகுப்பாய்வு செய்க" என்பதைக் கிளிக் செய்யவும்',

    educationalPrototype: "கல்வி மாதிரி:",
    disclaimerText: "இந்த பகுப்பாய்வு ஆர்ப்பாட்ட நோக்கங்களுக்காக மட்டுமே மற்றும் உண்மையான நோயறிதலுக்கு பயன்படுத்தப்படக்கூடாது. உண்மையான மதிப்பீடுகளுக்கு தகுதியான நிபுணர்களை அணுகவும்.",

    prototypeNotice: "மாதிரி அறிவிப்பு:",
    footerDisclaimer: "இது ஒரு கல்வி ஆர்ப்பாட்டம் மட்டுமே. உண்மையான மருத்துவ அல்லது விவசாய நோயறிதலுக்கு பயன்படுத்த வேண்டாம். உண்மையான தாவர ஆரோக்கிய மதிப்பீடுகளுக்கு எப்போதும் தகுதியான நிபுணர்களை அணுகவும்.",

    reportTitle: "AI பயிர் பகுப்பாய்வு அறிக்கை",
    reportGenerated: "உருவாக்கப்பட்டது",
    reportLanguage: "மொழி",
    reportDisclaimer: "மறுப்பு: இது ஒரு கல்வி மாதிரி மட்டுமே. இந்த பகுப்பாய்வு ஆர்ப்பாட்ட நோக்கங்களுக்காக மட்டுமே மற்றும் உண்மையான மருத்துவ அல்லது விவசாய நோயறிதலுக்கு பயன்படுத்தப்படக்கூடாது. உண்மையான தாவர ஆரோக்கிய மதிப்பீடுகளுக்கு எப்போதும் தகுதியான விவசாய நிபுணர்களை அணுகவும்.",
  },

  kannada: {
    appTitle: "AI ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ ಸಹಾಯಕ",
    appSubtitle: "ಶೈಕ್ಷಣಿಕ ಪ್ರದರ್ಶನ",
    poweredBy: "AI ನಿಂದ ಚಾಲಿತ",

    introText: "AI-ಚಾಲಿತ ದೃಶ್ಯ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪಡೆಯಲು ಸಸ್ಯ ಎಲೆ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

    responseLanguage: "ಪ್ರತಿಕ್ರಿಯೆ ಭಾಷೆ",
    selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

    uploadTitle: "ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    uploadSubtitle: "ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಸಸ್ಯ ಎಲೆಯ ಸ್ಪಷ್ಟ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    dragDropText: "ನಿಮ್ಮ ಎಲೆ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಎಳೆದು ಬಿಡಿ",
    orClickBrowse: "ಅಥವಾ ಬ್ರೌಸ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ (JPG, PNG, WEBP)",
    maxFileSize: "ಗರಿಷ್ಠ ಫೈಲ್ ಗಾತ್ರ: 10MB",
    uploadedLeafAlt: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಎಲೆ",

    analyzeButton: "ಎಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    analyzing: "ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...",

    analysisResults: "ವಿಶ್ಲೇಷಣೆ ಫಲಿತಾಂಶಗಳು",
    download: "ಡೌನ್‌ಲೋಡ್",
    leafDetected: "ಎಲೆ ಪತ್ತೆಯಾಗಿದೆ",
    yes: "ಹೌದು",
    no: "ಇಲ್ಲ",
    observedFeatures: "ಗಮನಿಸಿದ ವೈಶಿಷ್ಟ್ಯಗಳು:",
    possibleCondition: "ಸಂಭವನೀಯ ಸ್ಥಿತಿ:",

    uploadToSeeResults: 'ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು "ವಿಶ್ಲೇಷಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ',

    educationalPrototype: "ಶೈಕ್ಷಣಿಕ ಮಾದರಿ:",
    disclaimerText: "ಈ ವಿಶ್ಲೇಷಣೆಯು ಪ್ರದರ್ಶನ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರ ಮತ್ತು ನಿಜವಾದ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಬಳಸಬಾರದು. ನಿಜವಾದ ಮೌಲ್ಯಮಾಪನಗಳಿಗಾಗಿ ಅರ್ಹ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",

    prototypeNotice: "ಮಾದರಿ ಸೂಚನೆ:",
    footerDisclaimer: "ಇದು ಶೈಕ್ಷಣಿಕ ಪ್ರದರ್ಶನ ಮಾತ್ರ. ನಿಜವಾದ ವೈದ್ಯಕೀಯ ಅಥವಾ ಕೃಷಿ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಬಳಸಬೇಡಿ. ನಿಜವಾದ ಸಸ್ಯ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನಗಳಿಗಾಗಿ ಯಾವಾಗಲೂ ಅರ್ಹ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",

    reportTitle: "AI ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ ವರದಿ",
    reportGenerated: "ರಚಿಸಲಾಗಿದೆ",
    reportLanguage: "ಭಾಷೆ",
    reportDisclaimer: "ನಿರಾಕರಣೆ: ಇದು ಶೈಕ್ಷಣಿಕ ಮಾದರಿ ಮಾತ್ರ. ಈ ವಿಶ್ಲೇಷಣೆಯು ಪ್ರದರ್ಶನ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರ ಮತ್ತು ನಿಜವಾದ ವೈದ್ಯಕೀಯ ಅಥವಾ ಕೃಷಿ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಬಳಸಬಾರದು. ನಿಜವಾದ ಸಸ್ಯ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನಗಳಿಗಾಗಿ ಯಾವಾಗಲೂ ಅರ್ಹ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  },
};

// Helper function to get translations for a specific language
export function getTranslations(language: Language): Translations {
  return translations[language];
}