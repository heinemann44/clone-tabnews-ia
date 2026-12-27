import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna a data atual e o estado do banco", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);

  expect(response.status).toBe(200);

  const body = await response.json();

  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
  expect(Date.now() - Date.parse(body.updated_at)).toBeLessThan(5000);

  expect(body.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    opened_connections: 1,
  });
});
