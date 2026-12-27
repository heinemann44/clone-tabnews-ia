import { Client } from "pg";

async function query(queryObject) {
  const client = new Client(getConnectionConfig());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

// Bancos gerenciados, como o Neon, informam uma única DATABASE_URL e exigem SSL.
// Um `sslmode` na própria URL tem prioridade sobre o `ssl` abaixo.
function getConnectionConfig() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

const database = { query };

export default database;
