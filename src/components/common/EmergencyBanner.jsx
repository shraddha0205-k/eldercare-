import { useSyncExternalStore } from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import {
  subscribeEmergencySound,
  getEmergencySoundPlaying,
  stopEmergencyAlertSound,
} from '../../utils/soundAlerts';

export default function EmergencyBanner() {
  const { emergencyAlerts, updateEmergencyStatus } = useApp();
  const navigate = useNavigate();
  const isSosAudioPlaying = useSyncExternalStore(
    subscribeEmergencySound,
    getEmergencySoundPlaying
  );

  const activeAlert = emergencyAlerts.find(
    (a) => a.status === 'Active' || a.status === 'Responding'
  );

  if (!activeAlert) return null;

  const isCritical = activeAlert.status === 'Active';

  return (
    <div
      className={`w-full text-white px-4 py-3 border-b ${
        isCritical
          ? 'bg-[#B91C1C] border-[#991B1B]'
          : 'bg-[#B45309] border-[#92400E]'
      }`}
      role="alert"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-white/15 rounded-lg shrink-0">
            <AlertTriangle className="w-5 h-5 text-white" aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-xs px-2 py-0.5 bg-white text-[#991B1B] rounded">
                {activeAlert.status === 'Active' ? 'Active SOS Alert' : 'Nurse Responding'}
              </span>
              <span className="font-semibold text-sm sm:text-base">
                {activeAlert.residentName} ({activeAlert.room})
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/95 mt-0.5">
              <strong>{activeAlert.type}:</strong> {activeAlert.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isSosAudioPlaying && (
            <button
              type="button"
              onClick={stopEmergencyAlertSound}
              className="px-3 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 ui-press"
            >
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Silence Audio</span>
            </button>
          )}

          {activeAlert.status === 'Active' && (
            <button
              type="button"
              onClick={() => updateEmergencyStatus(activeAlert.id, 'Responding', 'Staff dispatched to room')}
              className="px-3.5 py-2 bg-white text-[#991B1B] font-semibold rounded-lg text-xs hover:bg-rose-50 ui-press"
            >
              Acknowledge &amp; Dispatch
            </button>
          )}

          {activeAlert.status === 'Responding' && (
            <button
              type="button"
              onClick={() => updateEmergencyStatus(activeAlert.id, 'Resolved', 'Medical team stabilized resident')}
              className="px-3.5 py-2 bg-[#15803D] text-white font-semibold rounded-lg text-xs hover:bg-[#166534] flex items-center gap-1.5 ui-press"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mark Resolved</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate('/admin/dashboard?tab=emergency')}
            className="px-3.5 py-2 bg-black/25 hover:bg-black/40 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 ui-press"
          >
            <span>Emergency Desk</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
