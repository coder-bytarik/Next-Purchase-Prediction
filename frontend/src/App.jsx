// frontend/src/App.jsx
import React, { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/predict"; // FastAPI address

function App() {
  const [Recency, setRecency] = useState(30);
  const [Frequency, setFrequency] = useState(10);
  const [Monetary, setMonetary] = useState(1200);
  const [Tenure, setTenure] = useState(250);
  const [Avg_Basket_Value, setAvg_Basket_Value] = useState(50);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const features = {
    Recency,
    Frequency,
    Monetary,
    Tenure,
    Avg_Basket_Value,
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(features),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        `Tahmin hatası: API bağlantısı kesik veya veriler yanlış. Lütfen konsolu kontrol edin.`
      );
      console.error("API Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getResultColor = (prob) => {
    if (prob > 0.75) return "bg-green-100 text-green-800 border-green-400";
    if (prob > 0.5) return "bg-yellow-100 text-yellow-800 border-yellow-400";
    return "bg-red-100 text-red-800 border-red-400";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-6 border-b pb-2">
          🛍️ Next Purchase Predictor
        </h1>
        <p className="text-gray-500 mb-8">
          Müşteri geçmişine dayalı olarak sonraki 90 gün içindeki satın alma
          olasılığını tahmin edin.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <InputSlider
            label="Recency (Gün)"
            min={0}
            max={365}
            value={Recency}
            setter={setRecency}
            unit="Gün"
          />
          <InputSlider
            label="Frequency (Adet)"
            min={1}
            max={100}
            value={Frequency}
            setter={setFrequency}
            unit="Adet"
          />
          <InputSlider
            label="Monetary (Harcama)"
            min={0}
            max={10000}
            value={Monetary}
            setter={setMonetary}
            unit="TL"
            step={100}
          />
          <InputSlider
            label="Tenure (Müşteri Ömrü - Gün)"
            min={0}
            max={700}
            value={Tenure}
            setter={setTenure}
            unit="Gün"
          />
          <InputSlider
            label="Ort. Sepet Değeri"
            min={1}
            max={500}
            value={Avg_Basket_Value}
            setter={setAvg_Basket_Value}
            unit="TL"
            step={5}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 mt-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition duration-200 disabled:bg-indigo-300"
        >
          {loading ? "Tahmin Ediliyor..." : "Tahmini Başlat"}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-100 text-red-800 rounded-lg border border-red-400">
            {error}
          </div>
        )}

        {result && (
          <div
            className={`mt-6 p-6 rounded-xl border-2 ${getResultColor(result.prediction_probability)} transition duration-300`}
          >
            <h2 className="text-xl font-bold mb-3">Sonuç</h2>
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium">Olasılık:</span>
              <span className="text-2xl font-extrabold">
                {(result.prediction_probability * 100).toFixed(2)}%
              </span>
            </div>
            <p className="mt-2 text-sm italic">
              Etiket: {result.prediction_label}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Custom Input Component (Tailwind)
const InputSlider = ({ label, min, max, value, setter, unit, step = 1 }) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => setter(Number(e.target.value))}
      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg"
    />
    <div className="mt-1 text-right text-indigo-600 font-semibold">
      {value} {unit}
    </div>
  </div>
);

export default App;
