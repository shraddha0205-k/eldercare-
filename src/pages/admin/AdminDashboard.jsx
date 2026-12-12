import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Shield,
  Users,
  HeartHandshake,
  AlertOctagon,
  Calendar,
  CheckSquare,
  Plus,
  Check,
  X,
  Trash2,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Activity,
  HandHelping,
  DoorOpen,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import { getFutureDateISO } from '../../utils/formatters';
import Modal from '../../components/common/Modal';

export default function AdminDashboard() {
  const {
    residents,
    volunteers,
    updateVolunteerStatus,
    assignVolunteerToResident,
    tasks,
    createTask,
    deleteTask,
    events,
    createEvent,
    addResident,
    emergencyAlerts,
    updateEmergencyStatus,
    visits,
    updateVisitStatus,
    assistanceRequests,
    updateAssistanceRequestStatus,
    enquiries,
    updateEnquiryStatus,
    doctors,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'overview';
  const selectTab = (tabId) => setSearchParams({ tab: tabId });

  const [isAddResidentModalOpen, setIsAddResidentModalOpen] = useState(false);
  const [isCreateTaskModalOpen, setIsCreateTaskModalOpen] = useState(false);
  const [isCreateEventModalOpen, setIsCreateEventModalOpen] = useState(false);
  const [visitNoteDrafts, setVisitNoteDrafts] = useState({});

  const [newResForm, setNewResForm] = useState({
    name: '',
    age: '',
    gender: 'Male',
    room: '',
    bloodGroup: 'B+',
    primaryLanguage: 'Kannada / Tulu',
    assignedDoctorName: 'Dr. Arvind Shenoy',
    assignedDoctorId: 'doc-1',
    medicalConditions: '',
    emergencyName: '',
    emergencyRelationship: 'Son',
    emergencyPhone: '',
    emergencyEmail: '',
    notes: '',
  });

  const [newTaskForm, setNewTaskForm] = useState({
    title: '',
    description: '',
    residentId: 'res-1',
    volunteerId: 'vol-1',
    time: '10:00 AM - 11:00 AM',
    priority: 'Medium',
    category: 'Companionship',
  });

  const [newEventForm, setNewEventForm] = useState(() => ({
    title: '',
    date: getFutureDateISO(10),
    time: '04:00 PM - 06:00 PM',
    location: 'Central Courtyard',
    description: '',
    volunteersNeeded: 4,
    category: 'Cultural Celebration',
  }));

  const activeEmergencies = emergencyAlerts.filter(
    (a) => a.status === 'Active' || a.status === 'Responding'
  );
  const openRequests = assistanceRequests.filter((r) => r.status !== 'Completed');
  const pendingVisits = visits.filter((v) => v.status === 'Pending');
  const pendingVolunteers = volunteers.filter((v) => v.status === 'Pending');
  const newEnquiries = enquiries.filter((e) => e.status === 'New');

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'emergency', label: 'SOS Emergency', count: activeEmergencies.length, urgent: activeEmergencies.length > 0, icon: AlertOctagon },
    { id: 'requests', label: 'Room Requests', count: openRequests.length, icon: HandHelping },
    { id: 'visits', label: 'Family Visits', count: pendingVisits.length, icon: DoorOpen },
    { id: 'enquiries', label: 'Campus Enquiries', count: newEnquiries.length, icon: Mail },
    { id: 'volunteers', label: 'Volunteers', count: volunteers.length, icon: Users },
    { id: 'tasks', label: 'Assigned Duties', count: tasks.length, icon: CheckSquare },
    { id: 'residents', label: 'Residents Roster', count: residents.length, icon: HeartHandshake },
    { id: 'events', label: 'Campus Events', count: events.length, icon: Calendar },
  ];

  const handleAddResidentSubmit = (e) => {
    e.preventDefault();
    if (!newResForm.name || !newResForm.room) return;

    addResident({
      name: newResForm.name,
      age: Number(newResForm.age || 75),
      gender: newResForm.gender,
      room: newResForm.room,
      bloodGroup: newResForm.bloodGroup,
      primaryLanguage: newResForm.primaryLanguage,
      assignedDoctorId: newResForm.assignedDoctorId,
      assignedDoctorName: newResForm.assignedDoctorName,
      medicalConditions: newResForm.medicalConditions
        ? newResForm.medicalConditions.split(',').map((s) => s.trim())
        : ['Hypertension'],
      emergencyContact: {
        name: newResForm.emergencyName || 'Family Member',
        relationship: newResForm.emergencyRelationship || 'Relative',
        phone: newResForm.emergencyPhone || '+91 98450 00000',
        email: newResForm.emergencyEmail || '',
        verified: true,
      },
      notes: newResForm.notes || 'Admitted to campus care.',
    });

    setIsAddResidentModalOpen(false);
    setNewResForm({
      name: '',
      age: '',
      gender: 'Male',
      room: '',
      bloodGroup: 'B+',
      primaryLanguage: 'Kannada / Tulu',
      assignedDoctorName: 'Dr. Arvind Shenoy',
      assignedDoctorId: 'doc-1',
      medicalConditions: '',
      emergencyName: '',
      emergencyRelationship: 'Son',
      emergencyPhone: '',
      emergencyEmail: '',
      notes: '',
    });
  };

  const handleCreateTaskSubmit = (e) => {
    e.preventDefault();
    const res = residents.find((r) => r.id === newTaskForm.residentId) || residents[0];
    const vol = volunteers.find((v) => v.id === newTaskForm.volunteerId) || volunteers[0];

    createTask({
      title: newTaskForm.title,
      description: newTaskForm.description,
      residentId: res.id,
      residentName: res.name,
      room: res.room,
      volunteerId: vol.id,
      volunteerName: vol.name,
      time: newTaskForm.time,
      priority: newTaskForm.priority,
      category: newTaskForm.category,
    });

    setIsCreateTaskModalOpen(false);
    setNewTaskForm({
      title: '',
      description: '',
      residentId: 'res-1',
      volunteerId: 'vol-1',
      time: '10:00 AM - 11:00 AM',
      priority: 'Medium',
      category: 'Companionship',
    });
  };

  const handleCreateEventSubmit = (e) => {
    e.preventDefault();
    createEvent(newEventForm);
    setIsCreateEventModalOpen(false);
    setNewEventForm({
      title: '',
      date: getFutureDateISO(10),
      time: '04:00 PM - 06:00 PM',
      location: 'Central Courtyard',
      description: '',
      volunteersNeeded: 4,
      category: 'Cultural Celebration',
    });
  };

  return (
    <div className="min-h-dvh bg-[#F7F9F8] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Banner */}
        <div className="bg-[#102624] rounded-2xl p-6 sm:p-7 text-white border border-[#1E3B38] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#0F5E59] border border-[#286862] flex items-center justify-center text-[#7CE3D8] shrink-0">
              <Shield className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#7CE3D8] block">
                Campus Control • Kadri Hills, Mangaluru
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold mt-0.5">Administrator Operations</h1>
              <p className="text-xs sm:text-sm text-[#A9BEB9] mt-1">
                Oversight of resident care, room requests, family visits, volunteers, and SOS dispatch.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsAddResidentModalOpen(true)}
              className="px-4 py-2.5 bg-[#0F5E59] hover:bg-[#0B4743] border border-[#286862] text-white font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-2 ui-press"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Admit Resident</span>
            </button>
            <button
              type="button"
              onClick={() => setIsCreateTaskModalOpen(true)}
              className="px-4 py-2.5 bg-[#173532] hover:bg-[#1E4440] border border-[#284E4A] text-white font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-2 ui-press"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Assign Duty</span>
            </button>
          </div>
        </div>

        {/* Non-Duplicated Read-Only Attention Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className={`p-4 rounded-xl border bg-white ${activeEmergencies.length > 0 ? 'border-[#B91C1C]' : 'border-[#D7E1DF]'}`}>
            <span className="text-xs font-semibold text-[#475856] block">Active SOS Alerts</span>
            <span className={`text-2xl font-bold mt-1 block tabular-nums ${activeEmergencies.length > 0 ? 'text-[#B91C1C]' : 'text-[#132221]'}`}>
              {activeEmergencies.length}
            </span>
          </div>
          <div className="p-4 rounded-xl border border-[#D7E1DF] bg-white">
            <span className="text-xs font-semibold text-[#475856] block">Open Room Requests</span>
            <span className="text-2xl font-bold text-[#0F5E59] mt-1 block tabular-nums">
              {openRequests.length}
            </span>
          </div>
          <div className="p-4 rounded-xl border border-[#D7E1DF] bg-white">
            <span className="text-xs font-semibold text-[#475856] block">Pending Visit Approvals</span>
            <span className="text-2xl font-bold text-[#B45309] mt-1 block tabular-nums">
              {pendingVisits.length}
            </span>
          </div>
          <div className="p-4 rounded-xl border border-[#D7E1DF] bg-white">
            <span className="text-xs font-semibold text-[#475856] block">Pending Volunteer Apps</span>
            <span className="text-2xl font-bold text-[#132221] mt-1 block tabular-nums">
              {pendingVolunteers.length}
            </span>
          </div>
        </div>

        {/* Mobile Horizontal Tabs (<1024px) */}
        <div role="tablist" aria-label="Administrator views mobile" className="flex lg:hidden border-b border-[#D7E1DF] gap-1.5 overflow-x-auto pb-1">
          {navItems.map((item) => {
            const selected = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${
                  selected
                    ? 'bg-[#0F5E59] text-white'
                    : 'bg-white border border-[#D7E1DF] text-[#475856]'
                }`}
              >
                {item.label}
                {item.count !== undefined ? ` (${item.count})` : ''}
              </button>
            );
          })}
        </div>

        {/* Desktop Sidebar + Workspace Grid (>=1024px) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-[#D7E1DF] p-3 sticky top-24">
            <nav aria-label="Administrator navigation" className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => selectTab(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#0F5E59] text-white'
                        : 'text-[#475856] hover:bg-[#F7F9F8] hover:text-[#132221]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.count !== undefined && (
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs tabular-nums ${
                          active
                            ? 'bg-white/20 text-white'
                            : item.urgent
                            ? 'bg-rose-50 text-[#B91C1C]'
                            : 'bg-[#EEF3F1] text-[#132221]'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            {/* 1. OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base text-[#132221] flex items-center gap-2">
                      <AlertOctagon className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
                      <span>Emergency Desk</span>
                    </h2>
                    <button type="button" onClick={() => selectTab('emergency')} className="text-xs text-[#0F5E59] font-semibold hover:underline">
                      View Log
                    </button>
                  </div>

                  {activeEmergencies.length > 0 ? (
                    activeEmergencies.map((alert) => (
                      <div key={alert.id} className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#991B1B] text-sm">{alert.residentName}</span>
                          <span className="px-2 py-0.5 rounded bg-[#B91C1C] text-white font-semibold">{alert.status}</span>
                        </div>
                        <p className="text-[#132221] font-medium">{alert.room} — {alert.type}</p>
                        <button
                          type="button"
                          onClick={() => updateEmergencyStatus(alert.id, 'Responding', 'Admin dispatched chief nurse')}
                          className="w-full py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold rounded-lg text-xs"
                        >
                          Acknowledge &amp; Dispatch
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <CheckCircle2 className="w-7 h-7 text-[#15803D] mx-auto mb-2" aria-hidden="true" />
                      <p className="text-xs font-bold text-[#132221]">No Active SOS Alerts</p>
                      <p className="text-xs text-[#475856] mt-0.5">All campus wings normal.</p>
                    </div>
                  )}
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base text-[#132221] flex items-center gap-2">
                      <HandHelping className="w-5 h-5 text-[#0F5E59]" aria-hidden="true" />
                      <span>Recent Room Requests</span>
                    </h2>
                    <button type="button" onClick={() => selectTab('requests')} className="text-xs text-[#0F5E59] font-semibold hover:underline">
                      Manage Queue
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {openRequests.slice(0, 3).map((req) => (
                      <div key={req.id} className="p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF] flex items-center justify-between gap-3 text-xs">
                        <div>
                          <p className="font-bold text-[#132221]">{req.category}</p>
                          <p className="text-[#475856]">{req.residentName} ({req.room}) • {req.time}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => updateAssistanceRequestStatus(req.id, 'Completed', 'Caretaker Raju')}
                          className="px-3 py-1.5 bg-[#15803D] text-white font-semibold rounded-lg shrink-0"
                        >
                          Done
                        </button>
                      </div>
                    ))}
                    {openRequests.length === 0 && (
                      <p className="text-xs text-[#475856] py-6 text-center">All room requests completed.</p>
                    )}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base text-[#132221] flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
                      <span>Pending Volunteer Apps</span>
                    </h2>
                    <button type="button" onClick={() => selectTab('volunteers')} className="text-xs text-[#0F5E59] font-semibold hover:underline">
                      Directory
                    </button>
                  </div>

                  <div className="space-y-3">
                    {pendingVolunteers.map((v) => (
                      <div key={v.id} className="p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF] flex items-center justify-between gap-3 text-xs">
                        <div>
                          <p className="font-bold text-[#132221]">{v.name} ({v.age}y)</p>
                          <p className="text-[#475856]">{v.languages?.join(', ')}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateVolunteerStatus(v.id, 'Approved')}
                            aria-label={`Approve ${v.name}`}
                            className="p-2 bg-[#15803D] text-white rounded-lg"
                          >
                            <Check className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateVolunteerStatus(v.id, 'Rejected')}
                            aria-label={`Decline ${v.name}`}
                            className="p-2 bg-[#B91C1C] text-white rounded-lg"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {pendingVolunteers.length === 0 && (
                      <p className="text-xs text-[#475856] py-6 text-center">No pending volunteer applications.</p>
                    )}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base text-[#132221] flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#0F5E59]" aria-hidden="true" />
                      <span>Upcoming Events</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setIsCreateEventModalOpen(true)}
                      className="text-xs text-[#0F5E59] font-semibold hover:underline"
                    >
                      Schedule New
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {events.slice(0, 3).map((e) => (
                      <div key={e.id} className="p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF] text-xs">
                        <div className="flex justify-between gap-2 font-bold text-[#132221]">
                          <span>{e.title}</span>
                          <span className="text-[#0F5E59] tabular-nums shrink-0">{e.date}</span>
                        </div>
                        <p className="text-[#475856] mt-1">{e.location} • {e.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. SOS EMERGENCY LOG */}
            {activeTab === 'emergency' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
                  <div>
                    <h2 className="text-xl font-bold text-[#132221]">SOS Dispatch &amp; Incident Log</h2>
                    <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                      Triggered from resident dashboards, bedside buttons, or SAATHI voice emergencies.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
                    <span className="px-3 py-1 bg-rose-50 text-[#B91C1C] border border-rose-200 rounded-md">
                      Active: {activeEmergencies.length}
                    </span>
                    <span className="px-3 py-1 bg-[#EEF3F1] text-[#132221] rounded-md">
                      Total Logs: {emergencyAlerts.length}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {emergencyAlerts.map((alert) => {
                    const isActive = alert.status === 'Active';
                    const isResponding = alert.status === 'Responding';
                    const isResolved = alert.status === 'Resolved';

                    return (
                      <div
                        key={alert.id}
                        className={`p-5 rounded-xl border ${
                          isActive
                            ? 'border-[#B91C1C] bg-rose-50/40'
                            : isResponding
                            ? 'border-[#B45309] bg-amber-50/40'
                            : 'border-[#D7E1DF] bg-white'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`p-2.5 rounded-xl shrink-0 ${
                                isActive
                                  ? 'bg-[#B91C1C] text-white'
                                  : isResponding
                                  ? 'bg-[#B45309] text-white'
                                  : 'bg-[#EEF3F1] text-[#475856]'
                              }`}
                            >
                              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-lg text-[#132221]">{alert.residentName}</h3>
                                <span className="text-xs font-mono font-semibold text-[#0F5E59] bg-[#E5F2F0] px-2 py-0.5 rounded">
                                  {alert.room}
                                </span>
                                <span
                                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                                    isActive
                                      ? 'bg-[#B91C1C] text-white'
                                      : isResponding
                                      ? 'bg-[#B45309] text-white'
                                      : 'bg-emerald-50 text-[#15803D]'
                                  }`}
                                >
                                  {alert.status}
                                </span>
                              </div>
                              <p className="text-xs text-[#991B1B] font-semibold mt-0.5">
                                {alert.type} • {alert.timestamp}
                              </p>
                            </div>
                          </div>

                          <div className="p-3 bg-white rounded-xl border border-[#D7E1DF] text-xs space-y-1">
                            <p className="text-[#475856]">Family Contact</p>
                            <p className="font-bold text-[#132221]">{alert.relativeName}</p>
                            <a
                              href={`tel:${alert.relativePhone?.replace(/\s+/g, '')}`}
                              className="text-[#0F5E59] font-semibold hover:underline flex items-center gap-1 tabular-nums"
                            >
                              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{alert.relativePhone}</span>
                            </a>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#475856] mb-3 bg-white p-3 rounded-lg border border-[#D7E1DF]">
                          <strong className="text-[#132221]">Notes:</strong> {alert.description}
                        </p>

                        {alert.actionLog?.length > 0 && (
                          <div className="mb-3 p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF] text-xs space-y-1">
                            <span className="font-bold text-[#475856] block mb-1">Response Timeline</span>
                            {alert.actionLog.map((log, i) => (
                              <div key={`${log.time}-${i}`} className="flex items-start gap-2 text-[#475856]">
                                <span className="font-mono text-[#0F5E59] shrink-0">[{log.time}]</span>
                                <span>{log.note}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#EEF3F1]">
                          {isActive && (
                            <button
                              type="button"
                              onClick={() =>
                                updateEmergencyStatus(
                                  alert.id,
                                  'Responding',
                                  'Duty Nurse Anitha and Caretaker Raju dispatched.'
                                )
                              }
                              className="px-4 py-2 bg-[#B45309] hover:bg-[#92400E] text-white font-semibold text-xs rounded-xl ui-press"
                            >
                              Dispatch Staff &amp; Mark Responding
                            </button>
                          )}
                          {isResponding && (
                            <button
                              type="button"
                              onClick={() =>
                                updateEmergencyStatus(
                                  alert.id,
                                  'Resolved',
                                  'Resident vitals verified stable. Relative notified.'
                                )
                              }
                              className="px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 ui-press"
                            >
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>Mark Resolved</span>
                            </button>
                          )}
                          {isResolved && (
                            <span className="text-xs text-[#15803D] font-semibold flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>Closed</span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. ROOM ASSISTANCE REQUESTS */}
            {activeTab === 'requests' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="pb-4 border-b border-[#EEF3F1]">
                  <h2 className="text-xl font-bold text-[#132221]">Resident Room Assistance Queue ({assistanceRequests.length})</h2>
                  <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                    Requests dispatched when elders tap quick request tiles or ask SAATHI for water, tea, or help.
                  </p>
                </div>

                <div className="space-y-3">
                  {assistanceRequests.map((req) => (
                    <div key={req.id} className="p-4 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-sm text-[#132221]">{req.category}</h3>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              req.status === 'Completed'
                                ? 'bg-emerald-50 text-[#15803D]'
                                : req.status === 'Assigned'
                                ? 'bg-[#E5F2F0] text-[#0F5E59]'
                                : 'bg-amber-50 text-[#B45309]'
                            }`}
                          >
                            {req.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#475856] mt-1">
                          <strong className="text-[#132221]">{req.residentName}</strong> ({req.room}) • via {req.source} at {req.time} • Handler: {req.assignedTo}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {req.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => updateAssistanceRequestStatus(req.id, 'Assigned', 'Caretaker Raju')}
                            className="px-3.5 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white text-xs font-semibold rounded-xl ui-press"
                          >
                            Assign Caretaker Raju
                          </button>
                        )}
                        {req.status !== 'Completed' && (
                          <button
                            type="button"
                            onClick={() => updateAssistanceRequestStatus(req.id, 'Completed', req.assignedTo)}
                            className="px-3.5 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl ui-press"
                          >
                            Mark Completed
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. FAMILY VISITS APPROVAL QUEUE */}
            {activeTab === 'visits' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="pb-4 border-b border-[#EEF3F1]">
                  <h2 className="text-xl font-bold text-[#132221]">Family Campus Visits ({visits.length})</h2>
                  <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                    Review family visit requests submitted through the Family Portal and add lounge or wheelchair notes.
                  </p>
                </div>

                <div className="space-y-4">
                  {visits.map((vis) => {
                    const noteValue = visitNoteDrafts[vis.id] ?? vis.adminNotes ?? '';
                    return (
                      <div key={vis.id} className="p-5 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-base text-[#132221]">
                              {vis.residentName} ({vis.room}) — Visitor: {vis.relativeName}
                            </h3>
                            <p className="text-xs text-[#475856] tabular-nums">
                              {vis.date} • {vis.timeSlot} • {vis.visitorCount} {vis.visitorCount === 1 ? 'guest' : 'guests'}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                              vis.status === 'Approved'
                                ? 'bg-emerald-50 text-[#15803D]'
                                : vis.status === 'Rejected'
                                ? 'bg-rose-50 text-[#991B1B]'
                                : vis.status === 'Pending'
                                ? 'bg-amber-50 text-[#B45309]'
                                : 'bg-[#EEF3F1] text-[#475856]'
                            }`}
                          >
                            {vis.status}
                          </span>
                        </div>

                        <div className="text-xs text-[#475856] space-y-1">
                          <p><strong className="text-[#132221]">Guests:</strong> {vis.names}</p>
                          <p><strong className="text-[#132221]">Purpose:</strong> {vis.purpose}</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-[#D7E1DF]">
                          <label htmlFor={`visit-note-${vis.id}`} className="sr-only">
                            Coordinator note for {vis.relativeName}
                          </label>
                          <input
                            id={`visit-note-${vis.id}`}
                            type="text"
                            value={noteValue}
                            onChange={(e) =>
                              setVisitNoteDrafts((prev) => ({ ...prev, [vis.id]: e.target.value }))
                            }
                            placeholder="Optional prep note (e.g., Wheelchair ramp & lounge tea ready)..."
                            className="flex-1 px-3 py-2 rounded-xl border border-[#B4C5C2] bg-white text-xs outline-none focus:border-[#0F5E59]"
                          />
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateVisitStatus(vis.id, 'Approved', noteValue)}
                              className="px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-xs rounded-xl ui-press"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => updateVisitStatus(vis.id, 'Rejected', noteValue)}
                              className="px-4 py-2 bg-white hover:bg-rose-50 border border-rose-200 text-[#991B1B] font-semibold text-xs rounded-xl ui-press"
                            >
                              Decline
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. VOLUNTEERS */}
            {activeTab === 'volunteers' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="pb-4 border-b border-[#EEF3F1]">
                  <h2 className="text-xl font-bold text-[#132221]">Volunteers Directory ({volunteers.length})</h2>
                  <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                    Approve onboarding applicants and pair companions with residents.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {volunteers.map((vol) => {
                    const isApproved = vol.status === 'Approved';
                    const isPending = vol.status === 'Pending';

                    return (
                      <div key={vol.id} className="bg-white rounded-xl p-5 border border-[#D7E1DF] flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <img
                              src={vol.photo}
                              alt={vol.name}
                              className="w-14 h-14 rounded-xl object-cover object-top border border-[#D7E1DF]"
                            />
                            <div>
                              <h3 className="font-bold text-base text-[#132221]">{vol.name}</h3>
                              <p className="text-xs text-[#475856]">{vol.gender}, {vol.age}y</p>
                              <span
                                className={`inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-md ${
                                  isApproved
                                    ? 'bg-emerald-50 text-[#15803D]'
                                    : isPending
                                    ? 'bg-amber-50 text-[#B45309]'
                                    : 'bg-rose-50 text-[#991B1B]'
                                }`}
                              >
                                {vol.status}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5 text-xs text-[#475856]">
                            <p className="tabular-nums"><strong className="text-[#132221]">Contact:</strong> {vol.phone} | {vol.email}</p>
                            <p><strong className="text-[#132221]">Languages:</strong> {vol.languages?.join(', ')}</p>
                            <p><strong className="text-[#132221]">Days:</strong> {vol.availableDays?.join(', ')}</p>
                            <p><strong className="text-[#132221]">Shift:</strong> {vol.preferredTimings}</p>
                            <p className="p-2.5 bg-[#F7F9F8] rounded-lg border border-[#D7E1DF] text-[#132221] mt-2">
                              “{vol.reason}”
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#EEF3F1] space-y-2">
                          {isPending && (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => updateVolunteerStatus(vol.id, 'Approved')}
                                className="flex-1 py-2 bg-[#15803D] hover:bg-[#166534] text-white rounded-xl text-xs font-semibold"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => updateVolunteerStatus(vol.id, 'Rejected')}
                                className="flex-1 py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white rounded-xl text-xs font-semibold"
                              >
                                Reject
                              </button>
                            </div>
                          )}

                          {isApproved && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-[#475856]">Logged Hours</span>
                                <span className="font-bold text-[#0F5E59] tabular-nums">{vol.hoursCompleted} hrs</span>
                              </div>
                              {vol.assignedResidentIds?.length > 0 && (
                                <p className="text-xs text-[#475856]">
                                  <strong className="text-[#132221]">Paired Elders:</strong>{' '}
                                  {vol.assignedResidentIds
                                    .map((rid) => residents.find((r) => r.id === rid)?.name)
                                    .filter(Boolean)
                                    .join(', ')}
                                </p>
                              )}
                              <div>
                                <label htmlFor={`assign-${vol.id}`} className="block text-xs font-semibold text-[#132221] mb-1">
                                  Pair with Resident
                                </label>
                                <select
                                  id={`assign-${vol.id}`}
                                  value=""
                                  onChange={(e) => {
                                    if (e.target.value) assignVolunteerToResident(vol.id, e.target.value);
                                  }}
                                  className="w-full text-xs p-2 rounded-lg border border-[#B4C5C2] bg-white outline-none"
                                >
                                  <option value="" disabled>Choose resident...</option>
                                  {residents.map((r) => (
                                    <option key={r.id} value={r.id}>
                                      {r.name} ({r.room})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. TASKS */}
            {activeTab === 'tasks' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
                  <div>
                    <h2 className="text-xl font-bold text-[#132221]">Duty Assignments ({tasks.length})</h2>
                    <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                      Manage reading, garden stroll, meal support, and activity shifts.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCreateTaskModalOpen(true)}
                    className="px-4 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 ui-press"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Create Task</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#EEF3F1] text-[#475856] text-xs font-semibold">
                      <tr>
                        <th className="p-3 rounded-l-lg">Task &amp; Category</th>
                        <th className="p-3">Resident</th>
                        <th className="p-3">Volunteer</th>
                        <th className="p-3">Schedule</th>
                        <th className="p-3">Priority</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 rounded-r-lg text-right">Remove</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF3F1]">
                      {tasks.map((task) => (
                        <tr key={task.id} className="hover:bg-[#F7F9F8]">
                          <td className="p-3">
                            <p className="font-semibold text-[#132221]">{task.title}</p>
                            <p className="text-[#475856] text-xs">{task.category}</p>
                          </td>
                          <td className="p-3">
                            <p className="font-medium text-[#132221]">{task.residentName}</p>
                            <p className="text-[#475856] text-xs">{task.room}</p>
                          </td>
                          <td className="p-3">
                            <span className="font-medium text-[#0F5E59] bg-[#E5F2F0] px-2.5 py-1 rounded-md text-xs">
                              {task.volunteerName}
                            </span>
                          </td>
                          <td className="p-3 text-[#475856] tabular-nums">
                            {task.date}, {task.time}
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-semibold ${
                                task.priority === 'High'
                                  ? 'bg-rose-50 text-[#991B1B]'
                                  : task.priority === 'Medium'
                                  ? 'bg-amber-50 text-[#B45309]'
                                  : 'bg-[#EEF3F1] text-[#475856]'
                              }`}
                            >
                              {task.priority}
                            </span>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                                task.status === 'Completed'
                                  ? 'bg-emerald-50 text-[#15803D]'
                                  : task.status === 'In Progress'
                                  ? 'bg-[#E5F2F0] text-[#0F5E59]'
                                  : 'bg-amber-50 text-[#B45309]'
                              }`}
                            >
                              {task.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              type="button"
                              onClick={() => deleteTask(task.id)}
                              aria-label={`Delete task ${task.title}`}
                              className="p-1.5 text-[#475856] hover:text-[#B91C1C] rounded-lg hover:bg-rose-50 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 7. RESIDENTS */}
            {activeTab === 'residents' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
                  <div>
                    <h2 className="text-xl font-bold text-[#132221]">Residents Roster ({residents.length})</h2>
                    <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                      Campus admissions, room assignments, physicians, and emergency contacts.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddResidentModalOpen(true)}
                    className="px-4 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 ui-press"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Admit Resident</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {residents.map((res) => (
                    <div key={res.id} className="p-5 rounded-xl border border-[#D7E1DF] bg-white space-y-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={res.photo}
                          alt={res.name}
                          className="w-16 h-16 rounded-xl object-cover object-top border border-[#D7E1DF]"
                        />
                        <div>
                          <h3 className="font-bold text-lg text-[#132221]">{res.name}</h3>
                          <p className="text-xs text-[#0F5E59] font-semibold">
                            {res.room} • {res.gender}, Age {res.age}
                          </p>
                          <p className="text-xs text-[#475856]">
                            Blood: <strong>{res.bloodGroup}</strong> | Language: {res.primaryLanguage}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                          <span className="text-[#475856] block mb-0.5">Doctor</span>
                          <span className="font-bold text-[#132221]">{res.assignedDoctorName}</span>
                        </div>
                        <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                          <span className="text-[#475856] block mb-0.5">Volunteer</span>
                          <span className="font-bold text-[#132221]">{res.assignedVolunteerName || 'Unassigned'}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-[#E5F2F0]/60 rounded-xl border border-[#D7E1DF] text-xs space-y-0.5">
                        <p className="font-bold text-[#132221]">Emergency Family Contact</p>
                        <p className="text-[#475856] tabular-nums">
                          {res.emergencyContact?.name} ({res.emergencyContact?.relationship}) — {res.emergencyContact?.phone}
                        </p>
                      </div>

                      <p className="text-xs text-[#475856]">
                        <strong className="text-[#132221]">Conditions:</strong> {res.medicalConditions?.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. EVENTS */}
            {activeTab === 'events' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EEF3F1]">
                  <div>
                    <h2 className="text-xl font-bold text-[#132221]">Campus Events ({events.length})</h2>
                    <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                      Cultural celebrations, medical screening camps, and wellness sessions.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCreateEventModalOpen(true)}
                    className="px-4 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 ui-press"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Create Event</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {events.map((evt) => (
                    <div key={evt.id} className="p-5 rounded-xl border border-[#D7E1DF] bg-white flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[#E5F2F0] text-[#0F5E59]">
                            {evt.category}
                          </span>
                          <span className="text-xs font-semibold text-[#475856]">{evt.status}</span>
                        </div>
                        <h3 className="font-bold text-lg text-[#132221]">{evt.title}</h3>
                        <p className="text-sm text-[#475856] mt-1">{evt.description}</p>
                        <div className="mt-3 p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF] text-xs space-y-1 text-[#475856]">
                          <p className="tabular-nums"><strong className="text-[#132221]">When:</strong> {evt.date} • {evt.time}</p>
                          <p><strong className="text-[#132221]">Location:</strong> {evt.location}</p>
                          <p className="tabular-nums"><strong className="text-[#132221]">Needed:</strong> {evt.volunteersNeeded} volunteers</p>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-[#EEF3F1] text-xs text-[#475856]">
                        Assigned: {evt.volunteersAssigned?.join(', ') || 'None assigned yet'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. CAMPUS ENQUIRIES */}
            {activeTab === 'enquiries' && (
              <div className="bg-white p-6 rounded-2xl border border-[#D7E1DF] space-y-6">
                <div className="pb-4 border-b border-[#EEF3F1]">
                  <h2 className="text-xl font-bold text-[#132221]">Campus &amp; Family Enquiries ({enquiries.length})</h2>
                  <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                    Submitted via the home page enquiries form for admission, volunteering, and medical questions.
                  </p>
                </div>

                {enquiries.length === 0 ? (
                  <p className="text-sm text-[#475856] py-6 text-center">No campus enquiries received yet.</p>
                ) : (
                  <div className="space-y-3.5">
                    {enquiries.map((enq) => (
                      <div key={enq.id} className="p-4 sm:p-5 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-sm sm:text-base text-[#132221]">
                              {enq.name} — <span className="text-[#0F5E59]">{enq.topic}</span>
                            </h3>
                            <p className="text-xs text-[#475856] tabular-nums">
                              {enq.phone} • {enq.email} • {enq.submittedAt}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                              enq.status === 'Resolved'
                                ? 'bg-emerald-50 text-[#15803D]'
                                : enq.status === 'Contacted'
                                ? 'bg-[#E5F2F0] text-[#0F5E59]'
                                : 'bg-amber-50 text-[#B45309]'
                            }`}
                          >
                            {enq.status}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-[#132221] bg-white p-3 rounded-lg border border-[#D7E1DF]">
                          {enq.message}
                        </p>

                        <div className="flex items-center justify-end gap-2">
                          {enq.status === 'New' && (
                            <button
                              type="button"
                              onClick={() => updateEnquiryStatus(enq.id, 'Contacted')}
                              className="px-3.5 py-1.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white text-xs font-semibold rounded-xl ui-press"
                            >
                              Mark Contacted
                            </button>
                          )}
                          {enq.status !== 'Resolved' && (
                            <button
                              type="button"
                              onClick={() => updateEnquiryStatus(enq.id, 'Resolved')}
                              className="px-3.5 py-1.5 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold rounded-xl ui-press"
                            >
                              Mark Resolved
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL: ADMIT NEW RESIDENT */}
      <Modal
        isOpen={isAddResidentModalOpen}
        onClose={() => setIsAddResidentModalOpen(false)}
        titleId="admit-resident-title"
        maxWidthClass="max-w-xl"
      >
        <div className="p-6 sm:p-7 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EEF3F1]">
            <h3 id="admit-resident-title" className="text-lg font-bold text-[#132221]">
              Admit Elderly Resident
            </h3>
            <button
              type="button"
              onClick={() => setIsAddResidentModalOpen(false)}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-[#475856] hover:bg-[#EEF3F1]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleAddResidentSubmit} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="res-name" className="block text-xs font-bold text-[#132221] mb-1">Full Name *</label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={newResForm.name}
                  onChange={(e) => setNewResForm({ ...newResForm, name: e.target.value })}
                  placeholder="Subrahmanya Shastri"
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] outline-none"
                />
              </div>
              <div>
                <label htmlFor="res-room" className="block text-xs font-bold text-[#132221] mb-1">Room *</label>
                <input
                  id="res-room"
                  type="text"
                  required
                  value={newResForm.room}
                  onChange={(e) => setNewResForm({ ...newResForm, room: e.target.value })}
                  placeholder="Room 106 (Lotus Wing)"
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="res-age" className="block text-xs font-bold text-[#132221] mb-1">Age</label>
                <input
                  id="res-age"
                  type="number"
                  value={newResForm.age}
                  onChange={(e) => setNewResForm({ ...newResForm, age: e.target.value })}
                  placeholder="76"
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
              <div>
                <label htmlFor="res-gender" className="block text-xs font-bold text-[#132221] mb-1">Gender</label>
                <select
                  id="res-gender"
                  value={newResForm.gender}
                  onChange={(e) => setNewResForm({ ...newResForm, gender: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none bg-white"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
              <div>
                <label htmlFor="res-bg" className="block text-xs font-bold text-[#132221] mb-1">Blood Group</label>
                <input
                  id="res-bg"
                  type="text"
                  value={newResForm.bloodGroup}
                  onChange={(e) => setNewResForm({ ...newResForm, bloodGroup: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-doc" className="block text-xs font-bold text-[#132221] mb-1">Assigned Physician</label>
              <select
                id="res-doc"
                value={newResForm.assignedDoctorName}
                onChange={(e) => {
                  const doc = doctors.find((d) => d.name === e.target.value);
                  setNewResForm({
                    ...newResForm,
                    assignedDoctorName: e.target.value,
                    assignedDoctorId: doc ? doc.id : 'doc-1',
                  });
                }}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none bg-white"
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.name}>{d.name} ({d.specialty})</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="res-cond" className="block text-xs font-bold text-[#132221] mb-1">Medical Conditions (comma separated)</label>
              <input
                id="res-cond"
                type="text"
                value={newResForm.medicalConditions}
                onChange={(e) => setNewResForm({ ...newResForm, medicalConditions: e.target.value })}
                placeholder="Mild Hypertension, Cataract surgery"
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EEF3F1]">
              <div>
                <label htmlFor="res-ename" className="block text-xs font-bold text-[#132221] mb-1">Relative Contact Name</label>
                <input
                  id="res-ename"
                  type="text"
                  value={newResForm.emergencyName}
                  onChange={(e) => setNewResForm({ ...newResForm, emergencyName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
              <div>
                <label htmlFor="res-ephone" className="block text-xs font-bold text-[#132221] mb-1">Relative Phone</label>
                <input
                  id="res-ephone"
                  type="tel"
                  value={newResForm.emergencyPhone}
                  onChange={(e) => setNewResForm({ ...newResForm, emergencyPhone: e.target.value })}
                  placeholder="+91 98450 XXXXX"
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddResidentModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475856] hover:bg-[#EEF3F1]"
              >
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs">
                Admit Resident
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* MODAL: CREATE TASK */}
      <Modal
        isOpen={isCreateTaskModalOpen}
        onClose={() => setIsCreateTaskModalOpen(false)}
        titleId="create-task-title"
        maxWidthClass="max-w-md"
      >
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EEF3F1]">
            <h3 id="create-task-title" className="text-lg font-bold text-[#132221]">
              Assign Volunteer Duty
            </h3>
            <button
              type="button"
              onClick={() => setIsCreateTaskModalOpen(false)}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-[#475856] hover:bg-[#EEF3F1]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleCreateTaskSubmit} className="space-y-3.5 text-sm">
            <div>
              <label htmlFor="task-title" className="block text-xs font-bold text-[#132221] mb-1">Task Title *</label>
              <input
                id="task-title"
                type="text"
                required
                value={newTaskForm.title}
                onChange={(e) => setNewTaskForm({ ...newTaskForm, title: e.target.value })}
                placeholder="Evening Bhajans & Lawn Walk"
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
              />
            </div>

            <div>
              <label htmlFor="task-res" className="block text-xs font-bold text-[#132221] mb-1">Resident *</label>
              <select
                id="task-res"
                value={newTaskForm.residentId}
                onChange={(e) => setNewTaskForm({ ...newTaskForm, residentId: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none bg-white"
              >
                {residents.map((r) => (
                  <option key={r.id} value={r.id}>{r.name} ({r.room})</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="task-vol" className="block text-xs font-bold text-[#132221] mb-1">Volunteer *</label>
              <select
                id="task-vol"
                value={newTaskForm.volunteerId}
                onChange={(e) => setNewTaskForm({ ...newTaskForm, volunteerId: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none bg-white"
              >
                {volunteers.map((v) => (
                  <option key={v.id} value={v.id}>{v.name} ({v.status})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="task-time" className="block text-xs font-bold text-[#132221] mb-1">Time Slot</label>
                <input
                  id="task-time"
                  type="text"
                  value={newTaskForm.time}
                  onChange={(e) => setNewTaskForm({ ...newTaskForm, time: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
              <div>
                <label htmlFor="task-pri" className="block text-xs font-bold text-[#132221] mb-1">Priority</label>
                <select
                  id="task-pri"
                  value={newTaskForm.priority}
                  onChange={(e) => setNewTaskForm({ ...newTaskForm, priority: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none bg-white"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="task-desc" className="block text-xs font-bold text-[#132221] mb-1">Care Instructions</label>
              <textarea
                id="task-desc"
                rows={2}
                value={newTaskForm.description}
                onChange={(e) => setNewTaskForm({ ...newTaskForm, description: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsCreateTaskModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475856] hover:bg-[#EEF3F1]"
              >
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs">
                Assign Duty
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* MODAL: CREATE EVENT */}
      <Modal
        isOpen={isCreateEventModalOpen}
        onClose={() => setIsCreateEventModalOpen(false)}
        titleId="create-event-title"
        maxWidthClass="max-w-md"
      >
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EEF3F1]">
            <h3 id="create-event-title" className="text-lg font-bold text-[#132221]">
              Create Campus Event
            </h3>
            <button
              type="button"
              onClick={() => setIsCreateEventModalOpen(false)}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-[#475856] hover:bg-[#EEF3F1]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleCreateEventSubmit} className="space-y-3.5 text-sm">
            <div>
              <label htmlFor="evt-title" className="block text-xs font-bold text-[#132221] mb-1">Event Title *</label>
              <input
                id="evt-title"
                type="text"
                required
                value={newEventForm.title}
                onChange={(e) => setNewEventForm({ ...newEventForm, title: e.target.value })}
                placeholder="Classical Flute & Bhajan Evening"
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="evt-date" className="block text-xs font-bold text-[#132221] mb-1">Date</label>
                <input
                  id="evt-date"
                  type="date"
                  value={newEventForm.date}
                  onChange={(e) => setNewEventForm({ ...newEventForm, date: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
              <div>
                <label htmlFor="evt-time" className="block text-xs font-bold text-[#132221] mb-1">Time</label>
                <input
                  id="evt-time"
                  type="text"
                  value={newEventForm.time}
                  onChange={(e) => setNewEventForm({ ...newEventForm, time: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="evt-loc" className="block text-xs font-bold text-[#132221] mb-1">Location</label>
              <input
                id="evt-loc"
                type="text"
                value={newEventForm.location}
                onChange={(e) => setNewEventForm({ ...newEventForm, location: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
              />
            </div>

            <div>
              <label htmlFor="evt-desc" className="block text-xs font-bold text-[#132221] mb-1">Details</label>
              <textarea
                id="evt-desc"
                rows={2}
                value={newEventForm.description}
                onChange={(e) => setNewEventForm({ ...newEventForm, description: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#B4C5C2] outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsCreateEventModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475856] hover:bg-[#EEF3F1]"
              >
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs">
                Schedule Event
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}
