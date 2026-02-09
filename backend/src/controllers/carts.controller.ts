import type { Request, Response } from "express";
import { z } from "zod";
import { getCart, getCarts } from "../services/carts.service";
import { syncCarts } from "../services/sync.service";

const listQuerySchema = z.object({
  userId: z.coerce.number().int().positive().optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export async function listCartsController(req: Request, res: Response) {
  const q = listQuerySchema.parse(req.query);

  const carts = await getCarts({
    userId: q.userId,
    dateFrom: q.dateFrom ? new Date(q.dateFrom) : undefined,
    dateTo: q.dateTo ? new Date(q.dateTo) : undefined,
  });

  return res.json(carts);
}

export async function getCartController(req: Request, res: Response) {
  const id = z.coerce.number().int().positive().parse(req.params.id);
  const cart = await getCart(id);
  if (!cart) return res.status(404).json({ message: "Cart not found" });
  return res.json(cart);
}

export async function syncController(_req: Request, res: Response) {
  const result = await syncCarts();
  return res.json({ synced: true, count: result.count });
}