import express from "express";
import { addProduct, getallProductsController, getProductbyId, removeProduct, updateProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/getproducts", getallProductsController);
router.get("/getproduct", getProductbyId);
router.post("/addproduct", addProduct);
router.put("/updateproduct", updateProduct);
router.delete("/deleteproduct", removeProduct);

export default router;