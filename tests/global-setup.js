import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Sobe o build de produção antes dos testes e o desliga ao final.
export default async function setup({ provide }) {
  // O `next start` roda em modo produção e não lê o .env.development sozinho.
  process.loadEnvFile(".env.development");

  const server = spawn(process.execPath, [nextBin, "start", "-p", PORT], {
    stdio: ["ignore", "ignore", "pipe"],
  });

  let errors = "";
  server.stderr.on("data", (data) => (errors += data));

  try {
    await waitForServer(server);
  } catch (error) {
    server.kill();
    throw new Error(`${error.message}\n${errors}`);
  }

  provide("baseUrl", BASE_URL);

  return () => {
    server.kill();
  };
}

async function waitForServer(server) {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error("O servidor não ficou pronto em 30 segundos.");
}
