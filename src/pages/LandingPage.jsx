import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HeartHandshake,
  Users,
  Shield,
  Activity,
  AlertOctagon,
  PhoneCall,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Video,
  ChevronRight,
  Send,
  MessageCircle,
  UserCheck,
  Volume2,
  BookOpen,
  Footprints,
  Puzzle,
  Music,
} from 'lucide-react';
import { useApp } from '../context/useApp';
import heroElderlyCare from '../assets/hero-elderly-care.jpg';

const SAMPLE_VOICE_PROMPTS = [
  {
    id: 'tcy-water',
    scriptTag: 'ತುಳು',
    label: 'ಯೆಂಕ್ ನೀರ್ ಬೋಡು (Tulu Water)',
    query: 'ಯೆಂಕ್ ನೀರ್ ಬೋಡು',
    res: 'ಆಂಡ್ ಅಜ್ಜಾ! ಕೇರ್‌ಟೇಕರ್ ರಾಜುಗ್ ಪಂತೆ. ಇತ್ತೆನೇ ನಿಕ್ಲೆಗ್ ಶುದ್ಧ ನೀರ್ ಕೊರ್ಪೆರ್. ಆರಾಮೊಡು ಕುಲ್ಲೊಲಿ.',
    lang: 'tcy',
  },
  {
    id: 'tcy-call',
    scriptTag: 'ತುಳು',
    label: 'ಎನ್ನ ಮಗಗ್ ಫೋನ್ ಮಲ್ಪುಲೆ (Call Son)',
    query: 'ಎನ್ನ ಮಗಗ್ ಫೋನ್ ಮಲ್ಪುಲೆ',
    res: 'ಈರೆನ ಮಗೆ ವಿಕ್ರಮಗ್ ಸಂದೇಶ ಕಡಪುಡುದೆ. ವೀಡಿಯೊ ಕಾಲ್ ಬಟನ್ ಒತ್ತ್‌ದ್ ಪಾತೆರೊಲಿ.',
    lang: 'tcy',
  },
  {
    id: 'tcy-meals',
    scriptTag: 'ತುಳು',
    label: 'ಇನಿತ ವನಸ್ ದಾದ? (Tulu Meals)',
    query: 'ಇನಿತ ವನಸ್ ದಾದ ಉಂಡು?',
    res: 'ಇನಿತ ಮಧ್ಯಾಹ್ನದ ವನಸ್ ಒಂಜಿ ಗಂಟೆಗ್: ಕುಚಲಕ್ಕಿ ನುಪ್ಪು, ಪಲ್ಯ, ಸಾರ್ ಬೊಕ್ಕ ತೈರ್.',
    lang: 'tcy',
  },
  {
    id: 'kn-water',
    scriptTag: 'ಕನ್ನಡ',
    label: 'ನನಗೆ ನೀರು ಬೇಕು (Kannada Water)',
    query: 'ನನಗೆ ನೀರು ಬೇಕು',
    res: 'ಖಂಡಿತ ಅಜ್ಜಾ! ಕೇರ್‌ಟೇಕರ್ ರಾಜು ಅವರಿಗೆ ತಿಳಿಸಲಾಗಿದೆ. ಅವರು ಈಗಲೇ ಶುದ್ಧ ನೀರನ್ನು ತರುತ್ತಿದ್ದಾರೆ.',
    lang: 'kn',
  },
  {
    id: 'hi-water',
    scriptTag: 'हिन्दी',
    label: 'मुझे पानी चाहिए (Hindi Water)',
    query: 'मुझे पानी चाहिए',
    res: 'जी बिल्कुल! मैंने केयरटेकर को सूचित कर दिया है। वह तुरंत आपके कमरे में पानी लेकर आ रहे हैं।',
    lang: 'hi',
  },
];

