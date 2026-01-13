import express from "express";
import multer from "multer";
import { extractText } from "../services/extractText.js";
import { analyzeResume } from "../services/openai.js";
import historyService from "../services/history.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Arquivo é obrigatório" });
    }

    const text = await extractText(req.file);

    const refinedPrompt = `
Analise este currículo com foco em clareza, destaque de conquistas e sugestões práticas.

- Produza o feedback de forma legível e bem formatada
- Use markdown
- Use seções:
  ## Resumo Geral
  ## Pontos Fortes
  ## Pontos de Melhoria
  ## Sugestões Práticas
  ## Score Final (0 a 10)
- Seja motivador, amigável e específico
- Sugira exemplos de frases que o candidato pode usar

Currículo:
${text}
`;

    const aiResponse = await analyzeResume(refinedPrompt);

    const firstLine = text.split("\n")[0] || "Desconhecido";
    const nameMatch = firstLine.match(/[A-Z][a-z]+(?:\s[A-Z][a-z]+)*/);
    const personName = nameMatch ? nameMatch[0] : "Desconhecido";

    historyService.saveHistory({
      content: text,
      feedback: aiResponse,
      summary: `Currículo de ${personName}`,
      date: new Date().toISOString(),
    });

    return res.json({
      id: Date.now(),
      result: aiResponse,
    });
  } catch (error) {
    console.error("Erro ao analisar currículo:", error);

    if (error?.code === "rate_limit_exceeded" || error?.status === 429) {
      return res.status(429).json({
        error:
          "Limite de requisições atingido. Aguarde alguns segundos e tente novamente.",
      });
    }

    return res.status(500).json({
      error: "Erro interno ao analisar currículo",
    });
  }
});

export default router;
