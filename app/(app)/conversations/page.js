"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ChevronLeft,
  Phone,
  MoreVertical,
  Smile,
  Paperclip,
  Mic,
  RotateCcw,
  Bot,
} from "lucide-react";
import ChatBubble from "@/components/ChatBubble";
import TypingIndicator from "@/components/TypingIndicator";
import { useAppData } from "@/lib/AppDataContext";
import {
  conversations,
  conversationStatusStyles,
  scriptedConversation,
  otherThreads,
} from "@/lib/mockData";

const SCRIPTED_ID = "conv-1";

export default function ConversationsPage() {
  const { createOrderFromChat } = useAppData();
  const [selectedId, setSelectedId] = useState(SCRIPTED_ID);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [typingSide, setTypingSide] = useState(null); // "customer" | "ai" | null
  const [playToken, setPlayToken] = useState(0);
  const scrollRef = useRef(null);
  const timeouts = useRef([]);

  const selected = conversations.find((c) => c.id === selectedId);
  const isScripted = selectedId === SCRIPTED_ID;

  function clearTimers() {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
  }

  useEffect(() => {
    clearTimers();
    setTypingSide(null);

    if (!isScripted) {
      setMessages(otherThreads[selectedId] || []);
      return;
    }

    // Scripted autoplay for conv-1
    setMessages([]);
    let elapsed = 400;

    scriptedConversation.forEach((msg, i) => {
      const typingDuration = msg.from === "ai" ? 1300 : 850;

      const typingStart = elapsed;
      timeouts.current.push(
        setTimeout(() => setTypingSide(msg.from), typingStart)
      );

      elapsed = typingStart + typingDuration;
      timeouts.current.push(
        setTimeout(() => {
          setTypingSide(null);
          setMessages((prev) => [...prev, msg]);
          if (i === 14) {
            // Customer just answered the last intake question (pickup date) —
            // simulate the order landing in the ops dashboard in real time.
            createOrderFromChat();
          }
        }, elapsed)
      );

      elapsed += 450; // gap before next message begins
    });

    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, playToken]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typingSide]);

  function selectConversation(id) {
    setSelectedId(id);
    setMobileShowChat(true);
  }

  function replay() {
    if (!isScripted) return;
    setPlayToken((t) => t + 1);
  }

  return (
    <div className="h-[calc(100vh-180px)] min-h-[560px] bg-white rounded-2xl border border-line shadow-soft overflow-hidden flex">
      {/* Conversation list */}
      <div
        className={`w-full lg:w-[340px] shrink-0 border-r border-line flex-col ${
          mobileShowChat ? "hidden lg:flex" : "flex"
        }`}
      >
        <div className="p-4 border-b border-line">
          <div className="flex items-center gap-2 h-10 px-3.5 rounded-full bg-mist text-sm text-navy-500">
            <Search size={15} />
            <input
              placeholder="Search conversations…"
              className="bg-transparent outline-none flex-1 text-navy-800 placeholder:text-navy-400 text-[13.5px]"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => {
            const s = conversationStatusStyles[c.status];
            const isSelected = c.id === selectedId;
            return (
              <button
                key={c.id}
                onClick={() => selectConversation(c.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 border-b border-line/70 text-left transition-colors ${
                  isSelected ? "bg-emerald-50/60" : "hover:bg-mist/70"
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-[13px] font-semibold shrink-0">
                  {c.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13.5px] font-medium text-navy-900 truncate">{c.name}</p>
                    <span className="text-[11px] text-navy-400 shrink-0">{c.time}</span>
                  </div>
                  <p className="text-[12.5px] text-navy-400 truncate mt-0.5">{c.lastMessage}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-medium ${s.bg} ${s.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                      {c.status}
                    </span>
                    {c.unread > 0 && (
                      <span className="w-4.5 h-4.5 min-w-[18px] px-1 rounded-full bg-emerald-500 text-white text-[10px] font-semibold flex items-center justify-center">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat thread */}
      <div className={`flex-1 min-w-0 flex-col ${mobileShowChat ? "flex" : "hidden lg:flex"}`}>
        {selected && (
          <>
            <div className="h-[68px] shrink-0 flex items-center gap-3 px-4 border-b border-line bg-white">
              <button
                onClick={() => setMobileShowChat(false)}
                className="lg:hidden text-navy-500"
                aria-label="Back to conversations"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="w-10 h-10 rounded-full bg-navy-900 text-emerald-300 flex items-center justify-center text-[12.5px] font-semibold shrink-0">
                {selected.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium text-navy-900 truncate">{selected.name}</p>
                <p className="text-[11.5px] text-navy-400 flex items-center gap-1.5">
                  <Bot size={11} className="text-emerald-500" />
                  {typingSide ? "typing…" : "AI Assistant active"} · {selected.phone}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {isScripted && (
                  <button
                    onClick={replay}
                    title="Replay conversation"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-navy-400 hover:text-navy-700 hover:bg-mist transition-colors"
                  >
                    <RotateCcw size={16} />
                  </button>
                )}
                <button className="w-9 h-9 rounded-full flex items-center justify-center text-navy-400 hover:text-navy-700 hover:bg-mist transition-colors">
                  <Phone size={16} />
                </button>
                <button className="w-9 h-9 rounded-full flex items-center justify-center text-navy-400 hover:text-navy-700 hover:bg-mist transition-colors">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-3"
              style={{
                backgroundColor: "#EEF2F0",
                backgroundImage:
                  "radial-gradient(rgba(11,30,66,0.045) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              <div className="flex justify-center">
                <span className="text-[11px] font-medium text-navy-400 bg-white/80 px-3 py-1 rounded-full border border-line">
                  Today
                </span>
              </div>

              <AnimatePresence initial={false}>
                {messages.map((m, i) => (
                  <ChatBubble key={`${selectedId}-${i}`} from={m.from} text={m.text} time={m.time} />
                ))}
                {typingSide && <TypingIndicator key="typing" align={typingSide === "ai" ? "right" : "left"} />}
              </AnimatePresence>
            </div>

            <div className="shrink-0 border-t border-line bg-white p-3 sm:p-3.5">
              <div className="flex items-center gap-2">
                <button className="w-9 h-9 rounded-full flex items-center justify-center text-navy-400 hover:text-navy-700 hover:bg-mist transition-colors shrink-0">
                  <Smile size={19} />
                </button>
                <button className="w-9 h-9 rounded-full flex items-center justify-center text-navy-400 hover:text-navy-700 hover:bg-mist transition-colors shrink-0">
                  <Paperclip size={18} />
                </button>
                <input
                  disabled
                  placeholder="Connect WhatsApp Business API to enable live replies…"
                  className="flex-1 h-11 px-4 rounded-full bg-mist text-[13.5px] text-navy-400 placeholder:text-navy-400 outline-none cursor-not-allowed"
                />
                <button className="w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 hover:bg-emerald-600 transition-colors">
                  <Mic size={17} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
