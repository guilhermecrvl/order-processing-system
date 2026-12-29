import { OrderStatus } from "@order-processing/contracts";
import { expect, test } from "vitest";
import { isFinalStatus } from "./order-status.js";

test("created is not a final status", () => {
  expect(isFinalStatus(OrderStatus.created)).toBe(false);
});

test("shipped is a final status", () => {
  expect(isFinalStatus(OrderStatus.shipped)).toBe(true);
});

test("cancelled is a final status", () => {
  expect(isFinalStatus(OrderStatus.cancelled)).toBe(true);
});
