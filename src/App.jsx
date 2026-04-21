import { useState, useEffect, useRef } from "react";

const HISTORY_KEY = "fnc_history";
const MAX_HISTORY = 20;

const VERDICT_CONFIG = {
  REAL: { color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/30", dot: "bg-emerald-400", label: "REAL" },
  FAKE: { color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/30", dot: "bg-red-400", label: "FAKE" },
  UNCERTAIN: { color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/30", dot: "bg-amber-400", label: "UNCERTAIN" },
};

function ScoreBar({ label, value, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { setTimeout(() => setWidth(value), 100); }, [value]);
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-400 font-mono uppercase tracking-widest">{label}</span>
        <span className={`font-bold font-mono ${color}`}>{value}%</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color === "text-emerald-400" ? "bg-emerald-400" : "bg-red-400"}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function Pill({ text, type }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium mr-1.5 mb-1.5 ${
      type === "red" ? "bg-red-400/10 text-red-400 border border-red-400/20" : "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
    }`}>
      {text}
    </span>
  );
}

function HighlightedText({ text, suspiciousWords = [], positiveIndicators = [] }) {
  const truncated = text.length > 600 ? text.slice(0, 600) + "…" : text;
  const parts = [];
  let remaining = truncated;
  const allMarked = [
    ...suspiciousWords.map(w => ({ word: w, type: "red" })),
    ...positiveIndicators.map(w => ({ word: w, type: "green" })),
  ].sort((a, b) => b.word.length - a.word.length);

  const regex = new RegExp(`(${allMarked.map(m => m.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  const tokens = remaining.split(regex);
  return (
    <div className="mt-4">
      <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-2">Highlighted Preview</div>
      <div className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-4 text-sm text-slate-300 leading-relaxed font-mono">
        {tokens.map((token, i) => {
          const match = allMarked.find(m => m.word.toLowerCase() === token.toLowerCase());
          if (match) {
            return (
              <mark key={i} className={match.type === "red" ? "bg-red-500/20 text-red-300 rounded px-0.5" : "bg-emerald-500/20 text-emerald-300 rounded px-0.5"}>
                {token}
              </mark>
            );
          }
          return <span key={i}>{token}</span>;
        })}
      </div>
      <div className="flex gap-4 mt-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-500"><span className="inline-block w-3 h-3 rounded bg-red-500/20 border border-red-400/30" />Suspicious</div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500"><span className="inline-block w-3 h-3 rounded bg-emerald-500/20 border border-emerald-400/30" />Credible</div>
      </div>
    </div>
  );
}

function ResultCard({ result, originalText, showHighlight }) {
  const cfg = VERDICT_CONFIG[result.verdict] || VERDICT_CONFIG.UNCERTAIN;
  return (
    <div className="animate-fade-in mt-6">
      <div className={`rounded-2xl border ${cfg.border} ${cfg.bg} p-5 mb-4`}>
        <div className="flex items-center justify-between mb-4">
          <span className={`px-4 py-1.5 rounded-full text-sm font-bold font-mono tracking-widest border ${cfg.border} ${cfg.color}`}>
            ● {cfg.label}
          </span>
          <div className="text-right">
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">Confidence</div>
            <div className="text-sm font-bold text-slate-300 font-mono">{result.confidence}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 uppercase tracking-widest font-mono">Tone</div>
            <div className="text-sm font-bold text-slate-300 font-mono">{result.sentiment}</div>
          </div>
        </div>
        <ScoreBar label="Real Probability" value={result.realScore} color="text-emerald-400" />
        <ScoreBar label="Fake Probability" value={result.fakeScore} color="text-red-400" />
      </div>

      <div className="bg-slate-900/60 border border-slate-700/40 rounded-xl p-4 mb-4">
        <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-2">Analysis Summary</div>
        <p className="text-slate-300 text-sm leading-relaxed">{result.summary}</p>
      </div>

      {result.redFlags?.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-2">Red Flags</div>
          <div>{result.redFlags.map((f, i) => <Pill key={i} text={f} type="red" />)}</div>
        </div>
      )}

      {result.greenFlags?.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-2">Credibility Signals</div>
          <div>{result.greenFlags.map((f, i) => <Pill key={i} text={f} type="green" />)}</div>
        </div>
      )}

      {showHighlight && originalText && (
        <HighlightedText
          text={originalText}
          suspiciousWords={result.suspiciousWords || []}
          positiveIndicators={result.positiveIndicators || []}
        />
      )}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-2 border-slate-700 rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-red-400 rounded-full animate-spin" />
      </div>
      <div className="text-slate-400 text-sm font-mono animate-pulse">Analyzing credibility signals…</div>
    </div>
  );
}

function ErrorCard({ message }) {
  return (
    <div className="mt-6 bg-red-950/30 border border-red-500/30 rounded-xl p-4">
      <div className="text-red-400 font-bold font-mono mb-1">⚠ Analysis Failed</div>
      <div className="text-red-300/70 text-sm">{message}</div>
    </div>
  );
}

async function analyzeContent(content) {
  const prompt = `You are a misinformation detection expert. Analyze the following article/text and return ONLY a valid JSON object with no markdown, no code fences, no extra text. The JSON must have exactly these fields:
- verdict: "REAL", "FAKE", or "UNCERTAIN"
- realScore: integer 0-100 (probability this is real)
- fakeScore: integer 0-100 (probability this is fake)
- confidence: "High", "Medium", or "Low"
- sentiment: one of "Balanced", "Sensationalist", "Alarmist", "Neutral", "Misleading", "Objective"
- suspiciousWords: array of specific words/short phrases found in the text that are suspicious or sensationalist (max 10)
- positiveIndicators: array of specific words/short phrases found in the text that indicate credibility (max 10)
- redFlags: array of short descriptive red flag labels (e.g. "No author credited", "Emotional language") (max 6)
- greenFlags: array of short credibility signal labels (e.g. "Cites named sources", "Verifiable statistics") (max 6)
- summary: 2-3 sentence plain English explanation of the verdict

Article/Text to analyze:
${content}

Return ONLY the JSON object.`;

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("Gemini API Key missing in environment variables.");

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      }
    }),
  });

  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

