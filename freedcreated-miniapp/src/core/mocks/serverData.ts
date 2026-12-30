export interface LogEntry {
  id: number;
  time: string;
  level: string;
  text: string;
  color: string;
}

export interface PlayerItem {
  id: string;
  name: string;
  role: string;
  status: 'online' | 'offline';
  avatarType: 'owner' | 'player' | 'offline';
  ping: string;
}

export interface ModItem {
  id: string;
  name: string;
  version: string;
  compatible: boolean;
  accent: string;
  iconColor: string;
}

export interface BackupItem {
  id: string;
  name: string;
  meta: string;
  size: string;
  tag: string;
}

export type PerfRangeKey = '1ч' | '6ч' | '12ч' | '24ч';

export const MOCK_DATA = {
  server: {
    name: 'FreedCreated',
    status: 'online',
    onlinePlayers: 1,
    maxPlayers: 3,
    tps: { value: '20.0', delta: '0.0' },
    cpu: { value: '24%', delta: '3%' },
    ram: { value: '37%', delta: '2%' },
    sparkline: [22, 28, 25, 34, 30, 42, 38, 45, 52, 46, 58, 50, 62, 54],
    diskPercent: 48,
    network: '12.3 / 8.7 МБ/с'
  },
  initialLogs: [
    { id: 1, time: '06:52:17', level: 'Server', text: 'Сохранение мира...', color: 'text-amber-300' },
    { id: 2, time: '06:52:20', level: 'Server', text: 'Мир сохранён!', color: 'text-emerald-400' },
    { id: 3, time: '06:52:25', level: 'INFO', text: 'Игрок Freed присоединился', color: 'text-violet-200' },
    { id: 4, time: '06:53:10', level: 'INFO', text: 'Игрок _Dima_ вышел', color: 'text-slate-300' },
    { id: 5, time: '06:54:12', level: 'Server', text: 'Резервное копирование...', color: 'text-amber-300' },
    { id: 6, time: '06:54:28', level: 'Server', text: 'Копирование завершено успешно!', color: 'text-emerald-400' }
  ] as LogEntry[],
  players: [
    { id: 'p1', name: 'FreedCreated', role: 'Владелец', status: 'online', avatarType: 'owner', ping: '24 ms' },
    { id: 'p2', name: '_Dima_', role: 'Игрок', status: 'online', avatarType: 'player', ping: '48 ms' },
    { id: 'p3', name: 'Player123', role: 'Игрок', status: 'offline', avatarType: 'offline', ping: '—' }
  ] as PlayerItem[],
  mods: [
    { id: 'm1', name: 'BCLib', version: '3.0.18', compatible: true, accent: 'from-cyan-500/30 to-teal-600/30', iconColor: 'text-cyan-300' },
    { id: 'm2', name: 'BetterNether', version: '9.0.13', compatible: true, accent: 'from-red-500/30 to-orange-600/30', iconColor: 'text-red-300' },
    { id: 'm3', name: 'BetterEnd', version: '4.0.15', compatible: true, accent: 'from-purple-500/30 to-fuchsia-600/30', iconColor: 'text-purple-300' },
    { id: 'm4', name: 'Fabric API', version: '0.92.13+1.20.1', compatible: true, accent: 'from-amber-500/30 to-yellow-600/30', iconColor: 'text-amber-300' },
    { id: 'm5', name: 'Supplementaries', version: '1.20-3.1.45', compatible: true, accent: 'from-blue-500/30 to-indigo-600/30', iconColor: 'text-blue-300' },
    { id: 'm6', name: 'Moonlight', version: '2.16.41', compatible: true, accent: 'from-indigo-500/30 to-violet-600/30', iconColor: 'text-indigo-300' }
  ] as ModItem[],
  performanceRanges: {
    '1ч': {
      tps: [82, 80, 74, 72, 76, 70, 78, 84, 80, 86, 82, 84],
      cpu: [40, 32, 30, 36, 42, 48, 34, 44, 52, 40, 56, 42],
      ram: [18, 22, 20, 26, 28, 32, 30, 35, 38, 42, 46, 52]
    },
    '6ч': {
      tps: [86, 84, 82, 78, 80, 76, 82, 85, 84, 88, 85, 86],
      cpu: [30, 38, 45, 50, 42, 36, 48, 54, 46, 42, 50, 44],
      ram: [25, 27, 29, 31, 30, 34, 36, 39, 37, 40, 42, 44]
    },
    '12ч': {
      tps: [88, 86, 84, 80, 76, 82, 84, 86, 82, 85, 88, 86],
      cpu: [26, 34, 48, 56, 60, 44, 38, 46, 52, 40, 35, 42],
      ram: [22, 24, 28, 34, 38, 40, 36, 38, 41, 43, 45, 47]
    },
    '24ч': {
      tps: [85, 84, 82, 79, 83, 86, 88, 84, 81, 84, 86, 85],
      cpu: [22, 28, 40, 52, 62, 54, 42, 36, 44, 48, 38, 32],
      ram: [20, 22, 25, 30, 35, 38, 36, 34, 37, 39, 41, 43]
    }
  } as Record<PerfRangeKey, { tps: number[]; cpu: number[]; ram: number[] }>,
  initialBackups: [
    { id: 'b1', name: 'pre-update-20261229-0945', meta: '29.12.2026 • 2.4 ГБ', size: '2.4 ГБ', tag: 'Manual' },
    { id: 'b2', name: 'auto-20261228-2230', meta: '28.12.2026 • 2.1 ГБ', size: '2.1 ГБ', tag: 'Auto' },
    { id: 'b3', name: 'auto-20261227-1800', meta: '27.12.2026 • 2.0 ГБ', size: '2.0 ГБ', tag: 'Auto' }
  ] as BackupItem[],
  aiResponses: {
    'Почему сервер лагает?':
      '[DEMO] Анализ метрик: TPS стабилен (20.0), CPU 24%, RAM 37%. Кратковременные просадки обычно вызывают генерация новых чанков в BetterEnd или большое число сущностей на одной ферме. Рекомендуется проверить `/tps` и ограничить радиус прогрузки.',
    'Как исправить краш?':
      '[DEMO] В реальном режиме я бы проверил последний crash-report через FreedCreated Core API. Чаще всего краш вызывают несовместимые версии зависимостей (например, Moonlight / Supplementaries или BCLib / Fabric API).',
    'Показать статистику':
      '[DEMO] Сводка сервера FreedCreated:\n• TPS: 20.0 (отлично)\n• CPU: 24% | RAM: 37%\n• Игроки: 1 / 3 онлайн (пик: 3)\n• Диск: 48% занято\n• Сеть: 12.3 / 8.7 МБ/с',
    'Советы по оптимизации':
      '[DEMO] Топ-3 совета для Fabric 1.20.1:\n1. Используйте Lithium + FerriteCore для снижения нагрузки на CPU/RAM.\n2. Ограничьте view-distance до 10–12 чанков.\n3. Настройте регулярные авто-бэкапы и очистку старых логов.'
  } as Record<string, string>
};
