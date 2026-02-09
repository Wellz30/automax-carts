import { Router } from "express";
import { getCartController, listCartsController, syncController } from "../controllers/carts.controller";

export const cartsRoutes = Router();

cartsRoutes.get("/", listCartsController);
cartsRoutes.get("/:id", getCartController);
cartsRoutes.post("/sync", syncController);