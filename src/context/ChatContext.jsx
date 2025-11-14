import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import nowISO from '../utils/nowISO';
import { STORAGE_KEY } from './chatStore';

const ChatContext = createContext(null);

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used inside ChatProvider');
  return ctx;
}

export function ChatProvider({ children }) {
  const [sessions, setSessions] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw).sessions;
    } catch {
      // ignore corrupted JSON
    }

    const id = uuidv4();
    return [{ id, title: 'New Chat 1', createdAt: nowISO(), updatedAt: nowISO(), messages: [] }];
  });

  const [activeId, setActiveId] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw).activeId;
    } catch {
      // ignore
    }
    return sessions[0]?.id;
  });

  const [nextIndex, setNextIndex] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw).nextIndex ?? 2;
    } catch {
      // ignore
    }
    return 2;
  });

  // Debounce localStorage persistence
  const persistTimer = useRef(null);
  useEffect(() => {
    if (persistTimer.current) clearTimeout(persistTimer.current);

    persistTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ sessions, activeId, nextIndex })
        );
      } catch (err) {
        console.error('Storage save failed', err);
      }
    }, 150);

    return () => clearTimeout(persistTimer.current);
  }, [sessions, activeId, nextIndex]);

  function createSession() {
    const id = uuidv4();
    const title = `New Chat ${nextIndex}`;
    const newSession = { id, title, createdAt: nowISO(), updatedAt: nowISO(), messages: [] };

    setSessions((prev) => [newSession, ...prev]);
    setActiveId(id);
    setNextIndex((n) => n + 1);

    return id;
  }

  function deleteSession(id) {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);

      if (next.length === 0) {
        const newId = uuidv4();
        const defaultSession = {
          id: newId,
          title: 'New Chat 1',
          createdAt: nowISO(),
          updatedAt: nowISO(),
          messages: []
        };
        setActiveId(newId);
        return [defaultSession];
      }

      setActiveId((cur) => (cur === id ? next[0].id : cur));
      return next;
    });
  }

  function renameSession(id, title) {
    const t = (title || 'Untitled').trim();
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, title: t, updatedAt: nowISO() } : s))
    );
  }

  function addMessage(sessionId, message) {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? { ...s, messages: [...s.messages, message], updatedAt: nowISO() }
          : s
      )
    );
  }

  function updateMessage(sessionId, messageId, patch) {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              messages: s.messages.map((m) =>
                m.id === messageId ? { ...m, ...patch } : m
              ),
              updatedAt: nowISO()
            }
          : s
      )
    );
  }

  function replaceMessage(sessionId, messageId, newMessage) {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              messages: s.messages.map((m) =>
                m.id === messageId ? newMessage : m
              ),
              updatedAt: nowISO()
            }
          : s
      )
    );
  }

  return (
    <ChatContext.Provider
      value={{
        sessions,
        activeId,
        setActiveId,
        createSession,
        deleteSession,
        renameSession,
        addMessage,
        updateMessage,
        replaceMessage
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}
