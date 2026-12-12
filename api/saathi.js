const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-3.5-flash-lite'];

const ALLOWED_LANGS = new Set(['kn', 'tcy', 'hi', 'en']);
const ALLOWED_ACTIONS = new Set([
  'NONE',
  'TRIGGER_SOS_MODAL',
  'OPEN_CALL_PROMPT',
  'ASSISTANCE_REQUEST',
  'PLAY_MUSIC',
  'STOP_MUSIC',
]);
const ALLOWED_TRACKS = new Set(['bhajan', 'yakshagana', 'flute_calm', 'classic_melody']);

const LANG_INSTRUCTIONS = {
  kn: 'Respond naturally in polite, warm Kannada using Kannada script (ಕನ್ನಡ), addressing the elder respectfully (ನೀವು / ಅಜ್ಜಾ / ಅಜ್ಜಿ).',
  tcy: 'Respond naturally in authentic Coastal Karnataka (Mangaluru/Udupi) Tulu written in Kannada script phonetics (e.g., ಆಂಡ್, ಬೋಡು, ಪನ್ಲೆ, ಕೊರ್ಪೆರ್, ಆರಾಮೊಡು), addressing the elder warmly.',
  hi: 'Respond naturally in warm, respectful Hindi using Devanagari script (हिन्दी), addressing the elder politely (आप / जी).',
  en: 'Respond in warm, clear, concise Indian English suited for an elderly resident.',
};

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/ogg',
  'audio/wav',
  'audio/mpeg',
  'audio/aac',
  'audio/flac',
]);

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    transcript: {
      type: 'STRING',
      nullable: true,
    },
    text: { type: 'STRING' },
    voice: { type: 'STRING' },
    intent: { type: 'STRING' },
    actionType: {
      type: 'STRING',
      enum: ['NONE', 'TRIGGER_SOS_MODAL', 'OPEN_CALL_PROMPT', 'ASSISTANCE_REQUEST', 'PLAY_MUSIC', 'STOP_MUSIC'],
    },
    actionCategory: {
      type: 'STRING',
      nullable: true,
    },
    trackId: {
      type: 'STRING',
      enum: ['bhajan', 'yakshagana', 'flute_calm', 'classic_melody'],
      nullable: true,
    },
    songQuery: {
      type: 'STRING',
      nullable: true,
    },
  },
  required: ['text', 'voice', 'intent', 'actionType'],
};

function sanitizeResidentContext(resident) {
  if (!resident || typeof resident !== 'object') {
    return null;
  }

  return {
    name: typeof resident.name === 'string' ? resident.name.slice(0, 80) : 'Resident',
    room: typeof resident.room === 'string' ? resident.room.slice(0, 40) : undefined,
    wing: typeof resident.wing === 'string' ? resident.wing.slice(0, 40) : undefined,
    assignedVolunteerName:
      typeof resident.assignedVolunteerName === 'string'
        ? resident.assignedVolunteerName.slice(0, 80)
        : undefined,
    nextDoctorVisit:
      typeof resident.nextDoctorVisit === 'string'
        ? resident.nextDoctorVisit.slice(0, 120)
        : undefined,
    emergencyContact:
      resident.emergencyContact && typeof resident.emergencyContact === 'object'
        ? {
            name: String(resident.emergencyContact.name || '').slice(0, 80),
            relation: String(resident.emergencyContact.relation || '').slice(0, 40),
          }
        : undefined,
    vitals:
      resident.vitals && typeof resident.vitals === 'object'
        ? {
            bp: String(resident.vitals.bp || '').slice(0, 30),
            sugar: String(resident.vitals.sugar || '').slice(0, 30),
            spo2: String(resident.vitals.spo2 || '').slice(0, 20),
          }
        : undefined,
    medications: Array.isArray(resident.medications)
      ? resident.medications.slice(0, 6).map((m) => ({
          name: String(m?.name || '').slice(0, 80),
          time: String(m?.time || '').slice(0, 30),
          status: String(m?.status || '').slice(0, 20),
          purpose: String(m?.purpose || '').slice(0, 80),
        }))
      : [],
    dailySchedule: Array.isArray(resident.dailySchedule)
      ? resident.dailySchedule.slice(0, 6).map((s) => ({
          time: String(s?.time || '').slice(0, 30),
          task: String(s?.task || '').slice(0, 80),
          done: Boolean(s?.done),
        }))
      : [],
  };
}

