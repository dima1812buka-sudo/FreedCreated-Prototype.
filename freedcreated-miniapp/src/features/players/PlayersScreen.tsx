import { Ban, Crown, MessageSquare, MoreHorizontal, Trophy, UserX, Users } from 'lucide-react';
import { glassCardClass } from '../../components/GlassPrimitives';
import { VoxelAvatar } from '../../components/VoxelAvatar';
import { MOCK_DATA } from '../../core/mocks/serverData';
import type { ShowToastFn } from '../../types/ui';

interface PlayersScreenProps {
  onShowToast: ShowToastFn;
}

export function PlayersScreen({ onShowToast }: PlayersScreenProps) {
  return (
    <div key="players" className="space-y-3.5 animate-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Users className="w-5 h-5 text-violet-400" />
          <h2 className="text-lg font-bold text-white">Игроки онлайн</h2>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />1 / 3
        </span>
      </div>

      <div className="space-y-2.5">
        {MOCK_DATA.players.map((p) => (
          <div key={p.id} className={`${glassCardClass} p-3 flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              <VoxelAvatar type={p.avatarType} size={46} />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-white">{p.name}</span>
                  {p.avatarType === 'owner' && (
                    <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  )}
                </div>
                <p className="text-xs text-slate-400">{p.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                  p.status === 'online'
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-600/20 text-slate-400 border border-slate-500/20'
                }`}
              >
                {p.status === 'online' ? 'Онлайн' : 'Офлайн'}
              </span>
              <button
                onClick={() =>
                  onShowToast(
                    'Профиль игрока (DEMO)',
                    `Действия для ${p.name} доступны после подключения FreedCreated Core.`
                  )
                }
                className="p-1 text-slate-400 hover:text-white"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 pt-1">
        <p className="text-xs font-semibold text-violet-200/90">Действия с игроками</p>
        {[
          { label: 'Сообщение всем', icon: MessageSquare, color: 'text-sky-300' },
          { label: 'Кикнуть игрока', icon: UserX, color: 'text-rose-400' },
          { label: 'Забанить игрока', icon: Ban, color: 'text-amber-400' }
        ].map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.label}
              onClick={() =>
                onShowToast(
                  'Действие заблокировано (DEMO)',
                  `«${act.label}» требует авторизованного запроса к FreedCreated Core API.`
                )
              }
              className={`${glassCardClass} w-full py-3 px-4 flex items-center justify-center gap-2.5 hover:border-violet-400/45 active:scale-[0.98] transition`}
            >
              <Icon className={`w-4 h-4 ${act.color}`} />
              <span className="text-sm font-semibold text-white">{act.label}</span>
            </button>
          );
        })}
      </div>

      <div className={`${glassCardClass} p-4 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-violet-500/20 text-violet-300">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-violet-300/80">Пик онлайна</p>
            <p className="text-lg font-extrabold text-white">3 игрока</p>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-10">
          {[35, 55, 45, 78, 95].map((pct, i) => (
            <div
              key={i}
              className="w-2.5 rounded-t-sm bg-gradient-to-t from-violet-700 to-fuchsia-400"
              style={{ height: `${pct}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
