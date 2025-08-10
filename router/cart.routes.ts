import { RequestHandler, Router } from "express";
import { getAllCart, getOneCart, addCart, updateCart, deleteCart } from "../controller/cart.controller";

const cartRouter = Router();

cartRouter.get("/get_all_carts", getAllCart as RequestHandler);
cartRouter.get("/get_one_cart/:id", getOneCart as RequestHandler);
cartRouter.post("/add_cart", addCart as RequestHandler);
cartRouter.put("/update_cart/:id", updateCart as RequestHandler);
cartRouter.delete("/delete_cart/:id", deleteCart as RequestHandler);

export default cartRouter;