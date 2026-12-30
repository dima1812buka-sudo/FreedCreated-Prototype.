import { useMemo, useState } from 'react';
import { BarChart3, HardDrive, Network } from 'lucide-react';
import { glassCardClass } from '../../components/GlassPrimitives';
import { MOCK_DATA, type PerfRangeKey } from '../../core/mocks/serverData';
import { tgHelper } from '../../core/telegram/telegramSdk';

const RANGES: PerfRangeKey[] = ['1ч', '6ч', '12ч', '24ч'];

export function PerformanceScreen() {
  const [perfRange, setPerfRange] = useState<PerfRangeKey>('1ч');

  const perfPaths = useMemo(() => {
    const data = MOCK_DATA.performanceRanges[perfRange];
    const w = 340;
    const h = 110;
    const makeLine = (arr: number[]) => {
      const step = w / (arr.length - 1);
      return arr
        .map((val, i) => `${i === 0 ? 'M' : 'L'}${i * step},${h - (val / 100) * h}`)
        .join(' ');
    };
    return {
      tps: makeLine(data.tps),
      cpu: makeLine(data.cpu),
      ram: makeLine(data.ram)
    };
  }, [perfRange]);

  return (
    <div key="performance" className="space-y-3.5 animate-screen">
      <div className="flex items-center gap-2.5">
        <BarChart3 className="w-5 h-5 text-violet-400" />
        <h2 className="text-lg font-bold text-white">Производительность</h2>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {RANGES.map((range) => (
          <button
            key={range}
            onClick={() => {
              tgHelper.haptic('light');
              setPerfRange(range);
            }}
            className={`py-2 rounded-xl text-xs font-bold transition ${
              perfRange === range
                ? 'bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white shadow-[0_4px_14px_rgba(147,51,234,0.4)]'
                : `${glassCardClass} text-slate-300`
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: 'TPS', value: '20.0', delta: '0.0' },
          { label: 'CPU', value: '24%', delta: '3%' },
          { label: 'RAM', value: '37%', delta: '2%' }
        ].map((m) => (
          <div key={m.label} className={`${glassCardClass} p-3`}>
            <p className="text-[11px] font-medium text-violet-300/80">{m.label}</p>
            <p className="text-xl font-extrabold text-white mt-0.5">{m.value}</p>
            <p className="text-[11px] font-semibold text-emerald-400 mt-0.5">▲ {m.delta}</p>
          </div>
        ))}
      </div>

      <div className={`${glassCardClass} p-3.5`}>
        <svg viewBox="0 0 340 120" className="w-full h-36 overflow-visible">
          {[0, 25, 50, 75, 100].map((g) => (
            <line
              key={g}
              x1="0"
              y1={110 - (g / 100) * 110}
              x2="340"
              y2={110 - (g / 100) * 110}
              stroke="rgba(168,85,247,0.14)"
              strokeDasharray="3 3"
            />
          ))}
          <path d={perfPaths.tps} fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
          <path d={perfPaths.cpu} fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          <path d={perfPaths.ram} fill="none" stroke="#a855f7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <div className="flex items-center justify-center gap-5 pt-2 text-[11px] font-semibold">
          <span className="flex items-center gap-1.5 text-emerald-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            TPS
          </span>
          <span className="flex items-center gap-1.5 text-sky-300">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            CPU
          </span>
          <span className="flex items-center gap-1.5 text-violet-300">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
            RAM
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-violet-200/90">Система</p>
        <div className="grid grid-cols-2 gap-2.5">
          <div className={`${glassCardClass} p-3.5 flex items-center gap-3`}>
            <div className="p-2 rounded-xl bg-violet-500/20 text-violet-300">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Диск</p>
              <p className="text-base font-extrabold text-white">{MOCK_DATA.server.diskPercent}%</p>
            </div>
          </div>
          <div className={`${glassCardClass} p-3.5 flex items-center gap-3`}>
            <div className="p-2 rounded-xl bg-violet-500/20 text-violet-300">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Сеть</p>
              <p className="text-[12px] font-bold text-white leading-tight">
                {MOCK_DATA.server.network}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
