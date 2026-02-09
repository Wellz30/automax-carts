import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCart, type CartDetail } from "../api";
import "../app.css";

function formatDate(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeStyle: "short" }).format(d);
}

export default function CartDetails() {
  const { id } = useParams();
  const [data, setData] = useState<CartDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (!id) throw new Error("ID inválido");
        const cart = await fetchCart(id);
        setData(cart);
      } catch (e: any) {
        setError(e?.message ?? "Erro inesperado");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return (
    <div style={{ marginTop: 16 }}>
      <Link className="linkButton" to="/carts">← Voltar</Link>

      {loading && <p style={{ marginTop: 16 }}>Carregando...</p>}
      {error && <p style={{ marginTop: 16, color: "crimson" }}>{error}</p>}

      {!loading && !error && data && (
        <div style={{ marginTop: 16 }}>
          <h3>Carrinho #{data.id}</h3>
          <p><strong>User:</strong> {data.userId}</p>
          <p><strong>Data:</strong> {formatDate(data.date)}</p>
          <p><strong>Qtd. total:</strong> {data.totalQuantity}</p>

          <h4>Itens</h4>
          {data.items.length === 0 ? (
            <p>Sem itens.</p>
          ) : (
            <div className="cartsInfo">
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th align="left">Product ID</th>
                    <th align="left">Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((it, idx) => (
                    <tr className="cartInfo" key={`${it.productId}-${idx}`}>
                      <td>{it.productId}</td>
                      <td>{it.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}