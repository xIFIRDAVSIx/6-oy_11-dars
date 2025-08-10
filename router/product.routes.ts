import { RequestHandler, Router } from "express";
import { getAllProducts, getOneProduct, addProduct, updateProduct, deleteProduct, bestSellingProducts, getFlashSales, addFlashSale, updateFlashSale, deleteFlashSales } from "../controller/products.controller";

const productRouter = Router();

productRouter.get("/get_all_products", getAllProducts as RequestHandler);
productRouter.get("/get_one_product/:id", getOneProduct as RequestHandler);
productRouter.post("/add_product", addProduct as RequestHandler);
productRouter.put("/update_product/:id", updateProduct as RequestHandler);
productRouter.delete("/delete_product/:id", deleteProduct as RequestHandler);
productRouter.get("/best_selling_products", bestSellingProducts as RequestHandler);
productRouter.get('/get_flash_sales', getFlashSales as RequestHandler);
productRouter.post('/add_flash_sales/:id', addFlashSale as RequestHandler);
productRouter.patch('/update_flash_sales/:id', updateFlashSale as RequestHandler);
productRouter.delete('/delete_flash_sales/:id', deleteFlashSales as RequestHandler);

export default productRouter;