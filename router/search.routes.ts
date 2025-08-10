import { RequestHandler, Router } from "express";
import { searchProducts } from "../controller/search.controller";

const searchRouter = Router();

searchRouter.get("/search_products", searchProducts as RequestHandler);

export default searchRouter;