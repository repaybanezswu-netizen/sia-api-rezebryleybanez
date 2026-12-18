# SIA API

SIA API is a small Express middleware service that exposes item data stored in
Supabase. It provides a health check and read-only item endpoints, and uses a
layered structure for routes, controllers, services, and repositories.

## Project overview

- **Runtime:** Node.js with CommonJS modules
- **Web framework:** Express 5
- **Database:** Supabase (`@supabase/supabase-js`)
- **Middleware:** CORS and JSON request parsing
- **Architecture:** route -> controller -> service -> repository -> Supabase
- **Database scripts:** SQL definitions for `items`, `orders`, and
  `order_items` are in [`sql/`](./sql/)

The application currently exposes item reads. Order repository and order
validation modules exist, but order routes are not wired into `server.js`.

## Requirements

- Node.js and npm
- A Supabase project
- An existing `items` table that matches [`sql/items.sql`](./sql/items.sql)

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a local environment file:

   ```sh
   # Windows Command Prompt
   copy .env.example .env

   # macOS/Linux
   cp .env.example .env
   ```

3. Set the required values in `.env`:

   ```env
   PORT=3000
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

   `PORT` is optional and defaults to `3000`. `SUPABASE_URL` and
   `SUPABASE_ANON_KEY` are required.

4. Create the database tables in Supabase if they do not exist. The item
   endpoint requires the `items` table defined in [`sql/items.sql`](./sql/items.sql).

## Start the server

```sh
node server.js
```

The server prints the active port when it is ready.

## Test the API

With the server running, verify the health endpoint:

```sh
curl http://localhost:3000/api/health
```

PowerShell users can use:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

The response should have status `200` and a JSON body containing:

```json
{
  "status": "OK",
  "message": "SIA Reze Bryle Ybanez Middleware Operational",
  "timestamp": "..."
}
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns server health and a timestamp |
| `GET` | `/api/items` | Returns all items, newest first |
| `GET` | `/api/items/:id` | Returns one item by UUID |

Example item requests:

```sh
curl http://localhost:3000/api/items
curl http://localhost:3000/api/items/00000000-0000-0000-0000-000000000000
```

An unknown item ID returns a `404` JSON response.

## Tests

No automated test suite is configured yet. The current `npm test` script is a
placeholder and exits with an error. API behavior can be checked with the
health and item requests above.

## Project structure

```text
server.js                 Express application entry point
src/
  config/                 Supabase client configuration
  controllers/            HTTP request/response handling
  dto/                    Order payload validation
  repositories/           Supabase database access
  routes/                 Express route definitions
  services/               Application/business logic
sql/                      Supabase table definitions
```