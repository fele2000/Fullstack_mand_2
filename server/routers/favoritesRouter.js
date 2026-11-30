import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = Router();

router.get("/api/favorites", isAuthenticated, (req, res) => {
  res.send({ data: "ok" });
});

export default router;
