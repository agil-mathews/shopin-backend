import express from "express";
import { authMiddleware } from "../middlewares/auth_middleware.js";

import {
  getProfile,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  getAllAddresses
} from "../controllers/profileController.js";

const router = express.Router();

router.get("/currentuser", authMiddleware, getProfile);
router.put("/updateprofile", authMiddleware, updateProfile);

router.post("/addaddress", authMiddleware, addAddress);
router.get("/getalladdress", authMiddleware, getAllAddresses);
router.put("/updateaddress/:addressId", authMiddleware, updateAddress);
router.delete("/deleteaddress/:addressId", authMiddleware, deleteAddress);

export default router;
