import express from "express";
import pdf from "html-pdf";
import { marked } from "marked";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { content } = req.body;
    if (!content)
      return res.status(400).json({ error: "Conteúdo é obrigatório" });

    const htmlContent = `
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
            h1, h2, h3, h4 { color: #333; }
            strong { font-weight: bold; }
            ul { margin: 0 0 1rem 1.5rem; }
            li { margin-bottom: 0.5rem; }
          </style>
        </head>
        <body>${marked(content)}</body>
      </html>
    `;

    pdf.create(htmlContent).toBuffer((err, buffer) => {
      if (err) return res.status(500).json({ error: "Erro ao gerar PDF" });

      res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=feedback.pdf",
        "Content-Length": buffer.length,
      });
      res.send(buffer);
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro no servidor" });
  }
});

export default router;
