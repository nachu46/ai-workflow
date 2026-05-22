const postgres = require("postgres");

async function run() {
  const sql = postgres("postgres://postgres:admin@localhost:5432/postgres");
  try {
    console.log("Creating database 'workflow'...");
    await sql`CREATE DATABASE workflow`;
    console.log("Database 'workflow' created successfully!");
  } catch (err) {
    if (err.code === "42P04") {
      console.log("Database 'workflow' already exists.");
    } else {
      console.error("Error creating database:", err);
    }
  } finally {
    await sql.end();
  }
}

run();
