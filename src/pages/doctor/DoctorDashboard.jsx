import { useState } from 'react';
import {
  Stethoscope,
  Activity,
  Video,
  FileText,
  Pill,
  Plus,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useApp } from '../../context/useApp';
import { getFutureDateISO } from '../../utils/formatters';

function vitalsFromResident(resident) {
  return {
    bp: String(resident?.vitals?.bp || '120/80').replace(/\s*mmHg/i, '').trim(),
    heartRate: String(resident?.vitals?.heartRate ?? '72'),
    spo2: String(resident?.vitals?.spo2 ?? '98'),
    temperature: String(resident?.vitals?.temperature ?? '98.4'),
    bloodSugar: String(resident?.vitals?.bloodSugar ?? '115'),
    weight: String(resident?.vitals?.weight ?? '65'),
  };
}

export default function DoctorDashboard() {
  const {
    currentUser,
    residents,
    doctors,
    updateResidentVitals,
    addConsultationNote,
    addMedication,
    consultationNotes,
    startVideoCall,
  } = useApp();

  const activeDoctor =
    currentUser?.role === 'doctor'
      ? currentUser
      : doctors?.[0] || { id: 'doc-1', name: 'Dr. Arvind Shenoy' };

  const [selectedResidentId, setSelectedResidentId] = useState(residents[0]?.id || 'res-1');
  const [rosterScope, setRosterScope] = useState('all'); // 'assigned' | 'all'
  const [activeTab, setActiveTab] = useState('vitals'); // 'vitals' | 'notes' | 'medications'

  const initialRes = residents.find((r) => r.id === selectedResidentId) || residents[0];
  const [vitalsForm, setVitalsForm] = useState(() => vitalsFromResident(initialRes));

  const [noteForm, setNoteForm] = useState(() => ({
    diagnosis: '',
    prescription: '',
    nextReview: getFutureDateISO(7),
  }));

  const [medForm, setMedForm] = useState({
    name: '',
    time: '08:00 AM (After Breakfast)',
    purpose: '',
  });

  const assignedResidents = residents.filter(
    (r) =>
      r.assignedDoctorId === activeDoctor?.id ||
      r.assignedDoctorName === activeDoctor?.name
  );

  const visibleResidents =
    rosterScope === 'assigned' && assignedResidents.length > 0 ? assignedResidents : residents;

  const selectedResident =
    residents.find((r) => r.id === selectedResidentId) || residents[0];

  const residentNotes = consultationNotes.filter(
    (n) => n.residentId === selectedResident?.id
  );

  const handleSelectResident = (resident) => {
    setSelectedResidentId(resident.id);
    setVitalsForm(vitalsFromResident(resident));
  };

  const handleVitalsSubmit = (e) => {
    e.preventDefault();
    if (!selectedResident) return;
    updateResidentVitals(selectedResident.id, {
      bp: `${vitalsForm.bp.replace(/\s*mmHg/i, '').trim()} mmHg`,
      heartRate: Number(vitalsForm.heartRate),
      spo2: Number(vitalsForm.spo2),
      temperature: Number(vitalsForm.temperature),
      bloodSugar: Number(vitalsForm.bloodSugar),
      weight: Number(vitalsForm.weight),
    });
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!selectedResident || !noteForm.diagnosis.trim()) return;

    addConsultationNote({
      residentId: selectedResident.id,
      residentName: selectedResident.name,
      doctorId: activeDoctor?.id || 'doc-1',
      doctorName: activeDoctor?.name || 'Dr. Arvind Shenoy',
      diagnosis: noteForm.diagnosis.trim(),
      prescription: noteForm.prescription.trim(),
      nextReview: noteForm.nextReview,
    });

    setNoteForm({ diagnosis: '', prescription: '', nextReview: getFutureDateISO(7) });
  };

  const handleMedSubmit = (e) => {
    e.preventDefault();
    if (!selectedResident || !medForm.name.trim()) return;
    addMedication(selectedResident.id, {
      name: medForm.name.trim(),
      time: medForm.time.trim(),
      purpose: medForm.purpose.trim() || 'Routine therapy',
    });
    setMedForm({ name: '', time: '08:00 AM (After Breakfast)', purpose: '' });
  };

  const handleStartConsultationCall = () => {
    if (!selectedResident) return;
    startVideoCall({
      residentId: selectedResident.id,
      peerName: selectedResident.name,
      peerRole: 'Resident',
      residentName: selectedResident.name,
    });
  };

  const chartTooltipStyle = {
    backgroundColor: '#102624',
    border: '1px solid #284E4A',
    borderRadius: '10px',
    color: '#FFFFFF',
    fontSize: '12px',
  };

  return (
    <div className="min-h-dvh bg-[#F7F9F8] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Doctor Header */}
        <div className="bg-[#102624] rounded-2xl p-6 sm:p-8 text-white border border-[#1E3B38] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#0F5E59] border border-[#286862] flex items-center justify-center text-[#7CE3D8] shrink-0">
              <Stethoscope className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#173532] text-[#7CE3D8] border border-[#284E4A]">
                  Clinical Desk
                </span>
                <span className="text-xs text-[#A9BEB9]">
                  Consultant: <strong className="text-white">{activeDoctor?.name || 'Dr. Arvind Shenoy'}</strong>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">
                Geriatric Rounds &amp; Telemedicine
              </h1>
              <p className="text-xs sm:text-sm text-[#A9BEB9] mt-1">
                Review multi-day trends, log clinical vitals, update medications, and conduct video consults.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartConsultationCall}
            className="px-5 py-3 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm flex items-center gap-2 border border-[#286862] ui-press"
          >
            <Video className="w-4 h-4" aria-hidden="true" />
            <span>Video Consult {selectedResident?.name.split(' ')[0]}</span>
          </button>
        </div>

        {/* Resident Selector */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D7E1DF] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold text-[#475856]">Select Resident Chart</p>
            <div role="group" aria-label="Filter patient roster" className="flex items-center gap-1 bg-[#EEF3F1] p-1 rounded-xl border border-[#D7E1DF]">
              <button
                type="button"
                aria-pressed={rosterScope === 'all'}
                onClick={() => setRosterScope('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  rosterScope === 'all' ? 'bg-white text-[#132221] shadow-xs' : 'text-[#475856]'
                }`}
              >
                All Residents ({residents.length})
              </button>
              <button
                type="button"
                aria-pressed={rosterScope === 'assigned'}
                onClick={() => setRosterScope('assigned')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  rosterScope === 'assigned' ? 'bg-white text-[#132221] shadow-xs' : 'text-[#475856]'
                }`}
              >
                My Assigned ({assignedResidents.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {visibleResidents.map((r) => {
              const isSelected = selectedResident?.id === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectResident(r)}
                  className={`p-3.5 rounded-xl border text-left ui-press flex items-center gap-3 ${
                    isSelected
                      ? 'border-[#0F5E59] bg-[#E5F2F0] ring-2 ring-[#0F5E59]/20'
                      : 'border-[#D7E1DF] bg-white hover:bg-[#F7F9F8]'
                  }`}
                >
                  <img
                    src={r.photo}
                    alt={r.name}
                    className="w-12 h-12 rounded-xl object-cover object-top border border-[#D7E1DF] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-sm text-[#132221] truncate">{r.name}</p>
                    <p className="text-xs text-[#0F5E59] font-medium truncate">{r.room}</p>
                    <p className="text-xs text-[#475856] tabular-nums">BP: {r.vitals?.bp}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Patient Chart + 7-Day Trend */}
        {selectedResident && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D7E1DF] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
              <div className="flex items-center gap-4">
                <img
                  src={selectedResident.photo}
                  alt={selectedResident.name}
                  className="w-16 h-16 rounded-xl object-cover object-top border border-[#D7E1DF]"
                />
                <div>
                  <h2 className="text-2xl font-bold text-[#132221]">{selectedResident.name}</h2>
                  <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                    {selectedResident.gender}, Age {selectedResident.age} •{' '}
                    <strong>{selectedResident.room}</strong> • Blood Group:{' '}
                    <strong>{selectedResident.bloodGroup}</strong>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartConsultationCall}
                className="px-4 py-2.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-2 ui-press"
              >
                <Video className="w-4 h-4" aria-hidden="true" />
                <span>Start Teleconsultation</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                <span className="font-bold text-[#475856] block mb-1 text-xs">Pre-Existing Conditions</span>
                <p className="font-semibold text-[#132221]">
                  {selectedResident.medicalConditions?.join(', ') || 'None noted'}
                </p>
              </div>

              <div className="p-4 bg-rose-50/50 rounded-xl border border-rose-200">
                <span className="font-bold text-[#991B1B] block mb-1 text-xs">Reported Allergies</span>
                <p className="font-semibold text-[#991B1B]">
                  {selectedResident.allergies?.join(', ') || 'No known allergies'}
                </p>
              </div>

              <div className="p-4 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                <span className="font-bold text-[#475856] block mb-1 text-xs">Emergency Contact</span>
                <p className="font-semibold text-[#132221] tabular-nums">
                  {selectedResident.emergencyContact?.name} ({selectedResident.emergencyContact?.phone})
                </p>
              </div>
            </div>

            {/* Compact Clinical Vitals Trend */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#F7F9F8] border border-[#D7E1DF] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#132221]">
                  7-Day Clinical Trend (BP &amp; Blood Sugar)
                </h3>
                <div className="flex items-center gap-4 text-xs font-semibold text-[#475856]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0F5E59]" /> Systolic BP
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> Diastolic BP
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" /> Blood Sugar
                  </span>
                </div>
              </div>
              <div
                className="h-52 w-full"
                role="img"
                aria-label={`Clinical trend chart for ${selectedResident.name}`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selectedResident.vitalsHistory || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#D7E1DF" />
                    <XAxis dataKey="time" stroke="#475856" fontSize={11} />
                    <YAxis stroke="#475856" fontSize={11} domain={[60, 170]} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Line type="monotone" dataKey="bpSys" name="Systolic (mmHg)" stroke="#0F5E59" strokeWidth={2.5} dot={{ r: 3.5 }} />
                    <Line type="monotone" dataKey="bpDia" name="Diastolic (mmHg)" stroke="#1D4ED8" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="bloodSugar" name="Blood Sugar (mg/dL)" stroke="#B45309" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart Action Tabs */}
            <div role="tablist" aria-label="Clinical chart actions" className="flex border-b border-[#D7E1DF] gap-2 overflow-x-auto">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'vitals'}
                onClick={() => setActiveTab('vitals')}
                className={`px-4 py-2.5 rounded-t-xl font-semibold text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'vitals'
                    ? 'border-[#0F5E59] text-[#0F5E59] bg-[#E5F2F0]/40'
                    : 'border-transparent text-[#475856] hover:text-[#132221]'
                }`}
              >
                Log Clinical Vitals
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'medications'}
                onClick={() => setActiveTab('medications')}
                className={`px-4 py-2.5 rounded-t-xl font-semibold text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'medications'
                    ? 'border-[#0F5E59] text-[#0F5E59] bg-[#E5F2F0]/40'
                    : 'border-transparent text-[#475856] hover:text-[#132221]'
                }`}
              >
                Medications ({selectedResident.medications?.length || 0})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'notes'}
                onClick={() => setActiveTab('notes')}
                className={`px-4 py-2.5 rounded-t-xl font-semibold text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'notes'
                    ? 'border-[#0F5E59] text-[#0F5E59] bg-[#E5F2F0]/40'
                    : 'border-transparent text-[#475856] hover:text-[#132221]'
                }`}
              >
                Consultation Notes ({residentNotes.length})
              </button>
            </div>

            {activeTab === 'vitals' && (
              <form onSubmit={handleVitalsSubmit} className="space-y-4">
                <p className="text-xs sm:text-sm text-[#475856]">
                  Recording measurements for <strong>{selectedResident.name}</strong> updates the chart timeline above as well as family views.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  <div>
                    <label htmlFor="doc-bp" className="block text-xs font-bold text-[#132221] mb-1">BP (mmHg)</label>
                    <input
                      id="doc-bp"
                      type="text"
                      required
                      pattern="\d{2,3}/\d{2,3}"
                      title="Format: systolic/diastolic, e.g. 128/82"
                      value={vitalsForm.bp}
                      onChange={(e) => setVitalsForm({ ...vitalsForm, bp: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm font-semibold outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="doc-hr" className="block text-xs font-bold text-[#132221] mb-1">Pulse (bpm)</label>
                    <input
                      id="doc-hr"
                      type="number"
                      required
                      value={vitalsForm.heartRate}
                      onChange={(e) => setVitalsForm({ ...vitalsForm, heartRate: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm font-semibold outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="doc-spo2" className="block text-xs font-bold text-[#132221] mb-1">SpO2 (%)</label>
                    <input
                      id="doc-spo2"
                      type="number"
                      required
                      min="50"
                      max="100"
                      value={vitalsForm.spo2}
                      onChange={(e) => setVitalsForm({ ...vitalsForm, spo2: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm font-semibold outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="doc-sugar" className="block text-xs font-bold text-[#132221] mb-1">Sugar (mg/dL)</label>
                    <input
                      id="doc-sugar"
                      type="number"
                      required
                      value={vitalsForm.bloodSugar}
                      onChange={(e) => setVitalsForm({ ...vitalsForm, bloodSugar: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm font-semibold outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="doc-temp" className="block text-xs font-bold text-[#132221] mb-1">Temp (°F)</label>
                    <input
                      id="doc-temp"
                      type="text"
                      required
                      value={vitalsForm.temperature}
                      onChange={(e) => setVitalsForm({ ...vitalsForm, temperature: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm font-semibold outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="doc-weight" className="block text-xs font-bold text-[#132221] mb-1">Weight (kg)</label>
                    <input
                      id="doc-weight"
                      type="number"
                      required
                      value={vitalsForm.weight}
                      onChange={(e) => setVitalsForm({ ...vitalsForm, weight: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm font-semibold outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-2 ui-press"
                  >
                    <Activity className="w-4 h-4" aria-hidden="true" />
                    <span>Save Clinical Vitals</span>
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'medications' && (
              <div className="space-y-6">
                <form onSubmit={handleMedSubmit} className="space-y-3 bg-[#F7F9F8] p-5 rounded-xl border border-[#D7E1DF]">
                  <h3 className="font-bold text-sm text-[#132221] flex items-center gap-2">
                    <Pill className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                    <span>Add Medication to Resident Regimen</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="med-name" className="block text-xs font-bold text-[#132221] mb-1">Drug &amp; Dose *</label>
                      <input
                        id="med-name"
                        type="text"
                        required
                        value={medForm.name}
                        onChange={(e) => setMedForm({ ...medForm, name: e.target.value })}
                        placeholder="Vitamin D3 1000 IU"
                        className="w-full p-2.5 rounded-xl border border-[#B4C5C2] bg-white text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="med-time" className="block text-xs font-bold text-[#132221] mb-1">Schedule *</label>
                      <input
                        id="med-time"
                        type="text"
                        required
                        value={medForm.time}
                        onChange={(e) => setMedForm({ ...medForm, time: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#B4C5C2] bg-white text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="med-purpose" className="block text-xs font-bold text-[#132221] mb-1">Indication</label>
                      <input
                        id="med-purpose"
                        type="text"
                        value={medForm.purpose}
                        onChange={(e) => setMedForm({ ...medForm, purpose: e.target.value })}
                        placeholder="Bone health"
                        className="w-full p-2.5 rounded-xl border border-[#B4C5C2] bg-white text-sm outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 ui-press"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add Medication</span>
                    </button>
                  </div>
                </form>

                <div className="space-y-2.5">
                  {selectedResident.medications?.map((med, idx) => (
                    <div key={`${med.name}-${idx}`} className="p-3.5 rounded-xl border border-[#D7E1DF] bg-white flex items-center justify-between text-xs sm:text-sm">
                      <div>
                        <p className="font-bold text-[#132221]">{med.name}</p>
                        <p className="text-[#475856] text-xs">{med.time} • {med.purpose}</p>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                          med.status === 'Taken' ? 'bg-emerald-50 text-[#15803D]' : 'bg-amber-50 text-[#B45309]'
                        }`}
                      >
                        {med.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-6">
                <form onSubmit={handleNoteSubmit} className="space-y-4 bg-[#F7F9F8] p-5 rounded-xl border border-[#D7E1DF]">
                  <h3 className="font-bold text-sm text-[#132221]">New Assessment &amp; Prescription</h3>
                  <div>
                    <label htmlFor="doc-diag" className="block text-xs font-bold text-[#132221] mb-1">Clinical Assessment / Diagnosis *</label>
                    <input
                      id="doc-diag"
                      type="text"
                      required
                      value={noteForm.diagnosis}
                      onChange={(e) => setNoteForm({ ...noteForm, diagnosis: e.target.value })}
                      placeholder="Mild systolic hypertension; fasting glucose stable."
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="doc-rx" className="block text-xs font-bold text-[#132221] mb-1">Medication &amp; Care Instructions *</label>
                    <textarea
                      id="doc-rx"
                      rows={2}
                      required
                      value={noteForm.prescription}
                      onChange={(e) => setNoteForm({ ...noteForm, prescription: e.target.value })}
                      placeholder="Continue Amlodipine 5mg morning..."
                      className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm outline-none bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                    <div>
                      <label htmlFor="doc-review" className="block text-xs font-bold text-[#132221] mb-1">Next Follow-Up Date</label>
                      <input
                        id="doc-review"
                        type="date"
                        value={noteForm.nextReview}
                        onChange={(e) => setNoteForm({ ...noteForm, nextReview: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#B4C5C2] text-sm bg-white outline-none"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-2 ui-press"
                      >
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        <span>Save Consultation Note</span>
                      </button>
                    </div>
                  </div>
                </form>

                <div>
                  <h3 className="font-bold text-sm text-[#132221] mb-3">Consultation History</h3>
                  <div className="space-y-3">
                    {residentNotes.map((note) => (
                      <div key={note.id} className="p-4 rounded-xl border border-[#D7E1DF] bg-white text-xs sm:text-sm space-y-1.5">
                        <div className="flex justify-between font-bold text-[#132221]">
                          <span>{note.doctorName}</span>
                          <span className="text-[#0F5E59] tabular-nums">{note.date}</span>
                        </div>
                        <p className="text-[#475856]">
                          <strong className="text-[#132221]">Diagnosis:</strong> {note.diagnosis}
                        </p>
                        <p className="text-[#475856]">
                          <strong className="text-[#132221]">Rx:</strong> {note.prescription}
                        </p>
                      </div>
                    ))}
                    {residentNotes.length === 0 && (
                      <p className="text-xs text-[#475856] py-6 text-center bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                        No previous notes recorded for this resident.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