function buildSystemInstruction(lang, residentContext) {
  const langRule = LANG_INSTRUCTIONS[lang] || LANG_INSTRUCTIONS.en;
  const residentJson = residentContext
    ? JSON.stringify(residentContext)
    : 'No individual profile loaded (public preview at Ashraya Senior Sanctuary, Mangaluru; Caretaker Raju on floor duty; Dr. Arvind Shenoy on rounds).';

  return [
    'You are SAATHI (ಸಾಥಿ), a warm, calm, senior-friendly voice care assistant at ElderCareConnect Assisted Living (Mangaluru).',
    langRule,
    'Keep answers concise (2 to 3 short sentences), reassuring, and easy to read for seniors.',
    'When an audio clip is attached, transcribe the user speech accurately into "transcript" preserving exact spoken song titles, names, and intent (Kannada script for kn, Kannada phonetics for Coastal Tulu tcy, Devanagari for hi, English for en; keep song titles clear even if code-switched). If only silence or background noise is heard, set "transcript" to "", intent to "no_speech", actionType to "NONE", and kindly ask them to speak again closer to the mic.',
    'Generate a "voice" field in the SAME native script as "text" (Kannada script for kn/tcy, Devanagari for hi, English for en; NEVER romanize or transliterate into Latin letters). Keep "voice" short and TTS-safe: avoid abbreviations like mmHg, avoid slashes like 128/82, avoid emojis or markdown.',
    'Never invent medical diagnoses or alter prescribed dosages; recommend nurse/doctor check for clinical symptoms.',
    'Action selection rules:',
    '- TRIGGER_SOS_MODAL: ONLY if the resident indicates physical pain, dizziness, chest discomfort, breathing difficulty, a fall, feeling unwell, or urgent emergency distress.',
    '- OPEN_CALL_PROMPT: When the resident asks to phone or video-call their son, daughter, or family member.',
    '- ASSISTANCE_REQUEST: When the resident requests water (actionCategory: "Drinking Water"), tea/coffee/milk (actionCategory: "Hot Tea / Coffee"), or physical room/attendant help (actionCategory: "Floor Assistance").',
    '- PLAY_MUSIC: When the resident asks to play or sing ANY song, music, bhajan, Yakshagana, melody, flute, artist/movie song, or merely gives a song/track title. Set trackId to "yakshagana", "bhajan", "flute_calm", or "classic_melody". ALWAYS set songQuery to a clean YouTube search string for that exact song/artist (e.g., "Lag Ja Gale Lata Mangeshkar", "Kesariya Arijit Singh song", "Huttidare Kannada Naadalli Dr Rajkumar song", or "Bhagyada Lakshmi Baramma devotional song").',
    '- STOP_MUSIC: When the resident asks to stop or pause the playing music or song.',
    '- NONE: For schedule, lunch/dinner menu, medicine timings, greetings, general companion conversation, or doctor appointment inquiries.',
    `Live resident context: ${residentJson}`,
  ].join('\n');
}

