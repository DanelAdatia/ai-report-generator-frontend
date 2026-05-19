import { useState } from "react";
import "./App.css";

const MODES = [
  { key: "business", label: "Business", icon: "💼" },
  { key: "technical", label: "Technical", icon: "⚙️" },
  { key: "general", label: "General", icon: "💡" },
];

export default function App() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("business");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `${process.env.REACT_APP_API_URL}/generate-report`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, type: mode }),
        }
      );

      const data = await res.json();

      if (!data.success) throw new Error(data.error || "Error");

      setResult(data.data);
    } catch (e) {
      setError("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="inner">

        {/* Header */}
        <div>
          <h1 className="title">
            AI <span className="highlight">Report</span> Generator
          </h1>
        </div>

        {/* Input */}
        <div className="card">
          <textarea
            className="textarea"
            placeholder="Describe a real problem for best results..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="controls">
            {MODES.map((m) => (
              <button
                key={m.key}
                onClick={() => setMode(m.key)}
                className={`mode-btn ${mode === m.key ? "active" : ""}`}
              >
                {m.icon} {m.label}
              </button>
            ))}

            <button
              onClick={generate}
              disabled={!text.trim() || loading}
              className="generate-btn"
            >
              {loading ? "Analyzing..." : "Generate Report"}
            </button>
          </div>

          {error && <div className="error">{error}</div>}
        </div>

        {/* Results */}
        {result && (
          <>
            {/* Summary */}
            <div className="section summary">
              <h3>Summary</h3>
              <p>{result.summary}</p>
            </div>

            {/* Insights */}
            <div className="section">
              <h3>Insights</h3>
              {result.insights.map((i, idx) => (
                <div key={idx} className="item">
                  {i}
                </div>
              ))}
            </div>

            {/* Risks */}
            <div className="section">
              <h3>Risks</h3>
              {result.risks.map((r, idx) => (
                <div
                  key={idx}
                  className={`risk ${r.level.toLowerCase()}`}
                >
                  <span>{r.issue}</span>
                  <strong>{r.level}</strong>
                </div>
              ))}
            </div>

            {/* Recommendations */}
            <div className="section">
              <h3>Recommendations</h3>
              {result.recommendations.map((r, idx) => (
                <div key={idx} className="rec">
                  {r}
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}