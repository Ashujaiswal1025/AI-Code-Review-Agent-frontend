"use client";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-in px-4 py-2">
      {/* AI Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 9h.01M15 9h.01M9 15h6" />
        </svg>
      </div>

      {/* Bubble */}
      <div
        className="flex items-center gap-2 px-4 py-3 rounded-2xl rounded-tl-sm"
        style={{ background: "#1E1E35", border: "1px solid #2A2A3E" }}
      >
        <span className="text-xs font-medium mr-1" style={{ color: "#94A3B8" }}>
          Analyzing
        </span>
        <div className="flex gap-1">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    </div>
  );
}
