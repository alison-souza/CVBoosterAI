import express from "express";
import cors from "cors";
import analyzeRoute from "./routes/analyze.js";
import historyRoute from "./routes/history.js";
import pdfRoute from "./routes/pdf.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/analyze", analyzeRoute);
app.use("/history", historyRoute);
app.use("/pdf", pdfRoute);

app.get("/", (req, res) => res.send("Servidor rodando!"));

export default app;
