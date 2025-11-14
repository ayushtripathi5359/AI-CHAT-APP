import React, { useState } from 'react';
import { Menu, Plus, Trash2, Edit2 } from 'lucide-react';
import DeleteModal from './DeleteModal';
import { useChat } from '../context/ChatContext';
import formatTime from "../utils/formatTime";

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { sessions, activeId, setActiveId, createSession, deleteSession, renameSession } = useChat();
  const [editingId, setEditingId] = useState(null);
  const [tempTitle, setTempTitle] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  function startRename(s) {
    setEditingId(s.id);
    setTempTitle(s.title);
  }

  function saveRename(id) {
    const t = (tempTitle || 'Untitled').trim();
    renameSession(id, t);
    setEditingId(null);
  }

  function onSessionClick(s) {
    setActiveId(s.id);
    setMobileOpen(false);
  }

  const MobileMenu = ({ s }) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="relative md:hidden" onClick={(e) => e.stopPropagation()}>
        <button
          className="p-1 hover:bg-slate-700 rounded transition-colors"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-xl">⋮</span>
        </button>

        {open && (
          <div className="absolute right-0 top-6 bg-slate-800 border border-slate-700 rounded-lg shadow-lg w-28 py-1 z-50">
            <button
              className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2"
              onClick={() => { startRename(s); setOpen(false); }}
            >
              <Edit2 className="w-4 h-4" /> Edit
            </button>

            <button
              className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2"
              onClick={() => { setDeleteTarget(s.id); setOpen(false); }}
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <aside
      className={`bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800
        w-72 h-screen z-40 md:relative fixed top-0 left-0
        transform transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900 z-50">
        <div className="flex items-center gap-1">
          <button
            className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
            onClick={() => setMobileOpen((s) => !s)}
          >
            <Menu className="w-5 h-5 text-slate-300" />
          </button>

          <h2 className="text-lg font-semibold text-white tracking-tight">Chats</h2>

          <span className="ml-2 px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-800/70 text-slate-300">
            {sessions.length}
          </span>
        </div>

        <button
          title="New Chat"
          onClick={() => { createSession(); setMobileOpen(false); }}
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden md:block text-sm font-medium">New</span>
        </button>
      </div>

      {/* Session List */}
      <div
        className="overflow-y-auto h-[calc(100vh-70px)] px-3 py-4 space-y-2 sidebar-sessions"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style>{`.sidebar-sessions::-webkit-scrollbar { display: none; }`}</style>

        {sessions.map((s) => (
          <div
            key={s.id}
            className={`p-3 cursor-pointer rounded-lg flex items-center justify-between gap-2
              transition-all duration-150 group mt-2
              ${s.id === activeId
                ? 'bg-gradient-to-r from-blue-600/20 to-transparent border border-blue-600/40 text-white'
                : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white'
              }`}
            onClick={() => onSessionClick(s)}
          >
            <div className="flex-1 min-w-0">
              {editingId === s.id ? (
                <input
                  className="w-full p-1 bg-slate-700 border border-slate-600 rounded text-white text-sm"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  onBlur={() => saveRename(s.id)}
                  onKeyDown={(e) => e.key === 'Enter' && saveRename(s.id)}
                  autoFocus
                />
              ) : (
                <>
                  <div className="truncate font-medium text-sm">{s.title}</div>

                  <div className="text-xs opacity-60 mt-1">
                    Updated {formatTime(s.updatedAt)}
                  </div>
                </>
              )}
            </div>

            {/* Desktop buttons */}
            <div className="hidden md:flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                title="Rename"
                onClick={(e) => { e.stopPropagation(); startRename(s); }}
                className="p-1 hover:bg-slate-700 rounded transition-colors"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                title="Delete"
                onClick={(e) => { e.stopPropagation(); setDeleteTarget(s.id); }}
                className="p-1 hover:bg-slate-700 rounded transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile menu */}
            <MobileMenu s={s} />
          </div>
        ))}
      </div>

      <DeleteModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { if (deleteTarget) deleteSession(deleteTarget); }}
      />
    </aside>
  );
}
