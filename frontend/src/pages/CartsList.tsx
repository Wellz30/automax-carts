import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCarts, syncCarts, type CartListItem } from "../api";
import "../app.css";


function formatDate(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeStyle: "short" }).format(d);
}

export default function CartsList() {
  const [data, setData] = useState<CartListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [userId, setUserId] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const toIsoStart = (d: string) => (d ? new Date(`${d}T00:00:00.000Z`).toISOString() : undefined);
  const toIsoEnd = (d: string) => (d ? new Date(`${d}T23:59:59.999Z`).toISOString() : undefined);

  const params = useMemo(
    () => ({
      userId: userId || undefined,
      dateFrom: toIsoStart(dateFrom),
      dateTo: toIsoEnd(dateTo),
    }),
    [userId, dateFrom, dateTo]
  );

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const carts = await fetchCarts(params);
      setData(carts);
    } catch (e: any) {
      setError(e?.message ?? "Erro inesperado");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ marginTop: 16 }}>
      <div className="divFilters" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "end" }}>
        <div>
          <label>User ID</label>
          <input className="HInput" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="ex: 3" style={{ display: "block" }} />
        </div>
        <div>
          <label>Date from (ISO)</label>
          <input className="HInput" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
        </div>
        <div>
          <label>Date to (ISO)</label>
          <input className="HInput" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
        </div>

        <button className="HButton" onClick={load} disabled={loading}>Filtrar</button>
        <button
        className="HButton"
          onClick={async () => {
            try {
              setLoading(true);
              await syncCarts();
              await load();
            } catch (e: any) {
              setError(e?.message ?? "Erro ao sincronizar");
              setLoading(false);
            }
          }}
          disabled={loading}
        >
          Sincronizar
        </button>
      </div>

      {loading && <p style={{ marginTop: 16 }}>Carregando...</p>}
      {error && <p style={{ marginTop: 16, color: "crimson" }}>{error}</p>}
      {!loading && !error && data.length === 0 && <p style={{ marginTop: 16 }}>Nenhum carrinho encontrado.</p>}

      {!loading && !error && data.length > 0 && (
        <div className="cartsInfo">
          <table style={{ width: "100%", marginTop: 16, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th align="left">ID</th>
                <th align="left">Data</th>
                <th align="left">User</th>
                <th align="left">Qtd. total</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data.map((c) => (
                <tr className="cartInfo" key={c.id}>
                  <td>{c.id}</td>
                  <td>{formatDate(c.date)}</td>
                  <td>{c.userId}</td>
                  <td>{c.totalQuantity}</td>
                  <td><Link className="linkButton" to={`/carts/${c.id}`}>Ver detalhes</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}