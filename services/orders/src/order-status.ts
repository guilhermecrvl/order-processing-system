import { OrderStatus } from "@order-processing/contracts";

export function isFinalStatus(status: OrderStatus) {
  if (status !== OrderStatus.created) return true;

  return false;
}
