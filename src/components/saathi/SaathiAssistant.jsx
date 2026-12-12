import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  HelpCircle,
  Gauge,
  CheckCircle2,
  Droplets,
  PhoneCall,
  Stethoscope,
  Utensils,
  Coffee,
  Pill,
  Music,
  AlertTriangle,
  Loader2,
  Sparkles,
  X,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import { SAATHI_LANGUAGES, matchSaathiQuery } from './saathiResponses';
import {
  unlockMusicAudio,
  startSaathiSong,
  stopSaathiSong,
} from '../../utils/musicPlayer';
import SaathiMusicBar from './SaathiMusicBar';

const QUICK_PROMPTS_BY_LANG = {
  kn: [
    { icon: Droplets, label: 'ನನಗೆ ನೀರು ಬೇಕು (Water)', query: 'ನನಗೆ ನೀರು ಬೇಕು' },
    { icon: PhoneCall, label: 'ನನ್ನ ಮಗನಿಗೆ ಕರೆ ಮಾಡಿ (Call Son)', query: 'ನನ್ನ ಮಗನಿಗೆ ಕರೆ ಮಾಡಿ' },
    { icon: Stethoscope, label: 'ಡಾಕ್ಟರ್ ಭೇಟಿ ಯಾವಾಗ? (Doctor)', query: 'ನನ್ನ ಮುಂದಿನ ಡಾಕ್ಟರ್ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಯಾವಾಗ?' },
    { icon: Utensils, label: 'ಇಂದಿನ ಊಟದ ಮೆನು? (Lunch Menu)', query: 'ಇಂದಿನ ಊಟ ಏನಿದೆ?' },
    { icon: Coffee, label: 'ಬಿಸಿ ಚಹಾ / ಕಾಫಿ ಬೇಕು (Tea)', query: 'ನನಗೆ ಬಿಸಿ ಚಹಾ ಬೇಕು' },
    { icon: Pill, label: 'ಮುಂದಿನ ಮಾತ್ರೆ ಸಮಯ? (Medicine)', query: 'ನನ್ನ ಮುಂದಿನ ಮಾತ್ರೆ ಯಾವಾಗ?' },
    { icon: Music, label: 'ಹಾಡು / ಭಜನೆ ಹಾಕು (Song)', query: 'ಸುಮಧುರ ಭಜನೆ ಹಾಡು ಹಾಕು' },
    { icon: AlertTriangle, label: 'ನನಗೆ ಅಸ್ವಸ್ಥತೆ ಅನ್ನಿಸುತ್ತಿದೆ (Unwell)', query: 'ನನಗೆ ಅಸ್ವಸ್ಥತೆ ಅನ್ನಿಸುತ್ತಿದೆ' },
  ],
  tcy: [
    { icon: Droplets, label: 'ಯೆಂಕ್ ನೀರ್ ಬೋಡು (Water)', query: 'ಯೆಂಕ್ ನೀರ್ ಬೋಡು' },
    { icon: PhoneCall, label: 'ಎನ್ನ ಮಗಗ್ ಫೋನ್ ಮಲ್ಪುಲೆ (Call Son)', query: 'ಎನ್ನ ಮಗಗ್ ಫೋನ್ ಮಲ್ಪುಲೆ' },
    { icon: Stethoscope, label: 'ಡಾಕ್ಟರ್ ಏಪ ಬರ್ಪೆರ್? (Doctor)', query: 'ಡಾಕ್ಟರ್ ಶೆಣೈ ಏಪ ಬರ್ಪೆರ್?' },
    { icon: Utensils, label: 'ಇನಿತ ವನಸ್ ದಾದ? (Today Meals)', query: 'ಇನಿತ ವನಸ್ ದಾದ ಉಂಡು?' },
    { icon: Coffee, label: 'ಬಿಸಿ ಚಾ ಕೊರ್ಲೆ (Tea / Coffee)', query: 'ಬಿಸಿ ಚಾ ಬೋಡು' },
    { icon: Music, label: 'ಯಕ್ಷಗಾನ ಪದ ಕೇಣೊಡು (Yakshagana)', query: 'ಯಕ್ಷಗಾನ ಪದ ಕೇಣೊಡು' },
    { icon: AlertTriangle, label: 'ಯೆಂಕ್ ಬಂಗ ಆಪುಂಡು (Need Help)', query: 'ಯೆಂಕ್ ಬಂಗ ಆಪುಂಡು, ಸಹಾಯ ಬೋಡು' },
  ],
  hi: [
    { icon: Droplets, label: 'मुझे पानी चाहिए (Water)', query: 'मुझे पानी चाहिए' },
    { icon: PhoneCall, label: 'मेरे बेटे को फोन करो (Call Son)', query: 'मेरे बेटे विक्रम को फोन करो' },
    { icon: Stethoscope, label: 'डॉक्टर कब आएंगे? (Doctor)', query: 'डॉक्टर कब आएंगे?' },
    { icon: Utensils, label: 'आज खाने में क्या है? (Meals)', query: 'आज खाने में क्या बना है?' },
    { icon: Coffee, label: 'गर्म चाय भेजिए (Tea)', query: 'एक कप गर्म चाय चाहिए' },
    { icon: Music, label: 'भजन / गाना सुनना है (Song)', query: 'मधुर भजन गाना सुनाओ' },
    { icon: AlertTriangle, label: 'मुझे असहज लग रहा है (Unwell)', query: 'मुझे बेचैनी और असहज लग रहा है' },
  ],
  en: [
    { icon: Droplets, label: 'I need some water', query: 'I need some water' },
    { icon: PhoneCall, label: 'Please call my son', query: 'Please call my son Vikram' },
    { icon: Stethoscope, label: 'When is my doctor visit?', query: 'When is my next doctor appointment?' },
    { icon: Utensils, label: 'What is for lunch today?', query: 'What is today lunch menu?' },
    { icon: Coffee, label: 'Bring hot tea / coffee', query: 'I would like some hot tea' },
    { icon: Music, label: 'Play a peaceful song', query: 'Please play a peaceful song for me' },
    { icon: AlertTriangle, label: 'I am feeling unwell', query: 'I am feeling uncomfortable and dizzy' },
  ],
};

