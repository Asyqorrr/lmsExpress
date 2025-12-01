const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",    // your postgres username
  host: "localhost",
  database: "learn_express",    // your database name
  password: "1234",// your password
  port: 5432,          // default PostgreSQL port
});

module.exports = pool;
