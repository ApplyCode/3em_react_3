'use strict';

/** Lightweight replacement for @mui/x-data-grid-generator helpers. */
export function randomId() {
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function randomTraderName() {
  const names = ['Alice', 'Bob', 'Carol', 'Dave', 'Eve', 'Frank'];
  return names[Math.floor(Math.random() * names.length)];
}

export function randomArrayItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}
