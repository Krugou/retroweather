import { useState, useEffect } from 'react';

export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  icon: string;
  windSpeed: number;
  windDirection: string;
  humidity: number;
  dewpoint: number;
  visibility: number; // in meters if available, else omit basically
  pressure: number;
  heatIndex: number;
}

export interface ForecastData {
  city: string;
  temperature: number;
  condition: string;
  windSpeed: number;
  windDirection: string;
}

// Convert cardinal to text
function getWindDirection(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((degrees % 360) / 22.5);
  return directions[index % 16];
}

// Convert symbol code to a human readable condition
function formatCondition(symbolCode: string): string {
  if (!symbolCode) return 'Unknown';
  return symbolCode.replace(/_/g, ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase());
}

export function useWeather(lat: number, lon: number, city: string) {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchWeather() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`, {
          headers: {
            'User-Agent': 'RetroWeatherApp/1.0 github.com/Krugou'
          }
        });

        if (!response.ok) {
          throw new Error(`Weather fetch failed: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (mounted && data.properties && data.properties.timeseries && data.properties.timeseries.length > 0) {
          const current = data.properties.timeseries[0].data.instant.details;
          const nextHour = data.properties.timeseries[0].data.next_1_hours?.summary?.symbol_code || '';
          
          setCurrentWeather({
            city,
            temperature: Math.round(current.air_temperature),
            condition: formatCondition(nextHour),
            icon: nextHour, // Later map to a real asset or emoji
            windSpeed: Math.round(current.wind_speed * 3.6), // m/s to km/h map
            windDirection: getWindDirection(current.wind_from_direction),
            humidity: Math.round(current.relative_humidity),
            dewpoint: Math.round(current.dew_point_temperature),
            pressure: Math.round(current.air_pressure_at_sea_level),
            visibility: current.visibility || 0,
            heatIndex: Math.round(current.air_temperature) // Simplified
          });
        }
      } catch (err: any) {
        if (mounted) {
          setError(err.message || 'Unknown error fetching weather');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();
    
    // Refresh every 15 minutes
    const interval = setInterval(fetchWeather, 15 * 60 * 1000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [lat, lon, city]);

  return { currentWeather, loading, error };
}
