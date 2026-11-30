/**
 * AI MANTRA - Anonymous Device-Based Identity Service (MVP)
 *
 * Provides a persistent device-level UUID stored in localStorage to allow
 * rating and reviewing recipes without requiring passwords, accounts, or
 * third-party OAuth.
 *
 * Limitations:
 * - This provides anonymous identification tied to the browser/device.
 * - If a user clears their browser storage, a new device ID will be assigned.
 * - This is appropriate for an MVP with zero user friction and no paid authentication service.
 */

const DEVICE_ID_KEY = 'aimantra_device_id';
const USER_NAME_KEY = 'aimantra_user_name';

export function getDeviceId(): string {
  if (typeof window === 'undefined') {
    return 'server-device-id';
  }

  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      id = `dev-${crypto.randomUUID()}`;
    } else {
      id = `dev-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

export function getUserName(): string {
  if (typeof window === 'undefined') {
    return 'Home Cook';
  }
  return localStorage.getItem(USER_NAME_KEY) || 'Home Cook';
}

export function setUserName(name: string): void {
  if (typeof window !== 'undefined') {
    const trimmed = name.trim() || 'Home Cook';
    localStorage.setItem(USER_NAME_KEY, trimmed);
  }
}
