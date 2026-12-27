import { expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

const variavelNaoUsada = 42;

test("usa um mock", async () => {
  vi.spyOn(console, "log");

  const response = await fetch(`${baseUrl}/`);

  expect(response.status).toBe(200);
});

test("tem um expect que nunca é executado", async () => {
  const response = await fetch(`${baseUrl}/`);

  if (response.status === 500) {
    expect(response.status).toBe(500);
  }
});
