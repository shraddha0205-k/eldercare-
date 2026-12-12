import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  AlertOctagon,
  Video,
  Activity,
  Volume2,
  Users,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#102624] text-[#D7E1DF] pt-14 pb-10 border-t border-[#1E3B38]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F5E59] flex items-center justify-center text-white border border-[#286862]">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                ElderCare<span className="text-[#7CE3D8]">Connect</span>
              </span>
            </div>
            <p className="text-sm text-[#A9BEB9] leading-relaxed max-w-xs">
              Coordinated assisted living, verified volunteer scheduling, and family clinical transparency for senior residents.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs font-medium text-[#7CE3D8]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Geriatric Care &amp; Privacy Standard</span>
            </div>
          </div>

          {/* Role Portals */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">
              Portals
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A9BEB9]">
              <li>
                <Link to="/resident/dashboard" className="hover:text-white transition-colors">
                  Elderly Resident Dashboard
                </Link>
              </li>
              <li>
                <Link to="/volunteer/dashboard" className="hover:text-white transition-colors">
                  Volunteer Coordination
                </Link>
              </li>
              <li>
                <Link to="/admin/dashboard" className="hover:text-white transition-colors">
                  Administrator Control
                </Link>
              </li>
              <li>
                <Link to="/relative/dashboard" className="hover:text-white transition-colors">
                  Family &amp; Relatives Portal
                </Link>
              </li>
              <li>
                <Link to="/doctor/dashboard" className="hover:text-white transition-colors">
                  Doctor &amp; Clinical Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Capabilities */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">
              Care Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A9BEB9]">
              <li className="flex items-center gap-2 text-white">
                <Volume2 className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                <span>SAATHI Voice (ಕನ್ನಡ, ತುಳು, हिन्दी)</span>
              </li>
              <li className="flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-[#F87171] shrink-0" aria-hidden="true" />
                <span>One-Tap Emergency SOS Dispatch</span>
              </li>
              <li className="flex items-center gap-2">
                <Video className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                <span>Direct Resident-Family Video Calls</span>
              </li>
              <li className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                <span>Daily Clinical Vitals &amp; Trends</span>
              </li>
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                <span>Verified Volunteer Companionship</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-semibold mb-4">
              Campus Desk
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-[#A9BEB9]">
              <MapPin className="w-4 h-4 text-[#7CE3D8] shrink-0 mt-1" aria-hidden="true" />
              <span>ElderCare Campus, Kadri Hills, Mangaluru, Karnataka 575004</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#A9BEB9] tabular-nums">
              <Phone className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
              <span>+91 824-2210456 / +91 98451 23456</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#A9BEB9]">
              <Mail className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
              <span>contact@eldercareconnect.org</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1E3B38] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8AA29E]">
          <p>© {new Date().getFullYear()} ElderCareConnect. All rights reserved.</p>
          <p>
            SAATHI supports everyday routine requests. Always use the SOS button to alert nursing staff for medical emergencies.
          </p>
        </div>
      </div>
    </footer>
  );
}
