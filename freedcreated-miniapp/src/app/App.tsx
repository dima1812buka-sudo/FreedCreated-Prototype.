import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  ChevronRight,
  Database,
  Home,
  Info,
  MoreHorizontal,
  MoreVertical,
  Play,
  Puzzle,
  RotateCcw,
  Settings,
  Sparkles,
  Square,
  Terminal,
  Users,
  X
} from 'lucide-react';
import { glassCardClass } from '../components/GlassPrimitives';
import { MOCK_DATA, type BackupItem, type LogEntry } from '../core/mocks/serverData';
import { tgHelper } from '../core/telegram/telegramSdk';
import { AiAssistantScreen } from '../features/ai-assistant/AiAssistantScreen';
import { BackupsScreen } from '../features/backups/BackupsScreen';
import { ConsoleScreen } from '../features/console/ConsoleScreen';
import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { ModsScreen } from '../features/mods/ModsScreen';
import { PerformanceScreen } from '../features/performance/PerformanceScreen';
import { PlayersScreen } from '../features/players/PlayersScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';
import type { ScreenId, ToastState } from '../types/ui';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('dashboard');
  const [moreOpen, setMoreOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [powerModalOpen, setPowerModalOpen] = useState(false);

  const [logs, setLogs] = useState<LogEntry[]>(MOCK_DATA.initialLogs);
  const [backups, setBackups] = useState<BackupItem[]>(MOCK_DATA.initialBackups);

  useEffect(() => {
    tgHelper.init();
  }, []);

  const showToast = (title: string, message: string, variant: 'demo' = 'demo') => {
    tgHelper.haptic('light');
    setToast({ title, message, variant });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3400);
  };

  const navigateTo = (screen: ScreenId) => {
    tgHelper.haptic('light');
    setActiveScreen(screen);
    setMoreOpen(false);
  };

  const handleAppendLogs = (entries: LogEntry[]) => {
    setLogs((prev) => [...prev, ...entries]);
  };

  const handleCreateBackup = () => {
    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const newEntry: BackupItem = {
      id: `b-${Date.now()}`,
      name: `demo-backup-${stamp}`,
      meta: 'Сегодня • ~2.4 ГБ (DEMO)',
      size: '2.4 ГБ',
      tag: 'Demo'
    };
    setBackups((prev) => [newEntry, ...prev]);
    showToast(
      'Демо-бэкап добавлен',
      'Backend не подключён — реальное копирование не выполнялось.'
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#05030a] flex justify-center items-start text-slate-100 font-sans selection:bg-violet-500/40">
      <div className="relative w-full max-w-[430px] min-h-screen bg-[#090612] overflow-x-hidden shadow-[0_0_60px_rgba(124,58,237,0.18)] border-x border-violet-500/15 flex flex-col">
        <div className="pointer-events-none fixed inset-0 max-w-[430px] mx-auto overflow-hidden">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-violet-700/20 blur-[90px]" />
          <div className="absolute top-1/3 -right-20 w-64 h-64 rounded-full bg-fuchsia-600/15 blur-[90px]" />
          <div className="absolute bottom-0 left-1/4 w-72 h-56 rounded-full bg-purple-800/20 blur-[90px]" />
        </div>

        <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#0d0919]/85 backdrop-blur-lg border-b border-violet-500/15">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('dashboard')}
              className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-bold tracking-tight text-white">
                  FreedCreated
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md bg-amber-500/15 text-amber-300 border border-amber-400/30">
                  Demo Mode
                </span>
              </div>
              <p className="text-[11px] text-violet-300/80">Мини-приложение</p>
            </div>
          </div>
          <button
            onClick={() => setMoreOpen(true)}
            className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition"
            aria-label="Menu"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </header>

        {toast && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[396px] animate-screen">
            <div className="rounded-2xl bg-[#1a1230]/95 backdrop-blur-xl border border-amber-400/35 px-3.5 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs leading-snug">
                <p className="font-semibold text-amber-300">{toast.title}</p>
                <p className="text-slate-300 mt-0.5">{toast.message}</p>
              </div>
            </div>
          </div>
        )}

        <main className="relative z-10 flex-1 px-4 pt-3 pb-24 overflow-y-auto no-scrollbar">
          {activeScreen === 'dashboard' && (
            <DashboardScreen
              onNavigate={navigateTo}
              onOpenPowerModal={() => setPowerModalOpen(true)}
            />
          )}
          {activeScreen === 'console' && (
            <ConsoleScreen
              logs={logs}
              onAppendLogs={handleAppendLogs}
              onShowToast={showToast}
            />
          )}
          {activeScreen === 'players' && <PlayersScreen onShowToast={showToast} />}
          {activeScreen === 'mods' && <ModsScreen onShowToast={showToast} />}
          {activeScreen === 'performance' && <PerformanceScreen />}
          {activeScreen === 'backups' && (
            <BackupsScreen
              backups={backups}
              onCreateBackup={handleCreateBackup}
              onShowToast={showToast}
            />
          )}
          {activeScreen === 'settings' && <SettingsScreen onShowToast={showToast} />}
          {activeScreen === 'ai' && <AiAssistantScreen />}
        </main>

        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[430px] bg-[#0d0919]/92 backdrop-blur-xl border-t border-violet-500/20 px-2 py-2 flex items-center justify-around">
          {(
            [
              { id: 'dashboard', label: 'Главная', icon: Home },
              { id: 'console', label: 'Консоль', icon: Terminal },
              { id: 'players', label: 'Игроки', icon: Users },
              { id: 'more', label: 'Ещё', icon: MoreHorizontal }
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isMoreActive =
              tab.id === 'more' &&
              ['mods', 'performance', 'backups', 'settings', 'ai'].includes(activeScreen);
            const active = activeScreen === tab.id || isMoreActive;
            return (
              <button
                key={tab.id}
                onClick={() => (tab.id === 'more' ? setMoreOpen(true) : navigateTo(tab.id))}
                className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition ${
                  active
                    ? 'text-violet-300 bg-violet-500/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="text-[11px] font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {moreOpen && (
          <div className="fixed inset-0 z-40 flex items-end justify-center">
            <div
              onClick={() => setMoreOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <div className="relative z-10 w-full max-w-[430px] rounded-t-3xl bg-[#130d24]/95 backdrop-blur-xl border-t border-violet-500/30 p-5 pb-8 animate-screen">
              <div className="w-10 h-1 rounded-full bg-violet-400/40 mx-auto mb-4" />
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-white">Все разделы FreedCreated</h3>
                <button
                  onClick={() => setMoreOpen(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {(
                  [
                    { id: 'mods', label: 'Моды и плагины', sub: 'Fabric 1.20.1 • 87 модов', icon: Puzzle },
                    { id: 'performance', label: 'Производительность', sub: 'TPS, CPU, RAM, Диск', icon: BarChart3 },
                    { id: 'backups', label: 'Резервные копии', sub: 'Управление архивами', icon: Database },
                    { id: 'settings', label: 'Настройки и права', sub: 'Роли, Telegram ID, уведомления', icon: Settings },
                    { id: 'ai', label: 'AI Помощник', sub: 'Диагностика и советы', icon: Sparkles }
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`${glassCardClass} p-3 flex items-center justify-between hover:border-violet-400/50 transition`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-violet-500/20 text-violet-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-white">{item.label}</p>
                          <p className="text-[11px] text-slate-400">{item.sub}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {powerModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <div
              onClick={() => setPowerModalOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />
            <div className="relative z-10 w-full max-w-[430px] rounded-t-3xl bg-[#140e26]/95 border-t border-violet-500/35 p-5 pb-8 animate-screen space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Управление сервером</h3>
                <button
                  onClick={() => setPowerModalOpen(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-3 flex items-start gap-2.5 text-xs text-amber-200">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                <span>
                  Активен <strong>DEMO MODE</strong>. Никакие реальные команды запуска, остановки
                  или перезапуска сервера не выполняются.
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Старт', icon: Play, color: 'text-emerald-400' },
                  { label: 'Стоп', icon: Square, color: 'text-rose-400' },
                  { label: 'Рестарт', icon: RotateCcw, color: 'text-amber-400' }
                ].map((btn) => {
                  const Icon = btn.icon;
                  return (
                    <button
                      key={btn.label}
                      onClick={() => {
                        setPowerModalOpen(false);
                        showToast(
                          `${btn.label} (DEMO)`,
                          'Backend не подключён — операция не отправлена на сервер.'
                        );
                      }}
                      className={`${glassCardClass} py-3.5 flex flex-col items-center gap-1.5 hover:border-violet-400/50 transition`}
                    >
                      <Icon className={`w-5 h-5 ${btn.color}`} />
                      <span className="text-xs font-semibold text-white">{btn.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
