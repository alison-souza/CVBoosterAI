import express from "express";
import historyService from "../services/history.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(historyService.getHistory());
});

router.post("/", (req, res) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: "Conteúdo é obrigatório" });
  }

  const newItem = historyService.saveHistory({ content });
  res.json(newItem);
});

router.delete("/all", (req, res) => {
  historyService.deleteAllHistory();
  res.json({ success: true });
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }

  historyService.deleteHistoryItem(id);
  res.json({ success: true });
});

export default router;
