import { useState } from "react";
import { analyzeResume } from "../services/api";
import { useHistory } from "../contexts/HistoryContext";

export default function UploadBox({ setResult, setLoading }) {
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addHistoryItem } = useHistory();

  async function handleAnalyze() {
    if (!file) {
      alert("Selecione um currículo");
      return;
    }

    setIsSubmitting(true);
    setLoading(true);
    setResult("");

    await new Promise((resolve) => setTimeout(resolve, 0));

    try {
      const data = await analyzeResume(file);

      setResult(data.result || "Nenhum resultado retornado.");

      addHistoryItem({
        id: Date.now(),
        content: data.result || "Currículo enviado",
        date: new Date().toISOString(),
      });
    } catch (err) {
      console.error("Erro ao analisar currículo:", err);
      setResult("Erro ao analisar currículo. Tente novamente.");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
      setFile(null);
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto mb-6">
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4 w-full"
      />

      <button
        onClick={handleAnalyze}
        className="w-full mt-4 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition flex items-center justify-center"
      >
        {isSubmitting ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          "Analisar currículo"
        )}
      </button>
    </div>
  );
}
