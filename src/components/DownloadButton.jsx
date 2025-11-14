import React from "react";
import { Download } from "lucide-react";
export default function DownloadButton({ session }) {
  function download() {
    if (!session) return;
    const blob = new Blob([JSON.stringify(session, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${session.title || "chat"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
  return (
    <button
      onClick={download}
      title="Export chat"
      className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300 hover:text-white"
    >
      <Download className="w-5 h-5" />
    </button>
  );
}
