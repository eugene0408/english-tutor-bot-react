import {
  hapticFeedback,
  init,
  initData,
  miniApp,
  themeParams,
  viewport,
} from '@tma.js/sdk-react';

export function initTelegramApp() {
  try {
    init({ acceptCustomStyles: true });
    initData.restore();

    if (themeParams.mount.isAvailable()) {
      themeParams.mount();
      if (!themeParams.isCssVarsBound()) {
        themeParams.bindCssVars.ifAvailable();
      }
    }

    if (miniApp.mount.isAvailable()) {
      miniApp.mount();
      if (!miniApp.isCssVarsBound()) {
        miniApp.bindCssVars.ifAvailable();
      }
      miniApp.ready.ifAvailable();
    }

    if (viewport.mount.isAvailable()) {
      viewport
        .mount()
        .then(() => {
          if (!viewport.isCssVarsBound()) {
            viewport.bindCssVars.ifAvailable();
          }
          viewport.expand.ifAvailable();
        })
        .catch(() => {
          // Non-critical if viewport mount fails in restricted clients
        });
    }

    return true;
  } catch (error) {
    console.warn('Telegram Mini App SDK initialized in fallback mode:', error);
    return false;
  }
}

export function getTelegramUser(sdkUser) {
  if (sdkUser?.id) {
    return sdkUser;
  }

  if (typeof window !== 'undefined') {
    return window.Telegram?.WebApp?.initDataUnsafe?.user ?? null;
  }

  return null;
}

export function getUserDisplayName(user) {
  if (!user) {
    return 'UserName';
  }

  const fullName = [user.first_name, user.last_name]
    .filter(Boolean)
    .join(' ')
    .trim();

  if (fullName) {
    return fullName;
  }

  if (user.username) {
    return user.username;
  }

  return 'UserName';
}

export function closeMiniApp() {
  if (miniApp.close.isAvailable()) {
    miniApp.close();
    return;
  }

  if (typeof window !== 'undefined') {
    window.Telegram?.WebApp?.close?.();
    window.close();
  }
}

export function triggerHapticImpact(style = 'light') {
  hapticFeedback.impactOccurred.ifAvailable(style);
}

export function triggerHapticSelection() {
  hapticFeedback.selectionChanged.ifAvailable();
}