function formatTextForTTS(text, langCode) {
  if (!text) return '';
  let formatted = text;

  if (langCode === 'tcy') {
    formatted = formatted
      .replace(/\b10:30\b/g, 'ಪತ್ತೂವರೆ')
      .replace(/\b1:00\b/g, 'ಒಂಜಿ')
      .replace(/\b4:30\b/g, 'ನಾಲ್ ಮೂವತ್ತ್')
      .replace(/\b6:30\b/g, 'ಆಜಿ ಮೂವತ್ತ್')
      .replace(/\b5\b/g, 'ಐನ್')
      .replace(/128\/82\s*mmHg/gi, 'ನಾರ್ಮಲ್')
      .replace(/128\/82/g, 'ನಾರ್ಮಲ್')
      .replace(/\bSOS\b/gi, 'ಎಸ್ ಓ ಎಸ್')
      .replace(/\bBP\b/gi, 'ಬಿಪಿ');
  } else if (langCode === 'kn') {
    formatted = formatted
      .replace(/\b10:30\b/g, 'ಹತ್ತು ಮೂವತ್ತು')
      .replace(/\b1:00\b/g, 'ಒಂದು')
      .replace(/\b4:30\b/g, 'ನಾಲ್ಕು ಮೂವತ್ತು')
      .replace(/\b6:30\b/g, 'ಆರು ಮೂವತ್ತು')
      .replace(/\b5\b/g, 'ಐದು')
      .replace(/128\/82\s*mmHg/gi, 'ಸಾಮಾನ್ಯ')
      .replace(/128\/82/g, 'ಸಾಮಾನ್ಯ')
      .replace(/\bSOS\b/gi, 'ಎಸ್ ಓ ಎಸ್')
      .replace(/\bBP\b/gi, 'ರಕ್ತದೊತ್ತಡ ಬಿಪಿ');
  }

  return formatted;
}

function pickSupportedAudioMime() {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
    'audio/mp4',
  ];
  if (typeof MediaRecorder.isTypeSupported !== 'function') return '';
  return candidates.find((mime) => MediaRecorder.isTypeSupported(mime)) || '';
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Invalid audio encoding'));
        return;
      }
      resolve(result.slice(commaIdx + 1));
    };
    reader.onerror = () => reject(new Error('Failed to read recorded audio'));
    reader.readAsDataURL(blob);
  });
}

function mapActionFromResponse(data, fallbackResult) {
  if (
    data.actionType === 'TRIGGER_SOS_MODAL' ||
    fallbackResult?.action?.type === 'TRIGGER_SOS_MODAL'
  ) {
    return { type: 'TRIGGER_SOS_MODAL' };
  }
  if (data.actionType === 'OPEN_CALL_PROMPT') {
    return { type: 'OPEN_CALL_PROMPT' };
  }
  if (data.actionType === 'PLAY_MUSIC') {
    return {
      type: 'PLAY_MUSIC',
      trackId: data.trackId || fallbackResult?.action?.trackId || 'bhajan',
      youtubeTracks: Array.isArray(data.youtubeTracks) ? data.youtubeTracks : [],
    };
  }
  if (data.actionType === 'STOP_MUSIC') {
    return { type: 'STOP_MUSIC' };
  }
  if (data.actionType === 'ASSISTANCE_REQUEST') {
    return {
      type: 'ASSISTANCE_REQUEST',
      category: data.actionCategory || 'Floor Assistance',
    };
  }
  return null;
}

