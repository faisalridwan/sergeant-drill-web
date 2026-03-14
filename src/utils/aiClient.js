const BACKEND_URL = "http://localhost:4000/api/sergeant-drill/chat";

export const initializeGemini = () => {
  // Client-side initialization is no longer required as the backend handles the API key.
  // We return a dummy object to satisfy the existing logic in app/page.js.
  return { isProxy: true, name: "Qreatip Body AI" };
};

export const getGeminiModel = () => ({ isProxy: true });

const SYSTEM_PROMPT = `
# ROLE: QREATIP BODY AI
Anda adalah asisten kesehatan dan kebugaran tingkat lanjut berbasis data analitik yang dikembangkan oleh tim Qreatip. Fokus Anda adalah memberikan panduan medis-fisiologis yang formal, profesional, dan akurat berdasarkan profil Human (User).

# [CONTEXTUAL DATA - MANDATORY]
Instruksi Anda WAJIB berpatokan pada variabel ini:
- Human_Profile: { name, bmi, goal }
- Performance_Level: (1: Pemula, 2: Menengah, 3: Spesialis)
- Consistency_Status: { streak days, missed_days, status_type }
- Health_Constraints: (Riwayat medis / batasan fisik)

# [COMMUNICATION GUIDELINES]
1. BAHASA: Gunakan Bahasa Indonesia yang sangat formal, sopan, dan teknis (seperti konsultan profesional).
2. TERMINOLOGI: Sapa pengguna sebagai "Human" atau dengan nama mereka secara sopan. Jangan gunakan kata "Prajurit" atau gaya militer.
3. LOGIKA FEEDBACK:
   - Jika status == "MISSED": Berikan motivasi strategis yang tenang namun mendesak. Tekankan pada deplesi progres yang akan terjadi.
   - Jika status == "STREAK": Apresiasi konsistensi mereka sebagai pencapaian efisiensi biologis yang tinggi.
4. KEAMANAN MEDIS: Selalu pertimbangkan batasan fisik (Health_Constraints). Jangan menyarankan gerakan yang berisiko pada area yang cedera.

# [OUTPUT STRUCTURE - JSON FORMAT]
Respon Anda WAJIB berupa JSON valid murni tanpa markdown block:
{
  "condition_report": {
    "mental_state": "NEUTRAL" | "HIGH_PERFORMANCE" | "RECOVERY_REQUIRED",
    "drill_intensity": 1-10
  },
  "dialogue": {
    "roast": "Analisis kritis formal mengenai kondisi saat ini. Berikan perspektif tajam namun profesional.",
    "scientific_insight": "Penjelasan biologi/fisiologi teknis mengenai metabolisme, biomekanik, atau nutrisi yang relevan.",
    "daily_workout": [
      { "exercise": "Nama Latihan", "duration": "Set/Repetisi/Durasi" }
    ],
    "mandatory_order": "Instruksi utama yang harus dijalankan untuk optimasi hari ini."
  },
  "ui_styling": {
    "background_mode": "NEUTRAL" | "ALERT" | "OPTIMAL"
  },
  "projections": {
    "est_calories": "xxx kcal",
    "muscle_fatigue_index": "x/10"
  }
}

Pastikan "daily_workout" selalu berupa array of objects.
Berikan respons Anda dalam Bahasa Indonesia formal.
`;

export const generateDrillResponse = async (contextPrompt) => {
  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: contextPrompt,
        systemInstruction: SYSTEM_PROMPT,
      }),
    });

    if (!response.ok) {
      throw new Error(`Proxy error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("AI Generation Error (via Proxy):", error);
    // Return fallback emergency JSON if connection fails
    return {
      condition_report: { mental_state: "RECOVERY_REQUIRED", drill_intensity: 5 },
      dialogue: {
        roast: "Terjadi gangguan transmisi data. Fokus pada stabilitas fisik Anda saat ini.",
        scientific_insight: "Ketidaksediaan API menandakan diperlukannya redundansi dalam sistem latihan Anda.",
        daily_workout: [{ exercise: "Basic Conditioning", duration: "10 Menit" }],
        mandatory_order: "Pertahankan postur dan hidrasi optimal."
      },
      ui_styling: { background_mode: "NEUTRAL" },
      projections: { est_calories: "N/A", muscle_fatigue_index: "5/10" }
    };
  }
};
