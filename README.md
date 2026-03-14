# 🩺 Qreatip Body AI | Advanced Health & Performance Analytics

**Qreatip Body AI** adalah platform dashboard kesehatan masa depan yang menggabungkan kecerdasan buatan **Gemini 2.0 Flash** dengan desain **Minimalist Chrome Aesthetic**. Dashboard ini bukan sekadar pelacak kebugaran; ini adalah asisten fisiologis digital yang memberikan analisis teknis, rencana latihan adaptif, dan motivasi strategis dengan tingkat akurasi medis yang tinggi.

---

## 💎 Filosofi Desain: "Minimal Chrome Orange Accent"
Dashboard ini dirancang dengan estetika "Sleek Lab" — perpaduan antara materialitas kromium, tipografi teknis yang tajam, dan aksen **Vibrant Orange** yang melambangkan energi dan urgensi performa. Antarmuka yang bersih memastikan fokus penuh pada data kesehatan Anda (Human Data).

---

## 🛠️ Arsitektur Teknologi

### **Frontend Framework**
-   **Next.js 15 (App Router)**: Memberikan performa rendering yang sangat cepat dengan optimasi Server-Side (SSR) untuk data persistensi (Streak & Chat Limit).
-   **Tailwind CSS v4**: Menggunakan mesin desain terbaru untuk kustomisasi variabel tema yang mendalam dan efisiensi CSS yang maksimal.

### **Intelligence Engine**
-   **Gemini 2.0 Flash**: Model AI terbaru dari Google yang dioptimalkan untuk respons cepat ("Flash Connectivity") dengan kemampuan analisis konteks yang sangat luas.
-   **Structured JSON Output**: Seluruh respon AI diformat secara ketat dalam JSON untuk integrasi UI yang dinamis, mulai dari grafik kelelahan otot hingga rekomendasi nutrisi.

### **Backend Infrastructure**
-   **Express.js API Proxy**: Bertindak sebagai lapisan keamanan ("Security Shield") untuk menyembunyikan API Key dari sisi klien dan mengatur aliran data (`systemInstruction`) secara terpadu.

---

## ✨ Fitur Eksklusif

1.  **Analisis Fisiologis Formal**: AI menyapa Anda sebagai "Human" dan memberikan laporan kondisi dengan bahasa medis-fisiologis yang profesional.
2.  **Biometric Real-time Integration**: Menghitung BMI dan menyesuaikan intensitas latihan berdasarkan pola biometrik unik Anda.
3.  **Dynamic Projection System**: Estimasi deplesi kalori dan indeks kelelahan otot (`muscle_fatigue_index`) secara instan setelah setiap sesi.
4.  **Biological Consistency (Streak)**: Sistem pemantauan konsistensi yang mendeteksi "Missed Days" dan memberikan dorongan motivasi teknis untuk menjaga efisiensi biologis tetap di puncaknya.
5.  **Multi-Server Management (Express + Next.js)**: Integrasi mulus antara server backend dan frontend yang berjalan pada port yang berbeda untuk stabilitas transmisi data.

---

## 🚀 Panduan Instalasi & Eksekusi

### **1. Konfigurasi Environment**
Dapatkan API Key dari Google AI Studio dan buat folder `.env` di **direktori root**:
```env
GEMINI_API_KEY=AIzaSy... (Input Kunci Anda)
PORT=4000
```

### **2. Eksekusi Satu Perintah (Recommended)**
Kami telah menyediakan script optimasi untuk menjalankan seluruh ekosistem dalam satu terminal:
```bash
npm install
npm run dev:all
```
*   **Frontend**: `http://localhost:3000`
*   **Backend Proxy**: `http://localhost:4000`

### **3. Perawatan & Build**
Untuk melakukan optimasi produksi:
```bash
npm run build
npm run start
```

---

## 📁 Struktur Data Proyek
-   `src/app/page.js`: Jantung aplikasi, mengatur manajemen state biometri dan integrasi AI.
-   `src/components/Sidebar.jsx`: Modul persistensi data dan profil Human.
-   `src/utils/aiClient.js`: Protokol pengiriman data ke AI Proxy.
-   `index.js`: Gerbang backend (Proxy) yang menghubungkan Anda dengan Gemini AI.

---

**Developed with Precision by Qreatip Team**  
*"Optimizing Human Performance through Digital Intelligence"*
