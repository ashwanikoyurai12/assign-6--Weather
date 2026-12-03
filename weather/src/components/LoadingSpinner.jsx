function LoadingSpinner() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      <p>Loading weather data…</p>
    </div>
  );
}

export default LoadingSpinner;
