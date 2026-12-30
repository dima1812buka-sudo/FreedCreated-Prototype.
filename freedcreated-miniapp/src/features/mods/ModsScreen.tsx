import { useState } from 'react';
import { ChevronRight, Download, Puzzle, Search } from 'lucide-react';
import { glassCardClass, primaryBtnClass } from '../../components/GlassPrimitives';
import { MOCK_DATA } from '../../core/mocks/serverData';
import type { ShowToastFn } from '../../types/ui';

interface ModsScreenProps {
  onShowToast: ShowToastFn;
}

export function ModsScreen({ onShowToast }: ModsScreenProps) {
  const [modTab, setModTab] = useState<'mods' | 'plugins'>('mods');
  const [modSearch, setModSearch] = useState('');

  const filteredMods = MOCK_DATA.mods.filter((m) =>
    m.name.toLowerCase().includes(modSearch.toLowerCase())
  );

  return (
    <div key="mods" className="space-y-3.5 animate-screen">
      <div className="flex items-center gap-2.5">
        <Puzzle className="w-5 h-5 text-violet-400" />
        <h2 className="text-lg font-bold text-white">Моды и плагины</h2>
      </div>

      <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#150f27] border border-violet-500/20">
        <button
          onClick={() => setModTab('mods')}
          className={`py-2 rounded-xl text-sm font-semibold transition ${
            modTab === 'mods'
              ? 'bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white shadow-[0_4px_14px_rgba(147,51,234,0.4)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Моды (87)
        </button>
        <button
          onClick={() => setModTab('plugins')}
          className={`py-2 rounded-xl text-sm font-semibold transition ${
            modTab === 'plugins'
              ? 'bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white shadow-[0_4px_14px_rgba(147,51,234,0.4)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Плагины (0)
        </button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={modSearch}
          onChange={(e) => setModSearch(e.target.value)}
          placeholder="Поиск модов и плагинов..."
          className="w-full rounded-2xl bg-[#161028]/90 border border-violet-500/20 pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
        />
      </div>

      {modTab === 'mods' ? (
        <div className="space-y-2">
          {filteredMods.map((mod) => (
            <button
              key={mod.id}
              onClick={() =>
                onShowToast(
                  `${mod.name} (${mod.version})`,
                  'Демо-информация. Управление зависимостями появится после подключения backend.'
                )
              }
              className={`${glassCardClass} w-full p-3 flex items-center justify-between hover:border-violet-400/40 transition`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mod.accent} border border-white/10 flex items-center justify-center`}
                >
                  <Puzzle className={`w-5 h-5 ${mod.iconColor}`} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-white">{mod.name}</p>
                  <p className="text-[11px] text-slate-400">{mod.version}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Совместим
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
            </button>
          ))}
          {filteredMods.length === 0 && (
            <div className={`${glassCardClass} p-6 text-center text-sm text-slate-400`}>
              Моды не найдены
            </div>
          )}
        </div>
      ) : (
        <div className={`${glassCardClass} p-8 text-center space-y-2`}>
          <Puzzle className="w-8 h-8 text-violet-400/70 mx-auto" />
          <p className="text-sm font-semibold text-white">Плагины не установлены</p>
          <p className="text-xs text-slate-400">
            Текущее ядро: Fabric 1.20.1 (поддерживает моды).
          </p>
        </div>
      )}

      <button
        onClick={() =>
          onShowToast(
            'Управление модами (DEMO)',
            'Установка и обновление модов будут доступны через FreedCreated Core.'
          )
        }
        className={`${primaryBtnClass} py-3.5 flex items-center justify-center gap-2`}
      >
        <Download className="w-4 h-4" />
        Управление модами
      </button>
    </div>
  );
}
