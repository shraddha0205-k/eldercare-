import { useState, useEffect, useCallback, useRef } from 'react';
import { AppContext } from './useApp';
import {
  INITIAL_RESIDENTS,
  INITIAL_VOLUNTEERS,
  INITIAL_TASKS,
  INITIAL_EVENTS,
  INITIAL_EMERGENCY_ALERTS,
  INITIAL_VISITS,
  INITIAL_DOCTORS,
  INITIAL_CONSULTATION_NOTES,
  INITIAL_CALL_HISTORY,
  INITIAL_ASSISTANCE_REQUESTS,
  INITIAL_ENQUIRIES,
} from '../data/initialData';
import {
  playEmergencyAlertSound,
  stopEmergencyAlertSound,
  playSuccessChime,
  playCallRingtone,
} from '../utils/soundAlerts';
import {
  isFirebaseConfigured,
  signOutFirebaseVolunteer,
  subscribeVolunteerAuth,
} from '../lib/firebaseAuth';
import { stopSaathiSong } from '../utils/musicPlayer';
import ramchandraPortrait from '../assets/resident-ramachandra.jpg';
import krishnappaPortrait from '../assets/resident-krishnappa.jpg';

const DEFAULT_VOLUNTEER_PHOTO =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80';

const LEGACY_PHOTO_MAP = {
  'https://images.unsplash.com/photo-1544717305-2782549b5136?w=250&auto=format&fit=crop&q=80': ramchandraPortrait,
  'https://images.unsplash.com/photo-1544717305-2782549b5136?w=100&auto=format&fit=crop&q=80': ramchandraPortrait,
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=250&auto=format&fit=crop&q=80': krishnappaPortrait,
};

function sanitizePhoto(url) {
  return LEGACY_PHOTO_MAP[url] || url;
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed.map((item) =>
        item && typeof item === 'object' && item.photo
          ? { ...item, photo: sanitizePhoto(item.photo) }
          : item
      );
    }
    if (parsed && typeof parsed === 'object' && parsed.photo) {
      return { ...parsed, photo: sanitizePhoto(parsed.photo) };
    }
    return parsed;
  } catch {
    return fallback;
  }
}

