function About() {
  return (
    <section className="page about" aria-labelledby="about-heading">
      <h1 id="about-heading">About This App</h1>

      <div className="about-content">
        <p>
          <strong>Weather App</strong> is a responsive, multi-page weather dashboard
          that lets you check current weather conditions across the 7 provinces of Nepal.
          It was built as a modern React single-page application with client-side
          routing — no full-page reloads.
        </p>

        <h2>Features</h2>
        <ul>
          <li>Live weather data from the OpenWeatherMap API</li>
          <li>Province selector covering all 7 provinces of Nepal</li>
          <li>Temperature, humidity, wind speed, and weather conditions</li>
          <li>Dark / light theme toggle with persistent preference</li>
          <li>Fully responsive layout for mobile, tablet, and desktop</li>
          <li>Accessible forms, semantic HTML, and keyboard navigation</li>
        </ul>

        <h2>Technology Stack</h2>
        <ul>
          <li><strong>React 19</strong> — UI library</li>
          <li><strong>React Router 7</strong> — client-side routing</li>
          <li><strong>Vite</strong> — build tool and dev server</li>
          <li><strong>OpenWeatherMap API</strong> — weather data provider</li>
          <li><strong>CSS Custom Properties</strong> — theming and responsive design</li>
          <li><strong>localStorage</strong> — persisting user preferences</li>
        </ul>

        <h2>Credits</h2>
        <p>
          Weather data is provided by{' '}
          <a href="https://openweathermap.org/" target="_blank" rel="noopener noreferrer">
            OpenWeatherMap
          </a>
          . Weather icons are part of the OpenWeatherMap icon set.
        </p>
      </div>
    </section>
  );
}

export default About;
