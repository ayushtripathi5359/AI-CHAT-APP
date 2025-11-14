import React from 'react';
import { Menu } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import DownloadButton from './DownloadButton';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import formatTime from '../utils/formatTime';

export default function ChatWindow({ setMobileOpen }) {
  const { sessions, activeId } = useChat();
  const session = sessions.find((s) => s.id === activeId) || {
    messages: [],
    title: 'No session'
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-gradient-to-b from-slate-950 to-slate-900">

      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-2 md:px-6 flex items-center bg-slate-950/40 backdrop-blur-sm">
        <button
          className="md:hidden p-2 mr-3 bg-slate-800 rounded-lg"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="w-5 h-5 text-white" />
        </button>

        <div className="flex-1">
          <h3 className="font-bold text-lg md:text-xl text-white">{session.title}</h3>

          <div className="text-xs text-slate-400 mt-1">
            {session.messages.length} messages • updated {formatTime(session.updatedAt)}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <DownloadButton session={session} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto">
        <MessageList session={session} />
      </div>

      {/* Input */}
      <div className="p-4 md:p-6 border-t border-slate-800 bg-slate-950/40 backdrop-blur-sm">
        <ChatInput session={session} />
      </div>
    </div>
  );
}
