import express from "express";
import {
  addToCartController,
  getCartController,
  removeItemController,
  updateQuantityController,
  clearCartController,
} from "../controllers/cartController.js";

const router = express.Router();

// ADD TO CART
router.post("/add", addToCartController);

// GET CART
router.get("/:userId", getCartController);

// REMOVE ITEM
router.post("/remove", removeItemController);

// UPDATE QUANTITY
router.post("/update-quantity", updateQuantityController);

// CLEAR CART
router.post("/clear", clearCartController);

export default router;
