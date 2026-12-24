import './App.css';
import ForecastCard from './components/ForecastCard';
import { getCoordinates, getWeather } from './services/weatherApi';
import { formatValue, getWeatherCondition,toDays,toHours,groupHours} from './utils/weatherUtils';
import { useState, useEffect } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);  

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
    setSelectedDate(null);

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

  const forecastDays = weather ? toDays(weather.daily): [];

  const hours =  weather ? toHours(weather.hourly) : [];
  const byDate = groupHours(hours);  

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

    {forecastDays.map((day) => (
      <ForecastCard
        key={day.date}
        day={day.date}
        label={getWeatherCondition(day.code).label}
        icon={getWeatherCondition(day.code).icon}
        temperature={`${formatValue(day.max, "temperature_2m_max", weather.daily_units)} / ${formatValue(day.min, "temperature_2m_min", weather.daily_units)}`}
        onClick ={() => setSelectedDate(day.date)}  
      />
    ))}

  </div>

</section>
        {selectedDate && (
       <section className="hourly-section">
        <h2>hourly Forecast</h2>
        {selectedDate && <p className="selected date">{selectedDate}</p>}

        <div className="hourly-list">
        {byDate[selectedDate]?.map((hour => (
          <div className="hourly-card" key = {hour.time}>
             <p className="hourly-time">{hour.time.split("T")[1]}</p>
             <h3 className="hourly-temp">{formatValue(hour.temp,"temperature_2m",weather.hourly_units)}</h3>
          </div>
        )))}
        </div>
        </section>
        )}
          </div>
        )}

      </main>
    </div>
  );
}

export default App; 
