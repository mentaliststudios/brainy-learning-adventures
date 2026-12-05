import { useSyncExternalStore } from "react";
import { createSeed } from "./seed";
import { emptyProgress } from "./progress";
import type { BrainyState, Progress } from "./types";

/**
 * Demo data layer: one state object persisted in localStorage.
 * Every read goes through useBrainy and every write through actions in services.ts,
 * so this file is the single place to swap for a real backend later.
 */
const KEY = "brainy-demo-v1";
let state: BrainyState | null = null;
const listeners = new Set<() => void>();

function load(): BrainyState {
  if (state) return state;
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) { state = JSON.parse(raw) as BrainyState; return state; }
    } catch { /* fall through to seed */ }
  }
  state = createSeed();
  return state;
}

let saveError: ((e: unknown) => void) | null = null;
export function onSaveError(fn: (e: unknown) => void) { saveError = fn; }

export function getState(): BrainyState { return load(); }

export function setState(fn: (s: BrainyState) => BrainyState) {
  state = fn(load());
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { saveError?.(e); }
  listeners.forEach((l) => l());
}

export function resetDemo() {
  const session = load().session;
  state = { ...createSeed(), session };
  setState((s) => s);
}

function subscribe(l: () => void) { listeners.add(l); return () => listeners.delete(l); }

export function useBrainy(): BrainyState {
  return useSyncExternalStore(subscribe, load, load);
}

export function progressOf(s: BrainyState, studentId: string): Progress {
  return s.progress[studentId] ?? emptyProgress();
}

export const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;
