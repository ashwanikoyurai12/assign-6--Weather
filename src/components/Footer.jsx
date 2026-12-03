function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <p>
        &copy; {new Date().getFullYear()} Weather App &mdash; Powered by{' '}
        <a
          href="https://openweathermap.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenWeatherMap
        </a>
      </p>
    </footer>
  );
}

export default Footer;
