import React, { useState, useRef } from 'react';
import Header from './components/Header';
import WeatherPanel from './components/WeatherPanel';
import Ticker from './components/Ticker';
import { useWeather } from './hooks/useWeather';
import { Volume2, VolumeX } from 'lucide-react';

function App() {
  // Use coordinates for Helsinki
  const { currentWeather, loading, error } = useWeather(60.16, 24.93, 'Helsinki');
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const tickerMessages = [
    currentWeather 
      ? `Conditions at ${currentWeather.city}: ${currentWeather.temperature}°C and ${currentWeather.condition}.  Wind ${currentWeather.windDirection} at ${currentWeather.windSpeed} km/h.`
      : 'Fetching latest conditions from regional radar...',
    'Welcome to RetroCast Now.',
    'Brought to you by THE WEATHER CHANNEL.',
    'Local Forecast Every 10 Minutes.'
  ];

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden relative">
      <audio ref={audioRef} loop src="https://weather.com/retro/assets/sound/music/neon-office-glide.mp3" />
      
      <video className="pointer-events-none fixed inset-0 h-full w-full object-cover mix-blend-screen z-[60]" autoPlay loop muted playsInline>
        <source src={`${import.meta.env.BASE_URL}assets/video/texture.mp4`} type="video/mp4" />
      </video>
      <video className="pointer-events-none fixed inset-0 h-full w-full object-cover mix-blend-overlay z-[50]" autoPlay loop muted playsInline>
        <source src={`${import.meta.env.BASE_URL}assets/video/grain.mp4`} type="video/mp4" />
      </video>

      <main className="tv-turn-on w-full h-full relative z-10 flex items-center justify-center filter saturate-90 blur-[0.5px]">
        {/* Aspect Ratio Container for TV box */}
        <section className="bg-[var(--color-twc-purple)] flex flex-col h-full w-full md:aspect-[4/3] md:w-auto md:h-full border-[0.2em] border-black md:max-h-[90vh] shadow-[0_0_20px_10px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <video className="absolute inset-0 w-full h-full object-cover" src={`${import.meta.env.BASE_URL}assets/video/clouds.mp4`} autoPlay loop muted playsInline></video>
          </div>
          <div className="flex justify-end p-4 absolute top-0 right-0 z-50">
            <button 
              onClick={toggleAudio}
              className="bg-white text-black p-2 rounded-full shadow-[0.2em_0.2em_0_black] border-2 border-black hover:bg-gray-200 transition-colors"
              aria-label="Toggle audio"
            >
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
          </div>
          <div className="flex flex-col h-full z-20 pointer-events-none">
            <Header />
            <article className="flex-1 bg-gradient-to-b from-[var(--color-twc-purple)] to-[var(--color-twc-orange)] overflow-hidden relative border-t-[0.2em] border-b-[0.2em] border-black py-4 md:py-8">
              <WeatherPanel weather={currentWeather} loading={loading} error={error} />
            </article>
            <Ticker messages={tickerMessages} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
