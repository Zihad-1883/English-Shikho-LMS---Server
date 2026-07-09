import { betterAuth } from "better-auth";

import { db } from "./db.js";
import { env } from "./env.js";

const auth = betterAuth({
  database: db,
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
  },
});

export { auth };
