import axios from "axios";
import { config } from "../config";
import { WeatherData, ForecastData, ForecastEntry } from "../types";
import {
  OpenWeatherCurrentResponse,
  OpenWeatherForecastResponse,
} from "../types/weather";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

function getApiKey(): string {
  if (!config.openWeatherApiKey) {
    throw new Error("OPENWEATHER_API_KEY is not set");
  }
  return config.openWeatherApiKey;
}

export async function fetchCurrentWeather(city: string): Promise<WeatherData> {
  const response = await axios.get<OpenWeatherCurrentResponse>(
    `${BASE_URL}/weather`,
    {
      params: {
        q: city,
        appid: getApiKey(),
        units: "metric",
      },
    }
  );

  const data = response.data;
  return {
    city: data.name,
    temperature: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    description: data.weather[0].description,
    wind_speed: data.wind.speed,
    icon: data.weather[0].icon,
    timestamp: Date.now(),
  };
}

export async function fetchForecast(city: string): Promise<ForecastData> {
  const response = await axios.get<OpenWeatherForecastResponse>(
    `${BASE_URL}/forecast`,
    {
      params: {
        q: city,
        appid: getApiKey(),
        units: "metric",
      },
    }
  );

  const data = response.data;
  const entries: ForecastEntry[] = data.list.map((item) => ({
    datetime: item.dt_txt,
    temperature: item.main.temp,
    feels_like: item.main.feels_like,
    humidity: item.main.humidity,
    description: item.weather[0].description,
    wind_speed: item.wind.speed,
    icon: item.weather[0].icon,
  }));

  return {
    city: data.city.name,
    entries,
    timestamp: Date.now(),
  };
}
