import { Router } from "express";

// Example placeholder routes
const router = Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// TODO: attach module routes here
// router.use("/users", userRoutes);
// router.use("/products", productRoutes);

export default router;
