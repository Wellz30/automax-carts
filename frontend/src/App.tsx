import { Routes, Route, Navigate, Link } from "react-router-dom";
import CartsList from "./pages/CartsList";
import CartDetails from "./pages/CartDetails";

export default function App() {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Automax • Carts</h2>
        <Link to="/carts">Lista</Link>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/carts" replace />} />
        <Route path="/carts" element={<CartsList />} />
        <Route path="/carts/:id" element={<CartDetails />} />
      </Routes>
    </div>
  );
}