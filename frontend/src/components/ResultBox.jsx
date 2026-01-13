import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ResultBox({ result, loading }) {
  const downloadPDF = async () => {
    try {
      const res = await fetch("http://localhost:3000/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: result }),
      });

      if (!res.ok) throw new Error("Falha ao gerar PDF");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "feedback.pdf";
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Erro ao baixar PDF");
    }
  };

  if (loading) {
    return (
      <div className="mt-10 flex justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="mt-6 bg-white p-6 rounded-lg shadow border border-gray-200 w-full max-w-3xl mx-auto">
      <div className="text-gray-800 whitespace-pre-wrap break-words">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => (
              <p className="font-bold text-xl mt-3 mb-1">{children}</p>
            ),
            h3: ({ children }) => (
              <p className="font-semibold text-lg mt-2 mb-1">{children}</p>
            ),
            p: ({ children }) => <p className="mb-1.5">{children}</p>,
            li: ({ children }) => (
              <li className="ml-4 list-disc mb-1">{children}</li>
            ),
            strong: ({ children }) => (
              <strong className="font-bold">{children}</strong>
            ),
          }}
        >
          {result}
        </ReactMarkdown>
      </div>

      <button
        onClick={downloadPDF}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Baixar feedback em PDF
      </button>
    </div>
  );
}
