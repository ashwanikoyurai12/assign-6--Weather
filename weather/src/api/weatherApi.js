const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetch current weather data for a given city.
 * Returns a normalized object or throws on error.
 */
export async function fetchWeather(city, signal) {
  if (!API_KEY) {
    throw new Error(
      'API key is missing. Create a .env file with VITE_OPENWEATHER_API_KEY set to your OpenWeatherMap key.'
    );
  }

  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid API key. Check your VITE_OPENWEATHER_API_KEY.');
    }
    if (response.status === 404) {
      throw new Error(`City "${city}" not found. Please try another city.`);
    }
    throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  // Normalize and handle potentially incomplete data
  return {
    city: data.name || city,
    country: data.sys?.country || '',
    tempC: data.main?.temp ?? null,
    humidity: data.main?.humidity ?? null,
    description: data.weather?.[0]?.description || 'N/A',
    icon: data.weather?.[0]?.icon || null,
    windSpeed: data.wind?.speed ?? null,
    feelsLike: data.main?.feels_like ?? null,
  };
}
