import { OrderStatus } from "@order-processing/contracts";

export function isFinalStatus(status: OrderStatus) {
  switch (status) {
    case OrderStatus.shipped:
    case OrderStatus.cancelled:
      return true;
    default:
      return false;
  }
}
