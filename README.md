# 🛡️ PashuMitra — AI-Powered Livestock Bio-Defense Network

### Smart India Hackathon 2026
> **An Offline-First, AI-Driven Livestock Disease Surveillance, Triage & Outbreak Containment Platform for Indian Farmers & Veterinarians**

---

## 🌐 Live Demo
- **Vercel App:** [https://pashumitra.vercel.app](https://pashumitra.vercel.app) *(Auto-deployed from `main`)*
- **GitHub Repository:** [https://github.com/Adityarade/PashuMitra](https://github.com/Adityarade/PashuMitra)

---

## 🌟 Key Features

- **🧠 AI Disease Triage & Detection:** Upload or capture livestock symptom photos for instant AI-assisted disease identification (FMD, LSD, HS) with confidence scoring and automated vet dispatch.
- **🗺️ Real-Time Bio-Surveillance Radar:** Interactive district & village cluster map with live quarantine perimeters, suspected flags, and immunity coverage metrics.
- **🚨 Contagion SOS Cascade:** One-tap emergency SOS that establishes a 500m–1000m digital quarantine perimeter, alerts nearby vets, and triggers mass IVR & SMS advisories.
- **🐄 Digital Animal Records (INAPH Linked):** Complete herd health profiles, vaccination schedules, treatment timelines, vitals tracking, and drug lockdown countdowns.
- **🌐 Multilingual Support (EN / HI / MR):** Full UI translation in English, Hindi (हिन्दी), and Marathi (मराठी) plus automated IVR voice advisories.
- **☁️ Offline-First & Edge Sync:** Works in zero-connectivity rural zones with local caching and automatic sync when 2G/4G returns.
- **👤 Customizable Profile & Photo Upload:** Client-side profile editor with custom photo upload and preset avatars persisted locally.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, React Router
- **Backend:** Node.js, Express, REST API (`/api/incidents`, `/api/animals`, `/api/advisories`, `/api/sos`, `/api/ivr/broadcast`)
- **Deployment:** Vercel (Frontend) + Node/Express API

---

## 🚀 Local Setup

### 1. Frontend
```bash
npm install
npm run dev
```
Runs on `http://localhost:5173`

### 2. Backend
```bash
cd backend
npm install
node server.js
```
Runs on `http://localhost:5000`
