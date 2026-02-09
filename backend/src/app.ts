import express from "express";
import cors from "cors";
import { cartsRoutes } from "./routes/carts.routes";
import { errorHandler } from "./middlewares/errorHandler";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/carts", cartsRoutes);

  app.use(errorHandler);
  return app;
}