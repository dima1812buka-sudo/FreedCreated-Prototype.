import { CheckCircle2, Database, Trash2 } from 'lucide-react';
import { glassCardClass, primaryBtnClass } from '../../components/GlassPrimitives';
import type { BackupItem } from '../../core/mocks/serverData';
import type { ShowToastFn } from '../../types/ui';

interface BackupsScreenProps {
  backups: BackupItem[];
  onCreateBackup: () => void;
  onShowToast: ShowToastFn;
}

export function BackupsScreen({ backups, onCreateBackup, onShowToast }: BackupsScreenProps) {
  return (
    <div key="backups" className="space-y-3.5 animate-screen">
      <div className="flex items-center gap-2.5">
        <Database className="w-5 h-5 text-violet-400" />
        <h2 className="text-lg font-bold text-white">Резервные копии</h2>
      </div>

      <div className={`${glassCardClass} p-4 flex items-center gap-4`}>
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </div>
        <div>
          <p className="text-xs text-violet-200/80">Последняя копия</p>
          <p className="text-base font-bold text-white">Сегодня, 06:45</p>
          <p className="text-xs text-slate-400">(2.4 ГБ)</p>
        </div>
      </div>

      <button
        onClick={onCreateBackup}
        className={`${primaryBtnClass} py-3 flex items-center justify-center gap-2`}
      >
        <Database className="w-4 h-4" />
        Создать копию
      </button>

      <div className="flex items-center justify-between pt-1">
        <p className="text-xs font-semibold text-violet-200/90">Список копий</p>
        <button
          onClick={() =>
            onShowToast('Очистка (DEMO)', 'Реальные архивы на диске не изменяются.')
          }
          className="flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-medium bg-[#18122b] border border-violet-500/20 text-slate-300 hover:text-white"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Очистить
        </button>
      </div>

      <div className="space-y-2">
        {backups.map((b) => (
          <div
            key={b.id}
            className={`${glassCardClass} p-3 flex items-center justify-between gap-2`}
          >
            <div className="min-w-0">
              <p className="text-[12.5px] font-bold text-white truncate">{b.name}</p>
              <p className="text-[11px] text-slate-400">{b.meta}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() =>
                  onShowToast(
                    'Восстановление (DEMO)',
                    `Архив ${b.name} не применён: backend не подключён.`
                  )
                }
                className="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30 hover:bg-violet-500/30 transition"
              >
                Восстановить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
