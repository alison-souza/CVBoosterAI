import { useEffect } from "react";
import {
  getHistory,
  deleteHistoryItem,
  deleteAllHistory,
} from "../services/api";
import { useHistory } from "../contexts/HistoryContext";

export default function History() {
  const {
    history: items,
    setAllHistory,
    removeHistoryItem,
    clearHistory,
  } = useHistory();

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await getHistory();
        setAllHistory(res.data);
      } catch (err) {
        console.error("Erro ao carregar histórico:", err);
      }
    };
    loadHistory();
  }, [setAllHistory]);

  const extractName = (text) => {
    const lines = text.split("\n").map((line) => line.trim());
    return lines.find((line) => line.length > 0) || "Candidato";
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteHistoryItem(id);
      removeHistoryItem(id);
    } catch (err) {
      console.error("Erro ao excluir item:", err);
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm("Deseja realmente excluir todo o histórico?")) return;
    try {
      await deleteAllHistory();
      clearHistory();
    } catch (err) {
      console.error("Erro ao excluir histórico:", err);
    }
  };

  return (
    <div className="mt-12 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Histórico de Análises
        </h2>

        {items.length > 0 && (
          <button
            onClick={handleDeleteAll}
            className="flex items-center gap-2 text-sm bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition"
          >
            Limpar histórico
          </button>
        )}
      </div>

      {/* Empty state */}
      {items.length === 0 && (
        <div className="text-center text-gray-500 py-12 border border-dashed rounded-lg">
          <p className="text-lg">Nenhuma análise ainda</p>
          <p className="text-sm mt-1">
            Seus currículos analisados aparecerão aqui.
          </p>
        </div>
      )}

      {/* History list */}
      <div className="space-y-4">
        {items
          .filter((item) => item.id)
          .map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition flex justify-between items-center"
            >
              <div>
                <p className="text-xs text-gray-500">
                  {new Date(item.date).toLocaleString()}
                </p>
                <p className="font-semibold text-gray-800 mt-1">
                  Currículo de {extractName(item.content)}
                </p>
              </div>

              <button
                onClick={() => handleDeleteItem(item.id)}
                className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
              >
                Excluir
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
