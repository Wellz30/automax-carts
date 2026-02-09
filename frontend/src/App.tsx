import { Routes, Route, Navigate, Link } from "react-router-dom";
import CartsList from "./pages/CartsList";
import CartDetails from "./pages/CartDetails";
import "./app.css";

export default function App() {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <header>
        <img src="/logo.svg"/>
        <h2>Automax • Carts</h2>
        <button className="linkButton" onClick={() => window.location.reload()}>Listar todos os carrinhos</button>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/carts" replace />} />
        <Route path="/carts" element={<CartsList />} />
        <Route path="/carts/:id" element={<CartDetails />} />
      </Routes>
    </div>
  );
}