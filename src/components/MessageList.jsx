import React, { useEffect, useRef } from 'react';
import MessageItem from './MessageItem';
import callLLM from '../utils/callLLM';
import nowISO from '../utils/nowISO';
import { useChat } from '../context/ChatContext';

export default function MessageList({ session }) {
  const { replaceMessage, updateMessage } = useChat();
  const bottomRef = useRef();

  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;
    requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
  }, [session.messages.length]);

  async function handleRetry(message) {
    const userPrompt =
      session.messages.find((x) => x.id === message.inReplyTo)?.content ||
      session.messages.map((m) => `${m.role}: ${m.content}`).join('\n');

    updateMessage(session.id, message.id, { status: 'sending' });

    try {
      const controller = new AbortController();
      const aiText = await callLLM(userPrompt, controller.signal);
      replaceMessage(session.id, message.id, {
        ...message,
        content: aiText,
        status: 'done',
        createdAt: nowISO(),
      });
    } catch (e) {
      console.error('retry failed', e);
      updateMessage(session.id, message.id, { status: 'failed' });
    }
  }

  return (
    <div className="p-6 h-full overflow-auto flex flex-col">

      {session.messages.length === 0 && (
        <div className="relative text-center text-slate-300 mt-20 text-sm animate-fadeIn flex flex-col items-center gap-4">

          <div className="absolute w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>

          <div className="animate-bounce-slow text-5xl relative">👋</div>

          {/* Text */}
          <div className="relative text-slate-400 font-medium text-md">
            No messages yet. Say hi!
          </div>
        </div>
      )}

      {/* Messages */}
      {session.messages.map((m) => (
        <MessageItem key={m.id} m={m} onRetry={handleRetry} />
      ))}

      <div ref={bottomRef} />
    </div>
  );
}
