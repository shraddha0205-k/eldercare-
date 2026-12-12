import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  Check,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/useApp';
import { signInVolunteerWithGoogle } from '../../lib/firebaseAuth';
import GoogleSignInButton from '../../components/common/GoogleSignInButton';

const SKILL_OPTIONS = [
  'Reading books & newspapers',
  'Conversational Kannada & Tulu',
  'Music, Bhajan & Singing',
  'Mobility & Walking assistance',
  'Board games, Chess & Carrom',
  'Gardening & Plant care',
  'Art, Clay work & Crafts',
  'Assisting during meals',
  'Elder tech support (video calling)',
];

const LANGUAGE_OPTIONS = [
  'Kannada (ಕನ್ನಡ)',
  'Tulu (ತುಳು)',
  'Hindi (हिन्दी)',
  'English',
  'Konkani',
  'Malayalam',
];

const DAY_OPTIONS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const TIMING_OPTIONS = [
  'Morning (9:00 AM - 1:00 PM)',
  'Afternoon (1:00 PM - 4:00 PM)',
  'Evening (4:00 PM - 7:30 PM)',
  'Flexible / Full Day',
];

export default function VolunteerRegister() {
  const { registerVolunteer, switchRole, firebaseReady, loginVolunteerWithGoogle } = useApp();
  const navigate = useNavigate();

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleAuthError, setGoogleAuthError] = useState('');

  const handleGoogleQuickSignIn = async () => {
    setGoogleAuthError('');
    setIsGoogleLoading(true);
    try {
      const result = await signInVolunteerWithGoogle();
      if (!result.redirected && result.user) {
        loginVolunteerWithGoogle(result.user);
        navigate('/volunteer/dashboard');
      }
    } catch (error) {
      setGoogleAuthError(error?.message || 'Unable to authorize with Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Female',
    email: '',
    phone: '',
    address: '',
    skills: ['Reading books & newspapers', 'Conversational Kannada & Tulu'],
    languages: ['Kannada (ಕನ್ನಡ)', 'English'],
    availableDays: ['Saturday', 'Sunday'],
    preferredTimings: 'Morning (9:00 AM - 1:00 PM)',
    emergencyContact: '',
    previousExperience: '',
    reason: '',
    photo: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdVolunteer, setCreatedVolunteer] = useState(null);
  const errorSummaryRef = useRef(null);

  const toggleArrayItem = (key, item) => {
    setFormData((prev) => {
      const exists = prev[key].includes(item);
      const updated = exists ? prev[key].filter((x) => x !== item) : [...prev[key], item];
      if (errors[key] && updated.length > 0) {
        setErrors((e) => {
          const next = { ...e };
          delete next[key];
          return next;
        });
      }
      return { ...prev, [key]: updated };
    });
  };

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Enter your full name';
    const numericAge = Number(formData.age);
    if (!formData.age || numericAge < 16 || numericAge > 80) {
      errs.age = 'Age must be between 16 and 80';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Enter a valid email address';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      errs.phone = 'Enter at least a 10-digit contact number';
    }
    if (!formData.address.trim()) errs.address = 'Enter your residential address';
    if (!formData.emergencyContact.trim()) {
      errs.emergencyContact = 'Provide a family or emergency contact with phone';
    }
    if (!formData.reason.trim()) {
      errs.reason = 'Share briefly why you want to volunteer';
    }
    if (formData.skills.length === 0) errs.skills = 'Choose at least one activity or skill';
    if (formData.languages.length === 0) errs.languages = 'Select at least one spoken language';

    setErrors(errs);
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    const newVol = registerVolunteer(formData);
    setCreatedVolunteer(newVol);
    setIsSubmitted(true);
  };

  const errorEntries = Object.entries(errors);

  return (
    <div className="min-h-dvh bg-[#F7F9F8] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-[#D7E1DF] overflow-hidden">
          <div className="bg-[#102624] text-white p-6 sm:p-10 border-b border-[#1E3B38]">
            <p className="text-xs font-semibold text-[#7CE3D8] mb-1.5">
              Kadri Hills Campus Volunteer Onboarding
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Volunteer Application Form
            </h1>
            <p className="text-sm text-[#A9BEB9] mt-2 max-w-[60ch]">
              Bring companionship, coastal language conversation, and dependable support to our elderly residents. All applications are verified by campus administrators before duty assignment.
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10 space-y-8">
              {/* Quick Dashboard & Google Auth Shortcut */}
              <div className="p-4 bg-[#EEF3F1] border border-[#D7E1DF] rounded-xl space-y-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[#132221] font-medium">
                    Already registered, or want instant volunteer sign-in with Gmail?
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {firebaseReady && (
                      <GoogleSignInButton
                        onClick={handleGoogleQuickSignIn}
                        loading={isGoogleLoading}
                        label="Sign in with Google"
                        className="w-auto! py-2! px-4! text-xs! sm:text-sm!"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        switchRole('volunteer');
                        navigate('/volunteer/dashboard');
                      }}
                      className="px-4 py-2 bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold rounded-xl text-xs sm:text-sm ui-press"
                    >
                      Open Volunteer Dashboard
                    </button>
                  </div>
                </div>
                {googleAuthError && (
                  <p role="alert" className="text-xs font-semibold text-[#991B1B]">
                    {googleAuthError}
                  </p>
                )}
              </div>

              {/* Error Summary (quick-reference §8 focus-management) */}
              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-[#991B1B] space-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                >
                  <p className="font-bold text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Please check {errorEntries.length} required {errorEntries.length === 1 ? 'field' : 'fields'}:</span>
                  </p>
                  <ul className="list-disc pl-5 text-xs space-y-0.5">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>{msg}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Section 1: Personal Details */}
              <fieldset className="space-y-4">
                <legend className="text-base font-bold text-[#132221] border-b border-[#D7E1DF] pb-2 w-full">
                  1. Personal &amp; Contact Information
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <div className="sm:col-span-2">
                    <label htmlFor="vol-name" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="vol-name"
                      type="text"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      value={formData.name}
                      onChange={(e) => {
                        clearFieldError('name');
                        setFormData({ ...formData, name: e.target.value });
                      }}
                      placeholder="Sneha Hegde"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                        errors.name
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.name && <p id="err-name" className="text-xs text-[#B91C1C] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="vol-age" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Age *
                    </label>
                    <input
                      id="vol-age"
                      type="number"
                      aria-invalid={Boolean(errors.age)}
                      aria-describedby={errors.age ? 'err-age' : undefined}
                      value={formData.age}
                      onChange={(e) => {
                        clearFieldError('age');
                        setFormData({ ...formData, age: e.target.value });
                      }}
                      placeholder="24"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none tabular-nums ${
                        errors.age
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.age && <p id="err-age" className="text-xs text-[#B91C1C] mt-1">{errors.age}</p>}
                  </div>

                  <div>
                    <label htmlFor="vol-gender" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Gender *
                    </label>
                    <select
                      id="vol-gender"
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm outline-none bg-white"
                    >
                      <option>Female</option>
                      <option>Male</option>
                      <option>Non-Binary / Other</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="vol-email" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="vol-email"
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      value={formData.email}
                      onChange={(e) => {
                        clearFieldError('email');
                        setFormData({ ...formData, email: e.target.value });
                      }}
                      placeholder="sneha.hegde@example.com"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                        errors.email
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.email && <p id="err-email" className="text-xs text-[#B91C1C] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="vol-phone" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="vol-phone"
                      type="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                      value={formData.phone}
                      onChange={(e) => {
                        clearFieldError('phone');
                        setFormData({ ...formData, phone: e.target.value });
                      }}
                      placeholder="+91 99012 34567"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none tabular-nums ${
                        errors.phone
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.phone && <p id="err-phone" className="text-xs text-[#B91C1C] mt-1">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="vol-address" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Residential Address *
                    </label>
                    <input
                      id="vol-address"
                      type="text"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'err-address' : undefined}
                      value={formData.address}
                      onChange={(e) => {
                        clearFieldError('address');
                        setFormData({ ...formData, address: e.target.value });
                      }}
                      placeholder="Street, Area, City, PIN Code"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                        errors.address
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.address && <p id="err-address" className="text-xs text-[#B91C1C] mt-1">{errors.address}</p>}
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="vol-photo" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Profile Photo URL (Optional)
                    </label>
                    <input
                      id="vol-photo"
                      type="url"
                      value={formData.photo}
                      onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-4 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm outline-none"
                    />
                  </div>
                </div>
              </fieldset>

              {/* Section 2: Skills & Languages */}
              <fieldset className="space-y-5">
                <legend className="text-base font-bold text-[#132221] border-b border-[#D7E1DF] pb-2 w-full">
                  2. Skills &amp; Languages
                </legend>

                <div className="pt-1">
                  <p className="text-xs font-bold text-[#132221] mb-2.5">
                    Volunteering Interests (Select all that apply) *
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {SKILL_OPTIONS.map((skill) => {
                      const isSelected = formData.skills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleArrayItem('skills', skill)}
                          className={`p-3 rounded-xl border text-left text-xs font-medium ui-press flex items-center gap-2.5 ${
                            isSelected
                              ? 'bg-[#E5F2F0] border-[#0F5E59] text-[#132221] font-semibold'
                              : 'border-[#D7E1DF] bg-white hover:bg-[#F7F9F8] text-[#475856]'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                              isSelected
                                ? 'bg-[#0F5E59] border-[#0F5E59] text-white'
                                : 'border-[#B4C5C2]'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" aria-hidden="true" />}
                          </span>
                          <span>{skill}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.skills && <p className="text-xs text-[#B91C1C] mt-1.5">{errors.skills}</p>}
                </div>

                <div>
                  <p className="text-xs font-bold text-[#132221] mb-2.5">
                    Spoken Languages *
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGE_OPTIONS.map((lang) => {
                      const isSelected = formData.languages.includes(lang);
                      return (
                        <button
                          key={lang}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleArrayItem('languages', lang)}
                          className={`px-3.5 py-2 rounded-xl border text-xs font-semibold ui-press flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#0F5E59] text-white border-[#0F5E59]'
                              : 'border-[#D7E1DF] bg-white text-[#475856] hover:bg-[#F7F9F8]'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          <span>{lang}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.languages && <p className="text-xs text-[#B91C1C] mt-1.5">{errors.languages}</p>}
                </div>
              </fieldset>

              {/* Section 3: Availability */}
              <fieldset className="space-y-4">
                <legend className="text-base font-bold text-[#132221] border-b border-[#D7E1DF] pb-2 w-full">
                  3. Availability &amp; Timings
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                  <div>
                    <p className="text-xs font-bold text-[#132221] mb-2.5">Available Days</p>
                    <div className="flex flex-wrap gap-2">
                      {DAY_OPTIONS.map((day) => {
                        const isSelected = formData.availableDays.includes(day);
                        return (
                          <button
                            key={day}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => toggleArrayItem('availableDays', day)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold border ui-press ${
                              isSelected
                                ? 'bg-[#0F5E59] text-white border-[#0F5E59]'
                                : 'border-[#D7E1DF] bg-white hover:bg-[#F7F9F8] text-[#475856]'
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="vol-timing" className="block text-xs font-bold text-[#132221] mb-2">
                      Preferred Timing Slot
                    </label>
                    <select
                      id="vol-timing"
                      value={formData.preferredTimings}
                      onChange={(e) => setFormData({ ...formData, preferredTimings: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] text-sm outline-none bg-white"
                    >
                      {TIMING_OPTIONS.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Section 4: Emergency Contact & Motivation */}
              <fieldset className="space-y-4">
                <legend className="text-base font-bold text-[#132221] border-b border-[#D7E1DF] pb-2 w-full">
                  4. Emergency Contact &amp; Background
                </legend>

                <div className="space-y-4 pt-1">
                  <div>
                    <label htmlFor="vol-emerg" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Emergency Contact (Name, Relationship, Phone) *
                    </label>
                    <input
                      id="vol-emerg"
                      type="text"
                      aria-invalid={Boolean(errors.emergencyContact)}
                      aria-describedby={errors.emergencyContact ? 'err-emerg' : undefined}
                      value={formData.emergencyContact}
                      onChange={(e) => {
                        clearFieldError('emergencyContact');
                        setFormData({ ...formData, emergencyContact: e.target.value });
                      }}
                      placeholder="Ramesh Hegde (Father) - +91 98450 12345"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                        errors.emergencyContact
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.emergencyContact && (
                      <p id="err-emerg" className="text-xs text-[#B91C1C] mt-1">{errors.emergencyContact}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vol-exp" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Prior Community or NSS Experience
                    </label>
                    <input
                      id="vol-exp"
                      type="text"
                      value={formData.previousExperience}
                      onChange={(e) => setFormData({ ...formData, previousExperience: e.target.value })}
                      placeholder="College NSS chapter, community library reading, etc."
                      className="w-full px-4 py-2.5 rounded-xl border border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="vol-reason" className="block text-xs font-bold text-[#132221] mb-1.5">
                      Why do you wish to volunteer with ElderCareConnect? *
                    </label>
                    <textarea
                      id="vol-reason"
                      rows={3}
                      aria-invalid={Boolean(errors.reason)}
                      aria-describedby={errors.reason ? 'err-reason' : undefined}
                      value={formData.reason}
                      onChange={(e) => {
                        clearFieldError('reason');
                        setFormData({ ...formData, reason: e.target.value });
                      }}
                      placeholder="Share your interest in spending time with senior residents..."
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                        errors.reason
                          ? 'border-[#B91C1C] bg-rose-50/40'
                          : 'border-[#B4C5C2] focus:border-[#0F5E59] focus:ring-2 focus:ring-[#0F5E59]/20'
                      }`}
                    />
                    {errors.reason && <p id="err-reason" className="text-xs text-[#B91C1C] mt-1">{errors.reason}</p>}
                  </div>
                </div>
              </fieldset>

              <div className="pt-5 border-t border-[#D7E1DF] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#475856]">
                  <ShieldCheck className="w-4 h-4 text-[#0F5E59] shrink-0" aria-hidden="true" />
                  <span>Campus administration reviews all submissions prior to resident assignment.</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm flex items-center justify-center gap-2 ui-press"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Application</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 sm:p-12 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center text-[#15803D] border-2 border-[#15803D]">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#132221]">
                  Application Received, {createdVolunteer?.name}
                </h2>
                <p className="text-[#475856] text-sm sm:text-base mt-2 max-w-lg mx-auto">
                  Your details have been placed in the campus administrator review queue under Pending Verification.
                </p>
              </div>

              <div className="p-4 bg-[#F7F9F8] border border-[#D7E1DF] rounded-xl max-w-md mx-auto text-left text-xs sm:text-sm space-y-2 text-[#132221]">
                <div><strong>Reference ID:</strong> <span className="font-mono tabular-nums">{createdVolunteer?.id}</span></div>
                <div><strong>Available Days:</strong> {createdVolunteer?.availableDays?.join(', ')}</div>
                <div><strong>Timing Slot:</strong> {createdVolunteer?.preferredTimings}</div>
                <div><strong>Status:</strong> Pending Administrator Review</div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    switchRole('volunteer', createdVolunteer);
                    navigate('/volunteer/dashboard');
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0F5E59] hover:bg-[#0B4743] text-white font-semibold text-sm ui-press"
                >
                  Open My Volunteer Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    switchRole('admin');
                    navigate('/admin/dashboard?tab=volunteers');
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[#B4C5C2] text-[#132221] hover:bg-[#EEF3F1] font-semibold text-sm ui-press"
                >
                  Review in Admin Portal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
