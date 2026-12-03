import CITIES from '../api/cities';

function CitySelector({ selectedCity, onCityChange }) {
  return (
    <div className="city-selector">
      <label htmlFor="city-select">Select a province:</label>
      <select
        id="city-select"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
        aria-label="Select a province of Nepal to view weather"
      >
        {CITIES.map((city) => (
          <option key={city.value} value={city.value}>
            {city.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;
