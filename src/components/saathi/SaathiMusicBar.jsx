import { useEffect, useRef, useState } from 'react';
import { Music, Square, SkipForward, ExternalLink, Radio } from 'lucide-react';
import { SAATHI_TRACK_LIST } from '../../utils/musicPlayer';

let ytApiPromise = null;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') {
        try {
          previousReady();
        } catch {
          // Ignore prior callback error
        }
      }
      resolve(window.YT);
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export default function SaathiMusicBar({
  musicSession,
  onSelectSynthTrack,
  onFallbackToSynth,
  onStopSong,
}) {
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const tracks = musicSession?.mode === 'youtube' ? musicSession.tracks || [] : [];
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [ytStatusText, setYtStatusText] = useState('Loading YouTube audio...');

  const onFallbackRef = useRef(onFallbackToSynth);
  useEffect(() => {
    onFallbackRef.current = onFallbackToSynth;
  }, [onFallbackToSynth]);

  const currentYtTrack =
    musicSession?.mode === 'youtube' ? tracks[candidateIdx] || tracks[0] || null : null;
  const currentVideoId = currentYtTrack?.videoId || '';

  useEffect(() => {
    if (musicSession?.mode !== 'youtube' || !currentVideoId) return undefined;

    let cancelled = false;

    const mountPlayer = async () => {
      try {
        const YT = await loadYouTubeIframeApi();
        if (cancelled || !hostRef.current) return;

        hostRef.current.innerHTML = '';
        const slot = document.createElement('div');
        hostRef.current.appendChild(slot);

        playerRef.current = new YT.Player(slot, {
          videoId: currentVideoId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              if (cancelled) return;
              setYtStatusText('Playing via YouTube');
              try {
                e.target.playVideo();
              } catch {
                // Ignore browser autoplay policy block; user can tap play on iframe
              }
            },
            onStateChange: (e) => {
              if (cancelled) return;
              if (e.data === YT.PlayerState.PLAYING) {
                setYtStatusText('Playing via YouTube');
              } else if (e.data === YT.PlayerState.PAUSED) {
                setYtStatusText('Paused');
              } else if (e.data === YT.PlayerState.ENDED && candidateIdx + 1 < tracks.length) {
                setCandidateIdx((idx) => idx + 1);
              }
            },
            onError: () => {
              if (cancelled) return;
              if (candidateIdx + 1 < tracks.length) {
                setYtStatusText('Switching to next playable YouTube match...');
                setCandidateIdx((idx) => idx + 1);
              } else {
                onFallbackRef.current?.();
              }
            },
          },
        });
      } catch {
        if (!cancelled) {
          onFallbackRef.current?.();
        }
      }
    };

    mountPlayer();

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore YT destroy errors
        }
        playerRef.current = null;
      }
    };
  }, [musicSession?.mode, currentVideoId, candidateIdx, tracks.length]);

  if (!musicSession) return null;

  if (musicSession.mode === 'youtube' && currentYtTrack) {
    return (
      <div
        role="region"
        aria-label="YouTube music player"
        className="bg-[#E5F2F0] border-b border-[#B4C5C2] px-4 py-3 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#0F5E59] text-white flex items-center justify-center shrink-0">
              <Music className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-[#102624] truncate">
                Now Playing: {currentYtTrack.title}
              </p>
              <p className="text-xs text-[#475856] truncate">
                {currentYtTrack.author} · {ytStatusText}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {tracks.length > 1 && (
              <button
                type="button"
                onClick={() => setCandidateIdx((idx) => (idx + 1) % tracks.length)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#B4C5C2] hover:border-[#0F5E59] text-[#132221] text-xs font-semibold ui-press"
              >
                <SkipForward className="w-3.5 h-3.5 text-[#0F5E59]" aria-hidden="true" />
                <span>Next Result</span>
              </button>
            )}

            <button
              type="button"
              onClick={onFallbackToSynth}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#B4C5C2] hover:border-[#0F5E59] text-[#132221] text-xs font-semibold ui-press"
            >
              <Radio className="w-3.5 h-3.5 text-[#0F5E59]" aria-hidden="true" />
              <span>Offline Tune</span>
            </button>

            <a
              href={`https://www.youtube.com/watch?v=${currentYtTrack.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open song on YouTube"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#B4C5C2] hover:border-[#0F5E59] text-[#132221] text-xs font-semibold ui-press"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#0F5E59]" aria-hidden="true" />
              <span className="hidden sm:inline">YouTube</span>
            </a>

            <button
              type="button"
              onClick={onStopSong}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-semibold ui-press"
            >
              <Square className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>Stop Song</span>
            </button>
          </div>
        </div>

        <div className="w-full max-w-md aspect-video max-h-44 rounded-xl overflow-hidden bg-[#102624] border border-[#B4C5C2]">
          <div ref={hostRef} className="w-full h-full" />
        </div>
      </div>
    );
  }

  const synthTrack = musicSession.track;
  if (!synthTrack) return null;

  return (
    <div
      role="region"
      aria-label="Music player controls"
      className="bg-[#E5F2F0] border-b border-[#B4C5C2] px-4 py-3 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#0F5E59] text-white flex items-center justify-center shrink-0">
            <Music className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#102624]">
              Now Playing: {synthTrack.title}
            </p>
            <p className="text-xs text-[#475856]">{synthTrack.subtitle} · Built-in Audio</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onStopSong}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-semibold ui-press"
        >
          <Square className="w-3 h-3 fill-current" aria-hidden="true" />
          <span>Stop Song</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Switch song track">
        {SAATHI_TRACK_LIST.map((track) => {
          const active = synthTrack.id === track.id;
          return (
            <button
              key={track.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectSynthTrack(track.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium ui-press ${
                active
                  ? 'bg-[#0F5E59] text-white'
                  : 'bg-white border border-[#B4C5C2] text-[#132221] hover:border-[#0F5E59]'
              }`}
            >
              {track.title.split(' (')[0]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
