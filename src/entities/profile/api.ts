import { http } from "@/shared/api/http";

import type { OrderItem, OrdersResponse } from "./model";

function extractFirstOrder(payload: unknown): OrderItem | null {
  const anyData = payload as any;

  if (Array.isArray(anyData)) return (anyData[0] ?? null) as OrderItem | null;
  if (Array.isArray(anyData?.data)) return (anyData.data[0] ?? null) as OrderItem | null;
  if (Array.isArray(anyData?.orders)) return (anyData.orders[0] ?? null) as OrderItem | null;
  if (anyData?.order && typeof anyData.order === "object") return anyData.order as OrderItem;
  if (anyData && typeof anyData === "object") return anyData as OrderItem;

  return null;
}

export async function getOrders(): Promise<OrdersResponse> {
  const { data } = await http.get<OrdersResponse>("/profile/get-orders");
  return data;
}

export async function getOrdersByTrackCode(trackCode: string): Promise<OrdersResponse> {
  const { data } = await http.get<OrdersResponse>("/profile/get-orders", {
    params: { track_code: trackCode },
  });
  return data;
}

export async function findOrderByTrackCode(trackCode: string): Promise<OrderItem | null> {
  const findResp = await http.get<unknown>("/profile/find-order", {
    params: { data: trackCode },
  });
  const fromFind = extractFirstOrder(findResp.data);
  if (fromFind) return fromFind;

  try {
    const list = await getOrdersByTrackCode(trackCode);
    return extractFirstOrder(list);
  } catch (e: any) {
    // Some backends require auth for /profile/get-orders.
    // If not authorized, treat it as "not found" instead of failing the whole search.
    if (e?.status === 401 || e?.status === 403) return null;
    throw e;
  }
}
