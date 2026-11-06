import { Router } from "express";

const router = Router();

router.get("/api/commanders", (req, res) => {
  res.send({ data: "ok" });
});

export default router;
