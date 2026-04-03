import React from 'react';
import type { WeatherData } from '../hooks/useWeather';

interface WeatherPanelProps {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
}

const WeatherPanel: React.FC<WeatherPanelProps> = ({ weather, loading, error }) => {
  if (loading) {
    return (
      <div className="bg-[var(--color-twc-blue)] h-full p-6 md:p-8 mx-6 md:mx-16 shadow-[inset_0_0_12px_12px_rgba(255,255,255,0.25)] flex items-center justify-center">
        <p className="text-2xl animate-pulse uppercase">Loading Radar Data...</p>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="bg-[var(--color-twc-blue)] h-full p-6 md:p-8 mx-6 md:mx-16 shadow-[inset_0_0_12px_12px_rgba(255,255,255,0.25)] flex items-center justify-center">
        <p className="text-2xl text-red-500 uppercase">Signal Lost: {error || 'No Data'}</p>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-twc-blue)] h-full p-6 md:p-8 mx-6 md:mx-16 shadow-[inset_0_0_12px_12px_rgba(255,255,255,0.25)] text-xl lg:text-3xl font-condensed">
      <div className="grid md:grid-cols-2 gap-6 h-full items-center">
        {/* Left Side: Icon, Temp, Condition */}
        <div className="flex flex-col items-center justify-between h-full space-y-4">
          <div className="text-6xl md:text-8xl font-light">{weather.temperature}°</div>
          <div className="capitalize text-center text-2xl md:text-4xl">{weather.condition}</div>
          
          <div className="h-40 md:flex-1 w-full flex items-center justify-center text-6xl drop-shadow-[0.1em_0.1em_black]">
            {/* Fallback emoji based on condition text */}
            {weather.icon.includes('rain') ? '🌧️' : 
             weather.icon.includes('cloud') ? '☁️' : 
             weather.icon.includes('clear') || weather.icon.includes('sun') ? '☀️' : 
             weather.icon.includes('snow') ? '❄️' : '⛅'}
          </div>
          
          <div className="flex gap-4 tracking-wide">
            <span className="capitalize">Wind:</span>
            <span>{weather.windDirection} {weather.windSpeed}</span>
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="flex flex-col justify-between h-full space-y-2 md:space-y-6">
          <h2 className="text-[var(--color-twc-yellow)] text-3xl md:text-5xl uppercase truncate">{weather.city}</h2>
          
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-lg md:text-2xl w-full">
            <dt className="text-left capitalize truncate">Humidity:</dt>
            <dd className="text-right whitespace-nowrap">{weather.humidity}%</dd>
            
            <dt className="text-left capitalize truncate">Dewpoint:</dt>
            <dd className="text-right whitespace-nowrap">{weather.dewpoint}°</dd>
            
            <dt className="text-left capitalize truncate">Ceiling:</dt>
            <dd className="text-right whitespace-nowrap">N/A</dd>
            
            <dt className="text-left capitalize truncate">Visibility:</dt>
            <dd className="text-right whitespace-nowrap">{weather.visibility ? `${(weather.visibility / 1000).toFixed(1)} km` : 'N/A'}</dd>
            
            <dt className="text-left capitalize truncate">Pressure:</dt>
            <dd className="text-right whitespace-nowrap">{weather.pressure} mb</dd>
            
            <dt className="text-left capitalize truncate">Heat Index:</dt>
            <dd className="text-right whitespace-nowrap">{weather.heatIndex}°</dd>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default WeatherPanel;
