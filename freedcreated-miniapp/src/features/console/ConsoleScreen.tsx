import { useEffect, useRef, useState } from 'react';
import { Send, Terminal } from 'lucide-react';
import { glassCardClass } from '../../components/GlassPrimitives';
import type { LogEntry } from '../../core/mocks/serverData';
import type { ShowToastFn } from '../../types/ui';

interface ConsoleScreenProps {
  logs: LogEntry[];
  onAppendLogs: (entries: LogEntry[]) => void;
  onShowToast: ShowToastFn;
}

export function ConsoleScreen({ logs, onAppendLogs, onShowToast }: ConsoleScreenProps) {
  const [cmdInput, setCmdInput] = useState('');
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleSendCommand = (customCmd?: string) => {
    const value = (customCmd ?? cmdInput).trim();
    if (!value) return;
    const t = new Date().toTimeString().slice(0, 8);
    onAppendLogs([
      { id: Date.now(), time: t, level: 'CMD', text: `> ${value}`, color: 'text-violet-300' },
      {
        id: Date.now() + 1,
        time: t,
        level: 'DEMO',
        text: 'Команда не отправлена на реальный сервер (backend не подключён)',
        color: 'text-amber-300'
      }
    ]);
    if (!customCmd) setCmdInput('');
    onShowToast('Демо-режим', 'Команда записана только локально в UI.');
  };

  return (
    <div key="console" className="space-y-3.5 animate-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-5 h-5 text-violet-400" />
          <h2 className="text-lg font-bold text-white">Консоль сервера</h2>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Онлайн
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { cmd: 'say Привет!', label: 'say', sub: 'Сообщение' },
          { cmd: 'tp @a FreedCreated', label: 'tp', sub: 'Телепорт' },
          { cmd: 'time set day', label: 'time', sub: 'Время' },
          { cmd: '/help', label: '...', sub: 'Ещё' }
        ].map((chip) => (
          <button
            key={chip.label}
            onClick={() => handleSendCommand(chip.cmd)}
            className={`${glassCardClass} py-2 px-1.5 text-center hover:border-violet-400/40 active:scale-95 transition`}
          >
            <div className="text-xs font-bold text-white">{chip.label}</div>
            <div className="text-[9px] text-violet-300/75 truncate">{chip.sub}</div>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[#0b0716]/90 border border-violet-500/25 p-3.5 min-h-[290px] max-h-[340px] overflow-y-auto no-scrollbar font-mono-console text-[11.5px] leading-relaxed space-y-2">
        {logs.map((log) => (
          <div key={log.id} className="break-words">
            <span className="text-slate-500">[{log.time}]</span>{' '}
            <span className="text-violet-400 font-semibold">[{log.level}]</span>{' '}
            <span className={log.color}>{log.text}</span>
          </div>
        ))}
        <div ref={consoleEndRef} />
      </div>

      <div className="flex items-center gap-2">
        <input
          value={cmdInput}
          onChange={(e) => setCmdInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendCommand()}
          placeholder="Введите команду..."
          className="flex-1 rounded-2xl bg-[#161028]/90 border border-violet-500/25 px-3.5 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
        />
        <button
          onClick={() => handleSendCommand()}
          className="p-3 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-white shadow-[0_4px_16px_rgba(147,51,234,0.45)] active:scale-95 transition"
          aria-label="Send command"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      <div>
        <p className="text-xs font-medium text-violet-300/80 mb-2">Быстрые команды:</p>
        <div className="grid grid-cols-4 gap-2">
          {['/list', '/tps', '/plugins', '/help'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleSendCommand(cmd)}
              className="rounded-xl py-2 text-xs font-mono-console font-medium bg-[#18122b] border border-violet-500/25 text-violet-200 hover:bg-violet-500/20 active:scale-95 transition"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
