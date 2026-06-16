const { Pool } = require("pg");
const { env } = require("./env");

const isProduction = env.nodeEnv === "production";

const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: isProduction ? { rejectUnauthorized: false } : false,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
