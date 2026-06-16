"use client";

import { IngestionStatus } from "../types";

interface StatusBadgeProps {
  status: IngestionStatus;
  repoName: string | null;
  errorMessage: string | null;
}

export default function StatusBadge({ status, repoName, errorMessage }: StatusBadgeProps) {
  if (status === "idle") return null;

  return (
    <div className="mt-3 space-y-2 animate-fade-in">
      {/* Status indicator */}
      <div
        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
        style={{
          background:
            status === "loading"
              ? "rgba(99, 102, 241, 0.08)"
              : status === "success"
              ? "rgba(16, 185, 129, 0.08)"
              : "rgba(239, 68, 68, 0.08)",
          border: `1px solid ${
            status === "loading"
              ? "rgba(99, 102, 241, 0.2)"
              : status === "success"
              ? "rgba(16, 185, 129, 0.2)"
              : "rgba(239, 68, 68, 0.2)"
          }`,
        }}
      >
        {status === "loading" && (
          <>
            <div className="flex-shrink-0">
              <svg
                className="animate-spin"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                style={{ color: "#6366F1" }}
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeOpacity="0.3"
                />
                <path
                  d="M12 2a10 10 0 0 1 10 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-xs font-medium" style={{ color: "#6366F1" }}>
              Ingesting repository...
            </span>
          </>
        )}

        {status === "success" && (
          <>
            <div className="flex-shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span className="text-xs font-medium" style={{ color: "#10B981" }}>
              Repository ready
            </span>
          </>
        )}

        {status === "error" && (
          <>
            <div className="flex-shrink-0">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#EF4444"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <span className="text-xs font-medium" style={{ color: "#EF4444" }}>
              {errorMessage || "Ingestion failed"}
            </span>
          </>
        )}
      </div>

      {/* Repo name pill */}
      {status === "success" && repoName && (
        <div className="flex items-center gap-2 animate-slide-up">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium truncate"
            style={{
              background: "rgba(99, 102, 241, 0.12)",
              border: "1px solid rgba(99, 102, 241, 0.25)",
              color: "#a5b4fc",
              maxWidth: "100%",
            }}
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-shrink-0"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            <span className="truncate">{repoName}</span>
          </div>
        </div>
      )}
    </div>
  );
}
