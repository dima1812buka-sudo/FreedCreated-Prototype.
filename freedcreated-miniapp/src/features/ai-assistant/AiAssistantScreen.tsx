import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Bot, Send, Sparkles, TrendingUp, Wrench, Zap } from 'lucide-react';
import { glassCardClass } from '../../components/GlassPrimitives';
import { MOCK_DATA } from '../../core/mocks/serverData';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export function AiAssistantScreen() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'bot',
      text: 'Привет! 👋\nЯ — AI-помощник FreedCreated. Задай вопрос о сервере, и я помогу найти решение.',
      time: '06:58'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendAi = (promptText?: string) => {
    const text = (promptText ?? chatInput).trim();
    if (!text) return;
    const t = new Date().toTimeString().slice(0, 5);
    const botReply =
      MOCK_DATA.aiResponses[text] ||
      `[DEMO] Запрос «${text}» получен. В продакшн-режиме он будет отправлен через защищённый FreedCreated Core API с проверкой Telegram initData.`;
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text, time: t },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: botReply, time: t }
    ]);
    if (!promptText) setChatInput('');
  };

  return (
    <div key="ai" className="flex flex-col h-full space-y-3.5 animate-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-violet-400" />
          <h2 className="text-lg font-bold text-white">AI Помощник</h2>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Активен
        </span>
      </div>

      <div className="space-y-3 min-h-[240px] max-h-[340px] overflow-y-auto no-scrollbar pr-0.5">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'bot' && (
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                <Bot className="w-5 h-5 text-white" />
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                msg.sender === 'bot'
                  ? `${glassCardClass} text-slate-100`
                  : 'bg-gradient-to-r from-[#7c3aed] to-[#9333ea] text-white'
              }`}
            >
              <p>{msg.text}</p>
              <p className="text-[10px] text-right opacity-65 mt-1">{msg.time}</p>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-violet-300/90">Популярные запросы:</p>
        <div className="grid grid-cols-1 gap-2">
          {[
            { text: 'Почему сервер лагает?', icon: Wrench },
            { text: 'Как исправить краш?', icon: AlertTriangle },
            { text: 'Показать статистику', icon: TrendingUp },
            { text: 'Советы по оптимизации', icon: Zap }
          ].map((q) => {
            const Icon = q.icon;
            return (
              <button
                key={q.text}
                onClick={() => handleSendAi(q.text)}
                className={`${glassCardClass} px-3.5 py-2.5 flex items-center gap-2.5 text-left hover:border-violet-400/45 active:scale-[0.98] transition`}
              >
                <Icon className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-100">{q.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendAi()}
          placeholder="Написать сообщение..."
          className="flex-1 rounded-2xl bg-[#161028]/90 border border-violet-500/25 px-3.5 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
        />
        <button
          onClick={() => handleSendAi()}
          className="p-3 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-white shadow-[0_4px_16px_rgba(147,51,234,0.45)] active:scale-95 transition"
          aria-label="Send message"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
