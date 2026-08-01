# GALX — Headless Avatar API

Headless, prompt-led avatar generation, sealed gacha pulls, realtime SSE streaming, studio collections, and character-centric auction marketplace API.

The service is built on Next.js App Router + TypeScript, operating purely as a **headless API service** without user accounts, authentication sessions, or web application UI pages.

---

## Quick Start

```sh
cp .env.example .env
# Set OPENROUTER_API_KEY in .env
npm install
npm run dev
```

The API index will be accessible at `http://localhost:3000`.

---

## Headless API Endpoints

All endpoints support optional caller identification via the `X-Client-ID` header (or `X-API-Key`), defaulting to `"headless"`.

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | `GET` | API discovery index and endpoint map |
| `/api/avatar` | `POST` | Synchronous avatar generation |
| `/api/batches` | `POST`, `GET` | Create, list, or inspect async batch generation jobs |
| `/api/batches/:id/cancel` | `POST` | Cancel a running generation batch |
| `/api/batches/preview` | `POST` | Dry-run batch cost & slot preview |
| `/api/events/stream` | `GET` | Server-Sent Events (SSE) stream for realtime progress |
| `/api/forge/pull` | `POST` | Open a gacha booster pack from active rotation |
| `/api/gacha/rotation` | `GET` | Get current gacha banner rotation & rates |
| `/api/gacha/recent-pulls` | `GET` | List globally completed pulls |
| `/api/marketplace/browse` | `GET` | Browse active marketplace listings |
| `/api/marketplace/auctions` | `POST`, `GET` | Create or search listings |
| `/api/marketplace/characters/:id` | `GET` | Character hubs and price history |
| `/api/studio/collections` | `GET`, `POST` | Discover or launch studio avatar collections |
| `/api/health` | `GET` | System health check |

---

## Example cURL Requests

### 1. Synchronous Avatar Generation
```bash
curl -X POST "http://localhost:3000/api/avatar" \
  -H "Content-Type: application/json" \
  -H "X-Client-ID: my-app-1" \
  -d '{
    "prompt": "cyberpunk anime warrior with glowing blue eyes",
    "aspectRatio": "1:1"
  }'
```

### 2. Gacha Pack Pull
```bash
curl -X POST "http://localhost:3000/api/forge/pull" \
  -H "X-Client-ID: my-app-1"
```

### 3. Create Async Batch Generation Job
```bash
curl -X POST "http://localhost:3000/api/batches" \
  -H "Content-Type: application/json" \
  -H "X-Client-ID: my-app-1" \
  -d '{
    "program": {
      "characterId": "moon_priestess",
      "variationId": "var_default"
    }
  }'
```

---

## Useful Verification Commands

```sh
npm run dev
npm run typecheck
npm run verify:headless-api
npm run verify:generation
npm run verify:batch-stream
```
