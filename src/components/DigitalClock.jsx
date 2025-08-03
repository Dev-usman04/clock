import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(time);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 to-indigo-900">
      <div className="relative">
        <div className="flex space-x-4 p-8 bg-black/50 rounded-2xl shadow-2xl border border-purple-500/30">
          {[
            { label: 'Hours', value: hours },
            { label: 'Minutes', value: minutes },
            { label: 'Seconds', value: seconds },
          ].map((timeUnit, index) => (
            <div key={index} className="relative flex flex-col items-center">
              <div className="text-lg font-mono text-purple-300 mb-2 animate-[neonGlow_1.5s_ease-in-out_infinite]">
                {timeUnit.label}
              </div>
              <div className="relative">
                <div className="text-6xl font-mono text-purple-400 animate-pulse transition-all duration-1000 ease-in-out transform hover:scale-110">
                  {timeUnit.value}
                </div>
                <div className="absolute inset-0 bg-purple-500/20 blur-md rounded-lg animate-[neonGlow_1.5s_ease-in-out_infinite]"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-75 blur rounded-2xl animate-[spin_6s_linear_infinite]"></div>
      </div>
    </div>
  );
};

export default DigitalClock;