import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CheckCircle,
  Clock,
  Calendar,
  Heart,
  ArrowRight,
  Bell,
  Check,
  MapPin,
  ListTodo,
  HandHelping,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { useApp } from '../../context/useApp';

export default function VolunteerDashboard() {
  const {
    currentUser,
    logoutCurrentUser,
    tasks,
    updateTaskStatus,
    events,
    toggleEventVolunteer,
    residents,
    volunteers,
    checkInVolunteer,
    assistanceRequests,
    updateAssistanceRequestStatus,
  } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('tasks');
  const [taskFilter, setTaskFilter] = useState('All');

  const volunteer =
    (currentUser?.role === 'volunteer'
      ? volunteers.find(
          (v) =>
            v.id === currentUser.id ||
            (currentUser.email && v.email?.toLowerCase() === currentUser.email.toLowerCase()) ||
            v.name === currentUser.name
        )
      : null) || volunteers[0];

  const isGoogleAuthorized =
    volunteer.authProvider === 'firebase-google' ||
    (currentUser?.role === 'volunteer' &&
      currentUser?.authProvider === 'firebase-google' &&
      currentUser?.id === volunteer.id);

  const myTasks = tasks.filter(
    (t) => t.volunteerId === volunteer.id || t.volunteerName === volunteer.name
  );

  const displayedTasks =
    taskFilter === 'All' ? myTasks : myTasks.filter((t) => t.status === taskFilter);

  const myResidents = residents.filter(
    (r) =>
      r.assignedVolunteerId === volunteer.id ||
      r.assignedVolunteerName === volunteer.name ||
      volunteer.assignedResidentIds?.includes(r.id)
  );

  const openRoomRequests = assistanceRequests.filter((r) => r.status !== 'Completed');
  const pendingCount = myTasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = myTasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = myTasks.filter((t) => t.status === 'Completed').length;
  const todayKey = new Date().toISOString().split('T')[0];
  const checkedInToday = volunteer.lastCheckedInDate === todayKey;

  const scheduleDays =
    volunteer.availableDays?.length > 0
      ? volunteer.availableDays
      : ['Monday', 'Wednesday', 'Friday', 'Saturday'];

  return (
    <div className="min-h-dvh bg-[#F7F9F8] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Volunteer Banner */}
        <div className="bg-[#102624] rounded-2xl p-6 sm:p-8 text-white border border-[#1E3B38] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={
                volunteer.photo ||
                'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80'
              }
              alt={volunteer.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-top border border-[#286862] shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#0F5E59] text-[#7CE3D8] border border-[#286862]">
                  {volunteer.status === 'Approved' ? 'Verified Volunteer' : 'Pending Review'}
                </span>
                {isGoogleAuthorized && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-900/60 text-emerald-200 border border-emerald-500/40">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Google Authorized</span>
                  </span>
                )}
                <span className="text-xs text-[#A9BEB9] font-mono">ID: {volunteer.id}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">
                Namaskara, {volunteer.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#A9BEB9] mt-1">
                {pendingCount} pending {pendingCount === 1 ? 'task' : 'tasks'} and {openRoomRequests.length} open room {openRoomRequests.length === 1 ? 'request' : 'requests'}.
                {volunteer.email ? ` · ${volunteer.email}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-[#173532] px-4 py-2.5 rounded-xl border border-[#284E4A] text-center">
              <span className="text-xs text-[#A9BEB9] block">Completed Hours</span>
              <span className="text-2xl font-bold text-white tabular-nums">
                {volunteer.hoursCompleted} hrs
              </span>
            </div>
            <div className="bg-[#173532] px-4 py-2.5 rounded-xl border border-[#284E4A] text-center">
              <span className="text-xs text-[#A9BEB9] block">Streak</span>
              <span className="text-2xl font-bold text-[#7CE3D8] tabular-nums">
                {volunteer.attendanceStreak} days
              </span>
            </div>
            {isGoogleAuthorized ? (
              <button
                type="button"
                onClick={async () => {
                  await logoutCurrentUser();
                  navigate('/login?role=volunteer');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#173532] hover:bg-[#1E4440] text-white border border-[#284E4A] text-xs font-semibold ui-press"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link
                to="/login?role=volunteer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white border border-[#286862] text-xs font-semibold ui-press"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Google Sign-In</span>
              </Link>
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#D7E1DF] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#475856]">Assigned Elders</p>
              <p className="text-2xl font-bold text-[#132221] mt-1 tabular-nums">{myResidents.length}</p>
            </div>
            <div className="p-2.5 bg-[#EEF3F1] rounded-xl text-[#0F5E59]">
              <Heart className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#D7E1DF] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#475856]">Pending Duties</p>
              <p className="text-2xl font-bold text-[#B45309] mt-1 tabular-nums">{pendingCount}</p>
            </div>
            <div className="p-2.5 bg-amber-50 rounded-xl text-[#B45309]">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#D7E1DF] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#475856]">In Progress</p>
              <p className="text-2xl font-bold text-[#0F5E59] mt-1 tabular-nums">{inProgressCount}</p>
            </div>
            <div className="p-2.5 bg-[#E5F2F0] rounded-xl text-[#0F5E59]">
              <ListTodo className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#D7E1DF] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#475856]">Completed</p>
              <p className="text-2xl font-bold text-[#15803D] mt-1 tabular-nums">{completedCount}</p>
            </div>
            <div className="p-2.5 bg-emerald-50 rounded-xl text-[#15803D]">
              <CheckCircle className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Live Next Event Notice */}
        {events[0] && (
          <div className="bg-white border border-[#D7E1DF] border-l-4 border-l-[#0F5E59] p-4 rounded-xl flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-3 text-[#132221]">
              <Bell className="w-4 h-4 text-[#0F5E59] shrink-0" aria-hidden="true" />
              <span>
                <strong>Upcoming Event:</strong> {events[0].title} — {events[0].date} • {events[0].time} ({events[0].location}).
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('events')}
              className="px-3.5 py-1.5 bg-[#EEF3F1] hover:bg-[#D7E1DF] text-[#132221] font-semibold rounded-lg text-xs ui-press"
            >
              View Events
            </button>
          </div>
        )}

        {/* Tabs */}
        <div role="tablist" aria-label="Volunteer workspace sections" className="flex border-b border-[#D7E1DF] gap-1.5 overflow-x-auto">
          {[
            { id: 'tasks', label: `Assigned Tasks (${myTasks.length})` },
            { id: 'requests', label: `Room Requests (${openRoomRequests.length})` },
            { id: 'residents', label: `Assigned Residents (${myResidents.length})` },
            { id: 'schedule', label: 'Duty Schedule' },
            { id: 'events', label: `Campus Events (${events.length})` },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
                  selected
                    ? 'border-[#0F5E59] text-[#0F5E59] bg-white rounded-t-xl'
                    : 'border-transparent text-[#475856] hover:text-[#132221]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ASSIGNED TASKS */}
        {activeTab === 'tasks' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div role="group" aria-label="Filter tasks by status" className="flex items-center gap-1 bg-[#EEF3F1] p-1 rounded-xl border border-[#D7E1DF]">
                {['All', 'Pending', 'In Progress', 'Completed'].map((filter) => {
                  const pressed = taskFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setTaskFilter(filter)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ui-press ${
                        pressed ? 'bg-white text-[#132221] shadow-xs' : 'text-[#475856] hover:text-[#132221]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#475856] tabular-nums">
                Showing {displayedTasks.length} {displayedTasks.length === 1 ? 'task' : 'tasks'}
              </p>
            </div>

            {displayedTasks.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-[#D7E1DF] text-center text-sm text-[#475856]">
                No tasks match the selected status filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {displayedTasks.map((t) => {
                  const isPending = t.status === 'Pending';
                  const isInProgress = t.status === 'In Progress';
                  const isCompleted = t.status === 'Completed';

                  return (
                    <div
                      key={t.id}
                      className="p-6 rounded-2xl bg-white border border-[#D7E1DF] shadow-xs flex flex-col justify-between space-y-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2.5">
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border ${
                              t.priority === 'High'
                                ? 'bg-rose-50 text-[#991B1B] border-rose-200'
                                : t.priority === 'Medium'
                                ? 'bg-amber-50 text-[#B45309] border-amber-200'
                                : 'bg-[#EEF3F1] text-[#475856] border-[#D7E1DF]'
                            }`}
                          >
                            {t.priority} Priority • {t.category}
                          </span>

                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                              isCompleted
                                ? 'bg-emerald-50 text-[#15803D]'
                                : isInProgress
                                ? 'bg-[#E5F2F0] text-[#0F5E59]'
                                : 'bg-amber-50 text-[#B45309]'
                            }`}
                          >
                            {t.status}
                          </span>
                        </div>

                        <h3 className="font-bold text-base sm:text-lg text-[#132221]">{t.title}</h3>
                        <p className="text-sm text-[#475856] leading-relaxed mt-1.5">{t.description}</p>

                        <div className="mt-4 p-3.5 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF] text-xs space-y-1.5">
                          <div className="flex justify-between gap-2">
                            <span className="text-[#475856]">Resident &amp; Room</span>
                            <span className="font-semibold text-[#132221]">
                              {t.residentName} ({t.room})
                            </span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#475856]">Scheduled Time</span>
                            <span className="font-semibold text-[#0F5E59] tabular-nums">
                              {t.date}, {t.time}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#EEF3F1] flex items-center justify-end gap-2">
                        {isPending && (
                          <button
                            type="button"
                            onClick={() => updateTaskStatus(t.id, 'In Progress')}
                            className="px-4 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 ui-press"
                          >
                            <span>Accept Duty</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}

                        {isInProgress && (
                          <button
                            type="button"
                            onClick={() => updateTaskStatus(t.id, 'Completed')}
                            className="px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 ui-press"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Mark Completed (+1 hr)</span>
                          </button>
                        )}

                        {isCompleted && (
                          <span className="text-xs text-[#15803D] font-semibold flex items-center gap-1.5">
                            <CheckCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Duty Logged</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: FLOOR & ROOM ASSISTANCE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="bg-white rounded-2xl p-6 border border-[#D7E1DF] space-y-4">
            <div className="pb-3 border-b border-[#EEF3F1]">
              <h2 className="text-xl font-bold text-[#132221] flex items-center gap-2">
                <HandHelping className="w-5 h-5 text-[#0F5E59]" aria-hidden="true" />
                <span>Live Resident Room Requests</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                Triggered from Resident quick buttons or SAATHI voice prompts.
              </p>
            </div>

            {assistanceRequests.length === 0 ? (
              <p className="text-sm text-[#475856] py-6 text-center">No room assistance requests logged yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {assistanceRequests.map((req) => (
                  <div key={req.id} className="p-4 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-[#132221]">{req.category}</span>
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
                    <p className="text-xs text-[#475856]">
                      <strong className="text-[#132221]">{req.residentName}</strong> ({req.room}) • Requested via {req.source} at {req.time}
                    </p>
                    <div className="flex items-center justify-end gap-2 pt-1">
                      {req.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => updateAssistanceRequestStatus(req.id, 'Assigned', volunteer.name)}
                          className="px-3.5 py-1.5 bg-[#0F5E59] hover:bg-[#0B4743] text-white text-xs font-semibold rounded-lg"
                        >
                          Accept Request
                        </button>
                      )}
                      {req.status !== 'Completed' && (
                        <button
                          type="button"
                          onClick={() => updateAssistanceRequestStatus(req.id, 'Completed', volunteer.name)}
                          className="px-3.5 py-1.5 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold rounded-lg"
                        >
                          Mark Fulfilled
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ASSIGNED RESIDENTS */}
        {activeTab === 'residents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {myResidents.map((res) => (
              <div
                key={res.id}
                className="bg-white rounded-2xl p-6 border border-[#D7E1DF] shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={res.photo}
                      alt={res.name}
                      className="w-16 h-16 rounded-xl object-cover object-top border border-[#D7E1DF]"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-[#132221]">{res.name}</h3>
                      <p className="text-xs text-[#0F5E59] font-semibold">
                        {res.room} • Age {res.age}
                      </p>
                      <p className="text-xs text-[#475856] mt-0.5">Language: {res.primaryLanguage}</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-[#E5F2F0]/60 rounded-xl border border-[#D7E1DF]">
                      <span className="font-bold text-[#132221] block mb-1">Personal Preferences</span>
                      <p className="text-[#475856]">{res.notes}</p>
                    </div>

                    <div className="p-3 bg-[#F7F9F8] rounded-xl border border-[#D7E1DF]">
                      <span className="font-bold text-[#132221] block mb-1.5">Care Precautions</span>
                      <div className="flex flex-wrap gap-1.5">
                        {res.medicalConditions?.map((c) => (
                          <span
                            key={c}
                            className="px-2 py-0.5 bg-white border border-[#D7E1DF] rounded-md text-xs text-[#475856]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EEF3F1] flex items-center justify-between text-xs">
                  <span className="text-[#475856]">Attending Physician</span>
                  <span className="font-semibold text-[#132221]">{res.assignedDoctorName}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D7E1DF] shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#132221]">Weekly Duty Schedule</h2>
              <p className="text-sm text-[#475856] mt-0.5">
                Preferred shift: <strong>{volunteer.preferredTimings}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {scheduleDays.map((day) => (
                <div key={day} className="p-4 rounded-xl bg-[#F7F9F8] border border-[#D7E1DF] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#132221]">{day}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#E5F2F0] text-[#0F5E59]">
                      Available
                    </span>
                  </div>
                  <p className="text-xs text-[#475856] tabular-nums">{volunteer.preferredTimings}</p>
                  <p className="text-xs text-[#475856]">
                    Assigned Elders: {myResidents.map((r) => r.name.split(' ')[0]).join(', ') || 'General Campus'}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-5 bg-[#EEF3F1] border border-[#D7E1DF] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-base text-[#132221]">Campus Shift Check-In</h3>
                <p className="text-xs sm:text-sm text-[#475856] mt-0.5">
                  Feedback rating: <strong className="text-[#132221] tabular-nums">{volunteer.rating} / 5.0</strong> • Streak:{' '}
                  <strong className="text-[#0F5E59] tabular-nums">{volunteer.attendanceStreak} days</strong>
                </p>
              </div>
              <button
                type="button"
                disabled={checkedInToday}
                onClick={() => checkInVolunteer(volunteer.id)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm ui-press ${
                  checkedInToday
                    ? 'bg-emerald-50 text-[#15803D] border border-emerald-200 cursor-default'
                    : 'bg-[#0F5E59] hover:bg-[#0B4743] text-white'
                }`}
              >
                {checkedInToday ? 'Checked In Today' : 'Check In for Today'}
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: EVENTS */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {events.map((evt) => {
              const isJoined = (evt.volunteersAssigned || []).includes(volunteer.name);
              return (
                <div
                  key={evt.id}
                  className="bg-white rounded-2xl p-6 border border-[#D7E1DF] shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[#E5F2F0] text-[#0F5E59]">
                        {evt.category}
                      </span>
                      <span className="text-xs font-semibold text-[#475856]">{evt.status}</span>
                    </div>

                    <h3 className="font-bold text-lg text-[#132221]">{evt.title}</h3>
                    <p className="text-sm text-[#475856] leading-relaxed mt-1">{evt.description}</p>

                    <div className="mt-4 space-y-1.5 text-xs text-[#475856] bg-[#F7F9F8] p-3.5 rounded-xl border border-[#D7E1DF]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#0F5E59] shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">{evt.date} • {evt.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#0F5E59] shrink-0" aria-hidden="true" />
                        <span>{evt.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EEF3F1] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[#475856]">
                      Assigned: <strong>{evt.volunteersAssigned?.join(', ') || 'Open slots'}</strong>
                    </span>
                    <button
                      type="button"
                      aria-pressed={isJoined}
                      onClick={() => toggleEventVolunteer(evt.id, volunteer.name)}
                      className={`px-4 py-2 font-semibold text-xs rounded-xl ui-press ${
                        isJoined
                          ? 'bg-emerald-50 text-[#15803D] border border-emerald-200 hover:bg-rose-50 hover:text-[#991B1B] hover:border-rose-200'
                          : 'bg-[#0F5E59] hover:bg-[#0B4743] text-white'
                      }`}
                    >
                      {isJoined ? 'Confirmed (Leave)' : 'Volunteer for Event'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
