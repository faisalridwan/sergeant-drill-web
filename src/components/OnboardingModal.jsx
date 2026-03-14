import React, { useState } from 'react';
import { ShieldAlert, Crosshair, Activity, Ruler, Weight, User, AlertCircle, KeyRound } from 'lucide-react';

const OnboardingModal = ({ onSubmitData }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  const [formData, setFormData] = useState({
    name: '',
    weight: '',
    height: '',
    goal: 'Fat Loss',
    level: '1',
    limitations: '',
    apiKey: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateBMI = (w, h) => {
    if (!w || !h) return 0;
    const heightInMeters = h / 100;
    return (w / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isFormValid = formData.name && formData.weight && formData.height;
    
    if (isFormValid) {
      onSubmitData({
        ...formData,
        bmi: calculateBMI(formData.weight, formData.height),
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        level: parseInt(formData.level)
      });
      setIsOpen(false);
    } else {
      alert("Mohon lengkapi profil kesehatan Anda untuk memvalidasi identitas.");
    }
  };

  const handleDemoSubmit = () => {
    const isFormValid = formData.name && formData.weight && formData.height;
    if (isFormValid) {
      onSubmitData({
        ...formData,
        bmi: calculateBMI(formData.weight, formData.height),
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        level: parseInt(formData.level),
        apiKey: '' // Demo
      });
      setIsOpen(false);
    } else {
      alert("Mohon lengkapi seluruh formulir sebelum memulai sesi analisis.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-chrome-bg/95 backdrop-blur-sm px-4 py-8 overflow-y-auto">
      <div className="bg-chrome-card border border-chrome-border shadow-chrome-lg rounded-[2rem] p-8 md:p-10 max-w-lg w-full relative my-auto">
        <div className="flex flex-col items-center mb-10 relative z-10">
          <div className="w-20 h-20 bg-chrome-accent/10 border border-chrome-accent/20 text-chrome-accent shadow-inner flex flex-col items-center justify-center rounded-2xl mb-6">
            <Activity size={40} />
          </div>
          <h2 className="text-3xl font-black text-chrome-text tracking-tight text-center">Antigravity AI</h2>
          <p className="text-chrome-gray text-sm mt-3 text-center font-medium">
            Sistem Optimasi Kesehatan & Performa
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Identitas Pengguna</label>
              <div className="relative">
                <User className="absolute inset-y-0 left-5 my-auto h-5 w-5 text-chrome-gray" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nama Lengkap"
                  className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-base md:text-lg focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl transition-all font-medium"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Berat (KG)</label>
                <div className="relative">
                  <Weight className="absolute inset-y-0 left-5 my-auto h-5 w-5 text-chrome-gray" />
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="70"
                    className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-base md:text-lg focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl transition-all font-medium"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Tinggi (CM)</label>
                <div className="relative">
                  <Ruler className="absolute inset-y-0 left-5 my-auto h-5 w-5 text-chrome-gray" />
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    placeholder="175"
                    className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-base md:text-lg focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl transition-all font-medium"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Sasaran</label>
                <div className="relative">
                  <Crosshair className="absolute inset-y-0 left-5 my-auto h-5 w-5 text-chrome-gray" />
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-sm md:text-base focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl appearance-none cursor-pointer font-medium"
                  >
                    <option value="Fat Loss">Reduksi Lemak</option>
                    <option value="Muscle Gain">Hipertrofi Otot</option>
                    <option value="Endurance">Stamina Cardiovaskular</option>
                    <option value="Strength">Kekuatan Fisik</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Kapasitas</label>
                <div className="relative">
                  <Activity className="absolute inset-y-0 left-5 my-auto h-5 w-5 text-chrome-gray" />
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-sm md:text-base focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl appearance-none cursor-pointer font-medium"
                  >
                    <option value="1">Level 1 - Pemula</option>
                    <option value="2">Level 2 - Aktif</option>
                    <option value="3">Level 3 - Spesialis</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Keterangan Medis (Opsional)</label>
              <div className="relative">
                <AlertCircle className="absolute top-5 left-5 h-5 w-5 text-chrome-gray" />
                <textarea
                  name="limitations"
                  value={formData.limitations}
                  onChange={handleChange}
                  placeholder="Deskripsikan jika terdapat batasan fisik atau riwayat medis..."
                  className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-base focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl min-h-[120px] font-medium"
                />
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-xs uppercase font-bold tracking-widest text-chrome-gray mb-3 ml-1">Koneksi API (Opsional)</label>
              <div className="relative">
                <KeyRound className="absolute inset-y-0 left-5 my-auto h-5 w-5 text-chrome-gray" />
                <input
                  type="password"
                  name="apiKey"
                  value={formData.apiKey}
                  onChange={handleChange}
                  placeholder="Input Gemini API Key"
                  className="w-full bg-chrome-bg border border-chrome-border text-chrome-text text-base md:text-lg focus:outline-none focus:border-chrome-accent block pl-14 p-4 rounded-2xl font-medium"
                />
              </div>
            </div>

          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <button
              type="button"
              onClick={handleDemoSubmit}
              className="flex-1 py-5 px-6 bg-chrome-bg border border-chrome-border text-chrome-gray text-xs md:text-sm font-bold transition-all uppercase tracking-[2px] rounded-2xl hover:bg-chrome-border/50"
            >
              Mode Simulasi<br/><span className="text-[10px] font-normal lowercase">(Limit 10 Interaksi)</span>
            </button>
            <button
              type="submit"
              disabled={!formData.apiKey.trim()}
              className="flex-1 py-5 px-6 bg-chrome-accent text-white text-xs md:text-sm font-bold transition-all uppercase tracking-[2px] rounded-2xl shadow-chrome-accent hover:bg-chrome-accent/90 disabled:opacity-30 disabled:shadow-none"
            >
              Aktivasi Sistem<br/><span className="text-[10px] opacity-80 font-normal lowercase">(Kapasitas Penuh)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingModal;