const SERVICES = [
  {
    icon: Activity,
    title: 'Geriatric Healthcare & EMR',
    body: 'Daily blood pressure, SpO2, pulse, and blood sugar tracking with medication schedules and attending physician reviews.',
  },
  {
    icon: Users,
    title: 'Volunteer Coordination',
    body: 'Structured assignments for newspaper reading, escorted garden walks, chess companions, and festival gatherings.',
  },
  {
    icon: AlertOctagon,
    title: 'Bedside & Pendant SOS',
    body: 'Single-press emergency escalation that notifies the floor nursing desk, alerts administrators, and surfaces family contacts.',
  },
  {
    icon: Video,
    title: 'Direct Family Video Calling',
    body: 'Clear video connections built for low-vision navigation so relatives in Bengaluru, Mangaluru, or abroad stay close.',
  },
  {
    icon: Volume2,
    title: 'SAATHI Multilingual Voice',
    body: 'Zero-typing spoken companion fluent in Coastal Karnataka Tulu, Kannada, Hindi, and English.',
  },
  {
    icon: Calendar,
    title: 'Campus Visit Scheduling',
    body: 'Planned family visits with wheelchair readiness checks, visitor passes, and coordinated medical updates.',
  },
];

const VOLUNTEER_ACTIVITIES = [
  {
    icon: BookOpen,
    title: 'Reading & Conversation',
    body: 'Share regional Kannada dailies, coastal stories, and quiet companionship.',
  },
  {
    icon: Footprints,
    title: 'Guided Garden Walks',
    body: 'Assist seniors with morning mobility strolls along level courtyard paths.',
  },
  {
    icon: Puzzle,
    title: 'Memory & Board Games',
    body: 'Host unhurried sessions of chess, carrom, and traditional indoor games.',
  },
  {
    icon: Music,
    title: 'Bhajans & Festivals',
    body: 'Support community gatherings for Deepavali, Rajyotsava, and devotional music.',
  },
];

const ARCHITECTURE_PILLARS = [
  {
    title: 'Zero-Typing Accessibility',
    body: 'Large touch targets, optional high-contrast mode, and spoken navigation designed around arthritis and visual fatigue.',
  },
  {
    title: 'Coastal Tulu & Kannada Fluency',
    body: 'Regional speech tuning ensures elders can ask for water, meals, or doctors in their mother tongue without adaptation.',
  },
  {
    title: 'Verified Community Network',
    body: 'Every student and community volunteer completes identity verification and logs supervised hours with assigned residents.',
  },
  {
    title: 'Clinical & Family Visibility',
    body: 'Shared medication schedules, vitals history, visit approvals, and direct video calls keep families closely informed.',
  },
];

