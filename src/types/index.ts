export interface WeatherData {
  city: string;
  temperature: number;
  feels_like: number;
  humidity: number;
  description: string;
  wind_speed: number;
  icon: string;
  timestamp: number;
}

export interface ForecastEntry {
  datetime: string;
  temperature: number;
  feels_like: number;
  humidity: number;
  description: string;
  wind_speed: number;
  icon: string;
}

export interface ForecastData {
  city: string;
  entries: ForecastEntry[];
  timestamp: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  cached?: boolean;
  error?: string;
}
