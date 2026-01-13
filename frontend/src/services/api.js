import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const getHistory = () => api.get("/history");
export const deleteHistoryItem = (id) => api.delete(`/history/${id}`);
export const deleteAllHistory = () => api.delete("/history/all");

export async function analyzeResume(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("http://localhost:3000/analyze", {
    method: "POST",
    body: formData,
  });

  return response.json();
}
