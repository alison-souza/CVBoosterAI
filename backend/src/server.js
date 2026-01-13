// server.js
import dotenv from "dotenv";
dotenv.config();

import path from "path";
import { fileURLToPath } from "url";
import app from "./app.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

console.log("API KEY carregada?", !!process.env.OPENAI_API_KEY);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
