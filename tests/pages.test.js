import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("home retorna 200 e mostra que está em construção", async () => {
  const response = await fetch(`${baseUrl}/`);

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Em construção");
});

test("endereço inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

  expect(response.status).toBe(404);
});

test("home carrega", async () => {
  await fetch(`${baseUrl}/`);
});
