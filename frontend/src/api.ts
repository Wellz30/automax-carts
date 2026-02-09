const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333";

export type CartListItem = {
  id: number;
  userId: number;
  date: string;
  totalQuantity: number;
};

export type CartDetail = CartListItem & {
  items: { productId: number; quantity: number }[];
};

export async function fetchCarts(params?: { userId?: string; dateFrom?: string; dateTo?: string }) {
  const url = new URL(`${API_URL}/carts`);
  if (params?.userId) url.searchParams.set("userId", params.userId);
  if (params?.dateFrom) url.searchParams.set("dateFrom", params.dateFrom);
  if (params?.dateTo) url.searchParams.set("dateTo", params.dateTo);

  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha ao buscar carrinhos");
  return (await res.json()) as CartListItem[];
}

export async function fetchCart(id: string) {
  const res = await fetch(`${API_URL}/carts/${id}`);
  if (res.status === 404) throw new Error("Carrinho não encontrado");
  if (!res.ok) throw new Error("Falha ao buscar carrinho");
  return (await res.json()) as CartDetail;
}

export async function syncCarts() {
  const res = await fetch(`${API_URL}/carts/sync`, { method: "POST" });
  if (!res.ok) throw new Error("Falha ao sincronizar");
  return res.json() as Promise<{ synced: boolean; count: number }>;
}