export default function LandingPage() {
  const { switchRole, residents, volunteers, tasks, submitEnquiry } = useApp();
  const navigate = useNavigate();

  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    topic: 'Resident Admission & Care Plans',
    message: '',
  });
  const [activePromptId, setActivePromptId] = useState(SAMPLE_VOICE_PROMPTS[0].id);
  const [demoQuery, setDemoQuery] = useState(SAMPLE_VOICE_PROMPTS[0].query);
  const [demoResponse, setDemoResponse] = useState(SAMPLE_VOICE_PROMPTS[0].res);
  const [demoLang, setDemoLang] = useState(SAMPLE_VOICE_PROMPTS[0].lang);

  const approvedVolunteersCount = volunteers.filter((v) => v.status === 'Approved').length;
  const spotlightTask = tasks.find((t) => t.status === 'In Progress') || tasks[0];

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return () => clearTimeout(timer);
      }
    }
    return undefined;
  }, []);

  const speakResponse = (text, lang) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const targetLang = lang === 'hi' ? 'hi-IN' : 'kn-IN';
      let voice = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
      if (!voice) {
        voice = voices.find((v) => v.lang.startsWith(targetLang.slice(0, 2)));
      }
      if (!voice && targetLang === 'kn-IN') {
        voice = voices.find((v) => v.lang.startsWith('hi') || v.lang.includes('Hindi'));
      }
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = targetLang;
      }
      utterance.rate = 0.85;
      utterance.pitch = 1.02;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore environments without Web Speech synthesis support
    }
  };

  const handleTestPrompt = (prompt) => {
    setActivePromptId(prompt.id);
    setDemoQuery(prompt.query || prompt.label);
    setDemoResponse(prompt.res);
    setDemoLang(prompt.lang);
    speakResponse(prompt.res, prompt.lang);
  };

  return (
    <div className="min-h-dvh bg-[#F7F9F8] text-[#132221] flex flex-col">
      {/* 1. ASYMMETRIC DAYLIGHT HERO */}
      <section className="bg-white border-b border-[#D7E1DF] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Single Clear Hierarchy */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold text-[#0F5E59]">
                Kadri Hills Assisted Living &amp; Volunteer Network
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#132221] leading-[1.1]">
                Connecting Hearts, Caring for Generations
              </h1>

              <p className="text-base sm:text-lg text-[#475856] leading-relaxed max-w-[58ch]">
                A dignified care coordination workspace uniting senior residents, nursing staff, doctors, vetted student volunteers, and families — with native Tulu, Kannada, and Hindi voice support.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('resident');
                    navigate('/resident/dashboard');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm sm:text-base shadow-sm ui-press flex items-center gap-2.5"
                >
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                  <span>Open Resident Portal</span>
                </button>

                <Link
                  to="/volunteer/register"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#EEF3F1] text-[#132221] border border-[#B4C5C2] font-semibold text-sm sm:text-base ui-press flex items-center gap-2"
                >
                  <Users className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                  <span>Become a Volunteer</span>
                </Link>
              </div>

              {/* Live Campus Coverage Summary */}
              <div className="pt-6 mt-2 border-t border-[#D7E1DF] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-xl">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#132221] tabular-nums">{residents.length} Elders</div>
                  <div className="text-xs sm:text-sm text-[#475856] mt-0.5">Active campus care profiles</div>
                </div>
                <div className="sm:border-l border-[#D7E1DF] sm:pl-5">
                  <div className="text-xl sm:text-2xl font-bold text-[#132221] tabular-nums">{approvedVolunteersCount} Verified</div>
                  <div className="text-xs sm:text-sm text-[#475856] mt-0.5">Active community volunteers</div>
                </div>
                <div className="sm:border-l border-[#D7E1DF] sm:pl-5">
                  <div className="text-xl sm:text-2xl font-bold text-[#132221]">4 Languages</div>
                  <div className="text-xs sm:text-sm text-[#475856] mt-0.5">Tulu, Kannada, Hindi, English</div>
                </div>
              </div>
            </div>

            {/* Right Framed Care Session Ledger (Live Task State) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#D7E1DF] bg-[#F7F9F8] shadow-sm">
                <div className="aspect-[4/3] w-full bg-[#EEF3F1] overflow-hidden">
                  <img
                    src={heroElderlyCare}
                    alt="Elderly resident sharing conversation with a young caregiver"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 bg-white border-t border-[#D7E1DF] space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#132221] truncate">
                        {spotlightTask ? spotlightTask.title : 'Daily Companionship & Care'}
                      </p>
                      <p className="text-xs text-[#475856] mt-0.5 truncate">
                        {spotlightTask
                          ? `${spotlightTask.volunteerName} with ${spotlightTask.residentName}`
                          : 'Verified volunteers active on campus'}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#E5F2F0] text-[#0F5E59] shrink-0">
                      {spotlightTask?.status || 'Active'}
                    </span>
                  </div>

                  <div className="pt-3.5 border-t border-[#EEF3F1] flex items-center justify-between gap-3 text-xs">
                    <span className="flex items-center gap-1.5 text-[#475856] font-medium">
                      <Volume2 className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                      <span>SAATHI Voice Active</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        switchRole('resident');
                        navigate('/resident/dashboard');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#E5F2F0] hover:bg-[#D7E1DF] text-[#0F5E59] font-semibold ui-press flex items-center gap-1.5"
                    >
                      <span>Open Senior View</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ROLE PORTALS (Asymmetric 2 + 3 Grid, Cohesive Spruce Tokens) */}
      <section id="portals" className="py-16 sm:py-20 bg-[#F7F9F8] border-b border-[#D7E1DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#132221]">
              Five Dedicated Workspaces Across Care Roles
            </h2>
            <p className="text-[#475856] mt-2 text-base">
              Each resident, family member, volunteer, nurse administrator, and physician opens a tailored interface matching their responsibilities.
            </p>
          </div>

          {/* Primary User-Facing Portals (2 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div className="rounded-2xl border border-[#D7E1DF] bg-white p-6 sm:p-7 flex flex-col justify-between ui-card-hover">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#0F5E59] text-white flex items-center justify-center">
                    <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#0F5E59] bg-[#E5F2F0] px-2.5 py-1 rounded-md">
                    Senior Accessibility UI
                  </span>
                </div>
                <h3 className="font-bold text-xl text-[#132221]">Elderly Resident Portal</h3>
                <p className="text-sm text-[#475856] leading-relaxed max-w-[52ch]">
                  High-legibility targets, SAATHI dialect voice companion in Tulu, Kannada, and Hindi, one-tap emergency SOS, medication list, and daily routine tracking.
                </p>
              </div>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('resident');
                    navigate('/resident/dashboard');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm inline-flex items-center gap-1.5 ui-press"
                >
                  <span>Open Resident Portal</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D7E1DF] bg-white p-6 sm:p-7 flex flex-col justify-between ui-card-hover">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#102624] text-white flex items-center justify-center">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#475856] bg-[#EEF3F1] px-2.5 py-1 rounded-md">
                    Family Transparency
                  </span>
                </div>
                <h3 className="font-bold text-xl text-[#132221]">Relatives &amp; Family Portal</h3>
                <p className="text-sm text-[#475856] leading-relaxed max-w-[52ch]">
                  Follow 7-day BP, SpO2, and blood sugar charts, join direct video calls with parents, reserve campus visits, and read attending physician notes.
                </p>
              </div>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('relative');
                    navigate('/relative/dashboard');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[#B4C5C2] bg-white hover:bg-[#EEF3F1] text-[#132221] font-semibold text-sm inline-flex items-center gap-1.5 ui-press"
                >
                  <span>Open Family Portal</span>
                  <ChevronRight className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Operational & Clinical Portals (3 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-[#D7E1DF] bg-white p-6 flex flex-col justify-between ui-card-hover">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3F1] text-[#0F5E59] flex items-center justify-center">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-lg text-[#132221]">Volunteer Workspace</h3>
                <p className="text-sm text-[#475856] leading-relaxed">
                  Review reading and walking duties, check resident care notes, log completed hours, and RSVP to campus events.
                </p>
              </div>
              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('volunteer');
                    navigate('/volunteer/dashboard');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] hover:bg-[#EEF3F1] text-[#132221] font-semibold text-sm flex items-center justify-center gap-1.5 ui-press"
                >
                  <span>Open Volunteer Desk</span>
                  <ChevronRight className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D7E1DF] bg-white p-6 flex flex-col justify-between ui-card-hover">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3F1] text-[#0F5E59] flex items-center justify-center">
                  <Shield className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-lg text-[#132221]">Administrator Operations</h3>
                <p className="text-sm text-[#475856] leading-relaxed">
                  Vet incoming volunteer applications, assign duties, admit residents, coordinate campus visits, and manage SOS response logs.
                </p>
              </div>
              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('admin');
                    navigate('/admin/dashboard');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] hover:bg-[#EEF3F1] text-[#132221] font-semibold text-sm flex items-center justify-center gap-1.5 ui-press"
                >
                  <span>Open Admin Portal</span>
                  <ChevronRight className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D7E1DF] bg-white p-6 flex flex-col justify-between ui-card-hover">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3F1] text-[#0F5E59] flex items-center justify-center">
                  <Activity className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-lg text-[#132221]">Doctor &amp; Clinical Desk</h3>
                <p className="text-sm text-[#475856] leading-relaxed">
                  Record vitals during rounds, write prescriptions, verify drug allergies, and start resident teleconsultations.
                </p>
              </div>
              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('doctor');
                    navigate('/doctor/dashboard');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl border border-[#D7E1DF] bg-[#F7F9F8] hover:bg-[#EEF3F1] text-[#132221] font-semibold text-sm flex items-center justify-center gap-1.5 ui-press"
                >
                  <span>Open Doctor Desk</span>
                  <ChevronRight className="w-4 h-4 text-[#0F5E59]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT & CAMPUS COMMUNITY */}
      <section id="about" className="py-16 sm:py-20 bg-white border-b border-[#D7E1DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#132221] leading-snug">
                Elder Care Grounded in Dignity, Daily Presence, and Local Language
              </h2>
              <p className="text-[#475856] text-base leading-relaxed max-w-[60ch]">
                ElderCareConnect bridges assisted living homes in coastal Karnataka with vetted college volunteers, round-the-clock nursing care, and family members living away from home.
              </p>
              <p className="text-[#475856] text-base leading-relaxed max-w-[60ch]">
                Ageing in comfort means familiar food, trusted regional conversation, predictable clinical supervision, and immediate help whenever needed.
              </p>

              <div className="space-y-4 pt-3 border-t border-[#EEF3F1]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-sm text-[#132221]">Intergenerational Companionship</h3>
                    <p className="text-sm text-[#475856]">Student volunteers bring shared reading, quiet walks, and festival energy every week.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-sm text-[#132221]">Clear Clinical Record Sharing</h3>
                    <p className="text-sm text-[#475856]">Relatives monitor vitals readings and prescription notes directly without phone tag.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-sm text-[#132221]">Accountable Emergency Escalation</h3>
                    <p className="text-sm text-[#475856]">SOS pendants and voice triggers create timestamped nurse dispatch logs.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2x2 Community Grid */}
            <div className="lg:col-span-6">
              <div className="bg-[#F7F9F8] p-4 sm:p-5 rounded-2xl border border-[#D7E1DF]">
                <div className="grid grid-cols-2 gap-3.5">
                  {[
                    {
                      src: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&auto=format&fit=crop&q=80',
                      alt: 'Shanthamma Shetty, elder resident',
                      name: 'Shanthamma Shetty, 82',
                      role: 'Jasmine Wing Resident',
                    },
                    {
                      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
                      alt: 'Sneha Hegde, youth volunteer',
                      name: 'Sneha Hegde, 24',
                      role: 'Verified Volunteer',
                    },
                    {
                      src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
                      alt: 'Nurse Anitha, campus nursing staff',
                      name: 'Nurse Anitha',
                      role: '24/7 Duty Nursing',
                    },
                    {
                      src: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
                      alt: 'Dr. Arvind Shenoy, geriatric physician',
                      name: 'Dr. Arvind Shenoy',
                      role: 'Geriatric Physician',
                    },
                  ].map((person) => (
                    <div
                      key={person.name}
                      className="rounded-xl overflow-hidden border border-[#D7E1DF] bg-white"
                    >
                      <div className="aspect-[4/3] bg-[#EEF3F1]">
                        <img
                          src={person.src}
                          alt={person.alt}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="p-2.5 sm:p-3">
                        <p className="text-xs sm:text-sm font-bold text-[#132221] leading-tight">{person.name}</p>
                        <p className="text-xs text-[#475856] mt-0.5">{person.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CARE SERVICES (Typographic Border-Top Editorial Grid) */}
      <section id="services" className="py-16 sm:py-20 bg-[#F7F9F8] border-b border-[#D7E1DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#132221]">
              Holistic Care Services Built Around Daily Life
            </h2>
            <p className="text-[#475856] mt-2 text-base">
              Practical healthcare, volunteer coordination, nutritious meals, and family communication in one predictable rhythm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="pt-5 border-t border-[#B4C5C2] space-y-2.5">
                  <div className="flex items-center gap-2.5 text-[#0F5E59]">
                    <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#132221]">{service.title}</h3>
                  </div>
                  <p className="text-sm text-[#475856] leading-relaxed">{service.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SAATHI VOICE COMPANION (Distinct Focal Anchor) */}
      <section id="saathi" className="py-16 sm:py-20 bg-[#102624] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#173532] border border-[#284E4A] text-[#A7DBD6] text-xs font-semibold">
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Dialect Voice Assistance</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
                Meet SAATHI: Spoken Assistance in Coastal Karnataka’s Native Tongues
              </h2>

              <p className="text-[#C6D8D5] text-base leading-relaxed max-w-[56ch]">
                Small onscreen keyboards create friction for elders with arthritis or vision changes. SAATHI listens and speaks back naturally in Tulu, Kannada, Hindi, and English with zero typing needed.
              </p>

              <ul className="space-y-2.5 text-sm text-[#D7E1DF] pt-1">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                  <span>Ask floor caretakers for drinking water, warm tea, or room help</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                  <span>Hear upcoming doctor visit schedules and daily meal menus aloud</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7CE3D8] shrink-0" aria-hidden="true" />
                  <span>Open family video calls or alert nursing staff immediately by voice</span>
                </li>
              </ul>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('resident');
                    navigate('/resident/dashboard');
                  }}
                  className="px-6 py-3 rounded-xl bg-white hover:bg-[#E5F2F0] text-[#102624] font-bold text-sm sm:text-base ui-press inline-flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Try SAATHI in Resident Portal</span>
                </button>
              </div>
            </div>

            {/* Interactive Voice Box */}
            <div className="lg:col-span-6">
              <div className="bg-[#16312E] border border-[#284E4A] rounded-2xl p-5 sm:p-7 space-y-5 shadow-xl">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#284E4A]">
                  <div>
                    <h3 className="font-bold text-base text-white">Live Dialect Voice Sample</h3>
                    <p className="text-xs text-[#A9BEB9] mt-0.5">
                      Select a phrase to hear spoken Tulu, Kannada, or Hindi playback
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-[#1D4440] text-[#7CE3D8] text-xs font-semibold rounded-md border border-[#2E625C] shrink-0 whitespace-nowrap">
                    Speech Ready
                  </span>
                </div>

                {/* Accessible Prompt Chips */}
                <div className="flex flex-wrap gap-2" role="group" aria-label="Sample voice prompts">
                  {SAMPLE_VOICE_PROMPTS.map((p) => {
                    const isSelected = activePromptId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleTestPrompt(p)}
                        className={`px-3 py-2 rounded-xl border text-xs font-medium text-left ui-press flex items-center gap-2 ${
                          isSelected
                            ? 'bg-white text-[#102624] border-white font-semibold'
                            : 'bg-[#102624] hover:bg-[#1C3D39] border-[#2D5552] text-[#D7E1DF]'
                        }`}
                      >
                        <span
                          className={`px-1.5 py-0.5 rounded text-xs font-semibold ${
                            isSelected ? 'bg-[#E5F2F0] text-[#0F5E59]' : 'bg-[#1C3D39] text-[#7CE3D8]'
                          }`}
                        >
                          {p.scriptTag}
                        </span>
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Transcript Display */}
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#102624] border border-[#284E4A]">
                    <span className="text-xs font-semibold text-[#7CE3D8] block mb-1">
                      Resident Voice Prompt
                    </span>
                    <p className="text-sm sm:text-base font-medium text-white">“{demoQuery}”</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0D1E1C] border border-[#284E4A]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-[#FCD34D] flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>SAATHI Response</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => speakResponse(demoResponse, demoLang)}
                        className="text-xs text-[#A7DBD6] hover:text-white flex items-center gap-1 font-semibold px-2.5 py-1 rounded-lg bg-[#173532] hover:bg-[#1E4440] ui-press"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Replay Audio</span>
                      </button>
                    </div>
                    <p className="text-sm sm:text-base text-[#F7F9F8] leading-relaxed">{demoResponse}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMMUNITY VOLUNTEERING & STANDARDS */}
      <section id="pitch" className="py-16 sm:py-20 bg-[#EEF3F1] border-b border-[#D7E1DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#132221]">
                  Community Volunteering Ways to Help
                </h2>
                <p className="text-[#475856] mt-2 text-base">
                  Flexible morning and evening commitments matched to each resident’s language and mobility needs.
                </p>
              </div>
              <Link
                to="/volunteer/register"
                className="px-5 py-3 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm inline-flex items-center gap-2 shrink-0 self-start md:self-auto ui-press"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Apply as Volunteer</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VOLUNTEER_ACTIVITIES.map((act) => {
                const Icon = act.icon;
                return (
                  <div
                    key={act.title}
                    className="p-6 rounded-2xl bg-white border border-[#D7E1DF] space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#E5F2F0] text-[#0F5E59] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-base text-[#132221]">{act.title}</h3>
                    <p className="text-sm text-[#475856] leading-relaxed">{act.body}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-10 border-t border-[#D7E1DF] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 rounded-xl bg-white/80 border border-[#D7E1DF] space-y-1.5"
              >
                <h3 className="font-bold text-sm text-[#132221]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#475856] leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT FORM & CAMPUS DESK */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#132221]">
                  Campus Admissions &amp; Family Enquiries
                </h2>
                <p className="text-[#475856] text-base leading-relaxed mt-2">
                  Questions regarding resident admissions, volunteer orientation, or medical facilities? Reach our coordination office directly.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3.5 text-sm">
                  <div className="p-2.5 rounded-xl bg-[#EEF3F1] text-[#0F5E59]">
                    <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[#475856] font-medium">Direct Telephone</p>
                    <p className="font-bold text-[#132221] tabular-nums">+91 824-2210456 / +91 98451 23456</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm">
                  <div className="p-2.5 rounded-xl bg-[#EEF3F1] text-[#0F5E59]">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[#475856] font-medium">Email Enquiries</p>
                    <p className="font-bold text-[#132221]">admissions@eldercareconnect.org</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F7F9F8] p-6 sm:p-8 rounded-2xl border border-[#D7E1DF]">
                {contactSubmitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-[#15803D] flex items-center justify-center text-[#15803D]">
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[#132221]">Enquiry Recorded</h3>
                    <p className="text-[#475856] text-sm max-w-md mx-auto">
                      Your message has been logged for our social coordinator in Kadri Hills. We respond within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm ui-press"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
                      submitEnquiry({
                        name: contactForm.name.trim(),
                        phone: contactForm.phone.trim(),
                        email: contactForm.email.trim(),
                        topic: contactForm.topic,
                        message: contactForm.message.trim(),
                      });
                      setContactForm({
                        name: '',
                        phone: '',
                        email: '',
                        topic: 'Resident Admission & Care Plans',
                        message: '',
                      });
                      setContactSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-bold text-[#132221] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Ramesh Bhat"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#B4C5C2] text-sm focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold text-[#132221] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          placeholder="+91 98450 XXXXX"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#B4C5C2] text-sm focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#132221] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#B4C5C2] text-sm focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-bold text-[#132221] mb-1.5">
                        Enquiry Topic
                      </label>
                      <select
                        id="contact-subject"
                        value={contactForm.topic}
                        onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#B4C5C2] text-sm focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 outline-none"
                      >
                        <option>Resident Admission &amp; Care Plans</option>
                        <option>Volunteering Opportunities</option>
                        <option>Medical &amp; Doctor Consultation Details</option>
                        <option>Family Visit Scheduling Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-bold text-[#132221] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Share how our campus team can assist your family or volunteering schedule..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#B4C5C2] text-sm focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm flex items-center justify-center gap-2 ui-press"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
