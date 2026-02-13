import React from 'react'
import './Weather.css'
import searchIcon from '../assets/search.png'
import clearIcon from '../assets/clear.png'
import cloudIcon from '../assets/cloud.png'
import rainIcon from '../assets/rain.png'
import snowIcon from '../assets/snow.png'
import windIcon from '../assets/wind.png'
import humidityIcon from '../assets/humidity.png'
import drizzleIcon from '../assets/drizzle.png'
import { useEffect, useState, useRef, useCallback } from 'react'


export const Weather = () => {
const inputRef = useRef();
const[weatherData, setWeatherData] = useState(false);

const allWeatherIcons = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": cloudIcon,
    "03n": cloudIcon,
    "04d": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,
};
      
 const search = useCallback(async (city)=>{
    if(city === ""){
        alert("Please enter a city name");
        return;
    }
    try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        const icon = allWeatherIcons[data.weather[0].icon] || clearIcon;
        setWeatherData({
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            city: data.name,
            temperature: Math.round(data.main.temp),
            condition: data.weather[0].main,
            location: data.name,
            icon: icon,
        })
    }catch(error){
        console.log("Error fetching weather data: ", error);
        alert("City not found!");
    }
 }, []);

 useEffect( () => {
    search('London');
 },[search]);

  return (
    <div className='weather'>
        <div className='search-bar'>
            <input ref={inputRef} placeholder='Enter city name...' />
            <img src={searchIcon} alt='Search'
             onClick={()=>search(inputRef.current.value)}
            ></img>
        </div>
        <img src={weatherData.icon} alt='Clear' className='weather-img'></img>
        <p className='temperature'>{weatherData.temperature}°C</p>
        <p className='city'>{weatherData.location}</p>
        <div className='details'>
            <div className='detail-item'>
                <img src={humidityIcon} alt='Humidity' className='icon'></img>
                <div>
                    <p>{weatherData.humidity}%</p>
                    <span>Humidity</span>
                </div>
            </div>
            <div className='detail-item'>
                <img src={windIcon} alt='Wind' className='icon'></img>
                <div>
                    <p>{weatherData.windSpeed} km/h</p>
                    <span>Wind</span>
                </div>
            </div>
        </div>
        <div className='p(kimm141)'>
            <span>141</span>
        </div>
    </div>
  )
}

export default Weather