# Weather App

A responsive, multi-page weather dashboard built with **React**, **React Router**, and **Vite**. It fetches live weather data from the [OpenWeatherMap API](https://openweathermap.org/) and supports a persistent dark/light theme toggle.

---

## Features

- **Live Weather Data** — current temperature, humidity, wind speed, and conditions for 8 global cities.
- **Client-Side Routing** — three pages (`/`, `/about`, `/contact`) with no full-page reloads.
- **Dark / Light Theme** — toggle saved to `localStorage` and restored on reload.
- **Responsive Design** — works on mobile, tablet, and desktop.
- **Accessible** — semantic HTML, ARIA attributes, keyboard-friendly controls, explicit `<label>` associations, and color contrast that meets WCAG 2.1 AA.
- **Graceful Error Handling** — loading spinners, error alerts, and safe handling of incomplete API responses.

---

## Tech Stack

| Layer        | Technology                      |
| ------------ | ------------------------------- |
| UI           | React 19                        |
| Routing      | React Router 7                  |
| Build tool   | Vite 8                          |
| Weather API  | OpenWeatherMap (Current Weather)|
| Styling      | CSS Custom Properties           |
| Persistence  | localStorage                    |

---

## Prerequisites

- **Node.js** ≥ 18 (includes `npm`)
- An **OpenWeatherMap API key** (free tier is fine)

---

## Getting an API Key

1. Go to <https://openweathermap.org/api> and sign up for a free account.
2. After signing in, navigate to **API Keys** in your profile.
3. Copy your default key (or generate a new one).
4. Note: new keys can take **up to 2 hours** to activate.

---

## Installation & Setup

```bash
# 1. Clone or download the project
cd weather-app

# 2. Install dependencies
npm install

# 3. Create your .env file from the example
cp .env.example .env        # macOS / Linux
copy .env.example .env      # Windows CMD

# 4. Open .env and replace the placeholder with your real API key:
#    VITE_OPENWEATHER_API_KEY=your_actual_api_key

# 5. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173** by default.

---

## Environment Variables

| Variable                   | Required | Description                          |
| -------------------------- | -------- | ------------------------------------ |
| `VITE_OPENWEATHER_API_KEY` | Yes      | Your OpenWeatherMap API key          |

> **Important:** Never commit your `.env` file. It is listed in `.gitignore` by default.

---

## Available Scripts

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the Vite dev server              |
| `npm run build`   | Create a production build in `dist/`   |
| `npm run preview` | Preview the production build locally   |

---

## Project Structure

```
weather-app/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── src/
│   ├── main.jsx                 # App entry point
│   ├── App.jsx                  # Router setup and layout
│   ├── api/
│   │   ├── weatherApi.js        # OpenWeatherMap fetch logic
│   │   └── cities.js            # City list data
│   ├── components/
│   │   ├── Navbar.jsx           # Shared navigation bar
│   │   ├── Footer.jsx           # Shared footer
│   │   ├── CitySelector.jsx     # City dropdown
│   │   ├── WeatherCard.jsx      # Weather data display
│   │   ├── LoadingSpinner.jsx   # Loading state UI
│   │   └── ErrorMessage.jsx     # Error state UI
│   ├── context/
│   │   └── ThemeContext.jsx      # Light/dark theme provider
│   ├── hooks/
│   │   └── useWeather.js        # Custom hook for weather fetching
│   ├── pages/
│   │   ├── Dashboard.jsx        # Weather dashboard (/)
│   │   ├── About.jsx            # About page (/about)
│   │   └── Contact.jsx          # Contact form (/contact)
│   └── styles/
│       └── index.css            # All styles with CSS custom properties
```

---

## Troubleshooting

| Problem                            | Solution                                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------- |
| **"API key is missing"**           | Make sure you created a `.env` file with `VITE_OPENWEATHER_API_KEY=your_key`. Restart the dev server after editing `.env`. |
| **401 Unauthorized**               | Your API key may be invalid or not yet activated. New keys can take up to 2 hours.                 |
| **City not found**                 | The city name may be misspelled. Try a different city from the selector.                           |
| **Blank page / module errors**     | Run `npm install` again, then `npm run dev`.                                                      |
| **Port 5173 in use**               | Vite will auto-pick the next open port, or run `npm run dev -- --port 3000`.                      |

---

## License

This project is provided for educational and personal use.
