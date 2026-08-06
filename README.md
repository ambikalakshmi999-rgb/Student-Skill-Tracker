# Student Skill Tracker 🎓🚀

A modern, production-ready, glassmorphic portfolio and skill management web application with **Firebase Authentication & Verification** built for students to manage technical competencies, catalog software projects, record verified certifications, track internships, and monitor personal learning progress.

![Student Skill Tracker](https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200)

## ✨ Features

- 🔐 **Firebase Email & Password Authentication**:
  - Registration with automatic Email Verification dispatch.
  - Sign-in with password reset support (`sendPasswordResetEmail`).
  - Real-time unverified email notification banner with resend capability.
  - Guest Explorer mode for instant demo access.
- 🎨 **Modern Glassmorphism UI**: Beautiful frosted panels, ambient background mesh glows, smooth micro-animations (Framer Motion).
- 🌓 **Light & Dark Mode**: Seamless theme switching with persistent user preference.
- 📱 **Fully Responsive**: Optimized for mobile drawers, tablet screens, and desktop viewports.
- 📊 **Rich Analytics Dashboard**: Dynamic visual charts using Recharts:
  - Skill Breakdown by Category (Bar Chart)
  - Technology Stack Usage (Donut Chart)
  - Monthly Learning Activity & Commits (Area Chart)
  - Learning Streak & Competency Score Counter
- ⚡ **Complete CRUD Modules**:
  - **Skills Module**: Filter by category, progress slider (0-100%), proficiency levels (Beginner to Expert), search & sort.
  - **Projects Module**: Status trackers (Completed, In Progress, Planned), GitHub & Live Demo links, tech stack badges.
  - **Certifications Vault**: AWS, Meta, Google, CNCF credentials with ID tracking and direct verification links.
  - **Internship Tracker**: Work duration timeline, company position, skills applied, and completion certificates.
  - **Achievements Gallery**: Visual awards wall with image upload preview and milestone descriptions.
  - **Student Profile**: Editable bio, university, branch, year of study, contact links, and resume upload.
- 🔍 **Global Quick Search (`Ctrl + K`)**: Instant search dialog across all portfolio records.
- 💾 **Data Persistence & Portability**: LocalStorage automatic sync with JSON Export & Import backup features.

---

## 🛠️ Tech Stack

- **Authentication & Backend**: Firebase Web SDK v11 (Auth, Analytics)
- **Frontend Core**: React 18 & Vite
- **Styling**: Tailwind CSS & Glassmorphism Utilities
- **Routing**: React Router v6
- **State Management**: React Context API & Custom LocalStorage Hooks
- **Analytics & Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) installed on your system.

### Local Installation

1. **Clone or extract the repository**:
   ```bash
   cd "Student Skill tracker"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

---

## 📦 Production Build

To test and compile the optimized production bundle:

```bash
npm run build
```

The compiled output will be generated in the `dist/` directory.

---

## 📄 License

MIT License. Designed with excellence for student software engineers worldwide.
