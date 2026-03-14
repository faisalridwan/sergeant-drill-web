'use client';

import React, { useState, useEffect } from 'react';
import OnboardingModal from '@/components/OnboardingModal';
import Sidebar from '@/components/Sidebar';
import ChatBox from '@/components/ChatBox';
import { useStreak } from '@/hooks/useStreak';
import { useChatLimit } from '@/hooks/useChatLimit';
import { initializeGemini, generateDrillResponse } from '@/utils/aiClient';

export default function Home() {
  const [apiKey, setApiKey] = useState('');
  const [hasCustomKey, setHasCustomKey] = useState(false);
  const [model, setModel] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [projections, setProjections] = useState(null);

  const [profile, setProfile] = useState({
    name: '',
    weight: 0,
    height: 0,
    bmi: 0,
    goal: 'Fat Loss',
    level: 1,
    limitations: ''
  });

  const { streakData, finishWorkout } = useStreak();
  const { isLimitReached, incrementChatCount, CHAT_LIMIT, chatCount } = useChatLimit(hasCustomKey);


  const handleOnboardingSubmit = (data) => {
    setProfile({
      name: data.name,
      weight: data.weight,
      height: data.height,
      bmi: data.bmi,
      goal: data.goal,
      level: data.level,
      limitations: data.limitations
    });

    if (data.apiKey) {
      setApiKey(data.apiKey);
      setHasCustomKey(true);
    } else {
      // Demo logic
      const defaultKey = process.env.NEXT_PUBLIC_PRIVATE_API_KEY;
      if (defaultKey) {
        setApiKey(defaultKey);
        setHasCustomKey(false);
      }
    }
  };

  useEffect(() => {
    if (apiKey) {
      const initModel = initializeGemini();
      if (initModel) {
        setModel(initModel);
        setMessages([
          { role: 'model', text: 'Sistem Terhubung. Mulai evaluasi biometrik Human.', data: null }
        ]);
      }
    }
  }, [apiKey, profile.bmi, streakData.statusType]);

  // Audio trigger removed per user request

  const handleSendMessage = async (text) => {
    if (isLimitReached) {
      alert("Kapasitas interaksi harian telah mencapai limit. Silakan upgrade sesi Anda.");
      return;
    }

    const newUserMsg = { role: 'user', text };
    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);
    
    if (!hasCustomKey) incrementChatCount();

    try {
      const contextPayload = {
        Human_Profile: { name: profile.name, bmi: profile.bmi, goal: profile.goal },
        Performance_Level: profile.level,
        Consistency_Status: streakData,
        Health_Constraints: profile.limitations || "NONE"
      };

      const prompt = `Data Input: ${JSON.stringify(contextPayload)}. Human Message: "${text}"`;
      
      const aiJsonResponse = await generateDrillResponse(prompt);
      
      const newModelMsg = { 
        role: 'model', 
        text: 'Data Diterima.', 
        data: aiJsonResponse 
      };
      
      setMessages(prev => [...prev, newModelMsg]);
      
      setProjections(aiJsonResponse.projections);

    } catch (error) {
       console.error(error);
       setMessages(prev => [...prev, { 
         role: 'model', 
         text: "Terjadi gangguan pada jalur komunikasi data. Mohon tetap pada rencana latihan Anda." 
       }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getAppStyle = () => {
    return `min-h-screen font-sans flex flex-col md:flex-row transition-all duration-700 overflow-hidden bg-chrome-bg`;
  };

  return (
    <div className={getAppStyle()}>
      {!model && <OnboardingModal onSubmitData={handleOnboardingSubmit} />}

      {model && (
        <>
          <Sidebar 
            profile={profile}
            streakData={streakData}
            onFinishWorkout={finishWorkout}
            projections={projections}
          />
          <div className="flex-1 flex flex-col relative w-full h-screen bg-chrome-bg md:p-8 pb-0">
             {!hasCustomKey && (
              <div className="bg-chrome-accent text-white text-[10px] uppercase font-bold text-center py-2 tracking-[3px] shrink-0 absolute top-0 left-0 right-0 z-50 shadow-chrome-accent">
                System Interaction: Limited Capacity ({CHAT_LIMIT - chatCount} Remaining)
              </div>
            )}
            <div className={`flex-1 h-full flex flex-col ${!hasCustomKey ? 'mt-8' : ''}`}>
               <ChatBox 
                 messages={messages} 
                 isLoading={isLoading} 
                 onSendMessage={handleSendMessage} 
               />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
