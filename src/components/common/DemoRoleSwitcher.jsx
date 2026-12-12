import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Shield,
  HeartHandshake,
  UserCheck,
  Stethoscope,
  Home,
  ChevronDown,
  AlertOctagon,
} from 'lucide-react';
import { useApp } from '../../context/useApp';

export default function DemoRoleSwitcher() {
  const { currentUser, switchRole, triggerEmergency } = useApp();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    {
      id: 'resident',
      label: 'Elderly Resident',
      name: 'Ramachandra Rao',
      sub: 'Room 104, SAATHI Voice',
      path: '/resident/dashboard',
      icon: HeartHandshake,
    },
    {
      id: 'admin',
      label: 'Administrator',
      name: 'Radhika Sharma',
      sub: 'Approvals, SOS Control, Billing',
      path: '/admin/dashboard',
      icon: Shield,
    },
    {
      id: 'volunteer',
      label: 'Volunteer',
      name: 'Sneha Hegde',
      sub: 'Tasks, Schedule, Service Hours',
      path: '/volunteer/dashboard',
      icon: Users,
    },
    {
      id: 'relative',
      label: 'Relative / Family',
      name: 'Vikram Rao',
      sub: 'Vitals Chart, Video Call, Visits',
      path: '/relative/dashboard',
      icon: UserCheck,
    },
    {
      id: 'doctor',
      label: 'Doctor',
      name: 'Dr. Arvind Shenoy',
      sub: 'Vitals Recording, Prescriptions',
      path: '/doctor/dashboard',
      icon: Stethoscope,
    },
  ];

  const handleSelectRole = (role) => {
    switchRole(role.id);
    navigate(role.path);
    setIsOpen(false);
  };

  const handleSimulateSOS = () => {
    triggerEmergency({
      residentId: 'res-1',
      residentName: 'Ramachandra Rao',
      room: 'Room 104 (Lotus Wing)',
      type: 'Fall or injury',
      description: 'Test SOS broadcast initiated from Quick Switcher.',
      relativeName: 'Vikram Rao (Son)',
      relativePhone: '+91 98451 23456',
    });
  };

  return (
    <aside
      aria-label="Role switcher"
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end"
    >
      {isOpen && (
        <div
          role="region"
          aria-label="Account Role Switcher"
          className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#D7E1DF] overflow-hidden ui-modal-panel"
        >
          <div className="bg-[#102624] text-white p-3.5 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm">Switch Portal View</h4>
              <p className="text-xs text-[#A9BEB9]">Preview any of the five user portals</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white text-xs px-2.5 py-1 rounded-lg bg-white/10"
            >
              Close
            </button>
          </div>

          <div className="p-3 space-y-2 max-h-96 overflow-y-auto">
            {roles.map((r) => {
              const Icon = r.icon;
              const isCurrent = currentUser?.role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectRole(r)}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-colors ${
                    isCurrent
                      ? 'border-[#0F5E59] bg-[#E5F2F0] text-[#132221]'
                      : 'border-[#D7E1DF] hover:bg-[#F7F9F8]'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-[#0F5E59] text-white">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#132221]">{r.label}</span>
                      {isCurrent && (
                        <span className="text-xs bg-[#0F5E59] text-white font-semibold px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#0F5E59] font-medium truncate">{r.name}</p>
                    <p className="text-xs text-[#475856] truncate">{r.sub}</p>
                  </div>
                </button>
              );
            })}

            <div className="pt-2 border-t border-[#D7E1DF] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  navigate('/');
                  setIsOpen(false);
                }}
                className="flex-1 py-2 px-3 text-xs font-semibold text-[#132221] bg-[#EEF3F1] hover:bg-[#D7E1DF] rounded-lg flex items-center justify-center gap-1.5"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" /> Home
              </button>
              <button
                type="button"
                onClick={handleSimulateSOS}
                className="py-2 px-3 text-xs font-semibold text-[#991B1B] bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg flex items-center gap-1.5"
              >
                <AlertOctagon className="w-3.5 h-3.5" aria-hidden="true" /> Test SOS
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#102624] text-white px-4 py-2.5 rounded-full shadow-lg border border-[#284E4A] ui-press"
      >
        <span className="text-xs font-semibold capitalize">
          Portal: {currentUser?.role || 'Guest'}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
    </aside>
  );
}
