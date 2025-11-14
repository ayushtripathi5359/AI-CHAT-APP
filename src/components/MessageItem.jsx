import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { RotateCw, Loader2 } from "lucide-react";
import formatTime from "../utils/formatTime";

function _MessageItem({ m, onRetry }) {
  const isUser = m.role === "user";
  return (
    <div className={`mb-4 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] md:max-w-[65%] p-3 rounded-2xl transition-all duration-150 ${
          isUser
            ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md"
            : "bg-slate-800 text-slate-100 border border-slate-700"
        }`}
      >
        <div
          className={`prose prose-sm max-w-none ${
            isUser ? "prose-invert" : ""
          }`}
        >
          {isUser ? (
            <div
              style={{ whiteSpace: "pre-wrap" }}
              className="text-sm leading-relaxed"
            >
              {m.content}
            </div>
          ) : (
            <div className="text-sm leading-relaxed">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {m.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-xs mt-3 opacity-85 gap-2">
          <div className="text-xs text-slate-400">
            {formatTime(m.createdAt)}
          </div>
          <div className="flex items-center gap-3">
            {m.status === "failed" && (
              <button
                onClick={() => onRetry(m)}
                className="flex items-center gap-1 text-red-400 hover:text-red-300"
              >
                <RotateCw className="w-4 h-4" /> Retry
              </button>
            )}
            {m.status === "sending" && (
              <div className="flex items-center gap-2 italic text-slate-300">
                <Loader2 className="w-4 h-4 animate-spin" /> Sending
              </div>
            )}
            {m.status === "done" && <div className="text-white">✓</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(_MessageItem);
