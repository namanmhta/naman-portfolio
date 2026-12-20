let signal: AnalyserNode | null = null;
const listeners = new Set<(signal: AnalyserNode | null) => void>();

export function publishRadioSignal(next: AnalyserNode | null) {
  if (signal === next) return;
  signal = next;
  for (const listener of listeners) listener(signal);
}

export function subscribeRadioSignal(listener: (signal: AnalyserNode | null) => void) {
  listeners.add(listener);
  listener(signal);
  return () => { listeners.delete(listener); };
}
