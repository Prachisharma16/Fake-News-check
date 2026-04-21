import { useState, useEffect } from "react";

const HISTORY_KEY = "fnc_history";
const MAX_HISTORY = 20;

const VERDICT_CONFIG = {
  REAL: { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", dot: "bg-emerald-400", label: "REAL", glow: "shadow-[0_0_15px_rgba(52,211,153,0.3)]" },
  FAKE: { color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/30", dot: "bg-rose-500", label: "FAKE", glow: "shadow-[0_0_15px_rgba(244,63,94,0.3)]" },
  UNCERTAIN: { color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", dot: "bg-amber-400", label: "UNCERTAIN", glow: "shadow-[0_0_15px_rgba(251,191,36,0.3)]" },
};

function ScoreBar({ label, value, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { setTimeout(() => setWidth(value), 300); }, [value]);
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-400 font-medium tracking-wide">{label}</span>
        <span className={`font-bold ${color}`}>{value}%</span>
      </div>
      <div className="h-2 bg-slate-800/80 rounded-full overflow-hidden backdrop-blur-sm shadow-inner">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color.includes("emerald") ? "bg-gradient-to-r from-emerald-600 to-emerald-400" : "bg-gradient-to-r from-rose-600 to-rose-400"}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function Pill({ text, type }) {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mr-2 mb-2 shadow-sm backdrop-blur-md transition-transform hover:scale-105 cursor-default ${
      type === "red" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
    }`}>
      {text}
    </span>
  );
}

function HighlightedText({ text, suspiciousWords = [], positiveIndicators = [] }) {
  const truncated = text.length > 800 ? text.slice(0, 800) + "…" : text;
  
  // Basic highlighting logic
  let highlighted = truncated;
  suspiciousWords.forEach(word => {
    if(!word) return;
    const regex = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    highlighted = highlighted.replace(regex, `<mark class="bg-rose-500/20 text-rose-300 rounded px-1 border-b border-rose-500/30 font-medium">$1</mark>`);
  });
  
  positiveIndicators.forEach(word => {
    if(!word) return;
    const regex = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    highlighted = highlighted.replace(regex, `<mark class="bg-emerald-500/20 text-emerald-300 rounded px-1 border-b border-emerald-500/30 font-medium">$1</mark>`);
  });

  return (
    <div className="mt-6">
      <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
        Text Analysis
      </div>
      <div 
        className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-5 text-sm text-slate-300 leading-relaxed shadow-inner"
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
      <div className="flex gap-5 mt-3 px-1">
        <div className="flex items-center gap-2 text-xs text-slate-400"><span className="inline-block w-3 h-3 rounded-full bg-rose-500/30 border border-rose-500/50 shadow-[0_0_5px_rgba(244,63,94,0.4)]" />Suspicious</div>
        <div className="flex items-center gap-2 text-xs text-slate-400"><span className="inline-block w-3 h-3 rounded-full bg-emerald-500/30 border border-emerald-500/50 shadow-[0_0_5px_rgba(52,211,153,0.4)]" />Credible</div>
      </div>
    </div>
  );
}

function ResultCard({ result, originalText, showHighlight }) {
  const cfg = VERDICT_CONFIG[result.verdict] || VERDICT_CONFIG.UNCERTAIN;
  return (
    <div className="animate-fade-in mt-8">
      <div className={`relative overflow-hidden rounded-2xl border ${cfg.border} bg-slate-900/40 backdrop-blur-xl p-6 mb-6 ${cfg.glow}`}>
        <div className={`absolute top-0 left-0 w-full h-1 ${cfg.dot} opacity-70`} />
        
        <div className="flex items-center justify-between mb-6">
          <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider border ${cfg.border} ${cfg.bg} ${cfg.color}`}>
            <span className={`w-2 h-2 rounded-full ${cfg.dot} animate-pulse`} />
            {cfg.label}
          </div>
          <div className="flex gap-6 text-right">
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Confidence</div>
              <div className="text-sm font-bold text-slate-200">{result.confidence}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Tone</div>
              <div className="text-sm font-bold text-slate-200">{result.sentiment}</div>
            </div>
          </div>
        </div>
        
        <ScoreBar label="Authenticity Score" value={result.realScore} color="text-emerald-400" />
        <ScoreBar label="Deception Score" value={result.fakeScore} color="text-rose-500" />
        
        {result.scoreReasoning && (
          <div className="mt-4 bg-slate-950/40 rounded-lg p-3 border border-slate-700/50">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-1.5 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              Score Breakdown Analysis
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic opacity-90">{result.scoreReasoning}</p>
          </div>
        )}
      </div>

      <div className="bg-slate-900/30 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-lg">
        <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Executive Summary
        </div>
        <p className="text-slate-200 text-sm leading-relaxed">{result.summary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {result.redFlags?.length > 0 && (
          <div className="bg-slate-900/20 border border-rose-500/10 rounded-xl p-4">
            <div className="text-xs text-rose-400/80 uppercase tracking-widest font-semibold mb-3">Detected Red Flags</div>
            <div>{result.redFlags.map((f, i) => <Pill key={i} text={f} type="red" />)}</div>
          </div>
        )}

        {result.greenFlags?.length > 0 && (
          <div className="bg-slate-900/20 border border-emerald-500/10 rounded-xl p-4">
            <div className="text-xs text-emerald-400/80 uppercase tracking-widest font-semibold mb-3">Credibility Signals</div>
            <div>{result.greenFlags.map((f, i) => <Pill key={i} text={f} type="green" />)}</div>
          </div>
        )}
      </div>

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
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-slate-800 rounded-full" />
        <div className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full animate-spin" />
        <div className="absolute inset-2 border-4 border-slate-800 rounded-full" />
        <div className="absolute inset-2 border-4 border-transparent border-b-emerald-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
      </div>
      <div className="text-indigo-300 font-medium tracking-wide animate-pulse">Running advanced heuristics…</div>
    </div>
  );
}

function ErrorCard({ message }) {
  return (
    <div className="mt-8 bg-rose-950/40 backdrop-blur-md border border-rose-500/40 rounded-2xl p-5 shadow-[0_0_15px_rgba(244,63,94,0.15)] flex items-start gap-4">
      <div className="bg-rose-500/20 p-2 rounded-full">
        <svg className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
      </div>
      <div>
        <div className="text-rose-400 font-bold tracking-wide mb-1">Analysis Interrupted</div>
        <div className="text-rose-300/80 text-sm leading-relaxed">{message}</div>
      </div>
    </div>
  );
}

async function analyzeContent(content, currentModelIndex = 0) {
  const models = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-flash-latest",
    "gemini-pro-latest"
  ];
  
  if (currentModelIndex >= models.length) {
    throw new Error("API error: 503. All backend models are currently overwhelmed. Please try again in a few minutes.");
  }

  const model = models[currentModelIndex];
  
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
- scoreReasoning: 1-2 sentence explanation of exactly why the realScore and fakeScore are at their respective percentages (e.g., why a mostly fake article still has 15% authenticity based on the text structure or claims).

Article/Text to analyze:
${content}

Return ONLY the JSON object.`;

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("Gemini API Key missing in environment variables.");

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      }),
    });

    if (!response.ok) {
      if (response.status === 503 || response.status === 429) {
        console.warn(`Model ${model} unavailable (Status ${response.status}). Falling back to next model...`);
        // Fallback to the next model in the list
        return analyzeContent(content, currentModelIndex + 1);
      }
      throw new Error(`API error: ${response.status}. ${response.statusText || 'Service might be temporarily unavailable. Please try again.'}`);
    }
    
    const data = await response.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const clean = raw.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (error) {
    if (error.name === 'SyntaxError') {
      // If parsing fails due to invalid AI response, try the next model too since it might be more reliable
      if (currentModelIndex < models.length - 1) {
        console.warn(`Model ${model} returned invalid format. Falling back to next model...`);
        return analyzeContent(content, currentModelIndex + 1);
      }
      throw new Error("Received an invalid response format from the AI. Please try analyzing again.");
    }
    throw error;
  }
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
    <div className="min-h-screen bg-[#06080F] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Outfit', sans-serif; background-image: radial-gradient(circle at 50% 0%, #1e1b4b 0%, #06080F 50%); background-attachment: fixed; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(20px); filter: blur(4px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes blob { 0% { transform: translate(0px, 0px) scale(1); } 33% { transform: translate(30px, -50px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); } 100% { transform: translate(0px, 0px) scale(1); } }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>

      {/* Decorative background blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-80 h-80 bg-emerald-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
      </div>

      {/* Header */}
      <header className="border-b border-slate-800/60 bg-slate-950/40 backdrop-blur-xl sticky top-0 z-20 shadow-sm">
        <div className="max-w-3xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400">
                Verity<span className="font-light text-indigo-400">Check</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-700/50 backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-slate-300 text-xs font-medium tracking-wide">System Online</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-5 pt-8 pb-20">
        
        {/* Navigation Tabs */}
        <div className="flex p-1.5 bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-2xl mb-8 shadow-inner">
          {[["check", "Analyze Content"], ["history", `Scan History (${history.length})`]].map(([key, label]) => (
            <button
              key={key}
              onClick={() => { setTab(key); setSelectedHistory(null); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                tab === key ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Check Tab */}
        {tab === "check" && (
          <div className="animate-fade-in">
            {/* Input Mode Toggle */}
            <div className="flex gap-2 mb-5">
              {[["text", "Paste Article Text"], ["url", "Analyze URL"]].map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => setInputMode(mode)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-2 ${
                    inputMode === mode 
                      ? "bg-slate-800 text-indigo-300 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.1)]" 
                      : "bg-transparent text-slate-500 hover:text-slate-300 border border-slate-800"
                  }`}
                >
                  {mode === "text" ? 
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> : 
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                  }
                  {label}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl">
                {inputMode === "text" ? (
                  <textarea
                    className="w-full bg-transparent p-5 text-sm text-slate-200 placeholder-slate-500 resize-none focus:outline-none leading-relaxed min-h-[200px]"
                    placeholder="Paste the suspicious article text, headline, or claim here..."
                    value={textInput}
                    onChange={e => setTextInput(e.target.value)}
                  />
                ) : (
                  <div className="flex items-center p-2">
                    <div className="pl-4 pr-2 text-slate-500">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                    </div>
                    <input
                      className="w-full bg-transparent py-4 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
                      type="url"
                      placeholder="https://example.com/suspicious-article"
                      value={urlInput}
                      onChange={e => setUrlInput(e.target.value)}
                    />
                  </div>
                )}
                
                <div className="bg-slate-950/50 px-4 py-3 border-t border-slate-800 flex justify-between items-center">
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Powered by Google Gemini 2.5
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleClear}
                      className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      Clear
                    </button>
                    <button
                      onClick={handleAnalyze}
                      disabled={loading || !(inputMode === "text" ? textInput.trim() : urlInput.trim())}
                      className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white text-xs font-bold rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-300 disabled:shadow-none flex items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-1 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          Scan Content
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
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
          <div className="animate-fade-in">
            {selectedHistory ? (
              <div>
                <button
                  onClick={() => setSelectedHistory(null)}
                  className="px-4 py-2 bg-slate-800/50 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold mb-6 flex items-center gap-2 transition-colors border border-slate-700/50"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  Back to scan history
                </button>
                <ResultCard
                  result={selectedHistory.result}
                  originalText={selectedHistory.originalText}
                  showHighlight={!selectedHistory.isUrl}
                />
              </div>
            ) : (
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                  <h3 className="text-lg font-semibold text-slate-200">Recent Scans</h3>
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="text-xs px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors border border-rose-500/20"
                    >
                      Clear History
                    </button>
                  )}
                </div>

                {history.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 mb-4">
                      <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="text-slate-400 font-medium">No scan history yet</div>
                    <div className="text-slate-500 text-sm mt-1">Analyze an article to see your past results here.</div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((item) => {
                      const cfg = VERDICT_CONFIG[item.result?.verdict] || VERDICT_CONFIG.UNCERTAIN;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setSelectedHistory(item)}
                          className="w-full text-left bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/60 hover:border-indigo-500/30 rounded-xl p-4 transition-all duration-200 flex items-start gap-4 group"
                        >
                          <div className={`mt-1 w-3 h-3 rounded-full flex-shrink-0 ${cfg.dot} shadow-[0_0_8px_currentColor] opacity-80`} />
                          <div className="flex-1 min-w-0">
                            <div className="text-slate-300 text-sm font-medium truncate mb-1.5 group-hover:text-indigo-200 transition-colors">
                              {item.isUrl ? <span className="text-indigo-400 mr-2">🔗 URL:</span> : null}
                              {item.snippet}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`text-xs font-bold tracking-wider ${cfg.color}`}>{item.result?.verdict}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                              <span className="text-slate-400 text-xs">{item.result?.realScore}% authenticity</span>
                            </div>
                          </div>
                          <div className="text-slate-500 text-xs font-medium flex-shrink-0 bg-slate-900/50 px-2 py-1 rounded">
                            {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}