# ElderCareConnect – Old Age Home Volunteer Coordination & Elderly Care Portal

ElderCareConnect is an integrated old-age home management, volunteer mobilization, family connectivity, and healthcare monitoring web application built with modern React.js, Tailwind CSS, Lucide React, and Recharts.

---

## 🌟 Key Features Across 5 User Roles

### 1. 🤝 Volunteer Registration & Volunteer Dashboard (`/volunteer/register` & `/volunteer/dashboard`)
- **Full Registration Form:** 14+ fields including skills, spoken languages (Kannada, Tulu, Hindi, English), day-wise availability, preferred shifts, background experience, and emergency contacts.
- **Personalized Volunteer Dashboard:**
  - Track completed volunteer hours and daily attendance streaks.
  - View assigned elderly residents with preferences, notes, and medical precautions.
  - Accept tasks ("Accept Task"), mark duties as completed ("Mark Task Completed"), and log hours.
  - View upcoming community celebrations (Bhajans, Deepavali, Health camps).
  - Admin notification ticker.

### 2. 🛡️ Administrator Management Dashboard (`/admin/dashboard` & `/admin/login`)
- **Master Operational Control:**
  - Overview cards: Total Residents, Total Volunteers, Active Volunteers, Pending Applications, Upcoming Events, Pending Tasks, and Active Emergency Alerts.
- **Volunteer Management:** Approve/reject volunteer applications, assign volunteers to specific senior residents, and track duty hours.
- **Task Management:** Create, prioritize, and allocate tasks (newspaper reading, garden walks, meal assistance, chess).
- **Resident Management:** Admit new elderly residents with room allocations, medical conditions, and emergency contacts.
- **Emergency Monitoring Panel:** Real-time sirens and active SOS alert monitoring with staff dispatch and audit trails.
- **Payment & Accounts:** Track boarding and medical fees, monitor pending dues, and view official invoices.

### 3. 👵 Elderly Resident Dashboard (`/resident/dashboard`)
- **Senior-Friendly Accessible UI:**
  - Giant touch targets (60-80px buttons), bold high-contrast fonts, minimal navigation clutter.
- **🤖 SAATHI Multilingual Voice AI Assistant:**
  - Native language support: **Kannada (ಕನ್ನಡ)**, **Tulu (ತುಳು)**, **Hindi (हिन्दी)**, and English.
  - Interactive speech listening (Web Speech Recognition) and warm audio playback (Speech Synthesis).
  - Handles requests for drinking water, calling family, next doctor appointments, meal menus, medications, and general companionship.
- **🚨 Big Red Emergency SOS Button:**
  - 1-click immediate emergency broadcast with categories: Medical emergency, Fall/injury, Feeling unwell, and Immediate assistance.
  - Broadcasts audible sirens to nursing desks and triggers alerts across Admin and Family dashboards.
  - Non-emergency button for everyday attendant requests (water, walking support).
- **Daily Routine & Medications:**
  - Visual checklist for daily routines, Ayurvedic nutritious meal plans, and medication dosage tracker.

### 4. 👨‍👩‍👧 Relative & Family Dashboard (`/relative/dashboard`)
- **Peace of Mind for Distant Loved Ones:**
  - View linked parent profile, room number, assigned caretaker, and primary doctor.
  - **Interactive Clinical Charts (Recharts):** 7-day trends for Blood Pressure (Systolic/Diastolic), Resting Heart Rate, Blood Sugar, and SpO2 levels.
  - **Instant WebRTC Video Calling:** 1-touch connection with parents.
  - **Campus Visit Booking:** Select date, time slot, and visitor count with admin approval status.
  - **Fee Payments:** View monthly invoices and pay online with instant receipts.
  - **Emergency Notifications:** Immediate push alerts if a parent triggers SOS.

### 5. 🩺 Doctor & Healthcare Dashboard (`/doctor/dashboard`)
- **Geriatric Clinical Rounds:**
  - View assigned residents roster, chronic medical conditions, and drug allergies.
  - Record live clinical vitals (BP, pulse, SpO2, blood sugar, temperature, weight).
  - Add clinical consultation notes, prescriptions, and follow-up review dates.
  - Telemedicine video consultations with residents and families.

---

## 🎛️ Demo Role Switcher

For quick testing and evaluation, a **floating Persona Switcher** widget is available at the bottom-right of every page. You can switch between all 5 roles with a single click, or test the live SOS siren broadcast.

| Role | Demo Account | Sample Credentials |
|---|---|---|
| **Elderly Resident** | Ramachandra Rao (Room 104) | 1-Click Persona Switcher / `ramachandra@eldercare.org` |
| **Volunteer** | Sneha Hegde | `sneha.hegde@example.com` / `Volunteer@123` |
| **Administrator** | Chief Administrator | `admin@eldercareconnect.org` / `Admin@Care2026#` |
| **Relative / Family** | Vikram Rao (Son) | `vikram.rao@example.com` / `Family@123` |
| **Doctor** | Dr. Arvind Shenoy | `dr.shenoy@eldercareconnect.org` / `Doctor@123` |

---

## 🚀 Running the Project

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Vite Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🛠️ Technology Stack
- **Frontend Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4, Custom Accessibility CSS
- **Routing:** React Router DOM v7
- **Icons:** Lucide React
- **Data Visualization:** Recharts
- **Audio & Voice:** Web Audio API (Siren & Chimes), Web Speech Recognition, Web SpeechSynthesis
- **Video Calling:** WebRTC `getUserMedia` with simulated remote stream fallback
