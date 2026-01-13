import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import History from "./components/History";
import UploadBox from "./components/UploadBox";
import ResultBox from "./components/ResultBox";
import { HistoryProvider } from "./contexts/HistoryContext";

function App() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <HistoryProvider>
      <div className="flex flex-col min-h-screen bg-gray-100">
        <Header />

        <UploadBox setResult={setResult} setLoading={setLoading} />

        <ResultBox result={result} loading={loading} />

        <main className="flex-grow max-w-3xl mx-auto p-6">
          <History />
        </main>

        <Footer />
      </div>
    </HistoryProvider>
  );
}

export default App;
