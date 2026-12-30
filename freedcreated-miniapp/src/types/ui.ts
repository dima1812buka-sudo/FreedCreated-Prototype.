export type ScreenId =
  | 'dashboard'
  | 'console'
  | 'players'
  | 'mods'
  | 'performance'
  | 'backups'
  | 'settings'
  | 'ai';

export interface ToastState {
  title: string;
  message: string;
  variant: 'demo';
}

export type ShowToastFn = (title: string, message: string, variant?: 'demo') => void;
export type NavigateToFn = (screen: ScreenId) => void;
