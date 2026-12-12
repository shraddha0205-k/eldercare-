// SAATHI Multilingual Senior Care Voice Companion
// Authentic dialect support: Kannada, Tulu, Hindi, English
// Culturally accurate Coastal Karnataka (Mangaluru/Udupi) phonetics for Tulu

export const SAATHI_LANGUAGES = [
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', shortName: 'ಕನ್ನಡ', speechCode: 'kn-IN', scriptTag: 'KN' },
  { code: 'tcy', name: 'ತುಳು (Tulu)', shortName: 'ತುಳು', speechCode: 'kn-IN', scriptTag: 'TCY' }, // Tulu uses Kannada script/phonetics
  { code: 'hi', name: 'हिन्दी (Hindi)', shortName: 'हिन्दी', speechCode: 'hi-IN', scriptTag: 'HI' },
  { code: 'en', name: 'English', shortName: 'English', speechCode: 'en-IN', scriptTag: 'EN' },
];

export const SAATHI_KNOWLEDGE_BASE = [
  {
    intent: 'water_request',
    keywords: [
      'water', 'thirsty', 'drink',
      'ನೀರು', 'ಬಾಯಾರಿಕೆ', 'ಕುಡಿಯಲು', 'ತಣ್ಣೀರು', 'ಬಿಸಿ ನೀರು',
      'ನೀರ್', 'ಯೆಂಕ್ ನೀರ್', 'ನೀರ್ ಬೋಡು', 'ಬೋಡು', 'ದಾಹ', 'ದಾಹ ಆಪುಂಡು', 'ತಂಪು ನೀರ್', 'ಪಾನಿ',
      'neer bodu', 'neer', 'yenku neer', 'thanni',
      'पानी', 'प्यास', 'जल'
    ],
    responses: {
      kn: {
        text: 'ಖಂಡಿತ ಅಜ್ಜಾ/ಅಜ್ಜಿ! ನಾನು ಕೇರ್‌ಟೇಕರ್ ರಾಜು ಅವರಿಗೆ ತಿಳಿಸಿದ್ದೇನೆ. ಅವರು ಈಗಲೇ ತಣ್ಣನೆಯ ಶುದ್ಧ ನೀರನ್ನು ನಿಮ್ಮ ಕೋಣೆಗೆ ತರುತ್ತಿದ್ದಾರೆ. ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ.',
        voice: 'ಖಂಡಿತ! ನಾನು ಕೇರ್‌ಟೇಕರ್ ಅವರಿಗೆ ತಿಳಿಸಿದ್ದೇನೆ. ಅವರು ಈಗಲೇ ಶುದ್ಧ ನೀರನ್ನು ತರುತ್ತಿದ್ದಾರೆ. ಆರಾಮವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಿ.',
      },
      tcy: {
        text: 'ಆಂಡ್ ಅಜ್ಜಾ/ಅಜ್ಜಿ! ಯಾನ್ ಕೇರ್‌ಟೇಕರ್ ರಾಜುಗ್ ಪಂತೆ. ಆರ್ ಇತ್ತೆನೇ ನಿಕ್ಲೆನ ಕೋಣೆಗ್ ತಂಪು ಶುದ್ಧ ನೀರ್ ಕೊನೊದು ಕೊರ್ಪೆರ್. ಆರಾಮೊಡು ಕುಲ್ಲೊಲಿ.',
        voice: 'ಆಂಡ್! ಕೇರ್‌ಟೇಕರ್ ರಾಜುಗ್ ಪಂತೆ. ಇತ್ತೆನೇ ನಿಕ್ಲೆಗ್ ಶುದ್ಧ ನೀರ್ ಕೊರ್ಪೆರ್. ಆರಾಮೊಡು ಕುಲ್ಲೊಲಿ.',
      },
      hi: {
        text: 'जी बिल्कुल! मैंने केयरटेकर राजू को सूचित कर दिया है। वह तुरंत आपके कमरे में स्वच्छ ताजा पानी लेकर आ रहे हैं। कृपया आराम से बैठिए।',
        voice: 'जी बिल्कुल! मैंने केयरटेकर को सूचित कर दिया है। वह तुरंत आपके कमरे में पानी लेकर आ रहे हैं।',
      },
      en: {
        text: 'Certainly! I have alerted Caretaker Raju. Fresh drinking water is being brought to your room right away. Please sit comfortably.',
        voice: 'Certainly! Fresh drinking water is being brought to your room right away.',
      },
    },
    action: { type: 'ASSISTANCE_REQUEST', category: 'Drinking Water' },
  },
  {
    intent: 'call_son_relative',
    keywords: [
      'call my son', 'call son', 'family', 'relatives', 'vikram', 'daughter', 'priya',
      'ಮಗನಿಗೆ ಕರೆ', 'ಮಗ', 'ಮಗಳು', 'ಕುಟುಂಬ', 'ಫೋನ್ ಮಾಡಿ', 'ವಿಕ್ರಮ್', 'ವೀಡಿಯೊ ಕರೆ',
      'ಮಗೆ', 'ಮಗಗ್', 'ಮಗಕ್', 'ಲೆಪ್ಪುಲೆ', 'ಮಗಳೆಗ್', 'ಫೋನ್ ಮಲ್ಪುಲೆ', 'ಪಾತೆರೊಡು', 'ಇಲ್ಲ್ದಕ್ಲೆಗ್', 'ಕಾಲ್', 'ವಿಕ್ರಮಗ್',
      'magag phone', 'leppule', 'vikram', 'call vikram',
      'बेटे को फोन', 'फोन करो', 'पुत्र', 'परिवार', 'बेटी'
    ],
    responses: {
      kn: {
        text: 'ನಿಮ್ಮ ಮಗ ವಿಕ್ರಮ್ ಅವರಿಗೆ ನಾನು ವೀಡಿಯೊ ಕರೆ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ. ನೀವು ಇಲ್ಲಿ ಕೆಳಗಿರುವ "ವೀಡಿಯೊ ಕರೆ" ಬಟನ್ ಒತ್ತಿ ಅವರೊಂದಿಗೆ ನೇರವಾಗಿ ಮಾತನಾಡಬಹುದು!',
        voice: 'ನಿಮ್ಮ ಮಗ ವಿಕ್ರಮ್ ಅವರಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ. ವೀಡಿಯೊ ಕರೆ ಬಟನ್ ಒತ್ತಿ ಮಾತನಾಡಬಹುದು.',
      },
      tcy: {
        text: 'ಈರೆನ ಮಗೆ ವಿಕ್ರಮಗ್ ವೀಡಿಯೊ ಕಾಲ್‌ದ ಸಂದೇಶ ಕಡಪುಡುದೆ. ಕೆಳಗ್ ಇಪ್ಪುನ ಪಚ್ಚೆ ವೀಡಿಯೊ ಕಾಲ್ ಬಟನ್ ಒತ್ತ್‌ದ್ ಈರ್ ಆರೆನೊಟ್ಟುಗು ನೇರವಾದ್ ಪಾತೆರೊಲಿ!',
        voice: 'ಈರೆನ ಮಗೆ ವಿಕ್ರಮಗ್ ಸಂದೇಶ ಕಡಪುಡುದೆ. ವೀಡಿಯೊ ಕಾಲ್ ಬಟನ್ ಒತ್ತ್‌ದ್ ಪಾತೆರೊಲಿ.',
      },
      hi: {
        text: 'आपके सुपुत्र विक्रम राव को वीडियो कॉल का संदेश भेजा जा रहा है। आप नीचे दिए गए "वीडियो कॉल" बटन को दबाकर उनसे तुरंत बात कर सकते हैं!',
        voice: 'आपके बेटे विक्रम को संदेश भेजा जा रहा है। वीडियो कॉल बटन दबाकर बात कर सकते हैं।',
      },
      en: {
        text: 'I am initiating contact with your son Vikram Rao. You can tap the "Start Video Call" button below to talk to him right away!',
        voice: 'Initiating contact with your son Vikram. Tap the video call button to talk to him.',
      },
    },
    action: { type: 'OPEN_CALL_PROMPT' },
  },
  {
    intent: 'doctor_appointment',
    keywords: [
      'doctor', 'appointment', 'shenoy', 'clinic', 'hospital', 'medicine', 'dr', 'bp',
      'ವೈದ್ಯ', 'ಡಾಕ್ಟರ್', 'ಅಪಾಯಿಂಟ್ಮೆಂಟ್', 'ಭೇಟಿ', 'ಶೆಣೈ', 'ತಪಾಸಣೆ', 'ಆರೋಗ್ಯ',
      'ದೋಕ್ಟ್ರು', 'ಡಾಕ್ಟ್ರೆಗ್', 'ಮರ್ದ್', 'ಏಪ ಬರ್ಪೆರ್', 'ಆಸ್ಪತ್ರೆ', 'ತೂಯೆರೆ ಬರ್ಪೆರಾ', 'ಬಿಪಿ',
      'doctor eapa barper', 'shenoy barpera',
      'डॉक्टर', 'अपॉइंटमेंट', 'दवाई', 'चेकअप', 'अस्पताल'
    ],
    responses: {
      kn: {
        text: 'ಡಾ. ಅರವಿಂದ ಶೆಣೈ ಅವರು ನಾಳೆ ಬೆಳಿಗ್ಗೆ 10:30 ಕ್ಕೆ ನಿಮ್ಮ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಆರೋಗ್ಯ ತಪಾಸಣೆಗೆ ಬರುತ್ತಾರೆ. ನಿಮ್ಮ ಬಿಪಿ ಸದ್ಯಕ್ಕೆ 128/82 ಇದ್ದು ಸಾಮಾನ್ಯವಾಗಿದೆ.',
        voice: 'ಡಾಕ್ಟರ್ ಅರವಿಂದ ಶೆಣೈ ಅವರು ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಹತ್ತು ಮೂವತ್ತಕ್ಕೆ ತಪಾಸಣೆಗೆ ಬರುತ್ತಾರೆ. ನಿಮ್ಮ ಆರೋಗ್ಯ ಸ್ಥಿರವಾಗಿದೆ.',
      },
      tcy: {
        text: 'ಡಾಕ್ಟರ್ ಅರವಿಂದ ಶೆಣೈ ಎಲ್ಲೆ ಕಾಂಡೆ 10:30 ಗಂಟೆಗ್ ಈರೆನ ಬಿಪಿ ಬೊಕ್ಕ ಸಕ್ಕರೆ ತೂಯೆರೆ ಬರ್ಪೆರ್. ಇತ್ತೆ ಈರೆನ ಆರೋಗ್ಯ ಎಡ್ಡೆನೇ ಉಂಡು, ಬಿಪಿ 128/82 ನಾರ್ಮಲ್ ಉಂಡು.',
        voice: 'ಡಾಕ್ಟರ್ ಅರವಿಂದ ಶೆಣೈ ಎಲ್ಲೆ ಕಾಂಡೆ ಪತ್ತೂವರೆ ಗಂಟೆಗ್ ತಪಾಸಣೆಗ್ ಬರ್ಪೆರ್. ಈರೆನ ಆರೋಗ್ಯ ಎಡ್ಡೆನೇ ಉಂಡು.',
      },
      hi: {
        text: 'डॉ. अरविंद शेणॉय कल सुबह 10:30 बजे आपके नियमित स्वास्थ्य व बीपी चेकअप के लिए आ रहे हैं। आपका वर्तमान बीपी 128/82 बिल्कुल सामान्य है।',
        voice: 'डॉक्टर अरविंद शेणॉय कल सुबह साढ़े दस बजे चेकअप के लिए आ रहे हैं। आपका स्वास्थ्य सामान्य है।',
      },
      en: {
        text: 'Dr. Arvind Shenoy is scheduled to visit tomorrow at 10:30 AM for your routine checkup. Your vitals are healthy and stable.',
        voice: 'Doctor Arvind Shenoy is scheduled to visit tomorrow morning at ten thirty AM.',
      },
    },
    action: { type: 'HIGHLIGHT_HEALTH' },
  },
  {
    intent: 'feeling_uncomfortable_emergency',
    keywords: [
      'uncomfortable', 'unwell', 'pain', 'chest', 'dizzy', 'emergency', 'fallen', 'hurt', 'sick', 'help',
      'ಅಸ್ವಸ್ಥ', 'ಹುಷಾರಿಲ್ಲ', 'ನೋವು', 'ತಲೆಸುತ್ತು', 'ಬಿದ್ದೆ', 'ಎದೆನೋವು', 'ಆಸ್ಪತ್ರೆ', 'ಸಂಕಟ',
      'ಬಂಗ', 'ಬಂಗ ಆಪುಂಡು', 'ಉಷಾರ್ ಇಜ್ಜಿ', 'ಹುಷಾರಿಜ್ಜಿ', 'ಬೂರಿದೆ', 'ಬೂರಿಯೆ', 'ಕಿರಿಕಿರಿ', 'ಬೇಜಾರು', 'ನೋವುಂಡು', 'ತರೆ ತಿರ್ಗುಂಡು', 'ಸಹಾಯ ಬೋಡು', 'ಕಾಪಾಡುಲೆ',
      'banga aapundu', 'ushar ijji', 'booriye', 'bene',
      'दर्द', 'तबीयत खराब', 'चक्कर', 'सीने में दर्द', 'अस्वस्थ', 'गिर गया', 'गंभीर'
    ],
    responses: {
      kn: {
        text: 'ದಯವಿಟ್ಟು ಆತಂಕಪಡಬೇಡಿ! ನಾನು ತಕ್ಷಣ ತುರ್ತು SOS ಸಂದೇಶವನ್ನು ಮ್ಯಾನೇಜರ್ ಮತ್ತು ನರ್ಸ್ ಕೋಣೆಗೆ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ. ಕೆಳಗಿನ ಕೆಂಪು SOS ಬಟನ್ ಒತ್ತಿ ವೈದ್ಯಕೀಯ ತಂಡ ತಕ್ಷಣ ಧಾವಿಸುತ್ತದೆ.',
        voice: 'ಆತಂಕಪಡಬೇಡಿ! ತುರ್ತು ವೈದ್ಯಕೀಯ ತಂಡಕ್ಕೆ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ. ಸಹಾಯ ಈಗಲೇ ಬರುತ್ತದೆ.',
      },
      tcy: {
        text: 'ಪೋಡ್ಯೊಡ್ಚಿ! ಯಾನ್ ತಕ್ಷಣ ನರ್ಸ್ ಬೊಕ್ಕ ಮ್ಯಾನೇಜರ್‌ಗ್ ತುರ್ತು ಸಂದೇಶ ಕಡಪುಡುದೆ. ಬಂಗ ಆಪುಂಡು ಅಂಡ ಕೆಂಪು SOS ಬಟನ್ ಒತ್ತುಲೆ, ಮೆಡಿಕಲ್ ಟೀಮ್ ಇತ್ತೆನೇ ಬರ್ಪುಂಡು.',
        voice: 'ಪೋಡ್ಯೊಡ್ಚಿ! ನರ್ಸ್ ಬೊಕ್ಕ ಕೇರ್‌ಟೇಕರ್‌ಗ್ ಸಂದೇಶ ಕಡಪುಡುದೆ. ಸಹಾಯ ಇತ್ತೆನೇ ಬರ್ಪುಂಡು.',
      },
      hi: {
        text: 'घबराइए मत! मैंने तुरंत आपातकालीन सूचना मेडिकल नर्सिंग स्टाफ और एडमिन को भेज दी है। यदि ज्यादा तकलीफ है तो तुरंत लाल SOS बटन दबाएं।',
        voice: 'घबराइए मत! मेडिकल टीम को आपातकालीन सूचना भेज दी गई है। सहायता तुरंत आ रही है।',
      },
      en: {
        text: 'Please stay calm and seated. I am triggering an immediate high-priority alert to the nursing station and administrator right now.',
        voice: 'Please remain calm. Medical assistance has been alerted and is on their way.',
      },
    },
    action: { type: 'TRIGGER_SOS_MODAL' },
  },
  {
    intent: 'activities_schedule',
    keywords: [
      'activity', 'activities', 'today', 'happening', 'program', 'event', 'bhajan', 'garden', 'walk',
      'ಕಾರ್ಯಕ್ರಮ', 'ಇಂದು', 'ಏನಿದೆ', 'ಚಟುವಟಿಕೆ', 'ಭಜನೆ', 'ತೋಟ', 'ಯಜ್ಞ',
      'ದಾದ ಉಂಡು', 'ಇನಿ', 'ಕಾರ್ಯಕ್ರಮೊ', 'ತೂಯೆರೆ', 'ಭಜನೆ', 'ತೋಟೊಗು', 'ಕಾರ್ಯಕ್ರಮೊಲು',
      'ini dada undu', 'thotogu', 'karyakrama',
      'कार्यक्रम', 'आज', 'गतिविधियां', 'भजन', 'मनोरंजन'
    ],
    responses: {
      kn: {
        text: 'ಇಂದು ಮಧ್ಯಾಹ್ನ 4:30 ಕ್ಕೆ ಗಾರ್ಡನ್‌ನಲ್ಲಿ ಭಜನೆ ಮತ್ತು ಸಂಜೆ 6:30 ಕ್ಕೆ ದೀಪಾವಳಿ ತಯಾರಿ ಕಾರ್ಯಕ್ರಮವಿದೆ. ನಿಮ್ಮೊಂದಿಗೆ ಪೇಪರ್ ಓದಲು ಸ್ವಯಂಸೇವಕಿ ಸ್ನೇಹಾ ಹೆಗಡೆ ಬೆಳಿಗ್ಗೆ 10:30 ಕ್ಕೆ ಬರಲಿದ್ದಾರೆ.',
        voice: 'ಇಂದು ಸಂಜೆ ಗಾರ್ಡನ್‌ನಲ್ಲಿ ಭಜನೆ ಕಾರ್ಯಕ್ರಮವಿದೆ. ಸ್ವಯಂಸೇವಕಿ ಸ್ನೇಹಾ ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಲಿದ್ದಾರೆ.',
      },
      tcy: {
        text: 'ಇನಿ ಬಯ್ಯಗ್ 4:30 ಕ್ಕ್ ಪೂತ ತೋಟೊಡು ಭಜನೆ ಬೊಕ್ಕ ಚಾ ಕೂಟ ಉಂಡು. ಕಾಂಡೆ 10:30 ಕ್ಕ್ ಸ್ವಯಂಸೇವಕಿ ಸ್ನೇಹಾ ಹೆಗಡೆ ಈರೆನೊಟ್ಟುಗು ಪೇಪರ್ ಓದ್ಯೆರೆ ಬರ್ಪೆರ್.',
        voice: 'ಇನಿ ಬಯ್ಯಗ್ ತೋಟೊಡು ಭಜನೆ ಉಂಡು. ಸ್ವಯಂಸೇವಕಿ ಸ್ನೇಹಾ ಈರೆನ್ ತೂಯೆರೆ ಬರ್ಪೆರ್.',
      },
      hi: {
        text: 'आज शाम 4:30 बजे बगीचे में भजन व चाय सभा है। सुबह 10:30 बजे स्वयंसेविका स्नेहा हेगड़े आपके साथ अखबार और कहानियों का पठन करने आएंगी।',
        voice: 'आज शाम बगीचे में भजन सभा है। स्वयंसेविका स्नेहा आपके साथ पठन करने आएंगी।',
      },
      en: {
        text: 'Today at 4:30 PM we have evening Bhajans in the central garden. Volunteer Sneha Hegde is scheduled to visit at 10:30 AM for newspaper reading and conversation.',
        voice: 'Today at four thirty PM we have garden bhajans, and volunteer Sneha is visiting at ten thirty AM.',
      },
    },
    action: { type: 'HIGHLIGHT_SCHEDULE' },
  },
  {
    intent: 'meal_timings',
    keywords: [
      'food', 'meal', 'lunch', 'dinner', 'breakfast', 'tea', 'menu', 'eat',
      'ಊಟ', 'ತಿಂಡಿ', 'ಮಧ್ಯಾಹ್ನದ ಊಟ', 'ರಾತ್ರಿ ಊಟ', 'ಕಾಫಿ', 'ಮೆನು',
      'ವನಸ್', 'ತೆನಸ್', 'ನುಪ್ಪು', 'ಕುಚಲಕ್ಕಿ', 'ಚಾ', 'ಬಯ್ಯದ', 'ಕಾಂಡೆದ', 'ತಿಂಡಿ', 'ಏಪ ವನಸ್',
      'vanas', 'nuppu', 'kuchalakkki', 'cha',
      'खाना', 'भोजन', 'दोपहर का खाना', 'रात का खाना', 'नाश्ता', 'चाय'
    ],
    responses: {
      kn: {
        text: 'ಇಂದಿನ ಮಧ್ಯಾಹ್ನದ ಊಟ ಮಧ್ಯಾಹ್ನ 1:00 ಕ್ಕೆ: ಕೆಂಪಕ್ಕಿ ಊಟ, ಬೀಟ್‌ರೂಟ್ ಪಲ್ಯ, ಬೇಳೆ ಸಾರು ಮತ್ತು ಗಟ್ಟಿ ಮೊಸರು. ಸಂಜೆ 4:30 ಕ್ಕೆ ರಾಗಿ ಮಾಲ್ಟ್ ಇರುತ್ತದೆ.',
        voice: 'ಇಂದಿನ ಮಧ್ಯಾಹ್ನದ ಊಟ ಒಂದು ಗಂಟೆಗೆ ಸಿದ್ಧವಾಗುತ್ತದೆ: ಅನ್ನ, ಪಲ್ಯ, ಸಾಂಬಾರ್ ಮತ್ತು ಮೊಸರು.',
      },
      tcy: {
        text: 'ಇನಿತ ಮಧ್ಯಾಹ್ನದ ವನಸ್ ಒಂಜಿ ಗಂಟೆಗ್: ಕುಚಲಕ್ಕಿ ನುಪ್ಪು, ತರಕಾರಿ ಪಲ್ಯ, ತೊವ್ವೆ ಸಾರ್ ಬೊಕ್ಕ ಗಟ್ಟಿ ತೈರ್. ಬಯ್ಯಗ್ 4:30 ಕ್ಕ್ ಬೆಚ್ಚ ರಾಗಿ ಅಂಬಿಲಿ ತಿಕ್ಕುಂಡು.',
        voice: 'ಇನಿತ ಮಧ್ಯಾಹ್ನದ ವನಸ್ ಒಂಜಿ ಗಂಟೆಗ್: ಕುಚಲಕ್ಕಿ ನುಪ್ಪು, ಪಲ್ಯ, ಸಾರ್ ಬೊಕ್ಕ ತೈರ್.',
      },
      hi: {
        text: 'आज दोपहर का भोजन 1:00 बजे परोसा जाएगा: पौष्टिक लाल चावल, चुकंदर सब्जी, दाल रसम और ताज़ा दही। शाम को 4:30 बजे रागी माल्ट मिलेगा।',
        voice: 'आज दोपहर का भोजन एक बजे परोसा जाएगा: पौष्टिक चावल, सब्जी, दाल और दही।',
      },
      en: {
        text: 'Today\'s lunch is at 1:00 PM: Steamed red rice, beetroot stir-fry, traditional dal rasam, and fresh curd. Evening snack: Warm Ragi malt at 4:30 PM.',
        voice: 'Today\'s lunch is served at one PM with fresh wholesome meals.',
      },
    },
    action: { type: 'HIGHLIGHT_MEALS' },
  },
  {
    intent: 'medication_reminder',
    keywords: [
      'medicine', 'tablet', 'pill', 'dose', 'insulin',
      'ಮಾತ್ರೆ', 'ಔಷಧಿ', 'ಗುಳಿಗೆ', 'ಮೆಡಿಸಿನ್',
      'ಮರ್ದ್', 'ಗುಳಿಗೆಲು', 'ಮಾತ್ರೆಲು', 'ಮರ್ದ್ ಏಪ',
      'marde', 'guligelu',
      'दवा', 'गोली', 'दवाई'
    ],
    responses: {
      kn: {
        text: 'ನಿಮ್ಮ ಬೆಳಗಿನ ರಕ್ತದೊತ್ತಡದ ಆಮ್ಲೋಡಿಪಿನ್ ಮಾತ್ರೆ ಈಗಾಗಲೇ ಮುಗಿದಿದೆ. ಮುಂದಿನ ಮೆಟ್‌ಫಾರ್ಮಿನ್ ಮಾತ್ರೆ ಮಧ್ಯಾಹ್ನ 1:00 ಗಂಟೆಯ ಊಟದ ನಂತರ ತೆಗೆದುಕೊಳ್ಳಬೇಕು.',
        voice: 'ನಿಮ್ಮ ಮುಂದಿನ ಮಾತ್ರೆ ಮಧ್ಯಾಹ್ನದ ಊಟದ ನಂತರ ತೆಗೆದುಕೊಳ್ಳಬೇಕು.',
      },
      tcy: {
        text: 'ಕಾಂಡೆದ ಬಿಪಿ ಗುಳಿಗೆ ಆತ್ಂಡ್. ಬೊಕ್ಕದ ಶುಗರ್ ಮರ್ದ್ ಮಧ್ಯಾಹ್ನ ವನಸ್ ಆಯಿ ಬೊಕ್ಕ ದೆತೊನೊಡು. ನರ್ಸ್ ಅಂಜನಾ ಕೊರ್ಪೆರ್.',
        voice: 'ಕಾಂಡೆದ ಗುಳಿಗೆ ಆತ್ಂಡ್. ಬೊಕ್ಕದ ಮರ್ದ್ ಮಧ್ಯಾಹ್ನದ ವನಸ್ ಆಯಿ ಬೊಕ್ಕ ದೆತೊನೊಡು.',
      },
      hi: {
        text: 'आपकी सुबह की ब्लड प्रेशर की दवा ली जा चुकी है। अगली दवा दोपहर 1:00 बजे के भोजन के तुरंत बाद नर्स द्वारा दी जाएगी।',
        voice: 'आपकी अगली दवा दोपहर के भोजन के बाद दी जाएगी।',
      },
      en: {
        text: 'Your morning BP medicine was taken at 8:00 AM. Your next dose is Metformin 500mg, scheduled with lunch at 1:00 PM.',
        voice: 'Your next medicine is scheduled after lunch at one PM.',
      },
    },
    action: { type: 'HIGHLIGHT_MEDS' },
  },
  {
    intent: 'tea_coffee_beverage',
    keywords: [
      'tea', 'coffee', 'kashaya', 'milk', 'beverage',
      'ಚಹಾ', 'ಕಾಫಿ', 'ಕಷಾಯ', 'ಹಾಲು', 'ಬಿಸಿ ನೀರು',
      'ಚಾ', 'ಕಾಪಿ', 'ಕಸಾಯ', 'ಪೇರ್', 'ಬೆಚ್ಚ ಚಾ', 'ಬಿಸಿ ಚಾ', 'ಕಾಫಿ ಬೋಡು', 'ಚಾ ಕೊರ್ಲೆ',
      'cha', 'kaapi', 'cha bodu',
      'चाय', 'कॉफी', 'दूध'
    ],
    responses: {
      kn: {
        text: 'ಖಂಡಿತ! ಕೇರ್‌ಟೇಕರ್ ರಮೇಶ್ ಅವರಿಗೆ ತಿಳಿಸಿದ್ದೇನೆ. 5 ನಿಮಿಷಗಳಲ್ಲಿ ಬಿಸಿ ಶುಂಠಿ ಚಹಾ/ಕಾಫಿ ನಿಮ್ಮ ಕೋಣೆಗೆ ತರುತ್ತಾರೆ.',
        voice: 'ಖಂಡಿತ! ಐದು ನಿಮಿಷಗಳಲ್ಲಿ ಬಿಸಿ ಚಹಾ ನಿಮ್ಮ ಕೋಣೆಗೆ ತರುತ್ತಾರೆ.',
      },
      tcy: {
        text: 'ಆಂಡ್! ಕೇರ್‌ಟೇಕರ್ ರಮೇಶ್‌ಗ್ ಬಿಸಿ ಚಾ/ಕಾಪಿ ಕೊನೊದು ಕೊರ್ಯೆರೆ ಪಂತೆ. 5 ನಿಮಿಷೊಡು ಕೊನೊದು ಕೊರ್ಪೆರ್.',
        voice: 'ಆಂಡ್! ಐನ್ ನಿಮಿಷೊಡು ಈರೆಗ್ ಬಿಸಿ ಚಾ ಕೊನೊದು ಕೊರ್ಪೆರ್.',
      },
      hi: {
        text: 'जी बिल्कुल! केयरटेकर को कह दिया है, 5 मिनट में गर्मागर्म चाय आपके कमरे में पहुंच जाएगी।',
        voice: 'जी बिल्कुल! पांच मिनट में आपके लिए गर्म चाय आ रही है।',
      },
      en: {
        text: 'Certainly! I have requested hot tea/coffee from the pantry. It will be served to your room in 5 minutes.',
        voice: 'Hot tea will be served to your room in five minutes.',
      },
    },
    action: { type: 'ASSISTANCE_REQUEST', category: 'Hot Tea / Coffee' },
  },
  {
    intent: 'bhajan_yakshagana_music',
    keywords: [
      'yakshagana', 'bhajan', 'song', 'music', 'story', 'play ', 'melody', 'flute', 'kirtan', 'classical', 'tune',
      'ಹಾಡು', 'ಯಕ್ಷಗಾನ', 'ಭಜನೆ', 'ಕಥೆ', 'ದೇವರ ನಾಮ', 'ಹಾಕು',
      'ಯಕ್ಷಗಾನೊ', 'ಪದ', 'ಕತೆ', 'ಗಾನ', 'ಕೇಣೊಡು', 'ಯಕ್ಷಗಾನ ಪದ',
      'yakshagana', 'bhajan', 'pada',
      'भजन', 'गाना', 'संगीत', 'कहानी', 'सुनाओ', 'बजाओ'
    ],
    responses: {
      kn: {
        text: 'ಖಂಡಿತ! ನಿಮಗಾಗಿ ಸುಮಧುರ ಪುರಂದರದಾಸರ ಕೀರ್ತನೆಗಳು ಮತ್ತು ಶಾಂತಿದಾಯಕ ಭಜನೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇನೆ. ಮನಸ್ಸಿಗೆ ಆನಂದವಾಗಲಿ.',
        voice: 'ನಿಮಗಾಗಿ ಸುಶ್ರಾವ್ಯ ಭಕ್ತಿಗೀತೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇನೆ.',
      },
      tcy: {
        text: 'ಖಂಡಿತ! ಈರೆಗೋಸ್ಕರ ಪವಿತ್ರ ಶ್ರೀ ಕಟೀಲು ದುರ್ಗಾಪರಮೇಶ್ವರಿ ದೇವಿ ಯಕ್ಷಗಾನ ಬೊಕ್ಕ ಪುರಂದರದಾಸರ ಭಕ್ತಿಗೀತೆಲೆನ್ ಪ್ಲೇ ಮಲ್ಪೆರೆ ರೆಡಿ ಉಂಡು. ಮನಸ್ಸ್‌ಗ್ ಸಂತೋಷ ಆಪುಂಡು.',
        voice: 'ಖಂಡಿತ! ಈರೆಗೋಸ್ಕರ ಯಕ್ಷಗಾನ ಬೊಕ್ಕ ಭಕ್ತಿಗೀತೆಲೆನ್ ಪ್ಲೇ ಮಲ್ಪೆರೆ ರೆಡಿ ಉಂಡು.',
      },
      hi: {
        text: 'जी हाँ! आपके लिए मधुर भजन और शास्त्रीय संगीत शुरू कर रहे हैं। आनंद लीजिए।',
        voice: 'आपके लिए मधुर भजन शुरू कर रहे हैं।',
      },
      en: {
        text: 'Delighted to play traditional devotional songs and peaceful Yakshagana audio for you.',
        voice: 'Playing peaceful devotional music for you now.',
      },
    },
    action: { type: 'PLAY_MUSIC' },
  },
  {
    intent: 'stop_music',
    keywords: [
      'stop music', 'stop song', 'stop playing', 'pause music', 'pause song', 'turn off music', 'quiet music',
      'ಹಾಡು ನಿಲ್ಲಿಸು', 'ಸಂಗೀತ ನಿಲ್ಲಿಸು', 'ಹಾಡು ಸಾಕು', 'ಪದ ಉಂತಾಲೆ',
      'गाना बंद', 'संगीत बंद', 'गाना रोको'
    ],
    responses: {
      kn: {
        text: 'ಖಂಡಿತ! ಸಂಗೀತವನ್ನು ನಿಲ್ಲಿಸಿದ್ದೇನೆ. ನಿಮಗೆ ಬೇರೇನಾದರೂ ಸಹಾಯ ಬೇಕಿದ್ದರೆ ಕೇಳಿ.',
        voice: 'ಸಂಗೀತವನ್ನು ನಿಲ್ಲಿಸಿದ್ದೇನೆ.',
      },
      tcy: {
        text: 'ಆಂಡ್ ಅಜ್ಜಾ/ಅಜ್ಜಿ! ಪದೊನು ಉಂತಾದೆ. ಬೇತೆ ದಾದಾಂಡಲಾ ಬೋಡಾಂಡ ಪನ್ಲೆ.',
        voice: 'ಪದೊನು ಉಂತಾದೆ.',
      },
      hi: {
        text: 'जी ठीक है, मैंने गाना बंद कर दिया है। कोई और मदद चाहिए तो बताइए।',
        voice: 'मैंने गाना बंद कर दिया है।',
      },
      en: {
        text: 'Music stopped. Let me know whenever you would like to hear a song again.',
        voice: 'Music stopped.',
      },
    },
    action: { type: 'STOP_MUSIC' },
  },
  {
    intent: 'companionship_greetings',
    keywords: [
      'hello', 'hi', 'saathi', 'namaste', 'namaskara', 'good morning', 'how are you', 'bored', 'lonely',
      'ನಮಸ್ಕಾರ', 'ಸಾಥಿ', 'ಹೇಗಿದ್ದೀರಾ', 'ಶುಭೋದಯ', 'ಬೇಜಾರಾಗಿದೆ',
      'ಸೊಲ್ಮೆಲು', 'ಎಂಚ ಉಲ್ಲರ್', 'ಎಂಚ ಉಲ್ಲ', 'ಸಾತಿ', 'ಖುಷಿ', 'ನಮಸ್ಕಾರೊ',
      'solmelu', 'encha ullar',
      'नमस्ते', 'प्रणाम', 'साथी', 'कैसे हो', 'सुप्रभात', 'मन नहीं लग रहा'
    ],
    responses: {
      kn: {
        text: 'ನಮಸ್ಕಾರ ಅಜ್ಜಾ/ಅಜ್ಜಿ! ನಾನು ನಿಮ್ಮ ಆತ್ಮೀಯ ಸಾಥಿ. ನೀವು ಆರಾಮವಾಗಿದ್ದೀರಾ? ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
        voice: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಪ್ರೀತಿಯ ಸಾಥಿ. ನೀವು ಹೇಗಿದ್ದೀರಿ? ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
      },
      tcy: {
        text: 'ಸೊಲ್ಮೆಲು ಅಜ್ಜಾ/ಅಜ್ಜಿ! ಯಾನ್ ಈರೆನ ಪ್ರೀತಿಯ ಸಾಥಿ. ಈರ್ ಎಂಚ ಉಲ್ಲರ್? ಈರೆಗ್ ಎಂಚ ಸಹಾಯ ಮಲ್ಪೊಡು? ಆರಾಮೊಡು ಪನ್ಲೆ.',
        voice: 'ಸೊಲ್ಮೆಲು! ಯಾನ್ ಈರೆನ ಸಾಥಿ. ಈರೆಗ್ ಎಂಚ ಸಹಾಯ ಮಲ್ಪೊಡು? ಆರಾಮೊಡು ಪನ್ಲೆ.',
      },
      hi: {
        text: 'सादर नमस्ते! मैं आपका प्यारा साथी हूँ। आपका दिन मंगलमय हो। आज मैं आपकी क्या मदद करूँ?',
        voice: 'सादर नमस्ते! मैं आपका साथी हूँ। आज मैं आपकी क्या मदद करूँ?',
      },
      en: {
        text: 'Warm greetings! I am SAATHI, your senior care companion. How are you feeling right now? How may I help you today?',
        voice: 'Warm greetings! I am SAATHI, your care companion. How can I assist you today?',
      },
    },
    action: { type: 'NONE' },
  },
];

