export interface TelegramWebAppInstance {
  initData?: string;
  ready: () => void;
  expand: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  HapticFeedback?: {
    impactOccurred?: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  };
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebAppInstance;
    };
  }
}

export const tgHelper = {
  getWebApp: (): TelegramWebAppInstance | null =>
    typeof window !== 'undefined' ? window.Telegram?.WebApp ?? null : null,
  init: (): void => {
    try {
      const wa = tgHelper.getWebApp();
      if (wa) {
        wa.ready();
        wa.expand();
        wa.setHeaderColor?.('#090612');
        wa.setBackgroundColor?.('#090612');
      }
    } catch {
      // Игнорируется вне Telegram WebView
    }
  },
  haptic: (type: 'light' | 'medium' | 'heavy' = 'light'): void => {
    try {
      tgHelper.getWebApp()?.HapticFeedback?.impactOccurred?.(type);
    } catch {
      // Игнорируется вне Telegram WebView
    }
  },
  getInitDataStatus: () => {
    const wa = tgHelper.getWebApp();
    if (wa && wa.initData) {
      return { connected: true, hasInitData: true, label: 'Telegram WebView' };
    }
    return { connected: false, hasInitData: false, label: 'Browser Preview (Unverified)' };
  }
};