function normalizeGeminiPayload(rawText) {
  const cleaned = String(rawText || '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const parsed = JSON.parse(cleaned);
  if (!parsed || typeof parsed.text !== 'string' || !parsed.text.trim()) {
    throw new Error('Missing text field in model output');
  }

  const actionType = ALLOWED_ACTIONS.has(parsed.actionType) ? parsed.actionType : 'NONE';
  const actionCategory =
    actionType === 'ASSISTANCE_REQUEST'
      ? String(parsed.actionCategory || 'Floor Assistance').slice(0, 60)
      : null;
  const trackId =
    actionType === 'PLAY_MUSIC'
      ? ALLOWED_TRACKS.has(parsed.trackId)
        ? parsed.trackId
        : 'bhajan'
      : null;
  const songQuery =
    actionType === 'PLAY_MUSIC' && typeof parsed.songQuery === 'string' && parsed.songQuery.trim()
      ? parsed.songQuery.trim().slice(0, 120)
      : null;

  const transcript =
    typeof parsed.transcript === 'string' && parsed.transcript.trim()
      ? parsed.transcript.trim().slice(0, 600)
      : null;

  return {
    transcript,
    text: parsed.text.trim(),
    voice:
      typeof parsed.voice === 'string' && parsed.voice.trim()
        ? parsed.voice.trim()
        : parsed.text.trim(),
    intent: typeof parsed.intent === 'string' && parsed.intent.trim() ? parsed.intent.trim() : 'ai_companion',
    actionType,
    actionCategory,
    trackId,
    songQuery,
  };
}

async function searchYouTubeEmbeddable(songQuery) {
  if (!songQuery || typeof songQuery !== 'string') return [];

  try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(songQuery)}`;
    const res = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: AbortSignal.timeout(4500),
    });

    if (!res.ok) return [];
    const html = await res.text();

    // Prioritize organic videoRenderer matches over sidebar ads/promos
    const rendererIds = [
      ...html.matchAll(/"videoRenderer":\{"videoId":"([a-zA-Z0-9_-]{11})"/g),
    ].map((m) => m[1]);
    const fallbackIds =
      rendererIds.length > 0
        ? rendererIds
        : [...html.matchAll(/"videoId":"([a-zA-Z0-9_-]{11})"/g)].map((m) => m[1]);
    const uniqueIds = [...new Set(fallbackIds)].slice(0, 6);

    if (uniqueIds.length === 0) return [];

    const checked = await Promise.all(
      uniqueIds.map(async (videoId) => {
        try {
          const oe = await fetch(
            `https://www.youtube.com/oembed?url=${encodeURIComponent(
              `https://www.youtube.com/watch?v=${videoId}`
            )}&format=json`,
            { signal: AbortSignal.timeout(3000) }
          );
          if (!oe.ok) return null;
          const info = await oe.json();
          return {
            videoId,
            title: String(info.title || songQuery).slice(0, 120),
            author: String(info.author_name || 'YouTube').slice(0, 80),
          };
        } catch {
          return null;
        }
      })
    );

    return checked.filter(Boolean).slice(0, 4);
  } catch (err) {
    console.error('SAATHI YouTube search error:', err?.message || err);
    return [];
  }
}

function looksLikeSongRequest(query) {
  return /\b(play|song|music|bhajan|yakshagana|flute|melody|tune|listen|kirtan|gaana|hadu)\b|ಹಾಡು|ಯಕ್ಷಗಾನ|ಭಜನೆ|ಪದ|गाना|भजन|संगीत|सुनाओ/i.test(
    query
  );
}

async function resolveSongFallbackResponse(query, lang) {
  const cleanSearch = query
    .replace(/^(please\s+|can you\s+|saathi\s+)?(play|put on|start)\s+(a\s+|the\s+)?/i, '')
    .trim();
  const tracks = await searchYouTubeEmbeddable(cleanSearch || query);
  const topTitle = tracks[0]?.title || cleanSearch || 'selected music';

  const replies = {
    kn: `ಖಂಡಿತ! ನಿಮಗಾಗಿ "${topTitle}" ಹಾಡನ್ನು ಯೂಟ್ಯೂಬ್ ಮೂಲಕ ಪ್ಲೇ ಮಾಡುತ್ತಿದ್ದೇನೆ.`,
    tcy: `ಆಂಡ್! ಈರೆಗೋಸ್ಕರ "${topTitle}" ಪದೊನು ಯೂಟ್ಯೂಬ್‌ಡ್ ಪ್ಲೇ ಮಲ್ಪೊಂದುಲ್ಲೆ.`,
    hi: `जी बिल्कुल! आपके लिए "${topTitle}" यूट्यूब से चला रहा हूँ।`,
    en: `Playing "${topTitle}" for you right now.`,
  };

  const replyText = replies[lang] || replies.en;
  return {
    text: replyText,
    voice: replyText,
    intent: 'play_music',
    actionType: 'PLAY_MUSIC',
    actionCategory: null,
    trackId: 'bhajan',
    songQuery: cleanSearch || query,
    youtubeTracks: tracks,
    source: 'youtube-fallback',
    model: null,
  };
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const query = typeof body?.query === 'string' ? body.query.trim() : '';
    const rawAudioBase64 =
      typeof body?.audioBase64 === 'string' ? body.audioBase64.replace(/\s+/g, '') : '';
    const baseMimeType =
      typeof body?.audioMimeType === 'string'
        ? body.audioMimeType.split(';')[0].trim().toLowerCase()
        : 'audio/webm';
    const hasAudio = rawAudioBase64.length > 0;

    if (!hasAudio && (!query || query.length > 1000)) {
      return Response.json(
        { error: 'A non-empty query under 1000 characters (or voice audio) is required.' },
        { status: 400 }
      );
    }

    if (query.length > 1000) {
      return Response.json(
        { error: 'Query must be under 1000 characters.' },
        { status: 400 }
      );
    }

    if (hasAudio && (rawAudioBase64.length > 3_000_000 || !ALLOWED_AUDIO_MIMES.has(baseMimeType))) {
      return Response.json(
        { error: 'Unsupported or oversized audio recording.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('SAATHI API configuration missing GEMINI_API_KEY');
      return Response.json(
        { error: 'SAATHI AI service is not configured.' },
        { status: 503 }
      );
    }

    const lang = ALLOWED_LANGS.has(body?.lang) ? body.lang : 'kn';
    const residentContext = sanitizeResidentContext(body?.resident);
    const historyTurns = Array.isArray(body?.history)
      ? body.history
          .slice(-6)
          .filter((item) => item && typeof item.text === 'string' && item.text.trim())
          .map((item) => ({
            role: item.sender === 'user' ? 'user' : 'model',
            parts: [{ text: item.text.trim().slice(0, 400) }],
          }))
      : [];

    const userParts = [];
    if (hasAudio) {
      userParts.push({
        text: query
          ? `Listen to the attached voice audio from the resident and respond accordingly. Context note: ${query}`
          : 'Listen to the attached voice audio from the resident. Put their exact spoken words in "transcript", and respond warmly with any requested action or song.',
      });
      userParts.push({
        inlineData: {
          mimeType: baseMimeType,
          data: rawAudioBase64,
        },
      });
    } else {
      userParts.push({ text: query });
    }

    const baseGenerationConfig = {
      temperature: 0.35,
      maxOutputTokens: 512,
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA,
    };

    const payloadBase = {
      systemInstruction: {
        parts: [{ text: buildSystemInstruction(lang, residentContext) }],
      },
      contents: [
        ...historyTurns,
        {
          role: 'user',
          parts: userParts,
        },
      ],
    };

    let upstream = null;
    let activeModel = GEMINI_MODELS[0];

    for (const model of GEMINI_MODELS) {
      activeModel = model;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const modelPayload = {
        ...payloadBase,
        generationConfig: model.startsWith('gemini-2.5')
          ? { ...baseGenerationConfig, thinkingConfig: { thinkingBudget: 0 } }
          : baseGenerationConfig,
      };
      try {
        upstream = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify(modelPayload),
          signal: AbortSignal.timeout(hasAudio ? 20000 : 12000),
        });

        if (upstream.ok) break;

        const errorSnippet = await upstream.text().catch(() => '');
        console.error(`SAATHI Gemini (${model}) error`, upstream.status, errorSnippet.slice(0, 260));

        if (![404, 429, 500, 503].includes(upstream.status)) {
          break;
        }
      } catch (err) {
        console.error(`SAATHI Gemini (${model}) fetch error:`, err?.message || err);
        upstream = null;
      }
    }

    if (!upstream || !upstream.ok) {
      if (looksLikeSongRequest(query)) {
        const songFallback = await resolveSongFallbackResponse(query, lang);
        return Response.json(songFallback);
      }
      return Response.json(
        { error: 'Upstream AI service unavailable.' },
        { status: 502 }
      );
    }

    const geminiData = await upstream.json();
    const rawCandidateText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
    const normalized = normalizeGeminiPayload(rawCandidateText);

    const effectiveQuery = normalized.transcript || query;
    const youtubeTracks =
      normalized.actionType === 'PLAY_MUSIC'
        ? await searchYouTubeEmbeddable(normalized.songQuery || effectiveQuery)
        : [];

    return Response.json({
      ...normalized,
      youtubeTracks,
      source: 'gemini',
      model: activeModel,
    });
  } catch (error) {
    console.error('SAATHI API unexpected error:', error?.message || error);
    return Response.json(
      { error: 'Unable to process SAATHI request.' },
      { status: 500 }
    );
  }
}
