/**
 * AI MANTRA - Structured Offline Recipe Storage (IndexedDB + Fallback)
 *
 * Persists complete recipes locally on the user's device using IndexedDB
 * so cooking instructions, exact ingredients, scaled portions, and step timers
 * can be accessed and run completely offline without an internet connection.
 */

import { Recipe } from '../types/recipe.js';

const DB_NAME = 'AIMantraDB';
const DB_VERSION = 1;
const STORE_NAME = 'saved_recipes';
const FALLBACK_KEY = 'aimantra_saved_recipes_v2';

let dbPromise: Promise<IDBDatabase> | null = null;

function isIndexedDBSupported(): boolean {
  return typeof window !== 'undefined' && 'indexedDB' in window;
}

function openDB(): Promise<IDBDatabase> {
  if (!isIndexedDBSupported()) {
    return Promise.reject(new Error('IndexedDB not supported in this browser environment'));
  }

  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('savedAt', 'savedAt', { unique: false });
        store.createIndex('name', 'name', { unique: false });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      console.warn('[OfflineStorage] IndexedDB open error, will fallback:', request.error);
      reject(request.error);
    };
  });

  return dbPromise;
}

// LocalStorage Fallback Helpers
function getLocalStorageRecipes(): Recipe[] {
  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalStorageRecipes(recipes: Recipe[]): void {
  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(recipes));
  } catch (err) {
    console.error('[OfflineStorage] LocalStorage fallback write failed:', err);
  }
}

export async function saveRecipe(recipe: Recipe): Promise<void> {
  const completeRecipe: Recipe & { savedAt: string } = {
    ...recipe,
    savedAt: new Date().toISOString()
  };

  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(completeRecipe);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[OfflineStorage] IndexedDB write failed, using localStorage fallback:', err);
    const existing = getLocalStorageRecipes();
    const index = existing.findIndex((r) => r.id === recipe.id);
    if (index >= 0) {
      existing[index] = completeRecipe;
    } else {
      existing.unshift(completeRecipe);
    }
    saveLocalStorageRecipes(existing);
  }
}

export async function getSavedRecipes(): Promise<Recipe[]> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const results = req.result as (Recipe & { savedAt?: string })[];
        // Sort newest saved first
        results.sort((a, b) => {
          const timeA = a.savedAt ? new Date(a.savedAt).getTime() : 0;
          const timeB = b.savedAt ? new Date(b.savedAt).getTime() : 0;
          return timeB - timeA;
        });
        resolve(results);
      };
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[OfflineStorage] IndexedDB read failed, reading from localStorage:', err);
    return getLocalStorageRecipes();
  }
}

export async function getSavedRecipeById(id: string): Promise<Recipe | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);

      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    const existing = getLocalStorageRecipes();
    return existing.find((r) => r.id === id) || null;
  }
}

export async function removeSavedRecipe(id: string): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[OfflineStorage] IndexedDB delete failed, updating localStorage:', err);
    const existing = getLocalStorageRecipes();
    const filtered = existing.filter((r) => r.id !== id);
    saveLocalStorageRecipes(filtered);
  }
}

export async function isRecipeSaved(id: string): Promise<boolean> {
  try {
    const item = await getSavedRecipeById(id);
    return item !== null;
  } catch {
    return false;
  }
}
