import { prisma } from "../lib/prisma";

export async function listCarts(filters: { userId?: number; dateFrom?: Date; dateTo?: Date }) {
  const where: any = {};
  if (filters.userId !== undefined) where.userId = filters.userId;
  if (filters.dateFrom || filters.dateTo) {
    where.date = {};
    if (filters.dateFrom) where.date.gte = filters.dateFrom;
    if (filters.dateTo) where.date.lte = filters.dateTo;
  }

  const carts = await prisma.cart.findMany({
    where,
    orderBy: { id: "asc" },
    include: { items: true },
  });

  return carts.map((c) => ({
    id: c.id,
    userId: c.userId,
    date: c.date.toISOString(),
    totalQuantity: c.items.reduce((sum, it) => sum + it.quantity, 0),
  }));
}

export async function getCartById(id: number) {
  const cart = await prisma.cart.findUnique({
    where: { id },
    include: { items: true },
  });

  if (!cart) return null;

  const totalQuantity = cart.items.reduce((sum, it) => sum + it.quantity, 0);

  return {
    id: cart.id,
    userId: cart.userId,
    date: cart.date.toISOString(),
    totalQuantity,
    items: cart.items.map((it) => ({ productId: it.productId, quantity: it.quantity })),
  };
}