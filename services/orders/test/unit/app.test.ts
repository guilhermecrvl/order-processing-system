import { expect, test } from "vitest";
import { buildApp } from "../../src/app.js";

test("GET /health/live returns 200 with status ok", async () => {
  const app = await buildApp();
  const result = await app.inject({ method: "GET", url: "/health/live" });
  expect(result.statusCode).toBe(200);
  expect(result.json()).toEqual({ status: "ok" });
});
