import { useState, useEffect } from 'react';

export const useStreak = () => {
  const [streakData, setStreakData] = useState({
    streakCount: 0,
    missedDays: 0,
    statusType: 'STREAK',
    lastWorkoutDate: null
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem('sergeant_drill_streak');
      if (data) {
        const parsedData = JSON.parse(data);
        const lastDate = new Date(parsedData.lastWorkoutDate);
        const today = new Date();
        
        const diffTime = Math.abs(today.setHours(0,0,0,0) - lastDate.setHours(0,0,0,0));
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        let newStatus = parsedData.statusType;
        let newMissed = parsedData.missedDays;
        let newStreak = parsedData.streakCount;

        if (diffDays > 1) {
          newStatus = 'MISSED';
          newMissed += (diffDays - 1);
          newStreak = 0; 
        }

        setStreakData({
          streakCount: newStreak,
          missedDays: newMissed,
          statusType: newStatus,
          lastWorkoutDate: parsedData.lastWorkoutDate
        });
      }
    }
  }, []);

  const finishWorkout = () => {
    setStreakData(prev => {
      const newData = {
        streakCount: prev.statusType === 'MISSED' ? 1 : prev.streakCount + 1,
        missedDays: prev.missedDays,
        statusType: 'STREAK',
        lastWorkoutDate: new Date().toISOString()
      };
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('sergeant_drill_streak', JSON.stringify(newData));
      }
      return newData;
    });
  };

  return { streakData, finishWorkout };
};
