import { useState, useRef, useEffect } from 'react';
import { Send, Crosshair, Zap, Activity, User, ShieldAlert } from 'lucide-react';

const ChatBox = ({ messages, isLoading, onSendMessage }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const renderWorkoutTable = (workoutArray) => {
    if (!workoutArray || !Array.isArray(workoutArray) || workoutArray.length === 0) return null;
    
    return (
      <div className="mt-6 rounded-2xl overflow-hidden border border-chrome-border bg-chrome-card shadow-chrome text-xs md:text-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-chrome-bg text-chrome-accent border-b border-chrome-border">
            <tr>
              <th className="py-4 px-5 font-black uppercase tracking-wider">Latihan <Activity size={12} className="inline ml-1"/></th>
              <th className="py-4 px-5 font-black uppercase tracking-wider border-l border-chrome-border">Durasi / Repetisi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-chrome-border">
            {workoutArray.map((row, idx) => (
              <tr key={idx} className="transition-colors hover:bg-chrome-bg/50">
                <td className="py-3 px-5 text-chrome-text font-bold">{row.exercise}</td>
                <td className="py-3 px-5 text-chrome-gray font-bold border-l border-chrome-border">{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full relative z-10 w-full font-sans bg-chrome-bg">
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8">

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[90%] md:max-w-[75%] rounded-3xl p-5 md:p-7 ${
                msg.role === 'user'
                  ? 'bg-chrome-accent text-white shadow-chrome-accent'
                  : 'bg-chrome-card text-chrome-text border border-chrome-border shadow-chrome-md'
              }`}
            >
              <div className={`text-[10px] md:text-xs uppercase tracking-widest mb-3 border-b pb-2 font-black flex items-center gap-2 ${
                msg.role === 'user' ? 'border-white/20 text-white/80' : 'border-chrome-border text-chrome-gray'
              }`}>
                {msg.role === 'user' ? <><User size={14}/> Human Input</> : <><Activity size={14} className="text-chrome-accent"/> Antigravity Intel</>}
              </div>
              
              {msg.role === 'user' ? (
                <div className="text-base md:text-lg font-medium leading-relaxed">{msg.text}</div>
              ) : (
                <div className="space-y-5 text-base md:text-lg">
                  {/* JSON Rendering Logic */}
                  {msg.data?.dialogue ? (
                    <>
                      <div className="text-chrome-text italic font-medium leading-relaxed">"{msg.data.dialogue.roast}"</div>
                      <div className="bg-chrome-bg p-4 text-sm md:text-base text-chrome-accent border border-chrome-border rounded-2xl flex gap-3 mt-4">
                        <Zap size={20} className="shrink-0 mt-1" />
                        <div>
                          <strong className="block uppercase text-xs md:text-sm mb-1 tracking-widest font-black text-chrome-gray">Analitis Medis:</strong>
                          {msg.data.dialogue.scientific_insight}
                        </div>
                      </div>
                      
                      {renderWorkoutTable(msg.data.dialogue.daily_workout)}

                      <div className="mt-6 bg-chrome-accent text-white p-5 text-sm md:text-base font-black uppercase text-center rounded-2xl shadow-chrome-accent tracking-widest border border-transparent">
                        INSTRUKSI: {msg.data.dialogue.mandatory_order}
                      </div>
                    </>
                  ) : (
                    // Fallback for parsing error or initial message
                    <div className="text-chrome-text font-medium leading-relaxed">{msg.text}</div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-chrome-card border border-chrome-border shadow-chrome-md rounded-3xl p-6 animate-pulse">
              <div className="flex space-x-3">
                <div className="w-3 h-3 bg-chrome-accent rounded-full"></div>
                <div className="w-3 h-3 bg-chrome-gray/40 rounded-full"></div>
                <div className="w-3 h-3 bg-chrome-accent rounded-full"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 md:p-8 bg-chrome-bg/80 backdrop-blur-md relative z-20 shrink-0 flex flex-col items-center border-t border-chrome-border">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center text-chrome-gray space-y-4 mb-8 bg-chrome-card px-8 py-8 rounded-3xl border border-chrome-border shadow-chrome-md w-full max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-chrome-accent/10 text-chrome-accent rounded-2xl flex items-center justify-center shadow-inner">
              <Activity size={32} />
            </div>
            <h3 className="text-xl md:text-2xl font-black text-chrome-text">Sistem Antigravity Siap</h3>
            <p className="tracking-wide text-xs md:text-sm text-center max-w-md">
              Silakan laporkan aktivitas fisik, pola makan, atau kondisi kesehatan Anda untuk analisis performa yang dipersonalisasi.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-4 w-full max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ketik laporan atau pertanyaan Anda di sini..."
            className="flex-1 bg-chrome-card border border-chrome-border shadow-chrome text-chrome-text rounded-2xl px-6 py-4 md:py-6 focus:outline-none focus:border-chrome-accent transition-all disabled:opacity-50 text-base md:text-lg font-medium"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-chrome-accent hover:bg-chrome-accent/90 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-sm md:text-base shadow-chrome-accent"
          >
            Kirim <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBox;
