import React, { useState } from 'react';
import axios from 'axios';

const DEFAULT_KEY = '895284fb2d2c50a520ea537456963d9c';
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || DEFAULT_KEY;

function getWeatherIcon(icon) {
  // OpenWeatherMap icon CDN
  return icon ? `https://openweathermap.org/img/wn/${icon}@4x.png` : '';
}

function App() {
  const [data, setData] = useState(null);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (query) => {
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&units=imperial&appid=${API_KEY}`;
      const response = await axios.get(url);
      setData(response.data);
    } catch (err) {
      setError('Location not found or network error');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') fetchWeather(location);
  };

  const handleSearchClick = () => fetchWeather(location);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weatherly</h1>
        <p className="subtitle">Beautiful, simple weather — search any city or ZIP</p>
      </header>

      <div className="search">
        <input
          aria-label="Search location"
          value={location}
          onChange={e => setLocation(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder='Search city or ZIP'
          type="text"
          autoFocus
        />
        <button className="search-btn" onClick={handleSearchClick} aria-label="Search">Search</button>
      </div>

      <main className="container">
        {loading && <div className="status">Loading…</div>}
        {error && <div className="status error">{error}</div>}

        {data &&
          <div className="card glass">
            <div className="card-top">
              <div className="location">
                <h2>{data.name}, {data.sys?.country}</h2>
                <p className="time">{new Date().toLocaleString()}</p>
              </div>
              <div className="main-temp">
                {data.weather && (
                  <img
                    src={getWeatherIcon(data.weather[0].icon)}
                    alt={data.weather[0].description}
                    className="weather-icon"
                  />
                )}
                {data.main ? <h1>{Math.round(data.main.temp)}°F</h1> : null}
                {data.weather && <p className="desc">{data.weather[0].description}</p>}
              </div>
            </div>

            <div className="card-bottom">
              <div className="metric">
                <p className='bold'>{data.main ? Math.round(data.main.feels_like) : '--'}°F</p>
                <p>Feels Like</p>
              </div>
              <div className="metric">
                <p className='bold'>{data.main ? data.main.humidity : '--'}%</p>
                <p>Humidity</p>
              </div>
              <div className="metric">
                <p className='bold'>{data.wind ? Math.round(data.wind.speed) : '--'} MPH</p>
                <p>Wind</p>
              </div>
            </div>
          </div>
        }

        {!data && !loading && !error && (
          <div className="empty">Search for a location to see weather</div>
        )}
      </main>
      <footer className="credits">Powered by OpenWeatherMap</footer>
    </div>
  );
}

export default App;
