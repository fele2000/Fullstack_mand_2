import { Router } from "express";

const router = Router();

router.get("/api/auth/me", (req, res) => {
  res.send({ data: "ok" });
});

router.post("/api/auth/login", (req, res) => {
  res.send({ data: "ok" });
});

router.post("/api/auth/logout", (req, res) => {
  res.send({ data: "ok" });
});

router.post("/api/auth/signup", (req, res) => {
  res.send({ data: "ok" });
});

export default router;
