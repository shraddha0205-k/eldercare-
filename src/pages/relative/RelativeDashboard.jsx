import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  Video,
  Activity,
  Calendar,
  AlertTriangle,
  Plus,
  Stethoscope,
  X,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import { getFutureDateISO } from '../../utils/formatters';
import Modal from '../../components/common/Modal';

export default function RelativeDashboard() {
  const {
    currentUser,
    switchRole,
    residents,
    visits,
    requestVisit,
    startVideoCall,
    consultationNotes,
    callHistory,
    emergencyAlerts,
  } = useApp();

  const [activeTab, setActiveTab] = useState('health');
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  const [newVisit, setNewVisit] = useState(() => ({
    date: getFutureDateISO(3),
    timeSlot: '04:00 PM - 05:30 PM',
    visitorCount: 2,
    names: 'Vikram Rao, Sunita Rao',
    purpose: 'Weekend family visit',
  }));

  const activeRelative =
    currentUser?.role === 'relative'
      ? currentUser
      : {
          name: 'Vikram Rao',
          relationship: 'Son',
          linkedResidentId: 'res-1',
          linkedResidentName: 'Ramachandra Rao',
        };

  const resident =
    residents.find(
      (r) =>
        r.id === activeRelative?.linkedResidentId || r.name === activeRelative?.linkedResidentName
    ) || residents[0];

  const myVisits = visits.filter(
    (v) => v.residentId === resident.id || v.residentName === resident.name
  );
  const myCallHistory = callHistory.filter(
    (c) => !c.residentId || c.residentId === resident.id || c.residentName === resident.name
  );
  const residentEmergencies = emergencyAlerts.filter(
    (a) => a.residentId === resident.id || a.residentName === resident.name
  );
  const residentNotes = consultationNotes.filter(
    (n) => n.residentId === resident.id || n.residentName === resident.name
  );

  const handleStartCall = () => {
    startVideoCall({
      residentId: resident.id,
      peerName: resident.name,
      peerRole: 'Resident',
      residentName: resident.name,
    });
  };

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    requestVisit({
      relativeName: activeRelative?.name || 'Vikram Rao',
      relationship: activeRelative?.relationship || 'Son',
      residentId: resident.id,
      residentName: resident.name,
      room: resident.room,
      date: newVisit.date,
      timeSlot: newVisit.timeSlot,
      visitorCount: Number(newVisit.visitorCount),
      names: newVisit.names,
      purpose: newVisit.purpose,
    });
    setIsVisitModalOpen(false);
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
        {/* Family & Parent Header */}
        <div className="bg-[#102624] rounded-2xl p-6 sm:p-8 text-white border border-[#1E3B38] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={resident.photo}
              alt={resident.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-top border border-[#286862] shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#0F5E59] text-[#7CE3D8] border border-[#286862]">
                  Verified Family Link
                </span>
                <span className="text-xs text-[#A9BEB9]">
                  Relationship: <strong className="text-white">{activeRelative?.relationship || 'Son'}</strong>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">
                Family Portal: {resident.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#A9BEB9] mt-1">
                {resident.room} • Physician: <strong className="text-white">{resident.assignedDoctorName}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {residents.length > 1 && (
              <div>
                <label htmlFor="rel-resident-switch" className="sr-only">
                  Switch linked resident
                </label>
                <select
                  id="rel-resident-switch"
                  value={resident.id}
                  onChange={(e) => {
                    const target = residents.find((r) => r.id === e.target.value);
                    if (target) {
                      switchRole('relative', target);
                      setNewVisit((prev) => ({
                        ...prev,
                        names: target.emergencyContact?.name || prev.names,
                      }));
                    }
                  }}
                  className="px-3 py-2.5 rounded-xl bg-[#173532] border border-[#284E4A] text-white text-xs sm:text-sm font-medium outline-none"
                >
                  {residents.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.room})
                    </option>
                  ))}
                </select>
              </div>
            )}
            <button
              type="button"
              onClick={handleStartCall}
              className="px-5 py-3 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm border border-[#286862] flex items-center gap-2 ui-press"
            >
              <Video className="w-4 h-4" aria-hidden="true" />
              <span>Video Call {resident.name.split(' ')[0]}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsVisitModalOpen(true)}
              className="px-4 py-3 rounded-xl bg-[#173532] hover:bg-[#1E4440] text-white font-semibold text-sm border border-[#284E4A] flex items-center gap-2 ui-press"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Visit</span>
            </button>
          </div>
        </div>

        {/* Parent SOS Ribbon */}
        {residentEmergencies.some((a) => a.status === 'Active' || a.status === 'Responding') && (
          <div role="alert" className="p-4 bg-[#B91C1C] text-white rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold text-sm">Priority Emergency Alert for {resident.name}</p>
                <p className="text-xs text-white/90">
                  Nursing staff and Dr. Shenoy notified at {resident.room}.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleStartCall}
              className="px-4 py-2 bg-white text-[#991B1B] font-semibold text-xs rounded-lg ui-press"
            >
              Video Call Room
            </button>
          </div>
        )}

        {/* Quick Vitals */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {[
            { label: 'Blood Pressure', val: resident.vitals?.bp, status: 'Normal range' },
            { label: 'Heart Rate', val: `${resident.vitals?.heartRate} bpm`, status: 'Resting pulse' },
            { label: 'Oxygen (SpO2)', val: `${resident.vitals?.spo2}%`, status: 'Optimal' },
            { label: 'Blood Sugar', val: `${resident.vitals?.bloodSugar} mg/dL`, status: 'Post-prandial' },
            { label: 'Body Temp', val: `${resident.vitals?.temperature} °F`, status: 'Normal' },
            { label: 'Weight', val: `${resident.vitals?.weight} kg`, status: 'Stable' },
          ].map((item) => (
            <div key={item.label} className="bg-white p-4 rounded-xl border border-[#D7E1DF]">
              <span className="text-xs font-semibold text-[#475856] block">{item.label}</span>
              <span className="text-lg font-bold text-[#132221] mt-1 block tabular-nums">{item.val}</span>
              <span className="text-xs text-[#0F5E59] font-medium">{item.status}</span>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div role="tablist" aria-label="Family care views" className="flex border-b border-[#D7E1DF] gap-1.5 overflow-x-auto">
          {[
            { id: 'health', label: 'Clinical Vitals & Trends', icon: Activity },
            { id: 'video', label: `Video & Call History (${myCallHistory.length})`, icon: Video },
            { id: 'visits', label: `Campus Visits (${myVisits.length})`, icon: Calendar },
            { id: 'notes', label: `Doctor Notes (${residentNotes.length})`, icon: Stethoscope },
          ].map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 rounded-t-xl font-semibold text-xs sm:text-sm border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                  selected
                    ? 'border-[#0F5E59] text-[#0F5E59] bg-white'
                    : 'border-transparent text-[#475856] hover:text-[#132221]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CHARTS */}
        {activeTab === 'health' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D7E1DF] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#132221]">
                  7-Day Blood Pressure &amp; Pulse Trends
                </h2>
                <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                  Daily morning nursing station measurements for {resident.name}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#132221]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#0F5E59]" /> Systolic BP
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#1D4ED8]" /> Diastolic BP
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#B91C1C]" /> Heart Rate
                </span>
              </div>
            </div>

            <div
              className="h-72 w-full pt-2"
              role="img"
              aria-label={`Line chart of 7-day systolic BP, diastolic BP, and resting pulse for ${resident.name}`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={resident.vitalsHistory || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="time" stroke="#475856" fontSize={12} />
                  <YAxis stroke="#475856" fontSize={12} domain={[60, 160]} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Line type="monotone" dataKey="bpSys" name="Systolic (mmHg)" stroke="#0F5E59" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="bpDia" name="Diastolic (mmHg)" stroke="#1D4ED8" strokeWidth={2} dot={{ r: 3.5 }} />
                  <Line type="monotone" dataKey="heartRate" name="Heart Rate (bpm)" stroke="#B91C1C" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="pt-6 border-t border-[#EEF3F1] grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-sm text-[#132221] mb-2">Blood Sugar (mg/dL)</h3>
                <div className="h-44 w-full" role="img" aria-label="Blood sugar trend over 7 days">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={resident.vitalsHistory || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="time" stroke="#475856" fontSize={11} />
                      <YAxis stroke="#475856" fontSize={11} domain={[80, 180]} />
                      <Tooltip contentStyle={chartTooltipStyle} />
                      <Area type="monotone" dataKey="bloodSugar" name="Blood Sugar" stroke="#B45309" fill="#FEF3C7" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm text-[#132221] mb-2">Oxygen Saturation SpO2 (%)</h3>
                <div className="h-44 w-full" role="img" aria-label="SpO2 oxygen saturation trend over 7 days">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={resident.vitalsHistory || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="time" stroke="#475856" fontSize={11} />
                      <YAxis stroke="#475856" fontSize={11} domain={[90, 100]} />
                      <Tooltip contentStyle={chartTooltipStyle} />
                      <Area type="monotone" dataKey="spo2" name="SpO2 %" stroke="#15803D" fill="#DCFCE7" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VIDEO CALLS */}
        {activeTab === 'video' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D7E1DF] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
              <div>
                <h2 className="text-xl font-bold text-[#132221]">Family Video Connections</h2>
                <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                  Direct video channel to {resident.name} in {resident.room}.
                </p>
              </div>
              <button
                type="button"
                onClick={handleStartCall}
                className="px-5 py-2.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm rounded-xl flex items-center gap-2 ui-press"
              >
                <Video className="w-4 h-4" aria-hidden="true" />
                <span>Start Video Call</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#EEF3F1] text-[#475856] text-xs font-semibold">
                  <tr>
                    <th className="p-3 rounded-l-lg">Date</th>
                    <th className="p-3">Duration</th>
                    <th className="p-3">Participant</th>
                    <th className="p-3 rounded-r-lg">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF3F1]">
                  {myCallHistory.map((call) => (
                    <tr key={call.id}>
                      <td className="p-3 font-medium text-[#132221]">{call.date}</td>
                      <td className="p-3 text-[#475856] font-mono tabular-nums">{call.duration}</td>
                      <td className="p-3 text-[#0F5E59] font-medium">{call.type} ({call.role})</td>
                      <td className="p-3">
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-[#15803D] text-xs font-semibold">
                          {call.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: VISITS */}
        {activeTab === 'visits' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D7E1DF] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
              <div>
                <h2 className="text-xl font-bold text-[#132221]">Campus Visits &amp; Lounge Bookings</h2>
                <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                  Reserve family visits and request mobility preparation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsVisitModalOpen(true)}
                className="px-4 py-2.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-1.5 ui-press"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Request Visit</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myVisits.map((vis) => (
                <div key={vis.id} className="p-5 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#132221] tabular-nums">
                      {vis.date} ({vis.timeSlot})
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                        vis.status === 'Approved'
                          ? 'bg-emerald-50 text-[#15803D]'
                          : vis.status === 'Pending'
                          ? 'bg-amber-50 text-[#B45309]'
                          : 'bg-[#EEF3F1] text-[#475856]'
                      }`}
                    >
                      {vis.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#475856]">
                    <strong className="text-[#132221]">Visitors ({vis.visitorCount}):</strong> {vis.names}
                  </p>
                  <p className="text-xs text-[#475856]">
                    <strong className="text-[#132221]">Purpose:</strong> {vis.purpose}
                  </p>
                  {vis.adminNotes && (
                    <p className="text-xs text-[#0F5E59] bg-white p-2.5 rounded-lg border border-[#D7E1DF]">
                      <strong>Coordinator Note:</strong> {vis.adminNotes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: DOCTOR NOTES */}
        {activeTab === 'notes' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D7E1DF] space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#132221]">Physician Observations &amp; Prescriptions</h2>
              <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                Logged by attending geriatric physicians.
              </p>
            </div>

            <div className="space-y-4">
              {residentNotes.map((note) => (
                <div key={note.id} className="p-5 rounded-xl bg-[#F7F9F8] border border-[#D7E1DF] text-xs sm:text-sm space-y-2">
                  <div className="flex flex-wrap justify-between gap-2 font-bold text-[#132221]">
                    <span>{note.doctorName}</span>
                    <span className="text-[#0F5E59] tabular-nums">Review Date: {note.date}</span>
                  </div>
                  <p className="text-[#475856]">
                    <strong className="text-[#132221]">Assessment:</strong> {note.diagnosis}
                  </p>
                  <p className="bg-white p-3 rounded-lg border border-[#D7E1DF] text-[#132221]">
                    <strong>Rx / Instructions:</strong> {note.prescription}
                  </p>
                  <p className="text-[#475856] text-xs tabular-nums">Next Follow-Up: {note.nextReview}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Visit Request Modal */}
      <Modal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
        titleId="visit-modal-title"
        maxWidthClass="max-w-md"
      >
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EEF3F1]">
            <h3 id="visit-modal-title" className="text-lg font-bold text-[#132221]">
              Request Family Campus Visit
            </h3>
            <button
              type="button"
              onClick={() => setIsVisitModalOpen(false)}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-[#475856] hover:bg-[#EEF3F1]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleVisitSubmit} className="space-y-3.5 text-sm">
            <div>
              <label htmlFor="vis-date" className="block text-xs font-bold text-[#132221] mb-1">
                Preferred Date *
              </label>
              <input
                id="vis-date"
                type="date"
                required
                value={newVisit.date}
                onChange={(e) => setNewVisit({ ...newVisit, date: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] outline-none"
              />
            </div>

            <div>
              <label htmlFor="vis-slot" className="block text-xs font-bold text-[#132221] mb-1">
                Time Slot *
              </label>
              <select
                id="vis-slot"
                value={newVisit.timeSlot}
                onChange={(e) => setNewVisit({ ...newVisit, timeSlot: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] outline-none bg-white"
              >
                <option>10:00 AM - 11:30 AM (Morning)</option>
                <option>04:00 PM - 05:30 PM (Evening Garden)</option>
                <option>06:00 PM - 07:30 PM (After Dinner)</option>
              </select>
            </div>

            <div>
              <label htmlFor="vis-names" className="block text-xs font-bold text-[#132221] mb-1">
                Visitor Names *
              </label>
              <input
                id="vis-names"
                type="text"
                required
                value={newVisit.names}
                onChange={(e) => setNewVisit({ ...newVisit, names: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] outline-none"
              />
            </div>

            <div>
              <label htmlFor="vis-purpose" className="block text-xs font-bold text-[#132221] mb-1">
                Purpose of Visit
              </label>
              <input
                id="vis-purpose"
                type="text"
                value={newVisit.purpose}
                onChange={(e) => setNewVisit({ ...newVisit, purpose: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] outline-none"
              />
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsVisitModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475856] hover:bg-[#EEF3F1]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs"
              >
                Submit Visit Request
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}
