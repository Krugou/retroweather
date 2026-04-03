import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-[clamp(3rem,18vw,5rem)] md:h-full grid items-end">
      <div className="header-gradient flex gap-3.5 md:gap-[2.5vw] h-2/3 items-center justify-between px-6 md:px-12 relative w-full border-b-[0.2em] border-black">
        <div className="flex-shrink-0 h-full relative aspect-[4/3] flex items-center justify-center bg-white px-2 rounded-sm border-2 border-black -translate-y-2 shadow-[0.2em_0.2em_0_black]">
          <img className="absolute drop-shadow-[0.2em_0.2em_0_black] rtl:drop-shadow-[-0.2em_0.2em_0_black] h-full scale-110 w-full z-10" src={`${import.meta.env.BASE_URL}assets/images/the-weather-channel.png`} alt="The Weather Channel" />
        </div>
        <h1 className="flex-1 leading-[1.25em] text-[var(--color-twc-yellow)] text-xl md:text-3xl font-bold uppercase drop-shadow-[0.1em_0.1em_black]">
          Regional Forecast
        </h1>
        <div className="font-medium flex flex-col me-3 md:me-[1vw] text-right uppercase drop-shadow-[0.1em_0.1em_black] text-sm md:text-base">
          <div>{format(time, 'h:mm:ss a')}</div>
          <div>{format(time, 'EEE MMM d')}</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
