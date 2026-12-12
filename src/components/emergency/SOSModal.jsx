import { useState, useSyncExternalStore } from 'react';
import {
  AlertOctagon,
  PhoneCall,
  Activity,
  HeartPulse,
  UserX,
  ShieldAlert,
  CheckCircle2,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import {
  subscribeEmergencySound,
  getEmergencySoundPlaying,
  stopEmergencyAlertSound,
} from '../../utils/soundAlerts';
import Modal from '../common/Modal';

export default function SOSModal({ isOpen, onClose }) {
  const { currentUser, residents, triggerEmergency } = useApp();
  const isSosAudioPlaying = useSyncExternalStore(
    subscribeEmergencySound,
    getEmergencySoundPlaying
  );
  const [selectedCategory, setSelectedCategory] = useState('Medical emergency');
  const [customNote, setCustomNote] = useState('');
  const [isSent, setIsSent] = useState(false);

  const matchedResident =
    residents.find((r) => r.id === currentUser?.id || r.name === currentUser?.name) ||
    residents[0];

  const contactName = matchedResident?.emergencyContact?.name || 'Vikram Rao';
  const contactRel = matchedResident?.emergencyContact?.relationship || 'Family Contact';
  const contactPhone = matchedResident?.emergencyContact?.phone || '+91 98451 23456';
  const displayResidentName =
    currentUser?.role === 'resident' && currentUser?.name
      ? currentUser.name
      : matchedResident?.name || 'Ramachandra Rao';
  const displayRoom =
    currentUser?.role === 'resident' && currentUser?.room
      ? currentUser.room
      : matchedResident?.room || 'Room 104 (Lotus Wing)';

  const categories = [
    {
      id: 'Medical emergency',
      title: 'ವೈದ್ಯಕೀಯ ತುರ್ತು (Medical Emergency)',
      hindi: 'चिकित्सा आपातकाल',
      sub: 'Chest pain, breathing difficulty, severe pain',
      icon: HeartPulse,
    },
    {
      id: 'Fall or injury',
      title: 'ಕೆಳಗೆ ಬಿದ್ದೆ ಅಥವಾ ಪೆಟ್ಟು (Fall or Injury)',
      hindi: 'गिर गए या चोट लगी',
      sub: 'Slipped on floor, difficulty standing, injury',
      icon: UserX,
    },
    {
      id: 'Feeling unwell',
      title: 'ಅಸ್ವಸ್ಥತೆ / ತಲೆಸುತ್ತು (Feeling Unwell)',
      hindi: 'चक्कर या घबराहट',
      sub: 'Dizziness, nausea, sudden weakness',
      icon: Activity,
    },
    {
      id: 'Need immediate assistance',
      title: 'ತಕ್ಷಣದ ಸಹಾಯ (Immediate Staff Help)',
      hindi: 'तुरंत मदद चाहिए',
      sub: 'Request bedside nurse or caretaker now',
      icon: ShieldAlert,
    },
  ];

  const handleSendSOS = () => {
    triggerEmergency({
      residentId: matchedResident?.id || 'res-1',
      residentName: displayResidentName,
      room: displayRoom,
      type: selectedCategory,
      description: customNote || `Resident requested immediate help for: ${selectedCategory}`,
      relativeName: `${contactName} (${contactRel})`,
      relativePhone: contactPhone,
    });
    setIsSent(true);
  };

  const handleResetAndClose = () => {
    setIsSent(false);
    setCustomNote('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      titleId="sos-modal-title"
      maxWidthClass="max-w-2xl"
      borderClass="border-[#B91C1C]"
    >
      {/* Header */}
      <div className="bg-[#B91C1C] text-white p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/15 rounded-xl shrink-0">
            <AlertOctagon className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <div>
            <h2 id="sos-modal-title" className="text-lg sm:text-xl font-bold">
              ತುರ್ತು ಸಹಾಯ / Emergency SOS
            </h2>
            <p className="text-xs sm:text-sm text-white/90">
              {displayResidentName} ({displayRoom})
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close SOS modal"
          className="p-2 text-white/85 hover:text-white rounded-lg bg-white/15 hover:bg-white/25 ui-press"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-7 space-y-6 overflow-y-auto">
        {!isSent ? (
          <>
            <div>
              <p className="text-base font-bold text-[#132221] mb-3">
                1. ಸಮಸ್ಯೆಯ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ (Select Emergency Type)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Emergency type">
                {categories.map((c) => {
                  const Icon = c.icon;
                  const isSelected = selectedCategory === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedCategory(c.id)}
                      className={`p-4 rounded-xl border text-left ui-press flex items-start gap-3 ${
                        isSelected
                          ? 'border-[#B91C1C] bg-rose-50 ring-2 ring-[#B91C1C]/20'
                          : 'border-[#D7E1DF] bg-white hover:bg-[#F7F9F8]'
                      }`}
                    >
                      <div
                        className={`p-2.5 rounded-lg shrink-0 ${
                          isSelected ? 'bg-[#B91C1C] text-white' : 'bg-[#EEF3F1] text-[#132221]'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-[#132221] leading-snug">{c.title}</p>
                        <p className="text-xs text-[#991B1B] font-semibold mt-0.5">{c.hindi}</p>
                        <p className="text-xs text-[#475856] mt-1">{c.sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="sos-custom-note" className="block text-sm font-bold text-[#132221] mb-1.5">
                2. ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ (Optional Details)
              </label>
              <input
                id="sos-custom-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="ಉದಾಹರಣೆಗೆ: ಸ್ನಾನದ ಕೋಣೆಯಲ್ಲಿ ಕಾಲು ಜಾರಿದೆ / ತಲೆಸುತ್ತು..."
                className="w-full px-4 py-3 rounded-xl border border-[#B4C5C2] focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/20 text-sm outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleSendSOS}
              className="w-full py-4 px-6 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold text-base sm:text-lg tracking-wide shadow-md ui-press flex items-center justify-center gap-3"
            >
              <AlertOctagon className="w-6 h-6" aria-hidden="true" />
              <span>ಈಗಲೇ ತುರ್ತು ಸಹಾಯ ಕೋರಿ / Send Emergency SOS</span>
            </button>

            <div className="p-3.5 bg-[#EEF3F1] border border-[#D7E1DF] rounded-xl flex items-start gap-3 text-[#475856] text-xs sm:text-sm">
              <Volume2 className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Sounds an immediate alert at the Duty Nurse Station, notifies campus administration, and flags {contactName} ({contactRel}).
              </p>
            </div>
          </>
        ) : (
          <div className="text-center py-5 space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center border-2 border-[#15803D]">
              <CheckCircle2 className="w-9 h-9 text-[#15803D]" aria-hidden="true" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#132221]">
                ಸಹಾಯ ಬರುತ್ತಿದೆ / Help Is On the Way
              </h3>
              <p className="text-[#475856] text-sm sm:text-base mt-2 max-w-md mx-auto">
                ಆತಂಕಪಡಬೇಡಿ. ಡ್ಯೂಟಿ ನರ್ಸ್ ಮತ್ತು ಕೇರ್‌ಟೇಕರ್ ({displayRoom}) ತಕ್ಷಣ ಬರುತ್ತಿದ್ದಾರೆ.
              </p>
            </div>

            <div className="p-4 bg-[#F7F9F8] border border-[#D7E1DF] rounded-xl max-w-md mx-auto text-left space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#475856]">Alert Status</span>
                <span className="font-bold text-[#B91C1C]">Active SOS Dispatched</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#475856]">Category</span>
                <span className="font-semibold text-[#132221]">{selectedCategory}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#475856]">Family Contact</span>
                <span className="font-semibold text-[#132221] tabular-nums">
                  {contactName} ({contactPhone})
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                className="w-full sm:w-auto px-6 py-3 bg-[#15803D] hover:bg-[#166534] text-white font-semibold rounded-xl flex items-center justify-center gap-2 text-sm ui-press"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Call {contactRel}</span>
              </a>
              {isSosAudioPlaying && (
                <button
                  type="button"
                  onClick={stopEmergencyAlertSound}
                  className="w-full sm:w-auto px-5 py-3 bg-[#B45309] hover:bg-[#92400E] text-white font-semibold rounded-xl flex items-center justify-center gap-2 text-sm ui-press"
                >
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                  <span>Silence SOS Audio</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full sm:w-auto px-6 py-3 bg-[#132221] hover:bg-[#102624] text-white font-semibold rounded-xl text-sm ui-press"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
