# Attendance OS v2.0

A premium dark-themed College Attendance Management System built with React + Vite + TailwindCSS + Recharts.

## 🚀 Setup

### Requirements
- Node.js v18+

### Steps

```bash
cd attendance-app
npm install
npm run dev
```

Open → http://localhost:5173

## 🔐 Login
- **Email:** teacher@college.com
- **Password:** 123456

## 📁 Structure

```
src/
├── components/     Navbar, TabBar, Footer, Toast
├── data/           index.js  (all static data)
├── hooks/          useToast.js
├── pages/          Login, MarkAttendance, ViewAttendance,
│                   ClassData, Insights, Chatbot
├── App.jsx
├── index.css
└── main.jsx
```

## ✨ Features
- **Mark Attendance** — Roll fetch, duplicate prevention, live today stats
- **View Attendance** — Per-student subject breakdown with progress bars
- **Class Data** — Recharts bar charts + subject progress bars
- **Insights** — KPI cards, at-risk analysis, action items
- **AI Assistant** — Claude API powered chatbot with smart offline fallback

## 🏗 Build
```bash
npm run build
```

---
Project Team: Harsh Bhosale · Rohit Karkande · Prathamesh Magare · Siddhesh Gate