function buildDynamicResponse(intent, lang, resident) {
  if (!resident) return null;
  const doctorName = resident.assignedDoctorName || 'Dr. Arvind Shenoy';
  const bp = resident.vitals?.bp || '128/82 mmHg';
  const familyName = resident.emergencyContact?.name || 'Vikram Rao';
  const familyRel = resident.emergencyContact?.relationship || 'Son';
  const volunteerName = resident.assignedVolunteerName || 'Sneha Hegde';
  const lunchMenu = resident.mealsToday?.lunch || 'Rice, palya, rasam, and curd';
  const snackMenu = resident.mealsToday?.snack || 'Warm tea and light snack';
  const meds = resident.medications || [];
  const nextMed = meds.find((m) => m.status !== 'Taken') || meds[0];
  const takenMed = meds.find((m) => m.status === 'Taken');

  if (intent === 'call_son_relative') {
    const map = {
      kn: {
        text: `ನಿಮ್ಮ ಕುಟುಂಬದ ${familyName} (${familyRel}) ಅವರಿಗೆ ವೀಡಿಯೊ ಕರೆ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ. ಮೇಲಿನ "Family Video Call" ಬಟನ್ ಒತ್ತಿ ನೇರವಾಗಿ ಮಾತನಾಡಬಹುದು.`,
        voice: `${familyName} ಅವರಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ. ವೀಡಿಯೊ ಕರೆ ಬಟನ್ ಒತ್ತಿ ಮಾತನಾಡಬಹುದು.`,
      },
      tcy: {
        text: `ಈರೆನ ${familyName} (${familyRel}) ಆರೆಗ್ ವೀಡಿಯೊ ಕಾಲ್‌ದ ಸಂದೇಶ ಕಡಪುಡುದೆ. ಮೇಲ್ ಇಪ್ಪುನ ವೀಡಿಯೊ ಕಾಲ್ ಬಟನ್ ಒತ್ತ್‌ದ್ ಪಾತೆರೊಲಿ.`,
        voice: `${familyName} ಆರೆಗ್ ಸಂದೇಶ ಕಡಪುಡುದೆ. ವೀಡಿಯೊ ಕಾಲ್ ಬಟನ್ ಒತ್ತ್‌ದ್ ಪಾತೆರೊಲಿ.`,
      },
      hi: {
        text: `आपके परिवार से ${familyName} (${familyRel}) को वीडियो कॉल जोड़ रहा हूँ। आप ऊपर दिए गए "Family Video Call" बटन से बात कर सकते हैं।`,
        voice: `${familyName} को वीडियो कॉल जोड़ रहा हूँ।`,
      },
      en: {
        text: `Connecting video call with ${familyName} (${familyRel}). Opening the call window for ${resident.name}.`,
        voice: `Connecting your video call with ${familyName}.`,
      },
    };
    return map[lang] || map.en;
  }

  if (intent === 'doctor_appointment') {
    const map = {
      kn: {
        text: `${doctorName} ಅವರು ನಾಳೆ ಬೆಳಿಗ್ಗೆ 10:30 ಕ್ಕೆ ತಪಾಸಣೆಗೆ ಬರುತ್ತಾರೆ. ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಬಿಪಿ ${bp} ದಾಖಲಾಗಿದೆ.`,
        voice: `${doctorName} ಅವರು ನಾಳೆ ಬೆಳಿಗ್ಗೆ ಹತ್ತು ಮೂವತ್ತಕ್ಕೆ ತಪಾಸಣೆಗೆ ಬರುತ್ತಾರೆ.`,
      },
      tcy: {
        text: `${doctorName} ಎಲ್ಲೆ ಕಾಂಡೆ 10:30 ಗಂಟೆಗ್ ಈರೆನ ತಪಾಸಣೆಗ್ ಬರ್ಪೆರ್. ಇತ್ತೆ ಈರೆನ ಬಿಪಿ ${bp} ನಾರ್ಮಲ್ ಉಂಡು.`,
        voice: `${doctorName} ಎಲ್ಲೆ ಕಾಂಡೆ ಪತ್ತೂವರೆ ಗಂಟೆಗ್ ಬರ್ಪೆರ್. ಈರೆನ ಆರೋಗ್ಯ ಎಡ್ಡೆ ಉಂಡು.`,
      },
      hi: {
        text: `${doctorName} कल सुबह 10:30 बजे नियमित जांच के लिए आएंगे। आपका वर्तमान बीपी ${bp} दर्ज है।`,
        voice: `${doctorName} कल सुबह साढ़े दस बजे जांच के लिए आएंगे।`,
      },
      en: {
        text: `${doctorName} is scheduled for rounds tomorrow at 10:30 AM. Your latest recorded BP is ${bp}.`,
        voice: `${doctorName} is scheduled tomorrow at ten thirty AM. Your latest blood pressure is ${bp}.`,
      },
    };
    return map[lang] || map.en;
  }

  if (intent === 'meal_timings') {
    const map = {
      kn: {
        text: `ಇಂದಿನ ಮಧ್ಯಾಹ್ನದ ಊಟ 1:00 ಗಂಟೆಗೆ: ${lunchMenu}. ಸಂಜೆ 4:30 ಕ್ಕೆ ${snackMenu} ಇರುತ್ತದೆ.`,
        voice: `ಇಂದಿನ ಮಧ್ಯಾಹ್ನದ ಊಟ ಒಂದು ಗಂಟೆಗೆ: ${lunchMenu}.`,
      },
      tcy: {
        text: `ಇನಿತ ಮಧ್ಯಾಹ್ನದ ವನಸ್ ಒಂಜಿ ಗಂಟೆಗ್: ${lunchMenu}. ಬಯ್ಯಗ್ 4:30 ಕ್ಕ್ ${snackMenu} ತಿಕ್ಕುಂಡು.`,
        voice: `ಇನಿತ ಮಧ್ಯಾಹ್ನದ ವನಸ್ ಒಂಜಿ ಗಂಟೆಗ್: ${lunchMenu}.`,
      },
      hi: {
        text: `आज दोपहर का भोजन 1:00 बजे है: ${lunchMenu}। शाम 4:30 बजे ${snackMenu} मिलेगा।`,
        voice: `आज दोपहर का भोजन एक बजे है: ${lunchMenu}।`,
      },
      en: {
        text: `Lunch is served at 1:00 PM: ${lunchMenu}. Evening snack at 4:30 PM: ${snackMenu}.`,
        voice: `Today's lunch is at one PM: ${lunchMenu}.`,
      },
    };
    return map[lang] || map.en;
  }

  if (intent === 'medication_reminder' && nextMed) {
    const takenLabel = takenMed ? `${takenMed.name} (${takenMed.time})` : '';
    const map = {
      kn: {
        text: `${takenLabel ? `ಈಗಾಗಲೇ ಮುಗಿದಿದೆ: ${takenLabel}. ` : ''}ಮುಂದಿನ ಮಾತ್ರೆ: ${nextMed.name} — ${nextMed.time} (${nextMed.purpose}).`,
        voice: `ನಿಮ್ಮ ಮುಂದಿನ ಮಾತ್ರೆ ${nextMed.name}, ${nextMed.time} ಕ್ಕೆ ಇದೆ.`,
      },
      tcy: {
        text: `${takenLabel ? `ಕಾಂಡೆದ ಗುಳಿಗೆ ${takenMed.name} ಆತ್ಂಡ್. ` : ''}ಬೊಕ್ಕದ ಮರ್ದ್ ${nextMed.name} — ${nextMed.time} (${nextMed.purpose}).`,
        voice: `ಬೊಕ್ಕದ ಮರ್ದ್ ${nextMed.name}, ${nextMed.time} ಕ್ಕ್ ದೆತೊನೊಡು.`,
      },
      hi: {
        text: `${takenLabel ? `पिछली दवा ${takenMed.name} ली जा चुकी है। ` : ''}अगली दवा: ${nextMed.name} — ${nextMed.time} (${nextMed.purpose})।`,
        voice: `आपकी अगली दवा ${nextMed.name} निर्धारित समय पर दी जाएगी।`,
      },
      en: {
        text: `${takenLabel ? `Completed: ${takenLabel}. ` : ''}Next medication: ${nextMed.name} at ${nextMed.time} (${nextMed.purpose}).`,
        voice: `Your next medication is ${nextMed.name} scheduled at ${nextMed.time}.`,
      },
    };
    return map[lang] || map.en;
  }

  if (intent === 'activities_schedule') {
    const upcomingTask = resident.dailySchedule?.find((s) => !s.done);
    const taskText = upcomingTask ? `${upcomingTask.time} — ${upcomingTask.task}` : 'Evening bhajans in garden at 4:30 PM';
    const map = {
      kn: {
        text: `ನಿಮ್ಮ ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ: ${taskText}. ಸ್ವಯಂಸೇವಕರು ${volunteerName} ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ.`,
        voice: `ನಿಮ್ಮ ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ: ${taskText}.`,
      },
      tcy: {
        text: `ಇನಿತ ಕಾರ್ಯಕ್ರಮೊ: ${taskText}. ಸ್ವಯಂಸೇವಕೆರ್ ${volunteerName} ಈರೆನೊಟ್ಟುಗು ಉಲ್ಲೆರ್.`,
        voice: `ಇನಿತ ಕಾರ್ಯಕ್ರಮೊ: ${taskText}.`,
      },
      hi: {
        text: `आज का अगला कार्यक्रम: ${taskText}। स्वयंसेवक ${volunteerName} आपके साथ रहेंगे।`,
        voice: `आज का अगला कार्यक्रम: ${taskText}।`,
      },
      en: {
        text: `Next on your schedule: ${taskText}. Volunteer companion ${volunteerName} is assigned.`,
        voice: `Next on your schedule: ${taskText}.`,
      },
    };
    return map[lang] || map.en;
  }

  return null;
}

