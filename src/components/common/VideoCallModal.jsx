import { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Volume2,
  VolumeX,
  Heart,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import ramchandraPortrait from '../../assets/resident-ramachandra.jpg';
import Modal from './Modal';

export default function VideoCallModal() {
  const { activeCall, endVideoCall, residents, doctors } = useApp();

  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isVideoDisabled, setIsVideoDisabled] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [nowTs, setNowTs] = useState(() => Date.now());
  const [cameraAccess, setCameraAccess] = useState(false);
  const [reactionSent, setReactionSent] = useState(false);

  const localVideoRef = useRef(null);
  const reactionTimerRef = useRef(null);

  useEffect(() => () => {
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
  }, []);

  useEffect(() => {
    if (!activeCall) return undefined;
    const timer = setInterval(() => {
      setNowTs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [activeCall]);

  useEffect(() => {
    let stream = null;
    if (activeCall && !isVideoDisabled) {
      navigator.mediaDevices
        ?.getUserMedia({ video: true, audio: true })
        .then((s) => {
          stream = s;
          setCameraAccess(true);
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = s;
          }
        })
        .catch(() => {
          setCameraAccess(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [activeCall, isVideoDisabled]);

  const callDuration = activeCall?.startedAt
    ? Math.max(0, Math.floor((nowTs - activeCall.startedAt) / 1000))
    : 0;

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendGreeting = () => {
    setReactionSent(true);
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    reactionTimerRef.current = setTimeout(() => setReactionSent(false), 2400);
  };

  const matchedResident = activeCall
    ? residents.find((r) => r.id === activeCall.residentId || r.name === activeCall.residentName)
    : null;
  const matchedDoctor = activeCall
    ? doctors.find((d) => d.name === activeCall.peerName)
    : null;

  const remotePhoto =
    activeCall?.peerRole === 'Doctor'
      ? matchedDoctor?.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80'
      : activeCall?.peerRole === 'Relative'
      ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80'
      : matchedResident?.photo || ramchandraPortrait;

  return (
    <Modal
      isOpen={Boolean(activeCall)}
      onClose={endVideoCall}
      titleId="video-call-dialog-title"
      maxWidthClass="max-w-4xl"
      borderClass="border-[#284E4A]"
      backdropClass="bg-[#0D1A19]/85 backdrop-blur-sm"
    >
      {activeCall && (
        <div className="bg-[#102624] text-white flex flex-col h-[82dvh] max-h-[720px]">
          {/* Call Header */}
          <div className="p-4 sm:px-6 bg-[#0D1F1E] border-b border-[#1E3B38] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 id="video-call-dialog-title" className="font-bold text-base sm:text-lg text-white">
                    {activeCall.peerName || 'Resident'}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-[#173532] text-[#A7DBD6] border border-[#284E4A] font-medium">
                    {activeCall.peerRole || 'Connected'}
                  </span>
                </div>
                <p className="text-xs text-[#A9BEB9]">
                  Session with {activeCall.residentName || 'Ramachandra Rao'}
                </p>
              </div>
            </div>

            <span className="px-3 py-1 bg-[#173532] rounded-lg text-xs sm:text-sm font-mono font-semibold text-[#7CE3D8] border border-[#284E4A] tabular-nums">
              {formatTimer(callDuration)}
            </span>
          </div>

          {/* Remote Video Area */}
          <div className="relative flex-1 bg-[#0C1918] flex flex-col items-center justify-center overflow-hidden p-6">
            <img
              src={remotePhoto}
              alt={activeCall.peerName || 'Connected caller'}
              className="w-40 h-40 sm:w-56 sm:h-56 object-cover object-top rounded-full border-4 border-[#0F5E59] shadow-xl"
            />
            <span className="mt-4 px-3 py-1 bg-[#173532] text-[#7CE3D8] font-semibold text-xs rounded-full border border-[#284E4A]">
              Audio &amp; Video Connected
            </span>
            <p className="mt-3 text-white text-sm sm:text-base font-medium">
              Connected with {activeCall.peerName}
            </p>
            <p className="text-xs text-[#8AA29E] mt-1">
              Encrypted peer video channel
            </p>

            {reactionSent && (
              <div
                role="status"
                className="mt-4 px-4 py-2 bg-[#0F5E59] text-white font-semibold rounded-full shadow-lg text-xs flex items-center gap-1.5 border border-[#7CE3D8]/40 ui-toast-enter"
              >
                <Heart className="w-3.5 h-3.5 text-rose-300 fill-rose-300" aria-hidden="true" />
                <span>Warm greeting sent</span>
              </div>
            )}

            {/* Local Preview */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-28 h-36 sm:w-40 sm:h-48 bg-[#173532] rounded-xl overflow-hidden shadow-xl border border-[#284E4A] flex flex-col items-center justify-center">
              {cameraAccess && !isVideoDisabled ? (
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover mirror"
                />
              ) : (
                <div className="text-center p-2 text-[#D7E1DF]">
                  <p className="text-xs font-semibold">
                    {isVideoDisabled ? 'Camera Off' : 'Local Preview'}
                  </p>
                </div>
              )}
              <span className="absolute bottom-1.5 left-2 text-xs bg-black/60 text-white px-1.5 py-0.5 rounded">
                You
              </span>
            </div>
          </div>

          {/* Call Controls Bar */}
          <div className="p-4 sm:p-5 bg-[#0D1F1E] border-t border-[#1E3B38] flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              aria-pressed={isMicMuted}
              onClick={() => setIsMicMuted(!isMicMuted)}
              aria-label={isMicMuted ? 'Unmute microphone' : 'Mute microphone'}
              className={`p-3.5 rounded-full ui-press ${
                isMicMuted
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-[#173532] text-white hover:bg-[#1E4440]'
              }`}
            >
              {isMicMuted ? <MicOff className="w-5 h-5" aria-hidden="true" /> : <Mic className="w-5 h-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              aria-pressed={isVideoDisabled}
              onClick={() => setIsVideoDisabled(!isVideoDisabled)}
              aria-label={isVideoDisabled ? 'Turn camera on' : 'Turn camera off'}
              className={`p-3.5 rounded-full ui-press ${
                isVideoDisabled
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-[#173532] text-white hover:bg-[#1E4440]'
              }`}
            >
              {isVideoDisabled ? <VideoOff className="w-5 h-5" aria-hidden="true" /> : <Video className="w-5 h-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={handleSendGreeting}
              aria-label="Send warm greeting"
              className="p-3.5 rounded-full bg-[#0F5E59] hover:bg-[#0B4743] text-white ui-press"
            >
              <Heart className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-pressed={isSpeakerMuted}
              onClick={() => setIsSpeakerMuted(!isSpeakerMuted)}
              aria-label={isSpeakerMuted ? 'Unmute speaker' : 'Mute speaker'}
              className={`p-3.5 rounded-full ui-press ${
                isSpeakerMuted
                  ? 'bg-[#B45309] text-white'
                  : 'bg-[#173532] text-white hover:bg-[#1E4440]'
              }`}
            >
              {isSpeakerMuted ? <VolumeX className="w-5 h-5" aria-hidden="true" /> : <Volume2 className="w-5 h-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={endVideoCall}
              className="px-6 py-3.5 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold text-sm flex items-center gap-2 ui-press"
            >
              <PhoneOff className="w-5 h-5" aria-hidden="true" />
              <span>End Call</span>
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
