import { ShieldAlert, Crosshair, Dumbbell, Activity, Flame, Medal, CheckCircle } from 'lucide-react';

const Sidebar = ({ profile, streakData, onFinishWorkout, projections }) => {
  return (
    <div className="w-full md:w-[350px] bg-chrome-bg md:h-full flex flex-col pt-4 md:pt-10 pb-4 md:pb-6 px-6 shrink-0 md:shrink overflow-y-auto border-r border-chrome-border">
      <div className="flex items-center gap-4 mb-6 md:mb-10 justify-center md:justify-start">
        <div className="bg-chrome-card border border-chrome-border shadow-chrome p-3 rounded-2xl flex items-center justify-center text-chrome-accent">
          <Activity className="w-8 h-8 md:w-10 md:h-10" />
        </div>
        <div>
            <h2 className="text-[10px] font-black tracking-[4px] text-chrome-accent uppercase leading-tight">
              Qreatip Body AI
            </h2>
            <div className="text-[8px] text-chrome-text-dim font-bold tracking-[2px] mt-1">
              DATA ANALYTICS STABLE
            </div>
        </div>
      </div>

      <div className="flex md:flex-col gap-6 overflow-x-auto md:overflow-visible hide-scrollbar pb-4 md:pb-0 font-sans">
        
        {/* Profile Card */}
        <div className="bg-chrome-card border border-chrome-border shadow-chrome-md rounded-3xl p-5 md:p-6 shrink-0 min-w-[260px] md:min-w-0">
          <div className="flex justify-between items-center mb-5 pb-3 border-b border-chrome-border">
            <span className="text-sm font-bold text-chrome-gray uppercase tracking-wider">Human Profile</span>
            <span className="text-lg font-black text-chrome-text">{profile.name}</span>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-chrome-gray flex items-center gap-2"><Crosshair size={16}/> Target</span>
              <span className="text-chrome-accent font-bold px-3 py-1 rounded-full bg-chrome-accent/10">{profile.goal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-chrome-gray flex items-center gap-2"><Activity size={16}/> BMI</span>
              <span className={`px-3 py-1 rounded-full font-bold ${profile.bmi > 25 ? 'text-chrome-accent bg-chrome-accent/10' : 'text-chrome-success bg-chrome-success/10'}`}>{profile.bmi}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-chrome-gray flex items-center gap-2"><Medal size={16}/> Status</span>
              <span className="text-chrome-text font-bold">Tier {profile.level}</span>
            </div>
          </div>
        </div>

        {/* Persistence & Activity */}
        <div className="bg-chrome-card border border-chrome-border shadow-chrome-md rounded-3xl p-5 md:p-6 shrink-0 min-w-[240px] md:min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold text-chrome-gray uppercase tracking-wider flex items-center gap-2"><Dumbbell size={16}/> Activity</span>
              <span className={`text-xs px-3 py-1 rounded-full font-bold ${streakData.statusType === 'MISSED' ? 'text-chrome-accent bg-chrome-accent/10' : 'text-chrome-success bg-chrome-success/10'}`}>
                {streakData.statusType}
              </span>
            </div>
            
            <div className="flex flex-col items-center justify-center bg-chrome-bg rounded-2xl p-6 mb-4">
              <span className="text-5xl font-black text-chrome-text mb-1">{streakData.streakCount}</span>
              <span className="text-xs text-chrome-gray uppercase font-bold">Day Streak</span>
            </div>
            <div className="text-xs text-chrome-gray uppercase text-center font-bold">
              Missed: <span className="text-chrome-accent">{streakData.missedDays}</span> days total
            </div>
          </div>
          
          <button 
            onClick={onFinishWorkout}
            className="mt-6 w-full py-4 bg-chrome-accent hover:bg-chrome-accent/90 text-white text-sm font-black uppercase transition-all rounded-2xl flex items-center justify-center gap-3 shadow-chrome-accent"
          >
            <CheckCircle size={18} /> Complete Session
          </button>
        </div>

        {/* AI Analytics */}
        {projections && (
          <div className="bg-chrome-card border border-chrome-border shadow-chrome-md rounded-3xl p-5 shrink-0 min-w-[220px] md:min-w-0">
             <h3 className="text-xs uppercase text-chrome-gray flex items-center gap-2 mb-4 font-bold"><Flame size={14} className="text-chrome-accent"/> Intelligent Scan</h3>
             <div className="space-y-3">
               <div className="flex justify-between text-sm bg-chrome-bg p-3 rounded-xl items-center">
                 <span className="text-chrome-gray font-bold">Est. Burn</span>
                 <span className="text-chrome-accent font-black">{projections.est_calories || 'N/A'}</span>
               </div>
               <div className="flex justify-between text-sm bg-chrome-bg p-3 rounded-xl items-center">
                 <span className="text-chrome-gray font-bold">Fatigue Index</span>
                 <span className="text-chrome-text font-black">{projections.muscle_fatigue_index || 'N/A'}</span>
               </div>
             </div>
          </div>
        )}

      </div>
      
      <div className="mt-auto pt-6 hidden md:block text-[10px] text-chrome-gray font-sans text-center uppercase tracking-widest leading-loose font-bold">
        Secure Human Interface<br/>
        Antigravity Performance Systems
      </div>
    </div>
  );
};

export default Sidebar;
