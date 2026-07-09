import { Pool } from "pg";

import { env } from "./env.js";

const db = new Pool({
  connectionString: process.env.DATABASE_URL ?? env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export { db };
