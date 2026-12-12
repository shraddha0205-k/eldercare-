import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  HeartHandshake,
  AlertOctagon,
  Menu,
  X,
  LogIn,
  LogOut,
  Volume2,
  ChevronDown,
  Users,
  UserCheck,
  Stethoscope,
  Shield,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import ramchandraPortrait from '../../assets/resident-ramachandra.jpg';
import SOSModal from '../emergency/SOSModal';

const WORKSPACE_PORTALS = [
  { role: 'resident', label: 'Elderly Resident', sub: 'SAATHI Voice, SOS & Routine', path: '/resident/dashboard', icon: HeartHandshake },
  { role: 'relative', label: 'Relatives & Family', sub: 'Health Trends, Calls & Visits', path: '/relative/dashboard', icon: UserCheck },
  { role: 'volunteer', label: 'Volunteer Desk', sub: 'Tasks, Schedule & Events', path: '/volunteer/dashboard', icon: Users },
  { role: 'doctor', label: 'Doctor & Clinical', sub: 'Vitals & Prescriptions', path: '/doctor/dashboard', icon: Stethoscope },
  { role: 'admin', label: 'Administrator', sub: 'Approvals, SOS & Care Ops', path: '/admin/dashboard', icon: Shield },
];

export default function Navbar() {
  const { currentUser, switchRole, logoutCurrentUser, emergencyAlerts } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);
  const [isSOSOpen, setIsSOSOpen] = useState(false);

  const portalRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const activeEmergencies = emergencyAlerts.filter(
    (a) => a.status === 'Active' || a.status === 'Responding'
  );

  // Only expose interactive SOS button inside active care workspace routes
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isWorkspaceRoute = WORKSPACE_PORTALS.some(
    (portal) => normalizedPath === portal.path
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setPortalMenuOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (portalRef.current && !portalRef.current.contains(e.target)) {
        setPortalMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleSectionNav = (hash) => {
    setMobileMenuOpen(false);
    setPortalMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${hash}`);
    }
  };

  const handleRoleNav = (role, path) => {
    switchRole(role);
    navigate(path);
    setMobileMenuOpen(false);
    setPortalMenuOpen(false);
  };

  const roleDestination = (role) => {
    if (role === 'admin') return '/admin/dashboard';
    if (role === 'volunteer') return '/volunteer/dashboard';
    if (role === 'relative') return '/relative/dashboard';
    if (role === 'doctor') return '/doctor/dashboard';
    return '/resident/dashboard';
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D7E1DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20 gap-3">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="w-10 h-10 rounded-xl bg-[#0F5E59] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-[1.03]">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-bold tracking-tight text-[#132221] block leading-tight">
                  ElderCare<span className="text-[#0F5E59]">Connect</span>
                </span>
                <span className="block text-xs text-[#475856] leading-tight">
                  Kadri Hills, Mangaluru
                </span>
              </div>
            </Link>

            {/* Primary Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#475856] whitespace-nowrap">
              <Link
                to="/"
                aria-current={location.pathname === '/' && !location.hash ? 'page' : undefined}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === '/' && !location.hash
                    ? 'text-[#0F5E59] bg-[#E5F2F0] font-semibold'
                    : 'hover:text-[#132221] hover:bg-[#EEF3F1]'
                }`}
              >
                Home
              </Link>

              <button
                type="button"
                onClick={() => handleSectionNav('about')}
                className="px-3 py-2 rounded-lg transition-colors hover:text-[#132221] hover:bg-[#EEF3F1]"
              >
                About
              </button>

              <button
                type="button"
                onClick={() => handleSectionNav('services')}
                className="px-3 py-2 rounded-lg transition-colors hover:text-[#132221] hover:bg-[#EEF3F1]"
              >
                Services
              </button>

              <button
                type="button"
                onClick={() => handleSectionNav('saathi')}
                className="px-3 py-2 rounded-lg transition-colors hover:text-[#132221] hover:bg-[#EEF3F1] flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                <span>SAATHI Voice</span>
              </button>

              <Link
                to="/volunteer/register"
                aria-current={location.pathname === '/volunteer/register' ? 'page' : undefined}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === '/volunteer/register'
                    ? 'text-[#0F5E59] bg-[#E5F2F0] font-semibold'
                    : 'hover:text-[#132221] hover:bg-[#EEF3F1]'
                }`}
              >
                Volunteering
              </Link>

              <button
                type="button"
                onClick={() => handleSectionNav('contact')}
                className="px-3 py-2 rounded-lg transition-colors hover:text-[#132221] hover:bg-[#EEF3F1]"
              >
                Contact
              </button>
            </nav>

            {/* Right Workspace Switcher, Sign-In, & Scoped SOS */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              {/* All 5 Portals Switcher */}
              <div className="relative" ref={portalRef}>
                <button
                  type="button"
                  aria-expanded={portalMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setPortalMenuOpen((v) => !v)}
                  className="px-3.5 py-2 rounded-xl border border-[#B4C5C2] bg-white hover:bg-[#EEF3F1] text-[#132221] text-xs sm:text-sm font-semibold flex items-center gap-1.5 ui-press"
                >
                  <span>Portals</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#475856] transition-transform duration-150 ${
                      portalMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {portalMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Care portals"
                    className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-[#D7E1DF] p-2 space-y-1 z-50 ui-modal-panel"
                  >
                    {WORKSPACE_PORTALS.map((item) => {
                      const Icon = item.icon;
                      const isActiveRoute = location.pathname.startsWith(item.path.split('/').slice(0, 2).join('/'));
                      return (
                        <button
                          key={item.role}
                          type="button"
                          role="menuitem"
                          onClick={() => handleRoleNav(item.role, item.path)}
                          className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors ${
                            isActiveRoute
                              ? 'bg-[#E5F2F0] text-[#0F5E59]'
                              : 'hover:bg-[#F7F9F8] text-[#132221]'
                          }`}
                        >
                          <div className="p-2 rounded-lg bg-[#EEF3F1] text-[#0F5E59] shrink-0">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-xs font-bold">{item.label}</span>
                            <span className="block text-xs text-[#475856] truncate">{item.sub}</span>
                          </div>
                        </button>
                      );
                    })}
                    <div className="pt-1.5 mt-1.5 border-t border-[#EEF3F1] flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-xs">
                      <Link
                        to="/login"
                        onClick={() => setPortalMenuOpen(false)}
                        className="font-semibold text-[#0F5E59] hover:underline"
                      >
                        Role Sign-In
                      </Link>
                      <Link
                        to="/admin/login"
                        onClick={() => setPortalMenuOpen(false)}
                        className="font-semibold text-[#475856] hover:text-[#132221]"
                      >
                        Admin Gateway
                      </Link>
                      {currentUser && (
                        <button
                          type="button"
                          onClick={async () => {
                            setPortalMenuOpen(false);
                            await logoutCurrentUser();
                            navigate('/login');
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-[#991B1B] hover:underline"
                        >
                          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Sign Out</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {isWorkspaceRoute && (
                <button
                  type="button"
                  onClick={() => setIsSOSOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold text-xs sm:text-sm ui-press"
                >
                  <AlertOctagon className="w-4 h-4" aria-hidden="true" />
                  <span>SOS Help</span>
                  {activeEmergencies.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-white text-[#991B1B] text-xs font-bold tabular-nums">
                      {activeEmergencies.length}
                    </span>
                  )}
                </button>
              )}

              {currentUser ? (
                <button
                  type="button"
                  onClick={() => navigate(roleDestination(currentUser.role))}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] hover:bg-[#EEF3F1] text-[#132221] ui-press"
                  title={`Open ${currentUser.role} dashboard`}
                >
                  <img
                    src={currentUser.photo || ramchandraPortrait}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover object-top border border-[#B4C5C2]"
                  />
                  <span className="text-xs font-semibold capitalize max-w-[96px] truncate hidden xl:inline">
                    {currentUser.role}
                  </span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-xs ui-press"
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>Sign In</span>
                </Link>
              )}
            </div>

            {/* Mobile Hamburger & Scoped SOS */}
            <div className="flex lg:hidden items-center gap-2">
              {isWorkspaceRoute && (
                <button
                  type="button"
                  onClick={() => setIsSOSOpen(true)}
                  className="px-3 py-2 rounded-xl bg-[#B91C1C] text-white font-bold text-xs flex items-center gap-1.5 ui-press"
                >
                  <AlertOctagon className="w-4 h-4" aria-hidden="true" />
                  <span>SOS</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="p-2.5 rounded-xl border border-[#D7E1DF] bg-white text-[#132221] hover:bg-[#EEF3F1] ui-press"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#D7E1DF] bg-white px-4 pt-3 pb-6 space-y-1.5 shadow-lg ui-fade-in"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-medium text-[#132221] hover:bg-[#EEF3F1]"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => handleSectionNav('about')}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#132221] hover:bg-[#EEF3F1]"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleSectionNav('services')}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#132221] hover:bg-[#EEF3F1]"
            >
              Care Services
            </button>
            <button
              type="button"
              onClick={() => handleSectionNav('saathi')}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-semibold text-[#0F5E59] hover:bg-[#E5F2F0] flex items-center gap-2"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>SAATHI Voice Companion</span>
            </button>
            <Link
              to="/volunteer/register"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-medium text-[#132221] hover:bg-[#EEF3F1]"
            >
              Volunteer Application
            </Link>
            <button
              type="button"
              onClick={() => handleSectionNav('contact')}
              className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#132221] hover:bg-[#EEF3F1]"
            >
              Contact Desk
            </button>

            <div className="pt-3 mt-2 border-t border-[#D7E1DF] space-y-1.5">
              <p className="text-xs font-semibold text-[#475856] px-3 pb-1">Care Portals</p>
              {WORKSPACE_PORTALS.map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleRoleNav(item.role, item.path)}
                  className="w-full text-left py-2.5 px-3 rounded-xl text-sm font-semibold text-[#132221] bg-[#F7F9F8] border border-[#D7E1DF] hover:bg-[#EEF3F1]"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#D7E1DF] flex gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2.5 text-center bg-[#0F5E59] hover:bg-[#0B4743] text-white rounded-xl text-sm font-semibold"
              >
                Role Sign-In
              </Link>
              {currentUser ? (
                <button
                  type="button"
                  onClick={async () => {
                    setMobileMenuOpen(false);
                    await logoutCurrentUser();
                    navigate('/login');
                  }}
                  className="flex-1 py-2.5 text-center border border-rose-300 text-[#991B1B] bg-rose-50 rounded-xl text-sm font-semibold"
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  to="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 text-center border border-[#B4C5C2] text-[#132221] rounded-xl text-sm font-semibold"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </nav>
        )}
      </header>

      <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
    </>
  );
}
