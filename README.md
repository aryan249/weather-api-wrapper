# Weather API

TypeScript REST API wrapping the OpenWeatherMap free API with Redis caching, rate limiting, and production-ready middleware.

## Tech Stack

- **Runtime:** Node.js 20 + Express + TypeScript
- **Caching:** Redis 7 with configurable TTL
- **Security:** Helmet, CORS, rate limiting
- **Observability:** Morgan request logging, request ID tracing
- **Infrastructure:** Docker Compose, GitHub Actions CI

## Setup

### Prerequisites

- Node.js 20+ (see `.nvmrc`)
- Redis 7+ (or Docker)
- [OpenWeatherMap API key](https://openweathermap.org/appid) (free tier)

### Local Development

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and add your OPENWEATHER_API_KEY

# Start with Docker (includes Redis)
docker compose up

# Or run directly (requires local Redis on port 6379)
npm run dev
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting |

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

### Cache Management

```
GET /cache/stats        # Redis memory usage and key count
GET /cache/clear/:city  # Clear cached data for a city
```

### Health Check

```
GET /health
```

Returns service health with Redis connectivity status. Returns `503` if Redis is unreachable.

## Configuration

All settings are configurable via environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `OPENWEATHER_API_KEY` | — | Required. Your OpenWeatherMap API key |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection URL |
| `PORT` | `3000` | Server port |
| `NODE_ENV` | `development` | Environment mode |
| `CORS_ORIGIN` | `*` | Allowed CORS origin |
| `CACHE_TTL` | `600` | Cache expiration in seconds |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate limit window (ms) |
| `RATE_LIMIT_MAX` | `10` | Max requests per window per IP |

## Caching

- All weather and forecast responses are cached in Redis (default **10 minutes**)
- The `cached` field in responses indicates whether data came from cache
- Use `/cache/clear/:city` to manually invalidate
- Use `/cache/stats` to monitor Redis usage

## Rate Limiting

- **10 requests per minute** per IP address (configurable)
- Rate limit state stored in Redis for distributed consistency
- Returns `429 Too Many Requests` with `Retry-After` header when exceeded

## Error Responses

| Status | Meaning |
|--------|---------|
| 400 | Invalid city name |
| 401 | Invalid API key |
| 404 | City not found / route not found |
| 429 | Rate limit exceeded |
| 500 | Server error |
| 503 | Service degraded (Redis down) |

## Project Structure

```
src/
├── config/          # Centralized environment configuration
├── controllers/     # Request handlers (weather, health, cache)
├── middleware/       # Express middleware stack
│   ├── compression  # Response compression
│   ├── cors         # Cross-origin resource sharing
│   ├── errorHandler # Global error handler
│   ├── logger       # HTTP request logging
│   ├── notFound     # 404 catch-all
│   ├── rateLimiter  # Redis-backed rate limiting
│   ├── requestId    # Distributed request tracing
│   ├── security     # Helmet security headers
│   └── validateCity # Input validation
├── routes/          # Route definitions
├── services/        # Business logic (Redis, weather API, shutdown)
└── types/           # TypeScript interfaces
```
