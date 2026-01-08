import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
 
  let [city,setcity] = useState('')
  let [weather,setWeather] = useState(null)

  let getdata = (event) => {
    event.preventDefault()

   
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`)
      .then((res) => res.json())
      .then((finalres) => {
        console.log(finalres)
        setWeather(finalres)
      })
      .catch((err) => console.error(err))

    
    setcity('')
  }




  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Simple Weather App</h1>
        </header>

        <form onSubmit={getdata} className="search">
          <input type="text" value={city} onChange={(e)=>setcity(e.target.value)} className="search-input" placeholder="City name" aria-label="City name" />
          <button type="submit" className="btn primary">Search</button>
        </form>

        <section className="weather-card">
          {weather && weather.cod === 200 ? (
            <>
              <div className="card-row">
                <h2 className="city">{weather.name} <span className="country">{weather.sys?.country}</span></h2>
                <div className="temp">{Math.round(weather.main.temp)}°C</div>
              </div>
              <div className="card-row center">
                <img className="icon" src={`http://openweathermap.org/img/w/${weather.weather[0].icon}.png`} alt="weather icon" />
                <p className="desc">{weather.weather[0].main}</p>
              </div>

              <div className="details">
                <div className="detail-item">
                  <div className="label">Humidity</div>
                  <div className="value">{weather.main.humidity}%</div>
                </div>
                <div className="detail-item">
                  <div className="label">Wind</div>
                  <div className="value">{weather.wind.speed} m/s</div>
                </div>
                <div className="detail-item">
                  <div className="label">Pressure</div>
                  <div className="value">{weather.main.pressure} hPa</div>
                </div>
              </div>
            </>
          ) : (
            <div className="placeholder">Search a city to see weather details</div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
