import { RequestHandler, Router } from "express";
import { addPurchase, getAllPurchases, getOnePurchase, returnPurchase,  } from "../controller/purchase.controller";

const purchaseRouter = Router();

purchaseRouter.get("/get_all_purchases", getAllPurchases as RequestHandler);
purchaseRouter.get("/get_one_purchase/:id", getOnePurchase as RequestHandler);
purchaseRouter.post("/add_purchase", addPurchase as RequestHandler);
purchaseRouter.patch("/return_purchase/:id", returnPurchase as RequestHandler);

export default purchaseRouter;