export default function FakeNewsDetector() {
  const [tab, setTab] = useState("check");
  const [inputMode, setInputMode] = useState("text");
  const [textInput, setTextInput] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      setHistory(stored);
    } catch { setHistory([]); }
  }, []);

  const saveToHistory = (item) => {
    setHistory(prev => {
      const next = [item, ...prev].slice(0, MAX_HISTORY);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleAnalyze = async () => {
    const content = inputMode === "text" ? textInput.trim() : urlInput.trim();
    if (!content) return;
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const analysisInput = inputMode === "url" ? `URL: ${content}\nPlease analyze this URL for credibility signals.` : content;
      const data = await analyzeContent(analysisInput);
      setResult(data);
      saveToHistory({
        id: Date.now(),
        snippet: content.slice(0, 120),
        result: data,
        originalText: inputMode === "text" ? content : null,
        isUrl: inputMode === "url",
        timestamp: new Date().toISOString(),
      });
    } catch (e) {
      setError(e.message || "Unexpected error during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setTextInput(""); setUrlInput(""); setResult(null); setError(null);
  };

  const clearHistory = () => {
    setHistory([]); localStorage.removeItem(HISTORY_KEY); setSelectedHistory(null);
  };

  const currentText = inputMode === "text" ? textInput : "";

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-slate-100" style={{ fontFamily: "'DM Mono', 'Courier New', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        .font-display { font-family: 'Syne', sans-serif; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.4s ease-out both; }
        @keyframes scan { 0%,100%{opacity:.3} 50%{opacity:1} }
        .scan-line { animation: scan 2s ease-in-out infinite; }
      `}</style>

      {/* Header */}
      <div className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <div className="font-display text-xl font-bold tracking-tight">
              <span className="text-red-400">VERITY</span>
              <span className="text-slate-100">CHECK</span>
            </div>
            <div className="text-slate-600 text-xs font-mono tracking-widest uppercase mt-0.5">AI-powered credibility scanner</div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 scan-line" />
            <span className="text-emerald-400 text-xs font-mono">LIVE</span>
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <div className="max-w-2xl mx-auto px-4 pt-4">
        <div className="flex gap-1 bg-slate-900/60 border border-slate-800/50 rounded-xl p-1 mb-6">
          {[["check", "Check Article"], ["history", `History (${history.length})`]].map(([key, label]) => (
            <button
              key={key}
              onClick={() => { setTab(key); setSelectedHistory(null); }}
              className={`flex-1 py-2 rounded-lg text-sm font-mono font-medium transition-all duration-200 ${
                tab === key ? "bg-slate-700 text-slate-100 shadow-sm" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Check Tab */}
        {tab === "check" && (
          <div>
            {/* Input Mode Toggle */}
            <div className="flex gap-1 mb-4">
              {[["text", "Paste Text"], ["url", "Enter URL"]].map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => setInputMode(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-150 ${
                    inputMode === mode ? "bg-red-500/20 text-red-400 border border-red-500/30" : "text-slate-500 hover:text-slate-300 border border-slate-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Input Area */}
            {inputMode === "text" ? (
              <textarea
                className="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl p-4 text-sm text-slate-300 placeholder-slate-600 resize-none focus:outline-none focus:border-slate-500 transition-colors font-mono leading-relaxed"
                rows={7}
                placeholder="Paste article text here…"
                value={textInput}
                onChange={e => setTextInput(e.target.value)}
              />
            ) : (
              <input
                className="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl px-4 py-3.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-slate-500 transition-colors font-mono"
                type="url"
                placeholder="https://example.com/article"
                value={urlInput}
                onChange={e => setUrlInput(e.target.value)}
              />
            )}

            {/* Buttons */}
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAnalyze}
                disabled={loading || !(inputMode === "text" ? textInput.trim() : urlInput.trim())}
                className="flex-1 bg-red-500 hover:bg-red-400 disabled:bg-slate-800 disabled:text-slate-600 text-white font-mono font-medium text-sm py-2.5 rounded-xl transition-all duration-150"
              >
                {loading ? "Analyzing…" : "Analyze"}
              </button>
              <button
                onClick={handleClear}
                className="px-5 bg-slate-800 hover:bg-slate-700 text-slate-400 font-mono text-sm py-2.5 rounded-xl transition-all duration-150"
              >
                Clear
              </button>
            </div>

            {loading && <LoadingSpinner />}
            {error && <ErrorCard message={error} />}
            {result && !loading && (
              <ResultCard result={result} originalText={currentText} showHighlight={inputMode === "text"} />
            )}
          </div>
        )}

        {/* History Tab */}
        {tab === "history" && (
          <div>
            {selectedHistory ? (
              <div>
                <button
                  onClick={() => setSelectedHistory(null)}
                  className="text-slate-500 hover:text-slate-300 text-xs font-mono mb-4 flex items-center gap-1"
                >
                  ← Back to history
                </button>
                <ResultCard
                  result={selectedHistory.result}
                  originalText={selectedHistory.originalText}
                  showHighlight={!selectedHistory.isUrl}
                />
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs text-slate-500 font-mono uppercase tracking-widest">
                    {history.length} {history.length === 1 ? "entry" : "entries"}
                  </div>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="text-xs text-red-400/70 hover:text-red-400 font-mono transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {history.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-4xl mb-3 opacity-20">⬜</div>
                    <div className="text-slate-600 font-mono text-sm">No history yet. Analyze an article to get started.</div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {history.map((item) => {
                      const cfg = VERDICT_CONFIG[item.result?.verdict] || VERDICT_CONFIG.UNCERTAIN;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setSelectedHistory(item)}
                          className="w-full text-left bg-slate-900/50 border border-slate-800/60 hover:border-slate-600/60 rounded-xl px-4 py-3 transition-all duration-150 flex items-start gap-3"
                        >
                          <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                          <div className="flex-1 min-w-0">
                            <div className="text-slate-300 text-xs font-mono truncate">{item.snippet}</div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs font-mono font-bold ${cfg.color}`}>{item.result?.verdict}</span>
                              <span className="text-slate-600 text-xs font-mono">{item.result?.realScore}% real</span>
                            </div>
                          </div>
                          <div className="text-slate-600 text-xs font-mono flex-shrink-0">
                            {new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        <div className="h-12" />
      </div>
    </div>
  );
}