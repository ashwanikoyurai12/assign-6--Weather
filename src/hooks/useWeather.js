import { useState, useEffect, useRef } from 'react';
import { fetchWeather } from '../api/weatherApi';

/**
 * Custom hook to fetch weather data for a city.
 * Handles loading state, errors, and request cancellation.
 */
export function useWeather(city) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const prevCityRef = useRef(null);

  useEffect(() => {
    if (!city) return;

    // Skip if the city hasn't changed
    if (prevCityRef.current === city && data) return;
    prevCityRef.current = city;

    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchWeather(city, controller.signal);
        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [city]);

  return { data, loading, error };
}
