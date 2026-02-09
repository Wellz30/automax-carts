import { getCartById, listCarts } from "../repositories/carts.repository";

export async function getCarts(filters: { userId?: number; dateFrom?: Date; dateTo?: Date }) {
  return listCarts(filters);
}

export async function getCart(id: number) {
  return getCartById(id);
}