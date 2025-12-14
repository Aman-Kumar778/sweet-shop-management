import { Router } from "express";
import { SweetController } from "../controllers/sweet.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { adminMiddleware } from "../middleware/admin.middleware";

const router = Router();

// Protected routes
router.get("/", authMiddleware, SweetController.getAllSweets);

// Admin routes
router.post("/", authMiddleware, adminMiddleware, SweetController.createSweet);
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  SweetController.updateSweet
);
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  SweetController.deleteSweet
);

// Inventory
router.get("/search", authMiddleware, SweetController.searchSweets);

router.post("/:id/purchase", authMiddleware, SweetController.purchaseSweet);
router.post(
  "/:id/restock",
  authMiddleware,
  adminMiddleware,
  SweetController.restockSweet
);

export default router;
