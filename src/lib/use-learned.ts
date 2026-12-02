"use client";

// Posts marked as read on /learn, in localStorage (no account): url -> week number it was read in.
// Same external-store pattern as use-saved.
import { useMemo, useSyncExternalStore } from "react";
import { weekOf } from "./learn";

export type Learned = Record<string, number>;

const KEY = "devpulse:learned";
const EVENT = "devpulse:learned";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/** null while hydrating (the server can't know), the map after. */
export function useLearned(): Learned | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => {
    if (raw === null) return null;
    try {
      const map = JSON.parse(raw);
      return map && typeof map === "object" && !Array.isArray(map) ? (map as Learned) : {};
    } catch {
      return {};
    }
  }, [raw]);
}

export function toggleLearned(url: string) {
  let map: Learned = {};
  try {
    map = JSON.parse(read());
  } catch {
    // corrupt value: start over
  }
  if (url in map) delete map[url];
  else map[url] = weekOf(Date.now());
  try {
    localStorage.setItem(KEY, JSON.stringify(map));
  } catch {
    // storage full or blocked: nothing we can do
  }
  window.dispatchEvent(new Event(EVENT));
}
