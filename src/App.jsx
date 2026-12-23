import './App.css';
import ForecastCard from './components/ForecastCard';
import { getCoordinates, getWeather } from './services/weatherApi';
import { formatValue, getWeatherCondition } from './utils/weatherUtils';
import { useState, useEffect } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [recentSearches, setRecentSearches] = useState(() => {
    return JSON.parse(localStorage.getItem('recentSearches')) || [];
  });

  useEffect(() => {
    localStorage.setItem(
      'recentSearches',
      JSON.stringify(recentSearches)
    );
  }, [recentSearches]);

  async function handleSearch(searchCity = city) {
    if (!searchCity.trim()) {
      setError('Please enter a city name');
      return;
    }

    setWeather(null);

    try {
      setLoading(true);
      setError('');

      const location = await getCoordinates(searchCity);

      const weatherData = await getWeather(
        location.latitude,
        location.longitude
      );

      setWeather(weatherData);
      setCity(location.name);

      setRecentSearches((previousSearches) => {
        const updatedSearches = [
          location.name,
          ...previousSearches.filter(
            (name) => name !== location.name
          )
        ];

        return updatedSearches.slice(0, 5);
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">

      <header className="topbar">
        <h1 className="logo">Weather.</h1>
      </header>

      <main className="main-content">

        <div className="page-heading">
          <p>WEATHER DASHBOARD</p>
          <h2>Weather overview</h2>
          <span>Stay ahead of the weather.</span>
        </div>

        <div className="search-section">

          <input
            type="text"
            placeholder="Search for a city..."
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setError('');
            }}
          />

          <button onClick={() => handleSearch()}>
            Search
          </button>

        </div>

        {recentSearches.length > 0 && (
          <div className="recent-searches">
            <p>Recent searches</p>

            <div className="recent-search-list">
              {recentSearches.map((recentCity) => (
                <button
                  key={recentCity}
                  onClick={() => {
                    setCity(recentCity);
                    handleSearch(recentCity);
                  }}
                >
                  {recentCity}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && <p>Loading weather...</p>}

        {error && <p>{error}</p>}

        {weather && (
          <div className="dashboard-grid">

            <section className="weather-card">

              <div>
                <p className="label">CURRENT WEATHER</p>

                <h2>{city}</h2>

                <p className="condition">
                  {getWeatherCondition(
                    weather.current.weather_code
                  ).label}
                  {getWeatherCondition(weather.current.weather_code).icon}
                </p>
              </div>

              <div className="temperature">
                  {formatValue(weather.current.temperature_2m,"temperature_2m",weather.current_units)}
              </div>

              <div className="weather-details">
                <p>Wind Speed</p>

                <h3>
                   {formatValue(weather.current.wind_speed_10m,"wind_speed_10m",weather.current_units)}
                </h3>
              </div>

            </section>

            <section className="forecast-section">

              <h2>5-Day Forecast</h2>

              <div className="forecast-list">

                {weather.daily.time.map((date, index) => (
                  <ForecastCard
                    key={date}
                    day={date}
                    label={getWeatherCondition(
                      weather.daily.weather_code[index]
                    ).label}
                    icon={getWeatherCondition(weather.daily.weather_code[index]).icon}
                    temperature={`${formatValue(weather.daily.temperature_2m_max[index],"temperature_2m_max",weather.daily_units)} / ${formatValue(weather.daily.temperature_2m_min[index],"temperature_2m_min",weather.daily_units)}`}
                  />
                ))}
              </div>

            </section>

          </div>
        )}

      </main>
    </div>
  );
}

export default App; 
