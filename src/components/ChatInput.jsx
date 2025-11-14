// ---------- src/components/ChatInput.jsx ----------
import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import callLLM from "../utils/callLLM";
import nowISO from "../utils/nowISO";
import { useChat } from "../context/ChatContext";

export default function ChatInput({ session }) {
  const { addMessage, updateMessage } = useChat();
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const controllerRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    // smoother resize
    ta.style.height = "0px";
    const newH = Math.min(ta.scrollHeight, 200);
    ta.style.height = `${newH}px`;
    ta.style.overflowY = ta.scrollHeight > 200 ? "auto" : "hidden";
  }, [text]);

  async function sendMessage(raw) {
    if (!raw || !raw.trim()) return;
    const userMsg = {
      id: uuidv4(),
      role: "user",
      content: raw.trim(),
      createdAt: nowISO(),
      status: "done",
    };
    addMessage(session.id, userMsg);

    const aiMsg = {
      id: uuidv4(),
      role: "assistant",
      content: "...",
      createdAt: nowISO(),
      status: "sending",
      inReplyTo: userMsg.id,
    };
    addMessage(session.id, aiMsg);

    try {
      setIsSending(true);
      controllerRef.current?.abort();
      controllerRef.current = new AbortController();

      const conversation = [...session.messages, userMsg]
        .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
        .join("\n");
      const aiText = await callLLM(conversation, controllerRef.current.signal);
      updateMessage(session.id, aiMsg.id, {
        content: aiText,
        status: "done",
        createdAt: nowISO(),
      });
    } catch (e) {
      if (e?.name === "AbortError") {
        console.log("aborted");
      } else {
        console.error("AI failed", e);
        updateMessage(session.id, aiMsg.id, {
          content: "Failed to generate response",
          status: "failed",
        });
      }
    } finally {
      setIsSending(false);
      controllerRef.current = null;
      setText("");
      const ta = textareaRef.current;
      if (ta) {
        ta.style.height = "0px";
        ta.style.overflowY = "hidden";
      }
    }
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(text);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type a message..."
        className="flex-1 p-3 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 resize-none focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-150 text-sm"
        rows={1}
      />

      <div className="flex items-center gap-2">
        <button
          onClick={() => sendMessage(text)}
          disabled={isSending || !text.trim()}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-150 ${
            isSending || !text.trim()
              ? "opacity-50 cursor-not-allowed bg-slate-700 text-slate-400"
              : "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
          }`}
        >
          {isSending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Send
            </>
          )}
        </button>
      </div>
    </div>
  );
}
