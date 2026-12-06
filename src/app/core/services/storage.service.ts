import { Injectable } from '@angular/core';

import { StorageAdapter } from '../interfaces/storage-adapter';

/**
 * Thin, failure-tolerant wrapper around localStorage.
 * Private browsing modes and embedded webviews can throw on access,
 * so storage must never break the application.
 */
@Injectable({ providedIn: 'root' })
export class StorageService implements StorageAdapter {
  getItem(key: string): string | null {
    try {
      return globalThis.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  setItem(key: string, value: string): void {
    try {
      globalThis.localStorage?.setItem(key, value);
    } catch {
      // Storage is an optional enhancement; the app keeps working in memory.
    }
  }

  removeItem(key: string): void {
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
      // Ignore unavailable storage.
    }
  }
}
