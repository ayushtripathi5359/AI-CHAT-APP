import React, { useEffect, useState } from "react";
import { ChatProvider } from "./context/ChatContext";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [mobileOpen]);

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "n") {
        // create new session — we need access to createSession; so dispatch a custom event
        window.dispatchEvent(new CustomEvent("create-new-chat"));
      }
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <ChatProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="md:flex h-screen relative">
          <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

          {mobileOpen && (
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
          )}

          <div className="flex-1">
            <ChatWindow setMobileOpen={setMobileOpen} />
          </div>
        </div>
      </div>
    </ChatProvider>
  );
}
