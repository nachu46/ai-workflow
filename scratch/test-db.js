const postgres = require("postgres");

const configs = [
  "postgres://localhost:5432/workflow",
  "postgres://postgres@localhost:5432/workflow",
  "postgres://postgres:postgres@localhost:5432/workflow",
  "postgres://postgres:admin@localhost:5432/workflow",
  "postgres://postgres:root@localhost:5432/workflow",
  "postgres://postgres:password@localhost:5432/workflow",
  "postgres://postgres:123456@localhost:5432/workflow",
  "postgres://postgres:1234@localhost:5432/workflow",
  "postgres://postgres:postgres@localhost:5432/postgres",
  "postgres://postgres@localhost:5432/postgres",
  "postgres://postgres:postgres@127.0.0.1:5432/postgres",
  "postgres://postgres:admin@127.0.0.1:5432/postgres",
];

async function test() {
  for (const config of configs) {
    console.log(`Testing: ${config}`);
    try {
      const sql = postgres(config, { timeout: 2 });
      const result = await sql`SELECT 1 as connected`;
      console.log("SUCCESS: Connected! Result:", result);
      await sql.end();
      return;
    } catch (e) {
      console.log(`FAILED: ${e.message}`);
    }
  }
}

test();