function pickTrackForQuery(clean) {
  if (/yakshagana|ಯಕ್ಷಗಾನ|tulu|ತುಳು|folk|coastal/.test(clean)) return 'yakshagana';
  if (/flute|bansuri|sleep|calm|relax|peace|night|quiet|ಶಾಂತ|ನಿದ್ರೆ|ಬಾಂಸುರಿ/.test(clean)) return 'flute_calm';
  if (/old|classic|hindi|cheerful|happy|retro|movie|film|गाना|ಹಳೆ/.test(clean)) return 'classic_melody';
  return 'bhajan';
}

// Fallback search algorithm with keyword scoring and optional live resident context
export function matchSaathiQuery(query, lang = 'kn', resident = null) {
  if (!query || !query.trim()) {
    return {
      text: lang === 'tcy' ? 'ಸೊಲ್ಮೆಲು! ದಯವಿಟ್ಟು ಮೈಕ್ ಒತ್ತುಲೆ ಅತ್ತ್ಂಡ ಈರೆನ ಪ್ರಶ್ನೆ ಕೇನ್ಲೆ.' : 'ನಮಸ್ಕಾರ! ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ ಅಥವಾ ಮೈಕ್ ಬಟನ್ ಒತ್ತಿ ಮಾತನಾಡಿ.',
      voice: lang === 'tcy' ? 'ಸೊಲ್ಮೆಲು! ಮೈಕ್ ಒತ್ತುಲೆ ಅತ್ತ್ಂಡ ಪನ್ಲೆ.' : 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ.',
      intent: 'empty',
    };
  }

  const clean = query.toLowerCase().trim();

  let bestMatch = null;
  let highestScore = 0;

  for (const item of SAATHI_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (clean.includes(kw.toLowerCase())) {
        score += kw.includes(' ') ? 5 : kw.length > 4 ? 3 : 2;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore > 0) {
    const dynamicObj = buildDynamicResponse(bestMatch.intent, lang, resident);
    const langObj = dynamicObj || bestMatch.responses[lang] || bestMatch.responses['en'] || bestMatch.responses['kn'];
    const action =
      bestMatch.action?.type === 'PLAY_MUSIC'
        ? { type: 'PLAY_MUSIC', trackId: pickTrackForQuery(clean) }
        : bestMatch.action;
    return {
      ...langObj,
      intent: bestMatch.intent,
      action,
    };
  }

  // Generic helpful companion response
  const fallbacks = {
    kn: {
      text: `ನಾನು ನಿಮ್ಮ ಮಾತನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದೇನೆ: "${query}". ನಾನು ನಿಮ್ಮ ಕೇರ್‌ಟೇಕರ್ ಅವರಿಗೆ ತಿಳಿಸಬೇಕೇ, ಅಥವಾ ವೈದ್ಯರ ಭೇಟಿ/ಊಟ/ವೀಡಿಯೊ ಕರೆ ಕುರಿತು ಸಹಾಯ ಮಾಡಬೇಕೇ?`,
      voice: 'ನಾನು ನಿಮ್ಮ ಕೇರ್‌ಟೇಕರ್ ಅವರಿಗೆ ತಿಳಿಸಬೇಕೇ? ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಿ.',
    },
    tcy: {
      text: `ಈರ್ ಪಂಡಿನ ಪಾತೆರ ಕೇಂಡಿ: "${query}". ನಿಕ್ಲೆಗ್ ಕೇರ್‌ಟೇಕರ್ ರಾಜುನ್ ಲೆಪ್ಪೊಡಾ, ಅತ್ತ್ಂಡ ಮಗಗ್ ಫೋನ್ ಮಲ್ಪೊಡಾ? ದಯವಿಟ್ಟು ಪನ್ಲೆ.`,
      voice: 'ನಿಕ್ಲೆಗ್ ಕೇರ್‌ಟೇಕರ್ ರಾಜುನ್ ಲೆಪ್ಪೊಡಾ? ಆರಾಮೊಡು ಪನ್ಲೆ.',
    },
    hi: {
      text: `मैं आपकी बात समझ रहा हूँ: "${query}"। क्या मुझे आपके केयरटेकर को बुलाना चाहिए या दवा/भोजन के बारे में बताना चाहिए?`,
      voice: 'क्या मुझे आपके केयरटेकर को बुलाना चाहिए?',
    },
    en: {
      text: `I heard: "${query}". Would you like me to notify the on-duty caretaker, check your schedule, or place a family call?`,
      voice: 'Would you like me to notify the on-duty caretaker or check your schedule?',
    },
  };

  return {
    ...(fallbacks[lang] || fallbacks.en),
    intent: 'general_query',
    action: { type: 'NOTIFICATION', message: `SAATHI note: "${query}" logged for caregiver attention.` },
  };
}
