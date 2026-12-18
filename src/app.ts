import express from "express";
import { applyDiscount } from "./pricing";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/quote", (req, res) => {
  const price = Number(req.body?.price);
  const rate = Number(req.body?.rate);
  if (!Number.isFinite(price) || !Number.isFinite(rate)) {
    return res.status(400).json({ error: "price and rate must be numbers" });
  }
  try {
    res.json({ total: applyDiscount(price, rate) });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "invalid input" });
  }
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`playground listening on ${port}`);
});

export default app;