function nextId(prefix) {
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}-${Date.now()}-${random}`;
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage('ecc_user', {
      role: 'resident',
      id: 'res-1',
      name: 'Ramachandra Rao',
      room: 'Room 104',
      photo: ramchandraPortrait,
    })
  );

  const [residents, setResidents] = useState(() => readStorage('ecc_residents', INITIAL_RESIDENTS));
  const [volunteers, setVolunteers] = useState(() => readStorage('ecc_volunteers', INITIAL_VOLUNTEERS));
  const [tasks, setTasks] = useState(() => readStorage('ecc_tasks', INITIAL_TASKS));
  const [events, setEvents] = useState(() => readStorage('ecc_events', INITIAL_EVENTS));
  const [emergencyAlerts, setEmergencyAlerts] = useState(() => {
    const loaded = readStorage('ecc_emergency', INITIAL_EMERGENCY_ALERTS);
    if (!Array.isArray(loaded)) return INITIAL_EMERGENCY_ALERTS;
    return loaded.map((a) =>
      a.id === 'sos-1' && a.status === 'Responding' ? { ...a, status: 'Resolved' } : a
    );
  });
  const [visits, setVisits] = useState(() => readStorage('ecc_visits', INITIAL_VISITS));
  const [doctors] = useState(() => readStorage('ecc_doctors', INITIAL_DOCTORS));
  const [consultationNotes, setConsultationNotes] = useState(() =>
    readStorage('ecc_notes', INITIAL_CONSULTATION_NOTES)
  );
  const [callHistory, setCallHistory] = useState(() =>
    readStorage('ecc_call_history', INITIAL_CALL_HISTORY)
  );
  const [assistanceRequests, setAssistanceRequests] = useState(() =>
    readStorage('ecc_requests', INITIAL_ASSISTANCE_REQUESTS)
  );
  const [enquiries, setEnquiries] = useState(() =>
    readStorage('ecc_enquiries', INITIAL_ENQUIRIES)
  );

  const [activeCall, setActiveCall] = useState(null);
  const [fontScale, setFontScale] = useState(() => localStorage.getItem('ecc_font_scale') || 'normal');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('ecc_high_contrast') === 'true');
  const [notifications, setNotifications] = useState([]);
  const [firebaseVolunteerUser, setFirebaseVolunteerUser] = useState(null);
  const toastTimersRef = useRef(new Map());
  const volunteersRef = useRef(volunteers);
  const loginVolunteerWithGoogleRef = useRef(null);

  useEffect(() => {
    volunteersRef.current = volunteers;
  }, [volunteers]);

  useEffect(() => { localStorage.setItem('ecc_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('ecc_residents', JSON.stringify(residents)); }, [residents]);
  useEffect(() => { localStorage.setItem('ecc_volunteers', JSON.stringify(volunteers)); }, [volunteers]);
  useEffect(() => { localStorage.setItem('ecc_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('ecc_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('ecc_emergency', JSON.stringify(emergencyAlerts)); }, [emergencyAlerts]);
  useEffect(() => { localStorage.setItem('ecc_visits', JSON.stringify(visits)); }, [visits]);
  useEffect(() => {
    try { localStorage.removeItem('ecc_payments'); } catch { /* ignore */ }
  }, []);
  useEffect(() => { localStorage.setItem('ecc_doctors', JSON.stringify(doctors)); }, [doctors]);
  useEffect(() => { localStorage.setItem('ecc_notes', JSON.stringify(consultationNotes)); }, [consultationNotes]);
  useEffect(() => { localStorage.setItem('ecc_call_history', JSON.stringify(callHistory)); }, [callHistory]);
  useEffect(() => { localStorage.setItem('ecc_requests', JSON.stringify(assistanceRequests)); }, [assistanceRequests]);
  useEffect(() => { localStorage.setItem('ecc_enquiries', JSON.stringify(enquiries)); }, [enquiries]);
  useEffect(() => { localStorage.setItem('ecc_font_scale', fontScale); }, [fontScale]);
  useEffect(() => { localStorage.setItem('ecc_high_contrast', String(highContrast)); }, [highContrast]);

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const dismissNotification = useCallback((id) => {
    const timer = toastTimersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const addNotification = useCallback((notif) => {
    const id = nextId('toast');
    const newNotif = {
      id,
      time: 'Just now',
      ...notif,
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 3)]);
    const timer = setTimeout(() => {
      toastTimersRef.current.delete(id);
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4200);
    toastTimersRef.current.set(id, timer);
  }, []);

  const switchRole = useCallback(
    (role, profileOverride = null) => {
      if (role === 'admin') {
        setCurrentUser({
          role: 'admin',
          id: 'admin-1',
          name: 'Radhika Sharma',
          email: 'admin@eldercareconnect.org',
          photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80',
        });
        addNotification({ type: 'info', title: 'Portal Switched', message: 'Signed in as Chief Administrator' });
      } else if (role === 'volunteer') {
        const vol = profileOverride || volunteers[0] || INITIAL_VOLUNTEERS[0];
        setCurrentUser({
          role: 'volunteer',
          id: vol.id,
          name: vol.name,
          email: vol.email,
          photo: vol.photo,
        });
        addNotification({ type: 'info', title: 'Portal Switched', message: `Signed in as Volunteer (${vol.name})` });
      } else if (role === 'resident') {
        const res = profileOverride || residents[0] || INITIAL_RESIDENTS[0];
        setCurrentUser({
          role: 'resident',
          id: res.id,
          name: res.name,
          room: res.room,
          photo: res.photo,
        });
        addNotification({ type: 'info', title: 'Portal Switched', message: `Signed in as Resident (${res.name})` });
      } else if (role === 'relative') {
        const res = profileOverride || residents[0] || INITIAL_RESIDENTS[0];
        setCurrentUser({
          role: 'relative',
          id: `rel-${res.id}`,
          name: res.emergencyContact?.name || 'Vikram Rao',
          relationship: res.emergencyContact?.relationship || 'Son',
          linkedResidentId: res.id,
          linkedResidentName: res.name,
          room: res.room,
          email: res.emergencyContact?.email || 'vikram.rao@example.com',
          phone: res.emergencyContact?.phone || '+91 98451 23456',
          photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&auto=format&fit=crop&q=80',
        });
        addNotification({
          type: 'info',
          title: 'Portal Switched',
          message: `Signed in as Family Member (${res.emergencyContact?.name || 'Vikram Rao'})`,
        });
      } else if (role === 'doctor') {
        const doc = profileOverride || doctors[0] || INITIAL_DOCTORS[0];
        setCurrentUser({
          role: 'doctor',
          id: doc.id,
          name: doc.name,
          specialty: doc.specialty,
          email: doc.email,
          photo: doc.photo,
        });
        addNotification({ type: 'info', title: 'Portal Switched', message: `Signed in as Physician (${doc.name})` });
      }
    },
    [volunteers, residents, doctors, addNotification]
  );

  const loginVolunteerWithGoogle = useCallback(
    (firebaseUser) => {
      const normalizedEmail = (firebaseUser?.email || '').trim().toLowerCase();
      if (!normalizedEmail) return null;

      const existing = volunteersRef.current.find(
        (v) => v.email?.trim().toLowerCase() === normalizedEmail
      );

      let profile;
      if (existing) {
        profile = {
          ...existing,
          photo: existing.photo || firebaseUser.photoURL || DEFAULT_VOLUNTEER_PHOTO,
          authProvider: 'firebase-google',
          firebaseUid: firebaseUser.uid,
        };
        setVolunteers((prev) => prev.map((v) => (v.id === existing.id ? profile : v)));
      } else {
        const fallbackName = normalizedEmail.split('@')[0] || 'Volunteer';
        profile = {
          id: nextId('vol'),
          name: (firebaseUser.displayName || fallbackName).trim(),
          age: '',
          gender: 'Prefer not to say',
          email: firebaseUser.email.trim(),
          phone: firebaseUser.phoneNumber || '',
          address: 'Kadri Hills / Mangaluru',
          skills: ['Conversational Kannada & Tulu', 'Reading books & newspapers'],
          languages: ['English', 'Kannada (ಕನ್ನಡ)'],
          availableDays: ['Saturday', 'Sunday'],
          preferredTimings: 'Morning (9:00 AM - 1:00 PM)',
          emergencyContact: '',
          previousExperience: '',
          reason: 'Verified via Google Sign-In',
          status: 'Pending',
          hoursCompleted: 0,
          attendanceStreak: 0,
          rating: 5.0,
          assignedResidentIds: [],
          photo: firebaseUser.photoURL || DEFAULT_VOLUNTEER_PHOTO,
          authProvider: 'firebase-google',
          firebaseUid: firebaseUser.uid,
        };
        setVolunteers((prev) => [profile, ...prev]);
      }

      const sessionUser = {
        role: 'volunteer',
        id: profile.id,
        name: profile.name,
        email: profile.email,
        photo: profile.photo,
        authProvider: 'firebase-google',
        firebaseUid: firebaseUser.uid,
        volunteerStatus: profile.status,
      };
      setCurrentUser(sessionUser);
      playSuccessChime();
      addNotification({
        type: 'success',
        title: existing ? 'Google Sign-In Verified' : 'Volunteer Account Linked',
        message: existing
          ? `Welcome back, ${profile.name}. Linked your verified Google account.`
          : `Welcome, ${profile.name}. Your new volunteer profile is active under Pending Review.`,
      });
      return sessionUser;
    },
    [addNotification]
  );

  useEffect(() => {
    loginVolunteerWithGoogleRef.current = loginVolunteerWithGoogle;
  }, [loginVolunteerWithGoogle]);

  useEffect(() => {
    return subscribeVolunteerAuth({
      onUserChange: (user) => {
        setFirebaseVolunteerUser(
          user
            ? {
                uid: user.uid,
                email: user.email || '',
                displayName: user.displayName || '',
                photoURL: user.photoURL || '',
              }
            : null
        );
      },
      onRedirectUser: (user) => {
        try {
          sessionStorage.setItem('ecc_google_redirect_completed', '1');
        } catch {
          // Ignore storage error in restricted contexts
        }
        loginVolunteerWithGoogleRef.current?.(user);
      },
      onError: (message) => {
        addNotification({
          type: 'warning',
          title: 'Google Authorization Issue',
          message,
        });
      },
    });
  }, [addNotification]);

  const logoutCurrentUser = useCallback(async () => {
    try {
      await signOutFirebaseVolunteer();
    } catch {
      // Clear local session even if Firebase sign-out fails offline
    }
    setCurrentUser(null);
    setFirebaseVolunteerUser(null);
    addNotification({
      type: 'info',
      title: 'Signed Out',
      message: 'You have been signed out cleanly.',
    });
  }, [addNotification]);

  // --- EMERGENCY SOS ACTIONS ---
  const triggerEmergency = useCallback(
    ({
      residentId = 'res-1',
      residentName = 'Ramachandra Rao',
      room = 'Room 104 (Lotus Wing)',
      type = 'Medical emergency',
      description = 'Immediate assistance requested by resident.',
      relativeName = 'Vikram Rao (Son)',
      relativePhone = '+91 98451 23456',
    }) => {
      const newAlert = {
        id: nextId('sos'),
        residentId,
        residentName,
        room,
        type,
        severity: 'Critical',
        description,
        timestamp: 'Just now',
        relativeName,
        relativePhone,
        status: 'Active',
        assignedStaff: 'Duty Nursing Team',
        actionLog: [{ time: 'Just now', note: `Emergency Alert triggered by ${residentName} (${type})` }],
      };

      setEmergencyAlerts((prev) => [newAlert, ...prev]);
      stopSaathiSong();
      playEmergencyAlertSound();

      addNotification({
        type: 'danger',
        title: `EMERGENCY: ${residentName}`,
        message: `${type} in ${room}. Nursing response requested.`,
      });
      return newAlert;
    },
    [addNotification]
  );

  const updateEmergencyStatus = useCallback(
    (alertId, newStatus, note) => {
      if (newStatus === 'Responding' || newStatus === 'Resolved') {
        stopEmergencyAlertSound();
      }
      setEmergencyAlerts((prev) =>
        prev.map((alert) =>
          alert.id === alertId
            ? {
                ...alert,
                status: newStatus,
                actionLog: [
                  ...(alert.actionLog || []),
                  { time: 'Just now', note: note || `Status updated to ${newStatus}` },
                ],
              }
            : alert
        )
      );
      addNotification({
        type: 'success',
        title: 'Emergency Updated',
        message: `Alert status marked as ${newStatus}.`,
      });
    },
    [addNotification]
  );

  // --- VOLUNTEER ACTIONS ---
  const registerVolunteer = useCallback(
    (formData) => {
      const newVol = {
        ...formData,
        id: nextId('vol'),
        status: 'Pending',
        hoursCompleted: 0,
        attendanceStreak: 0,
        rating: 5.0,
        assignedResidentIds: [],
        photo:
          formData.photo ||
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
      };
      setVolunteers((prev) => [newVol, ...prev]);
      playSuccessChime();
      addNotification({
        type: 'success',
        title: 'Registration Received',
        message: `Thank you, ${formData.name}. An administrator will review your application.`,
      });
      return newVol;
    },
    [addNotification]
  );

  const updateVolunteerStatus = useCallback(
    (volId, newStatus) => {
      setVolunteers((prev) => prev.map((v) => (v.id === volId ? { ...v, status: newStatus } : v)));
      addNotification({
        type: 'info',
        title: 'Volunteer Status Updated',
        message: `Application marked as ${newStatus.toLowerCase()}.`,
      });
    },
    [addNotification]
  );

  const assignVolunteerToResident = useCallback(
    (volId, resId) => {
      const res = residents.find((r) => r.id === resId);
      const vol = volunteers.find((v) => v.id === volId);
      if (!res || !vol) return;

      setResidents((prev) =>
        prev.map((r) =>
          r.id === resId ? { ...r, assignedVolunteerId: volId, assignedVolunteerName: vol.name } : r
        )
      );
      setVolunteers((prev) =>
        prev.map((v) =>
          v.id === volId
            ? { ...v, assignedResidentIds: Array.from(new Set([...(v.assignedResidentIds || []), resId])) }
            : v
        )
      );
      addNotification({
        type: 'success',
        title: 'Volunteer Assigned',
        message: `${vol.name} assigned to ${res.name}.`,
      });
    },
    [residents, volunteers, addNotification]
  );

  // --- TASK ACTIONS ---
  const createTask = useCallback(
    (taskData) => {
      const newTask = {
        id: nextId('task'),
        status: 'Pending',
        date: 'Today',
        ...taskData,
      };
      setTasks((prev) => [newTask, ...prev]);
      addNotification({
        type: 'success',
        title: 'Task Assigned',
        message: `"${taskData.title}" assigned to ${taskData.volunteerName}.`,
      });
    },
    [addNotification]
  );

  const updateTaskStatus = useCallback(
    (taskId, status) => {
      const existingTask = tasks.find((t) => t.id === taskId);
      const isFreshCompletion = existingTask && existingTask.status !== 'Completed' && status === 'Completed';

      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));

      if (isFreshCompletion) {
        playSuccessChime();
        setVolunteers((vols) =>
          vols.map((v) =>
            v.id === existingTask.volunteerId ? { ...v, hoursCompleted: v.hoursCompleted + 1 } : v
          )
        );
      }

      addNotification({
        type: isFreshCompletion ? 'success' : 'info',
        title: 'Task Updated',
        message: `Task marked as ${status}.`,
      });
    },
    [tasks, addNotification]
  );

  const deleteTask = useCallback(
    (taskId) => {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      addNotification({
        type: 'info',
        title: 'Task Removed',
        message: 'Duty removed from schedule.',
      });
    },
    [addNotification]
  );

  // --- EVENT ACTIONS ---
  const createEvent = useCallback(
    (eventData) => {
      const newEvt = {
        id: nextId('evt'),
        status: 'Upcoming',
        volunteersAssigned: [],
        ...eventData,
      };
      setEvents((prev) => [newEvt, ...prev]);
      addNotification({
        type: 'success',
        title: 'Event Scheduled',
        message: `"${eventData.title}" added to campus calendar.`,
      });
    },
    [addNotification]
  );

  // --- RESIDENT ACTIONS ---
  const addResident = useCallback(
    (resData) => {
      const newRes = {
        id: nextId('res'),
        admissionDate: new Date().toISOString().split('T')[0],
        photo: resData.photo || ramchandraPortrait,
        vitals: {
          bp: '120/80 mmHg',
          heartRate: 72,
          spo2: 98,
          temperature: 98.4,
          bloodSugar: 110,
          weight: 65,
          lastRecorded: 'Just admitted',
        },
        vitalsHistory: [{ time: 'Day 1', bpSys: 120, bpDia: 80, heartRate: 72, spo2: 98, bloodSugar: 110 }],
        medications: [],
        dailySchedule: [
          { time: '07:00 AM', task: 'Morning herbal tea & lawn stroll', done: false },
          { time: '08:30 AM', task: 'Wholesome breakfast', done: false },
          { time: '01:00 PM', task: 'Lunch', done: false },
        ],
        mealsToday: {
          breakfast: 'Idli / Dosa & fresh coconut chutney',
          lunch: 'Steamed rice, dal & fresh sabzi',
          snack: 'Biscuits & warm tea',
          dinner: 'Roti with dal & warm milk',
        },
        ...resData,
      };
      setResidents((prev) => [newRes, ...prev]);
      playSuccessChime();
      addNotification({
        type: 'success',
        title: 'Resident Admitted',
        message: `${newRes.name} assigned to ${newRes.room}.`,
      });
      return newRes;
    },
    [addNotification]
  );

  const toggleScheduleItem = useCallback((residentId, itemIndex) => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== residentId) return r;
        const nextSchedule = (r.dailySchedule || []).map((item, idx) =>
          idx === itemIndex ? { ...item, done: !item.done } : item
        );
        return { ...r, dailySchedule: nextSchedule };
      })
    );
  }, []);

  const toggleMedicationStatus = useCallback((residentId, medIndex) => {
    setResidents((prev) =>
      prev.map((r) => {
        if (r.id !== residentId) return r;
        const nextMeds = (r.medications || []).map((med, idx) =>
          idx === medIndex
            ? { ...med, status: med.status === 'Taken' ? 'Upcoming' : 'Taken' }
            : med
        );
        return { ...r, medications: nextMeds };
      })
    );
  }, []);

  const updateResidentVitals = useCallback(
    (resId, newVitals) => {
      setResidents((prev) =>
        prev.map((r) => {
          if (r.id !== resId) return r;
          const parts = String(newVitals.bp || '120/80').split('/');
          const sys = parseInt(parts[0], 10) || 120;
          const dia = parseInt(parts[1], 10) || 80;
          const historyEntry = {
            time: 'Now',
            bpSys: sys,
            bpDia: dia,
            heartRate: Number(newVitals.heartRate || 72),
            spo2: Number(newVitals.spo2 || 98),
            bloodSugar: Number(newVitals.bloodSugar || 120),
          };
          return {
            ...r,
            vitals: {
              ...r.vitals,
              ...newVitals,
              lastRecorded: 'Just now',
            },
            vitalsHistory: [...(r.vitalsHistory || []).slice(-6), historyEntry],
          };
        })
      );
      addNotification({
        type: 'success',
        title: 'Vitals Recorded',
        message: 'Updated clinical readings saved to chart.',
      });
    },
    [addNotification]
  );

  // --- ASSISTANCE REQUESTS ---
  const createAssistanceRequest = useCallback(
    ({ residentId, residentName, room, category, source = 'Resident Portal' }) => {
      const nowTime = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const newReq = {
        id: nextId('req'),
        residentId: residentId || 'res-1',
        residentName: residentName || 'Ramachandra Rao',
        room: room || 'Room 104',
        category,
        source,
        time: nowTime,
        status: 'Pending',
        assignedTo: 'Floor Attendant',
      };
      setAssistanceRequests((prev) => [newReq, ...prev]);
      addNotification({
        type: 'info',
        title: 'Attendant Notified',
        message: `${category} queued for ${newReq.room}.`,
      });
      return newReq;
    },
    [addNotification]
  );

  const updateAssistanceRequestStatus = useCallback(
    (reqId, status, assignedTo) => {
      setAssistanceRequests((prev) =>
        prev.map((req) =>
          req.id === reqId
            ? { ...req, status, assignedTo: assignedTo || req.assignedTo }
            : req
        )
      );
      addNotification({
        type: status === 'Completed' ? 'success' : 'info',
        title: 'Request Updated',
        message: `Room request marked as ${status}.`,
      });
    },
    [addNotification]
  );

  // --- VOLUNTEER CHECK-IN & EVENT RSVP ---
  const checkInVolunteer = useCallback(
    (volId) => {
      const todayKey = new Date().toISOString().split('T')[0];
      const target = volunteers.find((v) => v.id === volId);
      if (!target) return;
      if (target.lastCheckedInDate === todayKey) {
        addNotification({
          type: 'info',
          title: 'Already Checked In',
          message: `Today's shift check-in (${todayKey}) is already recorded.`,
        });
        return;
      }
      setVolunteers((prev) =>
        prev.map((v) =>
          v.id === volId
            ? { ...v, attendanceStreak: (v.attendanceStreak || 0) + 1, lastCheckedInDate: todayKey }
            : v
        )
      );
      playSuccessChime();
      addNotification({
        type: 'success',
        title: 'Shift Check-In Recorded',
        message: `${target.name} checked in for ${todayKey}.`,
      });
    },
    [volunteers, addNotification]
  );

  const toggleEventVolunteer = useCallback(
    (evtId, volunteerName) => {
      const targetEvent = events.find((e) => e.id === evtId);
      if (!targetEvent) return;
      const alreadySigned = (targetEvent.volunteersAssigned || []).includes(volunteerName);
      setEvents((prev) =>
        prev.map((evt) => {
          if (evt.id !== evtId) return evt;
          const list = evt.volunteersAssigned || [];
          return {
            ...evt,
            volunteersAssigned: alreadySigned
              ? list.filter((n) => n !== volunteerName)
              : [...list, volunteerName],
          };
        })
      );
      addNotification({
        type: alreadySigned ? 'info' : 'success',
        title: alreadySigned ? 'RSVP Removed' : 'Event RSVP Confirmed',
        message: alreadySigned
          ? `Removed signup for ${targetEvent.title}.`
          : `Confirmed volunteer slot for ${targetEvent.title}.`,
      });
    },
    [events, addNotification]
  );

  const addMedication = useCallback(
    (residentId, medData) => {
      setResidents((prev) =>
        prev.map((r) =>
          r.id === residentId
            ? {
                ...r,
                medications: [
                  ...(r.medications || []),
                  {
                    name: medData.name,
                    time: medData.time,
                    purpose: medData.purpose,
                    status: 'Upcoming',
                  },
                ],
              }
            : r
        )
      );
      playSuccessChime();
      addNotification({
        type: 'success',
        title: 'Medication Prescribed',
        message: `Added ${medData.name} to resident chart.`,
      });
    },
    [addNotification]
  );

  // --- DOCTOR ACTIONS ---
  const addConsultationNote = useCallback(
    (noteData) => {
      const newNote = {
        id: nextId('note'),
        date: new Date().toISOString().split('T')[0],
        ...noteData,
      };
      setConsultationNotes((prev) => [newNote, ...prev]);
      playSuccessChime();
      addNotification({
        type: 'success',
        title: 'Consultation Saved',
        message: `Clinical note logged for ${noteData.residentName}.`,
      });
    },
    [addNotification]
  );

  // --- VISIT ACTIONS ---
  const requestVisit = useCallback(
    (visitData) => {
      const newVisit = {
        id: nextId('vis'),
        status: 'Pending',
        adminNotes: '',
        ...visitData,
      };
      setVisits((prev) => [newVisit, ...prev]);
      playSuccessChime();
      addNotification({
        type: 'info',
        title: 'Visit Requested',
        message: `Visit for ${visitData.date} sent for administrator approval.`,
      });
    },
    [addNotification]
  );

  const updateVisitStatus = useCallback(
    (visitId, status, adminNotes = '') => {
      setVisits((prev) =>
        prev.map((v) => (v.id === visitId ? { ...v, status, adminNotes } : v))
      );
      addNotification({
        type: 'info',
        title: 'Visit Updated',
        message: `Visit marked as ${status}.`,
      });
    },
    [addNotification]
  );

  // --- CAMPUS ENQUIRIES ---
  const submitEnquiry = useCallback(
    (enquiryData) => {
      const newEnq = {
        id: nextId('enq'),
        submittedAt: 'Just now',
        status: 'New',
        ...enquiryData,
      };
      setEnquiries((prev) => [newEnq, ...prev]);
      playSuccessChime();
      addNotification({
        type: 'success',
        title: 'Enquiry Received',
        message: `Thank you, ${enquiryData.name}. Logged for campus coordinator follow-up.`,
      });
      return newEnq;
    },
    [addNotification]
  );

  const updateEnquiryStatus = useCallback(
    (enqId, status) => {
      setEnquiries((prev) => prev.map((e) => (e.id === enqId ? { ...e, status } : e)));
      addNotification({
        type: 'info',
        title: 'Enquiry Updated',
        message: `Campus enquiry marked as ${status}.`,
      });
    },
    [addNotification]
  );

  // --- VIDEO CALL ACTIONS ---
  const startVideoCall = useCallback(
    ({
      residentId = 'res-1',
      peerName = 'Family Member',
      peerRole = 'Relative',
      residentName = 'Ramachandra Rao',
    }) => {
      playCallRingtone();
      setActiveCall({
        isOpen: true,
        residentId,
        peerName,
        peerRole,
        residentName,
        startedAt: Date.now(),
      });
    },
    []
  );

  const endVideoCall = useCallback(() => {
    if (activeCall) {
      const durationSeconds = Math.max(0, Math.round((Date.now() - activeCall.startedAt) / 1000));
      const mins = Math.floor(durationSeconds / 60);
      const secs = durationSeconds % 60;
      const durationStr = `${mins}m ${secs}s`;

      const newLog = {
        id: nextId('call'),
        residentId: activeCall.residentId || 'res-1',
        residentName: activeCall.residentName,
        peerName: activeCall.peerName,
        role: activeCall.peerRole,
        type: 'Video Call',
        date: 'Just now',
        duration: durationStr,
        status: 'Completed',
      };
      setCallHistory((prev) => [newLog, ...prev]);
      setActiveCall(null);
    }
  }, [activeCall]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        switchRole,
        firebaseReady: isFirebaseConfigured(),
        firebaseVolunteerUser,
        loginVolunteerWithGoogle,
        logoutCurrentUser,
        residents,
        setResidents,
        volunteers,
        setVolunteers,
        tasks,
        setTasks,
        events,
        setEvents,
        emergencyAlerts,
        setEmergencyAlerts,
        visits,
        setVisits,
        enquiries,
        doctors,
        consultationNotes,
        callHistory,
        assistanceRequests,
        activeCall,
        startVideoCall,
        endVideoCall,
        fontScale,
        setFontScale,
        highContrast,
        setHighContrast,
        notifications,
        addNotification,
        dismissNotification,
        triggerEmergency,
        updateEmergencyStatus,
        registerVolunteer,
        updateVolunteerStatus,
        assignVolunteerToResident,
        checkInVolunteer,
        createTask,
        updateTaskStatus,
        deleteTask,
        createEvent,
        toggleEventVolunteer,
        addResident,
        toggleScheduleItem,
        toggleMedicationStatus,
        addMedication,
        updateResidentVitals,
        addConsultationNote,
        requestVisit,
        updateVisitStatus,
        submitEnquiry,
        updateEnquiryStatus,
        createAssistanceRequest,
        updateAssistanceRequestStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
