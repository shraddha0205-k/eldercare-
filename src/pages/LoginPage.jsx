import { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import {
  HeartHandshake,
  Users,
  Shield,
  UserCheck,
  Stethoscope,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/useApp';
import { signInVolunteerWithGoogle } from '../lib/firebaseAuth';
import GoogleSignInButton from '../components/common/GoogleSignInButton';

const ROLE_PRESETS = [
  {
    id: 'resident',
    title: 'Elderly Resident',
    email: 'ramachandra@eldercare.org',
    pass: 'Resident@123',
    dest: '/resident/dashboard',
    icon: HeartHandshake,
  },
  {
    id: 'volunteer',
    title: 'Volunteer',
    email: 'sneha.hegde@example.com',
    pass: 'Volunteer@123',
    dest: '/volunteer/dashboard',
    icon: Users,
  },
  {
    id: 'admin',
    title: 'Administrator',
    email: 'admin@eldercareconnect.org',
    pass: 'Admin@Care2026#',
    dest: '/admin/dashboard',
    icon: Shield,
  },
  {
    id: 'relative',
    title: 'Relative / Family',
    email: 'vikram.rao@example.com',
    pass: 'Family@123',
    dest: '/relative/dashboard',
    icon: UserCheck,
  },
  {
    id: 'doctor',
    title: 'Doctor / Healthcare',
    email: 'dr.shenoy@eldercareconnect.org',
    pass: 'Doctor@123',
    dest: '/doctor/dashboard',
    icon: Stethoscope,
  },
];

export default function LoginPage() {
  const {
    currentUser,
    switchRole,
    firebaseReady,
    loginVolunteerWithGoogle,
    logoutCurrentUser,
    residents,
    volunteers,
    doctors,
  } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [selectedRole, setSelectedRole] = useState(() => {
    const paramRole = searchParams.get('role');
    return ROLE_PRESETS.some((r) => r.id === paramRole) ? paramRole : 'resident';
  });
  const [selectedProfileId, setSelectedProfileId] = useState(() => {
    const paramRole = searchParams.get('role');
    if (paramRole === 'volunteer') return volunteers[0]?.id || '';
    if (paramRole === 'doctor') return doctors[0]?.id || '';
    if (paramRole === 'admin') return '';
    return residents[0]?.id || '';
  });
  const [email, setEmail] = useState(() => {
    const paramRole = searchParams.get('role');
    if (paramRole === 'volunteer') return volunteers[0]?.email || ROLE_PRESETS[1].email;
    if (paramRole === 'doctor') return doctors[0]?.email || ROLE_PRESETS[4].email;
    if (paramRole === 'relative') return residents[0]?.emergencyContact?.email || ROLE_PRESETS[3].email;
    if (paramRole === 'admin') return ROLE_PRESETS[2].email;
    return ROLE_PRESETS[0].email;
  });
  const [password, setPassword] = useState(() => {
    const paramRole = searchParams.get('role');
    return ROLE_PRESETS.find((r) => r.id === paramRole)?.pass || ROLE_PRESETS[0].pass;
  });
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  useEffect(() => {
    if (currentUser?.role !== 'volunteer' || currentUser?.authProvider !== 'firebase-google') {
      return;
    }
    try {
      if (sessionStorage.getItem('ecc_google_redirect_completed') === '1') {
        sessionStorage.removeItem('ecc_google_redirect_completed');
        navigate('/volunteer/dashboard', { replace: true });
      }
    } catch {
      // Ignore storage access errors
    }
  }, [currentUser, navigate]);

  const handleGoogleVolunteerAuth = async () => {
    setFormError('');
    setIsGoogleLoading(true);
    try {
      const result = await signInVolunteerWithGoogle();
      if (!result.redirected && result.user) {
        loginVolunteerWithGoogle(result.user);
        navigate('/volunteer/dashboard');
      }
    } catch (error) {
      setFormError(error?.message || 'Unable to authorize with Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const profileChoices =
    selectedRole === 'resident' || selectedRole === 'relative'
      ? residents
      : selectedRole === 'volunteer'
      ? volunteers
      : selectedRole === 'doctor'
      ? doctors
      : [];

  const handleSelectRole = (roleItem) => {
    setSelectedRole(roleItem.id);
    setFormError('');
    setPassword(roleItem.pass);

    if (roleItem.id === 'resident' || roleItem.id === 'relative') {
      const first = residents[0];
      setSelectedProfileId(first?.id || '');
      setEmail(
        roleItem.id === 'relative'
          ? first?.emergencyContact?.email || roleItem.email
          : `${first?.name?.toLowerCase().split(' ')[0] || 'resident'}@eldercare.org`
      );
    } else if (roleItem.id === 'volunteer') {
      const first = volunteers[0];
      setSelectedProfileId(first?.id || '');
      setEmail(first?.email || roleItem.email);
    } else if (roleItem.id === 'doctor') {
      const first = doctors[0];
      setSelectedProfileId(first?.id || '');
      setEmail(first?.email || roleItem.email);
    } else {
      setSelectedProfileId('');
      setEmail(roleItem.email);
    }
  };

  const handleSelectProfile = (profileId) => {
    setSelectedProfileId(profileId);
    const chosen = profileChoices.find((item) => item.id === profileId);
    if (!chosen) return;
    if (selectedRole === 'relative') {
      setEmail(chosen.emergencyContact?.email || 'vikram.rao@example.com');
    } else if (selectedRole === 'resident') {
      setEmail(`${chosen.name.toLowerCase().split(' ')[0]}@eldercare.org`);
    } else {
      setEmail(chosen.email || email);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setFormError('');
    if (!email.trim() || password.length < 6) {
      setFormError('Enter a valid email address and at least a 6-character password.');
      return;
    }

    const roleConfig = ROLE_PRESETS.find((r) => r.id === selectedRole);
    const emailMatched = profileChoices.find(
      (p) =>
        p.email?.toLowerCase() === email.trim().toLowerCase() ||
        p.emergencyContact?.email?.toLowerCase() === email.trim().toLowerCase()
    );
    const profile =
      emailMatched ||
      profileChoices.find((p) => p.id === selectedProfileId) ||
      profileChoices[0] ||
      null;

    switchRole(selectedRole, profile);
    navigate(roleConfig.dest);
  };

  const currentRole = ROLE_PRESETS.find((r) => r.id === selectedRole);

  return (
    <div className="min-h-[80dvh] flex items-center justify-center p-4 sm:p-6 bg-[#F7F9F8]">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm border border-[#D7E1DF] overflow-hidden">
        <div className="bg-[#102624] text-white p-6 sm:p-8 border-b border-[#1E3B38]">
          <h1 className="text-2xl sm:text-3xl font-bold">ElderCareConnect Sign-In</h1>
          <p className="text-sm text-[#A9BEB9] mt-1">
            Choose a role and profile to enter the live workspace
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {formError && (
            <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-[#991B1B] font-semibold">
              {formError}
            </div>
          )}

          <div>
            <p className="text-xs font-bold text-[#475856] mb-3">
              Account Role
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="Account role selection">
              {ROLE_PRESETS.map((r) => {
                const Icon = r.icon;
                const isSelected = selectedRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectRole(r)}
                    className={`p-3 rounded-xl border text-left ui-press flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-[#0F5E59] bg-[#E5F2F0] ring-2 ring-[#0F5E59]/20 font-semibold text-[#132221]'
                        : 'border-[#D7E1DF] bg-white hover:bg-[#F7F9F8] text-[#475856]'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isSelected ? 'bg-[#0F5E59] text-white' : 'bg-[#EEF3F1] text-[#0F5E59]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs leading-tight">{r.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedRole === 'volunteer' && (
            <div className="p-4 rounded-2xl bg-[#F7F9F8] border border-[#D7E1DF] space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#132221]">
                    Volunteer Google Authorization (Firebase)
                  </p>
                  <p className="text-xs text-[#475856] mt-0.5">
                    Sign in with Gmail to auto-link your volunteer record or register a new profile.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-[#E5F2F0] text-[#0F5E59] text-[11px] font-semibold shrink-0">
                  OAuth 2.0
                </span>
              </div>

              {currentUser?.role === 'volunteer' && currentUser?.authProvider === 'firebase-google' && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#132221] truncate">
                        Signed in as {currentUser.name}
                      </p>
                      <p className="text-[11px] text-[#475856] truncate">{currentUser.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate('/volunteer/dashboard')}
                      className="px-3 py-1.5 rounded-lg bg-[#0F5E59] hover:bg-[#0B4743] text-white text-xs font-semibold ui-press"
                    >
                      Open Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={logoutCurrentUser}
                      aria-label="Sign out Google volunteer account"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#B4C5C2] text-[#132221] hover:bg-[#EEF3F1] text-xs font-semibold ui-press"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}

              <GoogleSignInButton
                onClick={handleGoogleVolunteerAuth}
                loading={isGoogleLoading}
                disabled={!firebaseReady}
                label={
                  currentUser?.role === 'volunteer' && currentUser?.authProvider === 'firebase-google'
                    ? 'Switch Google Account'
                    : 'Continue with Google'
                }
              />

              {!firebaseReady && (
                <p className="text-[11px] text-[#B45309]">
                  Firebase environment variables are not configured yet. Use directory login below.
                </p>
              )}

              <div className="relative flex items-center py-1">
                <div className="flex-1 border-t border-[#D7E1DF]" />
                <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#5E6F6D]">
                  or directory login
                </span>
                <div className="flex-1 border-t border-[#D7E1DF]" />
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {profileChoices.length > 0 && (
              <div>
                <label htmlFor="login-profile" className="block text-xs font-bold text-[#132221] mb-1.5">
                  {selectedRole === 'relative'
                    ? 'Family Link (Resident)'
                    : selectedRole === 'resident'
                    ? 'Resident Profile'
                    : selectedRole === 'volunteer'
                    ? 'Volunteer Profile'
                    : 'Physician Profile'}
                </label>
                <select
                  id="login-profile"
                  value={selectedProfileId}
                  onChange={(e) => handleSelectProfile(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#B4C5C2] bg-white focus:border-[#0F5E59] text-sm outline-none"
                >
                  {profileChoices.map((p) => (
                    <option key={p.id} value={p.id}>
                      {selectedRole === 'relative'
                        ? `${p.emergencyContact?.name || 'Family'} (${p.name})`
                        : selectedRole === 'resident'
                        ? `${p.name} — ${p.room}`
                        : `${p.name} (${p.status || p.specialty || p.email})`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-xs font-bold text-[#132221] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm outline-none"
                />
                <Mail className="w-4 h-4 text-[#5E6F6D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-bold text-[#132221] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm outline-none"
                />
                <Lock className="w-4 h-4 text-[#5E6F6D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#475856] hover:text-[#132221]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm flex items-center justify-center gap-2 ui-press"
            >
              <span>Open {currentRole?.title} Dashboard</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <div className="pt-4 border-t border-[#EEF3F1] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475856]">
            <Link to="/admin/login" className="text-[#475856] font-semibold hover:text-[#132221]">
              Dedicated Admin Gateway
            </Link>
            <Link to="/volunteer/register" className="text-[#0F5E59] font-semibold hover:underline">
              Volunteer application form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
