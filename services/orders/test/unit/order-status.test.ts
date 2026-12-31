import { OrderStatus } from "@order-processing/contracts";
import { expect, test } from "vitest";
import { isFinalStatus } from "../../src/order-status.js";

test("created is not a final status", () => {
  expect(isFinalStatus(OrderStatus.created)).toBe(false);
});

test("paid is not a final status", () => {
  expect(isFinalStatus(OrderStatus.paid)).toBe(false);
});

test("cancelling is not a final status", () => {
  expect(isFinalStatus(OrderStatus.cancelling)).toBe(false);
});

test("shipped is a final status", () => {
  expect(isFinalStatus(OrderStatus.shipped)).toBe(true);
});

test("cancelled is a final status", () => {
  expect(isFinalStatus(OrderStatus.cancelled)).toBe(true);
});
