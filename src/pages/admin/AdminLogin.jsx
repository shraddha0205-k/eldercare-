import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield,
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import Modal from '../../components/common/Modal';

export default function AdminLogin() {
  const { switchRole, addNotification } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@eldercareconnect.org');
  const [password, setPassword] = useState('Admin@Care2026#');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both your administrator email and password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      if (email.toLowerCase().includes('admin') && password.length >= 6) {
        switchRole('admin');
        addNotification({
          type: 'success',
          title: 'Admin Signed In',
          message: 'Welcome back, Chief Administrator.',
        });
        navigate('/admin/dashboard');
      } else {
        setError('Unrecognized administrator credentials. Demo account: admin@eldercareconnect.org');
      }
      setIsLoading(false);
    }, 350);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!resetEmail) return;
    setResetSuccess(true);
    setTimeout(() => {
      setForgotModalOpen(false);
      setResetSuccess(false);
      setResetEmail('');
      addNotification({
        type: 'info',
        title: 'Reset Link Sent',
        message: 'Recovery instructions sent to your administrator inbox.',
      });
    }, 1200);
  };

  return (
    <div className="min-h-[80dvh] flex items-center justify-center p-4 sm:p-6 bg-[#F7F9F8]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-[#D7E1DF] overflow-hidden">
        <div className="bg-[#102624] text-white p-6 sm:p-8 flex items-center gap-4 border-b border-[#1E3B38]">
          <div className="w-12 h-12 rounded-xl bg-[#0F5E59] flex items-center justify-center text-white shrink-0">
            <Shield className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Administrator Access</h1>
            <p className="text-xs sm:text-sm text-[#A9BEB9] mt-0.5">
              Operations, Resident Safety &amp; Volunteer Oversight
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-[#991B1B] text-xs sm:text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-[#132221] mb-1.5">
                Administrator Email
              </label>
              <div className="relative">
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@eldercareconnect.org"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm outline-none"
                />
                <Mail className="w-4 h-4 text-[#5E6F6D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="admin-password" className="block text-xs font-bold text-[#132221]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs text-[#0F5E59] hover:underline font-semibold"
                >
                  Reset password
                </button>
              </div>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm outline-none"
                />
                <Lock className="w-4 h-4 text-[#5E6F6D] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#475856] hover:text-[#132221]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm ui-press flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>{isLoading ? 'Verifying...' : 'Sign In as Administrator'}</span>
            </button>
          </form>

          <div className="p-3 bg-[#EEF3F1] border border-[#D7E1DF] rounded-xl text-xs text-[#475856] flex items-center justify-between gap-2">
            <span>Demo credentials pre-filled</span>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@eldercareconnect.org');
                setPassword('Admin@Care2026#');
                setError('');
              }}
              className="font-semibold text-[#0F5E59] hover:underline"
            >
              Reset Demo
            </button>
          </div>

          <div className="pt-2 text-center text-xs text-[#475856]">
            Signing in as resident, volunteer, relative, or doctor?{' '}
            <Link to="/login" className="text-[#0F5E59] font-semibold hover:underline">
              Choose another portal
            </Link>
          </div>
        </div>
      </div>

      <Modal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        titleId="admin-reset-title"
        maxWidthClass="max-w-sm"
      >
        <div className="p-6 space-y-4">
          <h3 id="admin-reset-title" className="font-bold text-base text-[#132221]">
            Reset Administrator Password
          </h3>
          <p className="text-xs sm:text-sm text-[#475856]">
            Enter your registered administrative email to receive recovery instructions.
          </p>
          {resetSuccess ? (
            <div className="p-3 bg-emerald-50 text-[#15803D] border border-emerald-200 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Recovery link dispatched.</span>
            </div>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label htmlFor="reset-email" className="block text-xs font-bold text-[#132221] mb-1">
                  Official Email
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="admin@eldercareconnect.org"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm outline-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#475856] hover:bg-[#EEF3F1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F5E59] hover:bg-[#0B4743] text-white"
                >
                  Send Link
                </button>
              </div>
            </form>
          )}
        </div>
      </Modal>
    </div>
  );
}
