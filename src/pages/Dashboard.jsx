import { useState } from 'react';
import CitySelector from '../components/CitySelector';
import WeatherCard from '../components/WeatherCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useWeather } from '../hooks/useWeather';

const DEFAULT_CITY = 'Kathmandu';

function Dashboard() {
  const [selectedCity, setSelectedCity] = useState(DEFAULT_CITY);
  const { data, loading, error } = useWeather(selectedCity);

  return (
    <section className="page dashboard" aria-labelledby="dashboard-heading">
      <h1 id="dashboard-heading">Weather Dashboard</h1>
      <p className="page-subtitle">
        Check the current weather conditions across the 7 provinces of Nepal.
      </p>

      <CitySelector selectedCity={selectedCity} onCityChange={setSelectedCity} />

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && data && <WeatherCard data={data} />}
    </section>
  );
}

export default Dashboard;
