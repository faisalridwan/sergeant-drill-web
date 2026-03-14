import { useState, useEffect } from 'react';

const CHAT_LIMIT = 5;

export const useChatLimit = (hasCustomApiKey) => {
  const [chatCount, setChatCount] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('sergeant_drill_chats');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.date !== new Date().toDateString()) {
          localStorage.setItem('sergeant_drill_chats', JSON.stringify({ count: 0, date: new Date().toDateString() }));
          setChatCount(0);
        } else {
          setChatCount(parsed.count);
        }
      }
    }
  }, []);

  const incrementChatCount = () => {
    if (hasCustomApiKey) return;
    
    setChatCount(prev => {
      const next = prev + 1;
      if (typeof window !== 'undefined') {
        localStorage.setItem('sergeant_drill_chats', JSON.stringify({ count: next, date: new Date().toDateString() }));
      }
      return next;
    });
  };

  const isLimitReached = !hasCustomApiKey && chatCount >= CHAT_LIMIT;

  return { chatCount, isLimitReached, incrementChatCount, CHAT_LIMIT };
};
