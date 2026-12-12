import { useState } from 'react';
import {
  AlertOctagon,
  Video,
  Calendar,
  Pill,
  Coffee,
  CheckCircle2,
  Activity,
  Droplets,
  Utensils,
  Footprints,
  Stethoscope,
  Circle,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import SaathiAssistant from '../../components/saathi/SaathiAssistant';
import SOSModal from '../../components/emergency/SOSModal';

export default function ResidentDashboard() {
  const {
    currentUser,
    switchRole,
    residents,
    startVideoCall,
    createAssistanceRequest,
    toggleScheduleItem,
    toggleMedicationStatus,
  } = useApp();

  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [infoTab, setInfoTab] = useState('routine'); // 'routine' | 'health'
  const [lastAttendantRequest, setLastAttendantRequest] = useState('');

  const resident =
    (currentUser?.role === 'resident'
      ? residents.find((r) => r.id === currentUser.id || r.name === currentUser.name)
      : null) || residents[0];

  const handleNormalHelp = (helpType) => {
    setLastAttendantRequest(helpType);
    createAssistanceRequest({
      residentId: resident.id,
      residentName: resident.name,
      room: resident.room,
      category: helpType,
      source: 'Resident Portal',
    });
    setTimeout(() => setLastAttendantRequest(''), 4000);
  };

  const handleCallFamily = () => {
    startVideoCall({
      residentId: resident.id,
      peerName: resident.emergencyContact?.name || 'Vikram Rao (Son)',
      peerRole: 'Relative',
      residentName: resident.name,
    });
  };

  const handleCallDoctor = () => {
    startVideoCall({
      residentId: resident.id,
      peerName: resident.assignedDoctorName || 'Dr. Arvind Shenoy',
      peerRole: 'Doctor',
      residentName: resident.name,
    });
  };

  const quickRequests = [
    { label: 'ಕುಡಿಯುವ ನೀರು (Water)', action: () => handleNormalHelp('Drinking Water'), icon: Droplets },
    { label: 'ತಿಂಡಿ / ಊಟ (Food)', action: () => handleNormalHelp('Meal & Snack Help'), icon: Utensils },
    { label: 'ವಾಕಿಂಗ್ ಸಹಾಯ (Walk)', action: () => handleNormalHelp('Walking & Mobility Support'), icon: Footprints },
    { label: 'ಡಾಕ್ಟರ್ ಸಂಪರ್ಕ (Doctor)', action: handleCallDoctor, icon: Stethoscope },
  ];

  return (
    <div className="min-h-dvh bg-[#F7F9F8] py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Senior Header + SOS + Video Call */}
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#D7E1DF] shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <img
                src={resident.photo}
                alt={resident.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border-2 border-[#0F5E59] shrink-0"
              />
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#E5F2F0] text-[#0F5E59] mb-1.5">
                  {resident.room}
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#132221] leading-tight">
                  {resident.name}
                </h1>
                <p className="text-base text-[#0F5E59] font-semibold mt-0.5">
                  {resident.kannadaName || resident.name}
                </p>
                <p className="text-xs sm:text-sm text-[#475856] mt-1">
                  Companion: <strong>{resident.assignedVolunteerName || 'Sneha Hegde'}</strong> • Doctor:{' '}
                  <strong>{resident.assignedDoctorName}</strong>
                </p>
                {residents.length > 1 && (
                  <div className="mt-2.5">
                    <label htmlFor="res-profile-switch" className="sr-only">
                      Switch resident view
                    </label>
                    <select
                      id="res-profile-switch"
                      value={resident.id}
                      onChange={(e) => {
                        const chosen = residents.find((r) => r.id === e.target.value);
                        if (chosen) switchRole('resident', chosen);
                      }}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-[#D7E1DF] bg-[#F7F9F8] text-[#132221] font-semibold outline-none focus:border-[#0F5E59]"
                    >
                      {residents.map((r) => (
                        <option key={r.id} value={r.id}>
                          Viewing: {r.name} ({r.room})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsSOSOpen(true)}
                className="py-4 px-6 rounded-2xl bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold text-base sm:text-lg shadow-sm ui-press flex items-center justify-center gap-3 min-h-[64px]"
              >
                <AlertOctagon className="w-7 h-7 shrink-0" aria-hidden="true" />
                <div className="text-left">
                  <span className="block leading-tight">SOS Emergency</span>
                  <span className="block text-xs font-medium text-white/90 mt-0.5">
                    ತುರ್ತು ಸಹಾಯ / ಎಮರ್ಜೆನ್ಸಿ
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={handleCallFamily}
                className="py-4 px-6 rounded-2xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-bold text-base sm:text-lg shadow-sm ui-press flex items-center justify-center gap-3 min-h-[64px]"
              >
                <Video className="w-7 h-7 shrink-0" aria-hidden="true" />
                <div className="text-left">
                  <span className="block leading-tight">Family Video Call</span>
                  <span className="block text-xs font-medium text-[#D7E1DF] mt-0.5">
                    {resident.emergencyContact?.name || 'Vikram Rao'}
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Non-Emergency Quick Attendant Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#D7E1DF] shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <h2 className="text-sm sm:text-base font-bold text-[#132221]">
              ದೈನಂದಿನ ಸಹಾಯ / Quick Attendant Requests
            </h2>
            {lastAttendantRequest && (
              <span
                role="status"
                className="text-xs font-semibold text-[#15803D] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full"
              >
                Logged for Floor Team: {lastAttendantRequest}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickRequests.map((req) => {
              const Icon = req.icon;
              return (
                <button
                  key={req.label}
                  type="button"
                  onClick={req.action}
                  className="p-4 rounded-xl bg-[#F7F9F8] hover:bg-[#E5F2F0] border border-[#D7E1DF] hover:border-[#0F5E59] text-[#132221] font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 min-h-[58px] ui-press text-left"
                >
                  <Icon className="w-5 h-5 text-[#0F5E59] shrink-0" aria-hidden="true" />
                  <span>{req.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Two-Zone Core Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Focus: SAATHI Voice */}
          <div className="lg:col-span-7">
            <SaathiAssistant
              resident={resident}
              onTriggerSOS={() => setIsSOSOpen(true)}
              onStartCall={handleCallFamily}
            />
          </div>

          {/* Right Column: Clean 2-View Toggle to reduce senior screen density */}
          <div className="lg:col-span-5 space-y-5">
            <div
              role="tablist"
              aria-label="Daily overview sections"
              className="grid grid-cols-2 gap-2 bg-[#EEF3F1] p-1.5 rounded-2xl border border-[#D7E1DF]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={infoTab === 'routine'}
                onClick={() => setInfoTab('routine')}
                className={`py-3.5 px-3 rounded-xl font-bold text-sm ui-press flex items-center justify-center gap-2 ${
                  infoTab === 'routine'
                    ? 'bg-white text-[#0F5E59] shadow-xs border border-[#D7E1DF]'
                    : 'text-[#475856] hover:text-[#132221]'
                }`}
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>My Day &amp; Meals</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={infoTab === 'health'}
                onClick={() => setInfoTab('health')}
                className={`py-3.5 px-3 rounded-xl font-bold text-sm ui-press flex items-center justify-center gap-2 ${
                  infoTab === 'health'
                    ? 'bg-white text-[#0F5E59] shadow-xs border border-[#D7E1DF]'
                    : 'text-[#475856] hover:text-[#132221]'
                }`}
              >
                <Pill className="w-4 h-4" aria-hidden="true" />
                <span>Meds &amp; Vitals</span>
              </button>
            </div>

            {infoTab === 'routine' && (
              <div className="space-y-5">
                {/* Interactive Daily Routine */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D7E1DF] shadow-sm space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#EEF3F1]">
                    <div className="p-2 bg-[#E5F2F0] rounded-lg text-[#0F5E59]">
                      <Calendar className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#132221]">
                        ಇಂದಿನ ದಿನಚರಿ (Today’s Routine)
                      </h2>
                      <p className="text-xs text-[#475856]">Tap any step to check it off</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {resident.dailySchedule?.map((item, idx) => (
                      <button
                        key={`${item.time}-${idx}`}
                        type="button"
                        aria-pressed={item.done}
                        onClick={() => toggleScheduleItem(resident.id, idx)}
                        className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 text-sm ui-press ${
                          item.done
                            ? 'bg-[#E5F2F0] border-[#B4C5C2] text-[#475856] line-through'
                            : 'bg-[#F7F9F8] border-[#D7E1DF] text-[#132221] hover:border-[#0F5E59]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-[#0F5E59] tabular-nums shrink-0 text-xs">
                            {item.time}
                          </span>
                          <span>{item.task}</span>
                        </div>
                        {item.done ? (
                          <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#8AA29E] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nutritional Meals */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D7E1DF] shadow-sm space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#EEF3F1]">
                    <div className="p-2 bg-[#EEF3F1] rounded-lg text-[#0F5E59]">
                      <Coffee className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#132221]">
                        ಇಂದಿನ ಊಟದ ಮೆನು (Meals Today)
                      </h2>
                      <p className="text-xs text-[#475856]">Fresh, low-sodium campus kitchen</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                    <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="font-bold text-[#132221] block mb-0.5 text-xs">ತಿಂಡಿ (Breakfast)</span>
                      <p className="text-[#475856]">{resident.mealsToday?.breakfast}</p>
                    </div>
                    <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="font-bold text-[#132221] block mb-0.5 text-xs">ಮಧ್ಯಾಹ್ನದ ಊಟ (Lunch)</span>
                      <p className="text-[#475856]">{resident.mealsToday?.lunch}</p>
                    </div>
                    <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="font-bold text-[#132221] block mb-0.5 text-xs">ಸಂಜೆ ಕಾಫಿ (Evening Tea)</span>
                      <p className="text-[#475856]">{resident.mealsToday?.snack}</p>
                    </div>
                    <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="font-bold text-[#132221] block mb-0.5 text-xs">ರಾತ್ರಿ ಊಟ (Dinner)</span>
                      <p className="text-[#475856]">{resident.mealsToday?.dinner}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {infoTab === 'health' && (
              <div className="space-y-5">
                {/* Medications Checklist */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D7E1DF] shadow-sm space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#EEF3F1]">
                    <div className="p-2 bg-[#EEF3F1] rounded-lg text-[#0F5E59]">
                      <Pill className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#132221]">
                        ಮಾತ್ರೆಗಳ ವೇಳಾಪಟ್ಟಿ (Medications)
                      </h2>
                      <p className="text-xs text-[#475856]">Tap a medicine to update status</p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {resident.medications?.map((med, idx) => (
                      <button
                        key={`${med.name}-${idx}`}
                        type="button"
                        aria-pressed={med.status === 'Taken'}
                        onClick={() => toggleMedicationStatus(resident.id, idx)}
                        className="w-full text-left p-3.5 bg-[#F7F9F8] hover:bg-[#EEF3F1] rounded-xl border border-[#D7E1DF] flex items-center justify-between gap-3 text-sm ui-press"
                      >
                        <div>
                          <p className="font-bold text-[#132221]">{med.name}</p>
                          <p className="text-[#475856] text-xs">{med.time} • {med.purpose}</p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 ${
                            med.status === 'Taken'
                              ? 'bg-emerald-50 text-[#15803D] border border-emerald-200'
                              : 'bg-amber-50 text-[#B45309] border border-amber-200'
                          }`}
                        >
                          {med.status === 'Taken' ? 'Taken' : 'Upcoming'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vitals Summary */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D7E1DF] shadow-sm space-y-4">
                  <h2 className="text-base sm:text-lg font-bold text-[#132221] flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#0F5E59]" aria-hidden="true" />
                    <span>ಇತ್ತೀಚಿನ ಆರೋಗ್ಯ ತಪಾಸಣೆ (Latest Vitals)</span>
                  </h2>
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div className="p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="text-xs font-semibold text-[#475856] block">BP</span>
                      <span className="text-base sm:text-lg font-bold text-[#132221] tabular-nums mt-0.5 block">
                        {resident.vitals?.bp}
                      </span>
                    </div>
                    <div className="p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="text-xs font-semibold text-[#475856] block">Pulse</span>
                      <span className="text-base sm:text-lg font-bold text-[#132221] tabular-nums mt-0.5 block">
                        {resident.vitals?.heartRate} bpm
                      </span>
                    </div>
                    <div className="p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="text-xs font-semibold text-[#475856] block">SpO2</span>
                      <span className="text-base sm:text-lg font-bold text-[#15803D] tabular-nums mt-0.5 block">
                        {resident.vitals?.spo2}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
    </div>
  );
}
