import { RequestHandler, Router } from "express";
import { getAllWishlist, getOneWishlist, addWishlist, updateWishlist, deleteWishlist } from "../controller/wishlist.controller";

const wishlistRouter = Router();

wishlistRouter.get("/wishlists", getAllWishlist as RequestHandler);
wishlistRouter.get("/wishlists/:id", getOneWishlist as RequestHandler);
wishlistRouter.post("/wishlists", addWishlist as RequestHandler);
wishlistRouter.put("/wishlists/:id", updateWishlist as RequestHandler);
wishlistRouter.delete("/wishlists/:id", deleteWishlist as RequestHandler);

export default wishlistRouter;