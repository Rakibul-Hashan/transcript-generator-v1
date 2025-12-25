# 📝 Madrasa Academic Transcript Manager (মাদ্রাসা একাডেমিক ট্রান্সক্রিপ্ট ম্যানেজার)

A comprehensive, web-based solution designed to automate the generation, calculation, and printing of academic result cards (transcripts) for Madrasa students. Built with **React**, **TypeScript**, and **Tailwind CSS**.
![Project Preview](image.png)
![Project Status](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Key Features

### 📊 Automated Calculations & Grading
- **Smart Totals:** Automatically calculates vertical totals (Learning/Written) for 4 distinct exam terms:
  - 1st Monthly (১ম প্রস্তুতিমূলক)
  - Half-Yearly (অর্ধ-বার্ষিক)
  - Annual Prep (বার্ষিক প্রস্তুতিমূলক)
  - Annual (বার্ষিক)
- **Grading Logic:** Auto-calculates **Grade Point (GP)**, **Letter Grade**, and **GPA** based on total marks.
- **Fail Detection:** Automatically detects failing subjects and marks the final result as "Disqualified" (অনুতীর্ণ).

### 🖨️ Print-Ready Design
- **A4 Optimization:** CSS specifically tuned for exact A4 printing without browser headers/footers.
- **Orientation Support:** seamless switching between **Portrait** and **Landscape** modes.
- **Smart Layout:** Dynamic row heights ensure content fits perfectly on a single page.

### 💾 Data Management & Persistence
- **Local Storage System:** No database required. All data is saved locally in the browser.
- **Auto-Save:** Optional auto-save feature prevents data loss during entry.
- **Template System:** Create and save reusable class templates (e.g., "Class 9 General") with pre-set subjects and exam titles.

### 🛠️ Customization
- **Dynamic Subjects:** Add, remove, or rename subjects on the fly.
- **Bengali Typography:** Uses *Noto Serif Bengali* for professional, formal typography.
- **Institutional Branding:** Customizable institution name and document titles.

---

## 🚀 Tech Stack

- **Framework:** [React.js](https://reactjs.org/) (Vite)
- **Language:** [TypeScript](https://www.typescriptlang.org/) for type safety.
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) for responsive and utility-first design.
- **Icons:** Heroicons.

---

## 📂 Project Structure

```bash
src/
├── components/
│   ├── StudentForm.tsx       # Input form for student details & marks
│   └── TranscriptLayout.tsx  # The printable A4 output component
├── utils/
│   └── calculations.ts       # Logic for GPA, Totals, and Bengali number conversion
├── types/
│   └── index.ts              # TypeScript interfaces (StudentInfo, SubjectMarks)
├── constants/
│   └── index.ts              # Grading rules and default settings
├── App.tsx                   # Main application controller
└── index.css                 # Global styles and @media print settings