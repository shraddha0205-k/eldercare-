import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { X, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';

// Common shell components (eager for immediate initial chrome paint)
import AccessibilityBar from './components/common/AccessibilityBar';
import EmergencyBanner from './components/common/EmergencyBanner';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import VideoCallModal from './components/common/VideoCallModal';

// Primary route eager; secondary portals code-split to minimize initial JS payload
import LandingPage from './pages/LandingPage';

const LoginPage = lazy(() => import('./pages/LoginPage'));
const VolunteerRegister = lazy(() => import('./pages/volunteer/VolunteerRegister'));
const VolunteerDashboard = lazy(() => import('./pages/volunteer/VolunteerDashboard'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ResidentDashboard = lazy(() => import('./pages/resident/ResidentDashboard'));
const RelativeDashboard = lazy(() => import('./pages/relative/RelativeDashboard'));
const DoctorDashboard = lazy(() => import('./pages/doctor/DoctorDashboard'));

function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6" aria-busy="true" aria-label="Loading view">
      <div className="h-36 rounded-2xl bg-[#EEF3F1] border border-[#D7E1DF]" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="h-44 rounded-2xl bg-[#EEF3F1] border border-[#D7E1DF]" />
        <div className="h-44 rounded-2xl bg-[#EEF3F1] border border-[#D7E1DF]" />
        <div className="h-44 rounded-2xl bg-[#EEF3F1] border border-[#D7E1DF]" />
      </div>
    </div>
  );
}

function LayoutWrapper({ children }) {
  const { fontScale, highContrast, notifications, dismissNotification } = useApp();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const classes = document.body.classList;
    classes.remove('font-scale-normal', 'font-scale-large', 'font-scale-xlarge', 'high-contrast-mode');
    classes.add(`font-scale-${fontScale}`);
    if (highContrast) {
      classes.add('high-contrast-mode');
    }
  }, [fontScale, highContrast]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F9F8] text-[#132221] relative selection:bg-[#0F5E59] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0F5E59] focus:text-white focus:font-semibold focus:text-sm focus:shadow-lg"
      >
        Skip to main content
      </a>

      <AccessibilityBar />
      <EmergencyBanner />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </main>

      <Footer />
      <VideoCallModal />

      {notifications.length > 0 && (
        <aside
          aria-live="polite"
          aria-label="Live status notifications"
          className="fixed top-24 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
        >
          {notifications.slice(0, 3).map((n) => {
            const Icon =
              n.type === 'danger' ? AlertCircle : n.type === 'success' ? CheckCircle2 : Info;
            return (
              <div
                key={n.id}
                role="status"
                className={`p-4 rounded-xl shadow-lg border text-sm pointer-events-auto ui-toast-enter ${
                  n.type === 'danger'
                    ? 'bg-[#991B1B] text-white border-[#F87171]/40'
                    : n.type === 'success'
                    ? 'bg-[#14532D] text-white border-[#4ADE80]/30'
                    : 'bg-[#102624] text-white border-[#2D5552]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 shrink-0 mt-0.5 opacity-90" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-xs tracking-wide">{n.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/90">{n.message}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => dismissNotification(n.id)}
                    aria-label={`Dismiss ${n.title} notification`}
                    className="p-1 text-white/75 hover:text-white hover:bg-white/15 rounded-lg transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </aside>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <LayoutWrapper>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/volunteer" element={<Navigate to="/volunteer/dashboard" replace />} />
            <Route path="/volunteer/register" element={<VolunteerRegister />} />
            <Route path="/volunteer/dashboard" element={<VolunteerDashboard />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/resident" element={<Navigate to="/resident/dashboard" replace />} />
            <Route path="/resident/dashboard" element={<ResidentDashboard />} />
            <Route path="/relative" element={<Navigate to="/relative/dashboard" replace />} />
            <Route path="/relative/dashboard" element={<RelativeDashboard />} />
            <Route path="/doctor" element={<Navigate to="/doctor/dashboard" replace />} />
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </LayoutWrapper>
      </Router>
    </AppProvider>
  );
}
