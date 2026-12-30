import { useMemo } from 'react';
import { BarChart3, Play, Puzzle, Terminal, Users } from 'lucide-react';
import { glassCardClass, primaryBtnClass } from '../../components/GlassPrimitives';
import { MOCK_DATA } from '../../core/mocks/serverData';
import { tgHelper } from '../../core/telegram/telegramSdk';
import type { NavigateToFn } from '../../types/ui';

interface DashboardScreenProps {
  onNavigate: NavigateToFn;
  onOpenPowerModal: () => void;
}

export function DashboardScreen({ onNavigate, onOpenPowerModal }: DashboardScreenProps) {
  const sparkPath = useMemo(() => {
    const pts = MOCK_DATA.server.sparkline;
    const w = 360;
    const h = 64;
    const step = w / (pts.length - 1);
    const coords = pts.map((v, i) => [i * step, h - (v / 72) * h]);
    const line = coords.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
    const area = `${line} L${w},${h} L0,${h} Z`;
    return { line, area };
  }, []);

  return (
    <div key="dashboard" className="space-y-3.5 animate-screen">
      <div className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-b from-[#2a1252] via-[#1b0e38] to-[#0f0921] p-5 text-center shadow-[0_10px_32px_rgba(109,40,217,0.35)]">
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          viewBox="0 0 400 180"
          preserveAspectRatio="xMidYEnd slice"
        >
          <defs>
            <linearGradient id="moonGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1e0b36" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="80" cy="48" r="28" fill="url(#moonGlow)" />
          <rect x="20" y="95" width="38" height="12" rx="2" fill="#4c1d95" />
          <rect x="330" y="75" width="44" height="14" rx="2" fill="#5b21b6" />
          <path
            d="M220 180 V95 L235 60 L250 95 V120 H270 V78 L285 45 L300 78 V125 H318 V92 L332 68 L346 92 V180 Z"
            fill="#140929"
            stroke="#7c3aed"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <rect x="232" y="102" width="5" height="9" fill="#c084fc" opacity="0.8" />
          <rect x="282" y="84" width="6" height="11" fill="#e879f9" opacity="0.85" />
          <rect x="329" y="104" width="5" height="8" fill="#a855f7" opacity="0.75" />
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#a855f7] via-[#7c3aed] to-[#4c1d95] flex items-center justify-center shadow-[0_0_24px_rgba(168,85,247,0.65)] border border-violet-300/40 mb-2.5">
            <span className="text-3xl font-extrabold text-white tracking-tighter">F</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">FreedCreated</h1>
          <p className="text-xs text-violet-200/85 mt-1 max-w-[260px]">
            Управление Minecraft-сервером прямо в Telegram ✨
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#161028]/80 border border-emerald-500/25">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="text-sm font-semibold text-emerald-300">Сервер онлайн</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-200">
          <Users className="w-4 h-4 text-violet-300" />
          <span>
            {MOCK_DATA.server.onlinePlayers} / {MOCK_DATA.server.maxPlayers}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: 'TPS', value: MOCK_DATA.server.tps.value, delta: MOCK_DATA.server.tps.delta },
          { label: 'CPU', value: MOCK_DATA.server.cpu.value, delta: MOCK_DATA.server.cpu.delta },
          { label: 'RAM', value: MOCK_DATA.server.ram.value, delta: MOCK_DATA.server.ram.delta }
        ].map((m) => (
          <div key={m.label} className={`${glassCardClass} p-3`}>
            <p className="text-[11px] font-medium text-violet-300/80">{m.label}</p>
            <p className="text-xl font-extrabold text-white mt-0.5">{m.value}</p>
            <p className="text-[11px] font-semibold text-emerald-400 mt-0.5">▲ {m.delta}</p>
          </div>
        ))}
      </div>

      <div className={`${glassCardClass} p-3 overflow-hidden`}>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] font-medium text-violet-300/80">
            Динамика нагрузки (демо)
          </span>
          <span className="text-[10px] text-slate-400">Последние 30 мин</span>
        </div>
        <svg viewBox="0 0 360 64" className="w-full h-14 overflow-visible">
          <defs>
            <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={sparkPath.area} fill="url(#sparkFill)" />
          <path
            d={sparkPath.line}
            fill="none"
            stroke="#c084fc"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <button
        onClick={() => {
          tgHelper.haptic('medium');
          onOpenPowerModal();
        }}
        className={`${primaryBtnClass} py-3.5 px-4 flex items-center justify-center gap-3`}
      >
        <Play className="w-5 h-5 fill-white" />
        <div className="text-left leading-tight">
          <div className="text-[15px] font-bold">Управление сервером</div>
          <div className="text-[11px] text-violet-100/85 font-normal">
            Старт / Стоп / Перезапуск ›
          </div>
        </div>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        {(
          [
            { id: 'console', label: 'Консоль', icon: Terminal },
            { id: 'players', label: 'Игроки', icon: Users },
            { id: 'mods', label: 'Моды', icon: Puzzle },
            { id: 'performance', label: 'Статистика', icon: BarChart3 }
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`${glassCardClass} p-3.5 flex items-center gap-3 hover:border-violet-400/50 active:scale-[0.98] transition`}
            >
              <div className="p-2 rounded-xl bg-violet-500/15 text-violet-300">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold text-white">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
