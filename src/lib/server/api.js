// Server-only: anything in src/lib/server can only be imported by server code,
// so the API's address never reaches the browser and the browser never calls the API.

/** Where the Hono API lives. Set API_URL on Render; locally it falls back to the dev API. */
export const API_URL = process.env.API_URL ?? 'http://localhost:3000';
