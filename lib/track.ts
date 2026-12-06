// Send a Google Analytics event (no-op when the Google tag isn't loaded, e.g. in development).
type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void;
export function track(name: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === 'function') g('event', name, params);
}
