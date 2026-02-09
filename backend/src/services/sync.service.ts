import { http } from "../lib/http";
import { prisma } from "../lib/prisma";

type ExternalCart = {
  id: number;
  userId: number;
  date: string;
  products: { productId: number; quantity: number }[];
};

export async function syncCarts() {
  const { data } = await http.get<ExternalCart[]>("/carts");

  await prisma.$transaction(async (tx) => {
    for (const cart of data) {
      await tx.cart.upsert({
        where: { id: cart.id },
        create: {
          id: cart.id,
          userId: cart.userId,
          date: new Date(cart.date),
        },
        update: {
          userId: cart.userId,
          date: new Date(cart.date),
        },
      });

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      if (cart.products?.length) {
        await tx.cartItem.createMany({
          data: cart.products.map((p) => ({
            cartId: cart.id,
            productId: p.productId,
            quantity: p.quantity,
          })),
        });
      }
    }
  });

  return { count: data.length };
}