function WeatherCard({ data }) {
  if (!data) return null;

  const iconUrl = data.icon
    ? `https://openweathermap.org/img/wn/${data.icon}@2x.png`
    : null;

  const formatTemp = (temp) => {
    if (temp === null || temp === undefined) return 'N/A';
    return `${Math.round(temp)}°C`;
  };

  return (
    <article className="weather-card" aria-label={`Current weather for ${data.city}`}>
      <div className="weather-card-header">
        {iconUrl && (
          <img
            src={iconUrl}
            alt={data.description || 'Weather icon'}
            className="weather-icon"
            width="80"
            height="80"
          />
        )}
        <div>
          <h2 className="weather-city">
            {data.city}
            {data.country ? `, ${data.country}` : ''}
          </h2>
          <p className="weather-description">{data.description}</p>
        </div>
      </div>

      <div className="weather-details" role="list" aria-label="Weather details">
        <div className="weather-detail" role="listitem">
          <span className="detail-label">Temperature</span>
          <span className="detail-value">{formatTemp(data.tempC)}</span>
        </div>
        <div className="weather-detail" role="listitem">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{formatTemp(data.feelsLike)}</span>
        </div>
        <div className="weather-detail" role="listitem">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">
            {data.humidity !== null ? `${data.humidity}%` : 'N/A'}
          </span>
        </div>
        <div className="weather-detail" role="listitem">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">
            {data.windSpeed !== null ? `${data.windSpeed} m/s` : 'N/A'}
          </span>
        </div>
      </div>
    </article>
  );
}

export default WeatherCard;
