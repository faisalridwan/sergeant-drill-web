# Antigravity AI | Health & Performance Analytics

Antigravity AI adalah dashboard kesehatan dan kebugaran tingkat lanjut yang menggunakan **Gemini 2.0 Flash** untuk memberikan panduan fisiologis formal berbasis data analitik. Mengusung tema **"Minimal Chrome Orange Accent"**, aplikasi ini dirancang untuk memberikan pengalaman premium, modern, dan sangat fungsional.

## 🚀 Tech Stack

-   **Frontend**: Next.js 15 (App Router)
-   **Styling**: Tailwind CSS v4
-   **Backend Proxy**: Express.js (Node.js)
-   **AI Engine**: Google Generative AI (Gemini 2.0 Flash)
-   **Icons**: Lucide React

## ✨ Fitur Utama

-   **Formal Health Consultant**: AI yang berkomunikasi secara profesional menggunakan terminologi kesehatan formal.
-   **Biometric Evaluation**: Analisis BMI, target kesehatan, dan batasan fisik secara real-time.
-   **Performance Tracking**: Sistem streak untuk memantau konsistensi latihan.
-   **Secure AI Proxy**: Kunci API dikelola di sisi server (Express) untuk keamanan maksimal.
-   **Minimalist UI**: Desain chrome sleek dengan aksen oranye dinamis.

## 🛠️ Instalasi & Cara Menjalankan

### 1. Prasyarat
Pastikan Anda memiliki Node.js terinstal. Buat file `.env` di folder root dengan isi:
```env
GEMINI_API_KEY=KUNCI_API_GEMINI_ANDA
PORT=4000
```

### 2. Cara Menjalankan (Single Command)
Untuk menjalankan Backend dan Frontend sekaligus dalam satu terminal:
```bash
npm install
npm run dev:all
```

Aplikasi akan tersedia di:
-   **Frontend**: `http://localhost:3000` (atau Port 3001 jika 3000 terpakai)
-   **Backend Proxy**: `http://localhost:4000`

### 3. Perintah Terpisah
Jika ingin menjalankan secara manual di terminal terpisah:
-   **Jalankan Backend**: `npm run server`
-   **Jalankan Frontend**: `npm run dev`

---

## 📁 Struktur Proyek
-   `/src/app`: Logika utama Next.js.
-   `/src/components`: UI Components (ChatBox, Sidebar, Onboarding).
-   `/src/hooks`: Custom React Hooks (Streak management, Chat limit).
-   `/src/utils`: AI Client communication.
-   `index.js`: Server Express untuk proxy API Gemini.

---
Dikembangkan oleh Antigravity Team.
