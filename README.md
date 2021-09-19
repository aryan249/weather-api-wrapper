# Weather API

TypeScript REST API wrapping the OpenWeatherMap free API with Redis caching and rate limiting.

## Tech Stack

- Node.js + Express + TypeScript
- Redis for caching and rate limiting
- Docker Compose for local development

## Setup

### Prerequisites

- Node.js 20+
- Redis (or Docker)
- [OpenWeatherMap API key](https://openweathermap.org/appid) (free tier)

### Local Development

```bash
# Clone and install
npm install

# Configure environment
cp .env.example .env
# Edit .env and add your OPENWEATHER_API_KEY

# Start with Docker (includes Redis)
docker compose up

# Or run directly (requires local Redis)
npm run dev
```

## API Endpoints

### Get Current Weather

```
GET /weather/:city
```

Response:
```json
{
  "success": true,
  "cached": false,
  "data": {
    "city": "London",
    "temperature": 15.2,
    "feels_like": 14.1,
    "humidity": 72,
    "description": "overcast clouds",
    "wind_speed": 3.5,
    "icon": "04d",
    "timestamp": 1713800000000
  }
}
```

### Get 5-Day Forecast

```
GET /weather/:city/forecast
```

Returns 3-hour interval forecast entries for the next 5 days.

### Clear City Cache

```
GET /cache/clear/:city
```

Clears all cached weather and forecast data for the given city.

### Health Check

```
GET /health
```

## Caching

- All weather and forecast responses are cached in Redis for **10 minutes**
- The `cached` field in responses indicates whether data came from cache
- Use `/cache/clear/:city` to manually invalidate

## Rate Limiting

- **10 requests per minute** per IP address
- Rate limit state stored in Redis
- Returns `429 Too Many Requests` when exceeded

## Error Responses

| Status | Meaning |
|--------|---------|
| 404 | City not found |
| 401 | Invalid API key |
| 429 | Rate limit exceeded |
| 500 | Server error |
