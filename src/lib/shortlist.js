"use client";

import { useSyncExternalStore } from "react";

const KEY = "gvc-shortlist";
const EMPTY = [];
export const LIMIT = 4;
const listeners = new Set();
let cache = null;

function get() {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    cache = Array.isArray(saved) ? saved.filter((id) => typeof id === "string").slice(0, LIMIT) : [];
  } catch {
    cache = [];
  }
  return cache;
}

export function toggle(id) {
  const now = get();
  cache = now.includes(id) ? now.filter((x) => x !== id) : now.length < LIMIT ? [...now, id] : now;
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
  listeners.forEach((f) => f());
}

export const useShortlist = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    get,
    () => EMPTY
  );
