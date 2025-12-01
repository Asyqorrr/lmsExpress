const express = require("express");
const app = express();
const pool = require("./src/config/db.config");

// Body parser
app.use(express.json());

pool.connect()
    .then(() => console.log("Connected to PostgreSql"))
    .catch((err) => console.error("Database connection error", err));

// Import routes
const userRoutes = require("./src/routes/user.routes");

// Use routes
app.use("/users", userRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
