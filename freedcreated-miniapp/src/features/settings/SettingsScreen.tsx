import { useMemo, useState } from 'react';
import { Bell, Check, ChevronRight, Clock, Crown, Settings, Shield, UserPlus, Users } from 'lucide-react';
import { glassCardClass, primaryBtnClass } from '../../components/GlassPrimitives';
import { VoxelAvatar } from '../../components/VoxelAvatar';
import { tgHelper } from '../../core/telegram/telegramSdk';
import type { ShowToastFn } from '../../types/ui';

interface SettingsScreenProps {
  onShowToast: ShowToastFn;
}

export function SettingsScreen({ onShowToast }: SettingsScreenProps) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const tgStatus = useMemo(() => tgHelper.getInitDataStatus(), []);

  return (
    <div key="settings" className="space-y-3.5 animate-screen">
      <div className="flex items-center gap-2.5">
        <Settings className="w-5 h-5 text-violet-400" />
        <h2 className="text-lg font-bold text-white">Настройки</h2>
      </div>

      <div className={`${glassCardClass} p-4 flex items-center gap-3.5`}>
        <VoxelAvatar type="owner" size={56} />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-extrabold text-white">FreedCreated</span>
            <Crown className="w-4 h-4 text-amber-400 fill-amber-400" />
          </div>
          <p className="text-xs font-medium text-violet-300">Владелец</p>
          <p className="text-[11px] text-amber-300/90 mt-0.5 truncate">
            ID: 123456789 (unverified demo)
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#161028]/70 border border-violet-500/15 px-3.5 py-2.5 flex items-center justify-between text-[11px]">
        <span className="text-slate-400">Источник сессии:</span>
        <span className="font-semibold text-violet-300">{tgStatus.label}</span>
      </div>

      <div className="space-y-2">
        {[
          { title: 'Пользователи', sub: 'Управление доступом', icon: Users },
          { title: 'Роли и разрешения', sub: 'Права для пользователей', icon: Shield },
          { title: 'Приглашения', sub: 'Делитесь доступом', icon: UserPlus },
          { title: 'Автоматизация', sub: 'Плановые задачи', icon: Clock }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              onClick={() =>
                onShowToast(
                  `${item.title} (DEMO)`,
                  'Настройка прав будет проходить через серверную проверку Telegram initData.'
                )
              }
              className={`${glassCardClass} w-full p-3.5 flex items-center justify-between hover:border-violet-400/40 transition`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-violet-500/15 text-violet-300">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="text-[11px] text-slate-400">{item.sub}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          );
        })}

        <div className={`${glassCardClass} p-3.5 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-300">
              <Bell className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Уведомления</p>
              <p className="text-[11px] text-slate-400">Telegram и система</p>
            </div>
          </div>
          <button
            onClick={() => {
              tgHelper.haptic('light');
              setNotificationsEnabled((v) => !v);
            }}
            className={`w-11 h-6 rounded-full transition-colors relative ${
              notificationsEnabled ? 'bg-violet-600' : 'bg-slate-700'
            }`}
            aria-label="Toggle notifications"
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                notificationsEnabled ? 'left-6' : 'left-1'
              }`}
            />
          </button>
        </div>
      </div>

      <button
        onClick={() =>
          onShowToast('Сохранение (DEMO)', 'Изменения сохранены локально. Backend не подключён.')
        }
        className={`${primaryBtnClass} py-3.5 flex items-center justify-center gap-2`}
      >
        <Check className="w-4 h-4" />
        Сохранить настройки
      </button>
    </div>
  );
}
