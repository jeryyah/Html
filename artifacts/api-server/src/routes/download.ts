import { Router } from "express";
import path from "path";
import fs from "fs";

const router = Router();

router.get("/download", (req, res) => {
  const filePath = path.resolve("/home/runner/workspace/payment-lann.html");
  if (!fs.existsSync(filePath)) {
    res.status(404).json({ error: "File not found" });
    return;
  }
  res.setHeader("Content-Disposition", 'attachment; filename="payment-lann.html"');
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.sendFile(filePath);
});

export default router;