export default function SaathiAssistant({ resident = null, onTriggerSOS, onStartCall }) {
  const { addNotification, createAssistanceRequest } = useApp();

  const [selectedLang, setSelectedLang] = useState('kn');
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [aiStatus, setAiStatus] = useState('ready'); // 'ready' | 'live' | 'offline'
  const [musicSession, setMusicSession] = useState(null);
  const [voiceSpeed, setVoiceSpeed] = useState(0.85);
  const [voiceEnginePref, setVoiceEnginePref] = useState('auto'); // 'auto' | 'ai'
  const [listeningEngine, setListeningEngine] = useState('speech'); // 'speech' | 'recorder'
  const [liveTranscript, setLiveTranscript] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recognitionSupported] = useState(
    () => typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
  const [recorderSupported] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof MediaRecorder !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia)
  );
  const [availableVoices, setAvailableVoices] = useState([]);
  const msgIdCounter = useRef(2);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'saathi',
      text: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಪ್ರೀತಿಯ ಸಾಥಿ (SAATHI). ನೀವು ಕನ್ನಡ, ತುಳು ಅಥವಾ ಹಿಂದಿಯಲ್ಲಿ ಮಾತನಾಡಬಹುದು. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
      voiceText: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಪ್ರೀತಿಯ ಸಾಥಿ. ನೀವು ಹೇಗೆ ಇದ್ದೀರಿ?',
      lang: 'kn',
      time: 'Just now',
    },
  ]);

  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recorderTimerRef = useRef(null);
  const recorderMaxTimeoutRef = useRef(null);
  const recorderCanceledRef = useRef(false);
  const liveTranscriptRef = useRef('');
  const speechCanceledRef = useRef(false);
  const speechSubmittedRef = useRef(false);
  const webSpeechUnavailableRef = useRef(false);
  const messagesEndRef = useRef(null);
  const messagesRef = useRef(messages);
  const requestAbortRef = useRef(null);
  const latestMessageHandlerRef = useRef(null);
  const latestVoiceAudioHandlerRef = useRef(null);
  const startAudioRecorderRef = useRef(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const cleanupRecorderResources = useCallback(() => {
    if (recorderTimerRef.current) {
      clearInterval(recorderTimerRef.current);
      recorderTimerRef.current = null;
    }
    if (recorderMaxTimeoutRef.current) {
      clearTimeout(recorderMaxTimeoutRef.current);
      recorderMaxTimeoutRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors
        }
      });
      mediaStreamRef.current = null;
    }
  }, []);

  useEffect(() => () => {
    requestAbortRef.current?.abort();
    recorderCanceledRef.current = true;
    speechCanceledRef.current = true;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore recorder cleanup error
      }
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore speech abort error
      }
    }
    cleanupRecorderResources();
    stopSaathiSong();
  }, [cleanupRecorderResources]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening, isThinking, isSpeaking]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
    const loadVoices = () => {
      try {
        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
          setAvailableVoices(voices);
        }
      } catch {
        // Ignore browser speech voice discovery errors
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const speakText = useCallback(
    (text, langCode = selectedLang) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const speechScript = formatTextForTTS(text, langCode);
        const utterance = new SpeechSynthesisUtterance(speechScript);
        const voices = availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();

        const langMap = { kn: 'kn-IN', tcy: 'kn-IN', hi: 'hi-IN', en: 'en-IN' };
        const targetLang = langMap[langCode] || 'kn-IN';

        let matchVoice = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
        if (!matchVoice) {
          matchVoice = voices.find((v) => v.lang.startsWith(targetLang.slice(0, 2)));
        }
        if (!matchVoice && (targetLang === 'kn-IN' || langCode === 'tcy')) {
          matchVoice = voices.find((v) => v.lang.startsWith('hi') || v.lang.includes('Hindi'));
        }
        if (!matchVoice) {
          matchVoice = voices.find((v) => v.lang === 'en-IN' || v.lang.toLowerCase().includes('india'));
        }

        if (matchVoice) {
          utterance.voice = matchVoice;
          utterance.lang = matchVoice.lang;
        } else {
          utterance.lang = targetLang;
        }

        utterance.rate = voiceSpeed;
        utterance.pitch = 1.02;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
      }
    },
    [availableVoices, selectedLang, voiceSpeed]
  );

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancellation failures
      }
      setIsSpeaking(false);
    }
  }, []);

  const handleSelectSynthTrack = useCallback((trackId) => {
    stopSpeaking();
    const track = startSaathiSong(trackId || 'bhajan');
    setMusicSession({
      sessionId: msgIdCounter.current++,
      mode: 'synth',
      track,
    });
    return track;
  }, [stopSpeaking]);

  const handleStartSong = useCallback(
    ({ trackId, youtubeTracks } = {}) => {
      stopSpeaking();
      if (Array.isArray(youtubeTracks) && youtubeTracks.length > 0) {
        stopSaathiSong();
        const session = {
          sessionId: msgIdCounter.current++,
          mode: 'youtube',
          tracks: youtubeTracks,
          fallbackTrackId: trackId || 'bhajan',
        };
        setMusicSession(session);
        return {
          title: youtubeTracks[0].title,
          subtitle: `${youtubeTracks[0].author} · YouTube`,
        };
      }
      const track = startSaathiSong(trackId || 'bhajan');
      setMusicSession({
        sessionId: msgIdCounter.current++,
        mode: 'synth',
        track,
      });
      return track;
    },
    [stopSpeaking]
  );

  const handleStopSong = useCallback(() => {
    stopSaathiSong();
    setMusicSession(null);
  }, []);

  const dispatchResultAction = useCallback(
    (action, queryText) => {
      if (!action) return;
      if (action.type === 'TRIGGER_SOS_MODAL' && onTriggerSOS) {
        onTriggerSOS();
      } else if (action.type === 'OPEN_CALL_PROMPT' && onStartCall) {
        onStartCall();
      } else if (action.type === 'PLAY_MUSIC') {
        const track = handleStartSong({
          trackId: action.trackId || 'bhajan',
          youtubeTracks: action.youtubeTracks || [],
        });
        addNotification({
          type: 'success',
          title: 'Now Playing Song',
          message: `${track.title} — ${track.subtitle}`,
        });
      } else if (action.type === 'STOP_MUSIC') {
        handleStopSong();
      } else if (action.type === 'ASSISTANCE_REQUEST') {
        createAssistanceRequest({
          residentId: resident?.id || 'res-1',
          residentName: resident?.name || 'Ramachandra Rao',
          room: resident?.room || 'Room 104',
          category: action.category || 'Floor Assistance',
          source: 'SAATHI Voice',
        });
      } else if (action.message) {
        addNotification({
          type: 'info',
          title: 'SAATHI Action',
          message: action.message || `SAATHI logged: ${queryText}`,
        });
      }
    },
    [onTriggerSOS, onStartCall, handleStartSong, handleStopSong, createAssistanceRequest, resident, addNotification]
  );

  const handleUserMessage = useCallback(
    async (queryText) => {
      if (!queryText || !queryText.trim()) return;

      // Unlock Web Audio synchronously inside user gesture before awaiting network calls
      unlockMusicAudio();

      const cleanQuery = queryText.trim();
      const userMsg = {
        id: msgIdCounter.current++,
        sender: 'user',
        text: cleanQuery,
        time: 'Just now',
      };

      const historySnapshot = messagesRef.current.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      setMessages((prev) => [...prev, userMsg]);
      setInputText('');

      requestAbortRef.current?.abort();
      const controller = new AbortController();
      requestAbortRef.current = controller;
      setIsThinking(true);

      const fallbackResult = matchSaathiQuery(cleanQuery, selectedLang, resident);
      let finalResult = fallbackResult;
      let usedGemini = false;

      try {
        const res = await fetch('/api/saathi', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            query: cleanQuery,
            lang: selectedLang,
            resident,
            history: historySnapshot,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.text === 'string' && data.text.trim()) {
            usedGemini = true;
            const mappedAction = mapActionFromResponse(data, fallbackResult);

            finalResult = {
              text: data.text.trim(),
              voice: (typeof data.voice === 'string' && data.voice.trim()) || data.text.trim(),
              intent: data.intent || fallbackResult.intent,
              action: mappedAction,
            };
          }
        }
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }

      if (controller.signal.aborted) return;

      setIsThinking(false);
      setAiStatus(usedGemini ? 'live' : 'offline');

      const saathiMsg = {
        id: msgIdCounter.current++,
        sender: 'saathi',
        text: finalResult.text,
        voiceText: finalResult.voice,
        intent: finalResult.intent,
        source: usedGemini ? 'gemini' : 'fallback',
        lang: selectedLang,
        time: 'Just now',
      };

      setMessages((prev) => [...prev, saathiMsg]);
      if (finalResult.action?.type !== 'PLAY_MUSIC') {
        speakText(finalResult.voice || finalResult.text, selectedLang);
      }
      dispatchResultAction(finalResult.action, cleanQuery);
    },
    [selectedLang, resident, speakText, dispatchResultAction]
  );

  const handleVoiceAudio = useCallback(
    async ({ audioBase64, audioMimeType }) => {
      if (!audioBase64) return;
      unlockMusicAudio();

      const pendingUserId = msgIdCounter.current++;
      const historySnapshot = messagesRef.current.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      setMessages((prev) => [
        ...prev,
        {
          id: pendingUserId,
          sender: 'user',
          text: 'Transcribing your voice...',
          time: 'Just now',
        },
      ]);

      requestAbortRef.current?.abort();
      const controller = new AbortController();
      requestAbortRef.current = controller;
      setIsThinking(true);

      try {
        const res = await fetch('/api/saathi', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            audioBase64,
            audioMimeType,
            lang: selectedLang,
            resident,
            history: historySnapshot,
          }),
        });

        if (controller.signal.aborted) return;

        if (!res.ok) {
          throw new Error(`Voice transcription failed (${res.status})`);
        }

        const data = await res.json();
        if (!data || typeof data.text !== 'string' || !data.text.trim()) {
          throw new Error('Empty AI transcription response');
        }

        const transcript =
          typeof data.transcript === 'string' && data.transcript.trim() ? data.transcript.trim() : '';

        setIsThinking(false);
        setAiStatus('live');

        if (!transcript) {
          setMessages((prev) => [
            ...prev.filter((m) => m.id !== pendingUserId),
            {
              id: msgIdCounter.current++,
              sender: 'saathi',
              text: data.text.trim(),
              voiceText: (typeof data.voice === 'string' && data.voice.trim()) || data.text.trim(),
              intent: 'no_speech',
              source: 'gemini',
              lang: selectedLang,
              time: 'Just now',
            },
          ]);
          speakText(data.voice || data.text, selectedLang);
          return;
        }

        const fallbackResult = matchSaathiQuery(transcript, selectedLang, resident);
        const mappedAction = mapActionFromResponse(data, fallbackResult);
        const replyVoice =
          (typeof data.voice === 'string' && data.voice.trim()) || data.text.trim();

        setMessages((prev) => [
          ...prev.map((m) => (m.id === pendingUserId ? { ...m, text: transcript } : m)),
          {
            id: msgIdCounter.current++,
            sender: 'saathi',
            text: data.text.trim(),
            voiceText: replyVoice,
            intent: data.intent || fallbackResult.intent,
            source: 'gemini',
            lang: selectedLang,
            time: 'Just now',
          },
        ]);

        if (mappedAction?.type !== 'PLAY_MUSIC') {
          speakText(replyVoice, selectedLang);
        }
        dispatchResultAction(mappedAction, transcript);
      } catch (error) {
        if (error?.name === 'AbortError') {
          setMessages((prev) => prev.filter((m) => m.id !== pendingUserId));
          return;
        }
        setIsThinking(false);
        setAiStatus('offline');
        setMessages((prev) => prev.filter((m) => m.id !== pendingUserId));
        addNotification({
          type: 'warning',
          title: 'Voice Transcription Unavailable',
          message: 'Could not transcribe voice right now. Please type your message or use a Quick Prompt.',
        });
      }
    },
    [selectedLang, resident, speakText, dispatchResultAction, addNotification]
  );

  useEffect(() => {
    latestMessageHandlerRef.current = handleUserMessage;
    latestVoiceAudioHandlerRef.current = handleVoiceAudio;
  }, [handleUserMessage, handleVoiceAudio]);

  const stopAudioRecorder = useCallback(({ cancel = false } = {}) => {
    recorderCanceledRef.current = cancel;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
        return;
      } catch {
        // Fall through to resource cleanup
      }
    }
    cleanupRecorderResources();
    setIsListening(false);
    setRecordingSeconds(0);
  }, [cleanupRecorderResources]);

  const startAudioRecorder = useCallback(async () => {
    if (!recorderSupported) {
      addNotification({
        type: 'info',
        title: 'Voice Input Unsupported',
        message: 'Your browser does not support voice recording. Please type or use a quick button below.',
      });
      return;
    }

    stopAudioRecorder({ cancel: true });
    recorderCanceledRef.current = false;
    audioChunksRef.current = [];
    setLiveTranscript('');
    setRecordingSeconds(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      if (recorderCanceledRef.current) {
        stream.getTracks().forEach((track) => {
          try {
            track.stop();
          } catch {
            // Ignore cleanup stop
          }
        });
        return;
      }
      mediaStreamRef.current = stream;

      const preferredMime = pickSupportedAudioMime();
      let recorder;
      try {
        recorder = new MediaRecorder(
          stream,
          preferredMime ? { mimeType: preferredMime, audioBitsPerSecond: 24000 } : undefined
        );
      } catch {
        recorder = new MediaRecorder(stream);
      }

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const mime = recorder.mimeType || preferredMime || 'audio/webm';
        const chunks = audioChunksRef.current.slice();
        audioChunksRef.current = [];
        mediaRecorderRef.current = null;
        cleanupRecorderResources();
        setIsListening(false);
        setRecordingSeconds(0);

        if (recorderCanceledRef.current) return;

        const audioBlob = new Blob(chunks, { type: mime });
        if (!audioBlob.size || audioBlob.size < 400) {
          addNotification({
            type: 'info',
            title: 'No Speech Captured',
            message: 'Speak clearly near your microphone before tapping Stop.',
          });
          return;
        }

        try {
          const audioBase64 = await blobToBase64(audioBlob);
          latestVoiceAudioHandlerRef.current?.({
            audioBase64,
            audioMimeType: mime,
          });
        } catch {
          addNotification({
            type: 'warning',
            title: 'Audio Read Failed',
            message: 'Could not read recorded audio. Please try speaking again or typing below.',
          });
        }
      };

      recorder.onerror = () => {
        recorderCanceledRef.current = true;
        cleanupRecorderResources();
        setIsListening(false);
        setRecordingSeconds(0);
        addNotification({
          type: 'warning',
          title: 'Microphone Error',
          message: 'Microphone recording stopped unexpectedly. Please try again or type below.',
        });
      };

      setListeningEngine('recorder');
      setIsListening(true);
      recorder.start(250);

      recorderTimerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => (prev < 20 ? prev + 1 : prev));
      }, 1000);

      recorderMaxTimeoutRef.current = setTimeout(() => {
        stopAudioRecorder({ cancel: false });
      }, 20000);
    } catch (error) {
      cleanupRecorderResources();
      setIsListening(false);
      setRecordingSeconds(0);
      const errName = error?.name || '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        addNotification({
          type: 'info',
          title: 'Microphone Permission',
          message: 'Allow browser microphone access in the address bar or use any quick assistance button.',
        });
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        addNotification({
          type: 'info',
          title: 'No Microphone Detected',
          message: 'Connect a microphone or type your question in the text box below.',
        });
      } else {
        addNotification({
          type: 'warning',
          title: 'Microphone Unavailable',
          message: 'Could not access microphone. Please type your request below.',
        });
      }
    }
  }, [recorderSupported, stopAudioRecorder, cleanupRecorderResources, addNotification]);

  useEffect(() => {
    startAudioRecorderRef.current = startAudioRecorder;
  }, [startAudioRecorder]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return undefined;

    let recognition = null;
    try {
      recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      const langConfig = SAATHI_LANGUAGES.find((l) => l.code === selectedLang);
      recognition.lang = langConfig ? langConfig.speechCode : 'kn-IN';

      recognition.onstart = () => {
        speechCanceledRef.current = false;
        speechSubmittedRef.current = false;
        liveTranscriptRef.current = '';
        setLiveTranscript('');
        setListeningEngine('speech');
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        let finalPart = '';
        let interimPart = '';
        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          const chunk = result?.[0]?.transcript || '';
          if (result?.isFinal) {
            finalPart += `${chunk} `;
          } else {
            interimPart += `${chunk} `;
          }
        }

        const combined = `${finalPart}${interimPart}`.replace(/\s+/g, ' ').trim();
        if (!combined) return;

        liveTranscriptRef.current = combined;
        setLiveTranscript(combined);
        setInputText(combined);

        const lastResult = event.results[event.results.length - 1];
        if (!speechCanceledRef.current && !speechSubmittedRef.current && finalPart.trim() && lastResult?.isFinal) {
          speechSubmittedRef.current = true;
          liveTranscriptRef.current = '';
          setLiveTranscript('');
          setIsListening(false);
          try {
            recognition.stop();
          } catch {
            // Ignore stop cleanup
          }
          latestMessageHandlerRef.current?.(combined);
        }
      };

      recognition.onerror = (event) => {
        const errCode = event?.error || '';
        setIsListening(false);

        if (errCode === 'aborted' && speechCanceledRef.current) {
          return;
        }

        speechCanceledRef.current = true;
        liveTranscriptRef.current = '';
        setLiveTranscript('');

        if (errCode === 'not-allowed' || errCode === 'permission-denied') {
          addNotification({
            type: 'info',
            title: 'Microphone Permission',
            message: 'Allow browser microphone access or tap any quick assistance button below.',
          });
        } else if (errCode === 'audio-capture') {
          addNotification({
            type: 'info',
            title: 'No Microphone Found',
            message: 'No audio input device was found. Please check your mic or type below.',
          });
        } else if (errCode === 'no-speech') {
          addNotification({
            type: 'info',
            title: 'No Speech Heard',
            message: 'Tap the mic and speak clearly close to your microphone.',
          });
        } else if (
          errCode === 'network' ||
          errCode === 'service-not-allowed' ||
          errCode === 'language-not-supported'
        ) {
          webSpeechUnavailableRef.current = true;
          if (recorderSupported) {
            addNotification({
              type: 'info',
              title: 'Switched to AI Voice Mic',
              message: 'Using built-in AI voice recording for clearer speech recognition.',
            });
            startAudioRecorderRef.current?.();
          } else {
            addNotification({
              type: 'warning',
              title: 'Voice Recognition Unavailable',
              message: 'Browser speech service could not connect. Please type your message below.',
            });
          }
        }
      };

      recognition.onend = () => {
        const pendingText = liveTranscriptRef.current.trim();
        const shouldSubmit =
          !speechCanceledRef.current && !speechSubmittedRef.current && Boolean(pendingText);

        setIsListening(false);
        setLiveTranscript('');
        liveTranscriptRef.current = '';

        if (shouldSubmit) {
          speechSubmittedRef.current = true;
          latestMessageHandlerRef.current?.(pendingText);
        }
      };

      recognitionRef.current = recognition;
    } catch {
      recognitionRef.current = null;
    }

    return () => {
      speechCanceledRef.current = true;
      if (recognition) {
        try {
          recognition.abort();
        } catch {
          // Ignore abort cleanup error
        }
      }
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
    };
  }, [selectedLang, recorderSupported, addNotification]);

  const cancelListening = useCallback(() => {
    speechCanceledRef.current = true;
    liveTranscriptRef.current = '';
    setLiveTranscript('');
    if (listeningEngine === 'recorder') {
      stopAudioRecorder({ cancel: true });
    } else if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort error
      }
    }
    setInputText('');
    setIsListening(false);
  }, [listeningEngine, stopAudioRecorder]);

  const toggleListening = () => {
    if (isSpeaking) stopSpeaking();
    unlockMusicAudio();

    if (isListening) {
      if (listeningEngine === 'recorder') {
        stopAudioRecorder({ cancel: false });
      } else {
        try {
          recognitionRef.current?.stop();
        } catch {
          setIsListening(false);
        }
      }
      return;
    }

    const useAiRecorder =
      voiceEnginePref === 'ai' ||
      selectedLang === 'tcy' ||
      !recognitionSupported ||
      !recognitionRef.current ||
      webSpeechUnavailableRef.current;

    if (useAiRecorder) {
      startAudioRecorder();
      return;
    }

    try {
      speechCanceledRef.current = false;
      speechSubmittedRef.current = false;
      liveTranscriptRef.current = '';
      setLiveTranscript('');
      setListeningEngine('speech');
      recognitionRef.current.start();
    } catch {
      if (recorderSupported) {
        startAudioRecorder();
      } else {
        setIsListening(false);
        addNotification({
          type: 'info',
          title: 'Voice Input Busy',
          message: 'Please wait a moment and tap the microphone again, or type below.',
        });
      }
    }
  };

  const handleLanguageSwitch = (langCode) => {
    cancelListening();
    requestAbortRef.current?.abort();
    setIsThinking(false);
    setSelectedLang(langCode);
    stopSpeaking();

    const greetings = {
      kn: {
        text: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಪ್ರೀತಿಯ ಸಾಥಿ (SAATHI). ನೀವು ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಬಹುದು. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
        voice: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಪ್ರೀತಿಯ ಸಾಥಿ. ನೀವು ಹೇಗೆ ಇದ್ದೀರಿ? ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
      },
      tcy: {
        text: 'ಸೊಲ್ಮೆಲು! ಯಾನ್ ಈರೆನ ಪ್ರೀತಿಯ ಸಾಥಿ (SAATHI). ಈರ್ ತುಳುಟು ಪಾತೆರೊಲಿ. ಈರೆಗ್ ಎಂಚ ಸಹಾಯ ಮಲ್ಪೊಡು?',
        voice: 'ಸೊಲ್ಮೆಲು! ಯಾನ್ ಈರೆನ ಸಾಥಿ. ಈರೆಗ್ ಎಂಚ ಸಹಾಯ ಮಲ್ಪೊಡು? ಆರಾಮೊಡು ಪನ್ಲೆ.',
      },
      hi: {
        text: 'नमस्ते! मैं आपका प्यारा साथी (SAATHI) हूँ। आप मुझसे हिन्दी में बात कर सकते हैं। आज मैं आपकी क्या मदद करूँ?',
        voice: 'नमस्ते! मैं आपका साथी हूँ। आज मैं आपकी क्या मदद करूँ?',
      },
      en: {
        text: 'Hello! I am SAATHI, your senior care voice companion. How may I assist you today?',
        voice: 'Hello! I am SAATHI, your care companion. How can I assist you today?',
      },
    };

    const g = greetings[langCode] || greetings.kn;
    setMessages((prev) => [
      ...prev,
      {
        id: msgIdCounter.current++,
        sender: 'saathi',
        text: g.text,
        voiceText: g.voice,
        lang: langCode,
        time: 'Just now',
      },
    ]);
    setTimeout(() => {
      speakText(g.voice, langCode);
    }, 200);
  };

  const activePrompts = QUICK_PROMPTS_BY_LANG[selectedLang] || QUICK_PROMPTS_BY_LANG.kn;
  const activeLanguageConfig = SAATHI_LANGUAGES.find((l) => l.code === selectedLang);

  return (
    <section
      aria-label="SAATHI Voice Companion"
      className="bg-white rounded-2xl shadow-sm border border-[#D7E1DF] overflow-hidden flex flex-col h-full min-h-[580px]"
    >
      {/* Header */}
      <div className="bg-[#102624] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1E3B38]">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#0F5E59] border border-[#286862] flex items-center justify-center text-white shrink-0">
            <Volume2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold">SAATHI (ಸಾಥಿ)</h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-[#173532] text-[#7CE3D8] border border-[#284E4A]">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                {aiStatus === 'offline'
                  ? 'Offline Voice Mode'
                  : aiStatus === 'live'
                  ? 'Gemini AI Connected'
                  : 'Gemini AI Copilot'}
              </span>
            </div>
            <p className="text-xs text-[#A9BEB9] mt-0.5">
              ಕನ್ನಡ, ತುಳು, हिन्दी &amp; English
            </p>
          </div>
        </div>

        {/* Language Selector */}
        <div
          role="group"
          aria-label="Choose spoken dialect"
          className="flex items-center gap-1 bg-[#173532] p-1 rounded-xl border border-[#284E4A] flex-wrap"
        >
          {SAATHI_LANGUAGES.map((l) => {
            const active = selectedLang === l.code;
            return (
              <button
                key={l.code}
                type="button"
                aria-pressed={active}
                onClick={() => handleLanguageSwitch(l.code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ui-press ${
                  active
                    ? 'bg-white text-[#102624] shadow-xs'
                    : 'text-[#D7E1DF] hover:text-white hover:bg-[#1E4440]'
                }`}
              >
                {l.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status & Speech Speed Bar */}
      <div className="bg-[#EEF3F1] border-b border-[#D7E1DF] px-4 py-2.5 text-xs text-[#132221] flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#0F5E59] shrink-0" aria-hidden="true" />
          <span>
            {selectedLang === 'tcy'
              ? 'ತುಳು ಧ್ವನಿ — Coastal Tulu (AI Voice + Kannada Script)'
              : `Active Dialect: ${activeLanguageConfig?.name}`}
          </span>
        </span>

        <div className="flex flex-wrap items-center gap-3">
          {recorderSupported && selectedLang !== 'tcy' && (
            <div className="flex items-center gap-1" role="group" aria-label="Voice recognition mode">
              <button
                type="button"
                aria-pressed={voiceEnginePref === 'auto'}
                onClick={() => {
                  if (isListening) cancelListening();
                  setVoiceEnginePref('auto');
                }}
                className={`px-2 py-1 rounded-md text-xs font-semibold ui-press ${
                  voiceEnginePref === 'auto'
                    ? 'bg-[#0F5E59] text-white'
                    : 'bg-white border border-[#D7E1DF] text-[#475856]'
                }`}
              >
                Live Mic
              </button>
              <button
                type="button"
                aria-pressed={voiceEnginePref === 'ai'}
                onClick={() => {
                  if (isListening) cancelListening();
                  setVoiceEnginePref('ai');
                }}
                className={`px-2 py-1 rounded-md text-xs font-semibold ui-press ${
                  voiceEnginePref === 'ai'
                    ? 'bg-[#0F5E59] text-white'
                    : 'bg-white border border-[#D7E1DF] text-[#475856]'
                }`}
              >
                AI Mic
              </button>
            </div>
          )}
          <div className="flex items-center gap-1.5" role="group" aria-label="Voice speaking speed">
            <Gauge className="w-3.5 h-3.5 text-[#0F5E59]" aria-hidden="true" />
            <span className="text-xs text-[#475856]">Tempo:</span>
            <button
              type="button"
              aria-pressed={voiceSpeed <= 0.85}
              onClick={() => setVoiceSpeed(0.82)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold ui-press ${
                voiceSpeed <= 0.85 ? 'bg-[#0F5E59] text-white' : 'bg-white border border-[#D7E1DF] text-[#475856]'
              }`}
            >
              Gentle
            </button>
            <button
              type="button"
              aria-pressed={voiceSpeed > 0.85}
              onClick={() => setVoiceSpeed(0.95)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold ui-press ${
                voiceSpeed > 0.85 ? 'bg-[#0F5E59] text-white' : 'bg-white border border-[#D7E1DF] text-[#475856]'
              }`}
            >
              Standard
            </button>
          </div>

          {isSpeaking && (
            <button
              type="button"
              onClick={stopSpeaking}
              className="flex items-center gap-1 px-2.5 py-1 bg-[#B45309] hover:bg-[#92400E] text-white font-semibold rounded-md text-xs ui-press"
            >
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Stop Audio</span>
            </button>
          )}
        </div>
      </div>

      {/* Now Playing Music Bar (YouTube / Offline Synth Fallback) */}
      <SaathiMusicBar
        key={musicSession?.sessionId || 'idle'}
        musicSession={musicSession}
        onSelectSynthTrack={handleSelectSynthTrack}
        onFallbackToSynth={() =>
          handleSelectSynthTrack(musicSession?.fallbackTrackId || 'bhajan')
        }
        onStopSong={handleStopSong}
      />

      {/* Transcript Log */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Conversation history"
        className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-[#F7F9F8] max-h-[340px]"
      >
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={m.id}
              className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-[#0F5E59] text-white flex items-center justify-center text-xs font-bold shrink-0"
                >
                  S
                </div>
              )}
              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 text-sm sm:text-base leading-relaxed border ${
                  isUser
                    ? 'bg-[#0F5E59] text-white border-[#0F5E59] rounded-br-sm'
                    : 'bg-white border-[#D7E1DF] text-[#132221] rounded-bl-sm'
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>
                <div className="mt-2 flex items-center justify-between gap-4 text-xs opacity-80">
                  <span>{m.time}</span>
                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => speakText(m.voiceText || m.text, m.lang || selectedLang)}
                      className="flex items-center gap-1 text-[#0F5E59] font-semibold hover:underline"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Speak Aloud</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {isListening && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-2.5 p-3 bg-rose-50 border border-rose-200 rounded-xl text-[#991B1B] text-xs sm:text-sm font-medium"
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <Mic className="w-4 h-4 shrink-0 animate-pulse" aria-hidden="true" />
              <span className="truncate sm:whitespace-normal">
                {listeningEngine === 'recorder'
                  ? selectedLang === 'tcy'
                    ? `SAATHI ತುಳು ಪಾತೆರ ಕೇನೊಂದುಂಡು (${recordingSeconds}s / 20s) — Stop ಒತ್ತುಲೆ`
                    : `Recording AI Voice (${recordingSeconds}s / 20s) — Tap Stop & Send`
                  : liveTranscript
                  ? `Heard (${selectedLang.toUpperCase()}): “${liveTranscript}”`
                  : `Listening (${selectedLang.toUpperCase()}) — Speak clearly now`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleListening}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-semibold ui-press"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{listeningEngine === 'recorder' ? 'Stop & Send' : 'Done'}</span>
              </button>
              <button
                type="button"
                onClick={cancelListening}
                aria-label="Cancel voice listening"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-rose-300 text-[#991B1B] hover:bg-rose-100 text-xs font-semibold ui-press"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {isThinking && (
          <div className="flex items-center gap-2.5 p-3 bg-[#E5F2F0] border border-[#B4C5C2] rounded-xl text-[#0F5E59] text-xs sm:text-sm font-medium">
            <Loader2 className="w-4 h-4 shrink-0 animate-spin" aria-hidden="true" />
            <span>SAATHI AI is preparing your reply...</span>
          </div>
        )}

        {isSpeaking && (
          <div className="flex items-center gap-2.5 p-2.5 bg-[#E5F2F0] border border-[#B4C5C2] rounded-xl text-[#0F5E59] text-xs font-medium">
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {selectedLang === 'tcy'
                ? 'SAATHI ತುಳುಟು ಪಾತೆರೊಂದುಂಡು (Speaking)...'
                : 'SAATHI is speaking aloud...'}
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Zero-Typing Quick Assistance Prompts */}
      <div className="p-3.5 bg-white border-t border-[#D7E1DF]">
        <p className="text-xs font-bold text-[#475856] mb-2 flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-[#0F5E59]" aria-hidden="true" />
          <span>
            {selectedLang === 'tcy'
              ? 'ಒತ್ತಿ ಕೇನ್ಲೆ / Quick Tulu Prompts'
              : 'ಒತ್ತಿ ಮಾತನಾಡಿ / Quick Assistance Prompts'}
          </span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {activePrompts.map((p) => {
            const PromptIcon = p.icon;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => handleUserMessage(p.query)}
                className="px-3 py-2 rounded-xl bg-[#F7F9F8] border border-[#D7E1DF] hover:border-[#0F5E59] hover:bg-[#E5F2F0] text-[#132221] text-xs sm:text-sm font-medium ui-press flex items-center gap-2 text-left"
              >
                <PromptIcon className="w-3.5 h-3.5 text-[#0F5E59] shrink-0" aria-hidden="true" />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Voice Mic & Input Controls */}
      <div className="p-3.5 sm:p-4 bg-[#EEF3F1] border-t border-[#D7E1DF] flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleListening}
          aria-pressed={isListening}
          aria-label={isListening ? 'Stop and send voice input' : 'Start voice input'}
          title={
            isListening
              ? 'Stop and send voice'
              : voiceEnginePref === 'ai' || selectedLang === 'tcy'
              ? 'Speak using Gemini AI Voice'
              : 'Speak into microphone'
          }
          className={`p-4 rounded-xl ui-press flex items-center justify-center shrink-0 ${
            isListening
              ? 'bg-[#B91C1C] text-white'
              : 'bg-[#0F5E59] hover:bg-[#0B4743] text-white'
          }`}
        >
          {isListening ? <MicOff className="w-6 h-6" aria-hidden="true" /> : <Mic className="w-6 h-6" aria-hidden="true" />}
        </button>

        <div className="flex-1 relative">
          <label htmlFor="saathi-input" className="sr-only">
            Ask SAATHI a question
          </label>
          <input
            id="saathi-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault();
                handleUserMessage(inputText);
              }
            }}
            placeholder={
              selectedLang === 'kn'
                ? 'ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ ಒತ್ತಿ...'
                : selectedLang === 'tcy'
                ? 'ಪಾತೆರೊಡು ಪಂಡ ಮೈಕ್ ಒತ್ತುಲೆ ಅತ್ತ್ಂಡ ಬರೆಲೆ...'
                : selectedLang === 'hi'
                ? 'यहाँ लिखें या माइक दबाकर बोलें...'
                : 'Ask a question or tap microphone...'
            }
            className="w-full pl-4 pr-12 py-3.5 rounded-xl bg-white border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm sm:text-base outline-none"
          />
          <button
            type="button"
            onClick={() => handleUserMessage(inputText)}
            disabled={!inputText.trim()}
            aria-label="Send message to SAATHI"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 text-[#0F5E59] hover:text-[#0B4743] disabled:opacity-35"
          >
            <Send className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
