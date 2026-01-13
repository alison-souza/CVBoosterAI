import { useState } from "react";
import UploadBox from "../components/UploadBox";
import ResultBox from "../components/ResultBox";

export default function Home() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow max-w-3xl mx-auto p-6">
        <UploadBox
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
        />

        <ResultBox result={result} loading={loading} />
      </main>
    </div>
  );
}
