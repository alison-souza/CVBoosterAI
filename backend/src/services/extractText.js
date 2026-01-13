import pdf from "pdf-parse";
import mammoth from "mammoth";

export async function extractText(file) {
  if (!file) throw new Error("Nenhum arquivo enviado");

  if (file.mimetype === "application/pdf") {
    const data = await pdf(file.buffer);
    return data.text;
  }

  if (
    file.mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({
      buffer: file.buffer,
    });
    return result.value;
  }

  throw new Error("Formato não suportado");
}
