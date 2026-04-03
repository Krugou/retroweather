import React from 'react';

interface TickerProps {
  messages: string[];
}

const Ticker: React.FC<TickerProps> = ({ messages }) => {
  return (
    <footer className="relative border-t md:border-t-[0.2em] border-black flex h-[clamp(3rem,18vw,5rem)] md:h-[16.66666%] items-center max-w-full overflow-hidden w-full shrink-0">
      <div className="bg-[var(--color-twc-blue)] flex h-full items-center overflow-hidden w-full shadow-[inset_0_1px_0_white] md:shadow-[inset_0_2px_0_white] shadow-[inset_0_-2px_0_white]">
        <div className="whitespace-nowrap flex animate-[ticker_20s_linear_infinite] uppercase text-xl font-bold font-mono px-4">
          {messages.map((msg, idx) => (
            <span key={idx} className="mr-[50vw]">
              {msg}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </footer>
  );
};

export default Ticker;
