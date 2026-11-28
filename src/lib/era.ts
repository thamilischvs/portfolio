import { DEFAULT_ERA, ERAS, type EraId, type EraTheme } from '../data/portfolio';

export const ERA_STORAGE_KEY = 'thamilis-portfolio-era';
export const ERA_CHANGE_EVENT = 'portfolio:era-change';

export function isValidEra(value: string | null | undefined): value is EraId {
  return value === 'red' || value === 'ttpd' || value === 'midnights';
}

export function getEraTheme(eraId: EraId): EraTheme {
  return ERAS.find((era) => era.id === eraId) ?? ERAS[0];
}

export function getCurrentEra(): EraId {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-era');
    if (isValidEra(attr)) return attr;
  }
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(ERA_STORAGE_KEY);
      if (isValidEra(stored)) return stored;
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  return DEFAULT_ERA;
}

export function setCurrentEra(eraId: EraId): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-era', eraId);
  try {
    window.localStorage.setItem(ERA_STORAGE_KEY, eraId);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent<EraId>(ERA_CHANGE_EVENT, { detail: eraId }));
}

export function subscribeEra(listener: (era: EraId) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<EraId>;
    if (isValidEra(customEvent.detail)) {
      listener(customEvent.detail);
    }
  };
  window.addEventListener(ERA_CHANGE_EVENT, handler);
  return () => window.removeEventListener(ERA_CHANGE_EVENT, handler);
}
