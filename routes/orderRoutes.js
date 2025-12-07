import express from "express";

import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { authMiddleware } from "../middlewares/auth_middleware.js";

const router = express.Router();

router.post("/createorder", authMiddleware, createOrder);
router.get("/myorders", authMiddleware, getMyOrders);
router.get("/myorders/:id", authMiddleware, getOrderById);
// router.patch("/:id/status", authMiddleware, adminMiddleware, updateOrderStatus);

export default router;
