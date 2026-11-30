import { FridgeItem, ExpiryStatus, IngredientCategory } from '../types/recipe.js';

const STORAGE_KEY = 'aimantra_fridge_inventory';

// Realistic initial starter fridge items so user immediately sees a working fridge state
const INITIAL_STARTER_ITEMS: FridgeItem[] = [
  {
    id: 'fridge-init-1',
    name: 'Fresh Milk',
    category: 'Dairy',
    quantity: '1 Litre',
    addedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    expiryDate: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0], // Expiring tomorrow!
    confidence: 'high'
  },
  {
    id: 'fridge-init-2',
    name: 'Farm Fresh Eggs',
    category: 'Meat and seafood',
    quantity: '6 pcs',
    addedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    expiryDate: new Date(Date.now() + 6 * 86400000).toISOString().split('T')[0], // Fresh
    confidence: 'high'
  },
  {
    id: 'fridge-init-3',
    name: 'Ripe Tomatoes',
    category: 'Vegetables',
    quantity: '500g',
    addedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0], // Expiring soon!
    confidence: 'high'
  },
  {
    id: 'fridge-init-4',
    name: 'Red Onions',
    category: 'Vegetables',
    quantity: '1 kg',
    addedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    expiryDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0], // Fresh
    confidence: 'high'
  },
  {
    id: 'fridge-init-5',
    name: 'Plain Curd (Dahi)',
    category: 'Dairy',
    quantity: '400g',
    addedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0], // Expiring soon!
    confidence: 'high'
  },
  {
    id: 'fridge-init-6',
    name: 'Green Chillies & Coriander',
    category: 'Vegetables',
    quantity: '1 bunch',
    addedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    expiryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0], // Expiring soon!
    confidence: 'medium'
  }
];

export function getFridgeInventory(): FridgeItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveFridgeInventory(INITIAL_STARTER_ITEMS);
      return INITIAL_STARTER_ITEMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_STARTER_ITEMS;
  } catch (err) {
    console.warn('[FridgeStorage] Failed to read from localStorage:', err);
    return INITIAL_STARTER_ITEMS;
  }
}

export function saveFridgeInventory(items: FridgeItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('[FridgeStorage] Failed to save to localStorage:', err);
  }
}

export function addFridgeItem(item: Omit<FridgeItem, 'id' | 'addedAt'>): FridgeItem {
  const current = getFridgeInventory();
  const newItem: FridgeItem = {
    ...item,
    id: `fridge-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    addedAt: new Date().toISOString()
  };
  const updated = [newItem, ...current];
  saveFridgeInventory(updated);
  return newItem;
}

export function updateFridgeItem(id: string, updates: Partial<FridgeItem>): FridgeItem[] {
  const current = getFridgeInventory();
  const updated = current.map((item) => (item.id === id ? { ...item, ...updates } : item));
  saveFridgeInventory(updated);
  return updated;
}

export function removeFridgeItem(id: string): FridgeItem[] {
  const current = getFridgeInventory();
  const updated = current.filter((item) => item.id !== id);
  saveFridgeInventory(updated);
  return updated;
}

export function clearFridgeInventory(): void {
  saveFridgeInventory([]);
}

// Calculate precise Expiry Status
export function getExpiryStatus(expiryDateStr?: string | null): {
  status: ExpiryStatus;
  daysRemaining: number | null;
  label: string;
} {
  if (!expiryDateStr || expiryDateStr.trim() === '') {
    return {
      status: 'unset',
      daysRemaining: null,
      label: 'Date not set'
    };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expDate = new Date(expiryDateStr);
  expDate.setHours(0, 0, 0, 0);

  if (isNaN(expDate.getTime())) {
    return {
      status: 'unset',
      daysRemaining: null,
      label: 'Invalid date'
    };
  }

  const diffTime = expDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const daysAgo = Math.abs(diffDays);
    return {
      status: 'expired',
      daysRemaining: diffDays,
      label: daysAgo === 1 ? 'Expired yesterday' : `Expired ${daysAgo} days ago`
    };
  }

  if (diffDays === 0) {
    return {
      status: 'expiring_soon',
      daysRemaining: 0,
      label: 'Expires today!'
    };
  }

  if (diffDays <= 3) {
    return {
      status: 'expiring_soon',
      daysRemaining: diffDays,
      label: diffDays === 1 ? 'Expires tomorrow!' : `Expires in ${diffDays} days`
    };
  }

  return {
    status: 'fresh',
    daysRemaining: diffDays,
    label: `Fresh (${diffDays} days left)`
  };
}

// Prioritize items that should be used soon (Expiring soonest first!)
export function getPrioritizedFridgeItems(items: FridgeItem[]): FridgeItem[] {
  return [...items].sort((a, b) => {
    const statA = getExpiryStatus(a.expiryDate);
    const statB = getExpiryStatus(b.expiryDate);

    // Order: Expiring soon (0-3 days) -> Expired -> Fresh -> Unset
    const rank = (s: ExpiryStatus, days: number | null): number => {
      if (s === 'expiring_soon') return 1000 + (days !== null ? days : 0);
      if (s === 'expired') return 2000 + (days !== null ? Math.abs(days) : 0);
      if (s === 'fresh') return 3000 + (days !== null ? days : 0);
      return 4000;
    };

    return rank(statA.status, statA.daysRemaining) - rank(statB.status, statB.daysRemaining);
  });
}

// Map standard categories based on ingredient names
export function inferIngredientCategory(name: string): IngredientCategory {
  const n = name.toLowerCase();
  if (n.includes('milk') || n.includes('paneer') || n.includes('curd') || n.includes('yogurt') || n.includes('cheese') || n.includes('butter') || n.includes('ghee') || n.includes('cream')) {
    return 'Dairy';
  }
  if (n.includes('chicken') || n.includes('egg') || n.includes('mutton') || n.includes('fish') || n.includes('prawn') || n.includes('meat') || n.includes('keema')) {
    return 'Meat and seafood';
  }
  if (n.includes('rice') || n.includes('atta') || n.includes('flour') || n.includes('dal') || n.includes('lentil') || n.includes('oat') || n.includes('poha') || n.includes('rava') || n.includes('wheat')) {
    return 'Grains';
  }
  if (n.includes('apple') || n.includes('banana') || n.includes('mango') || n.includes('lemon') || n.includes('lime') || n.includes('orange') || n.includes('grape')) {
    return 'Fruits';
  }
  if (n.includes('turmeric') || n.includes('cumin') || n.includes('mustard') || n.includes('pepper') || n.includes('cardamom') || n.includes('clove') || n.includes('cinnamon') || n.includes('masala') || n.includes('salt')) {
    return 'Spices';
  }
  if (n.includes('onion') || n.includes('tomato') || n.includes('potato') || n.includes('garlic') || n.includes('ginger') || n.includes('chilli') || n.includes('chili') || n.includes('spinach') || n.includes('carrot') || n.includes('coriander') || n.includes('capsicum') || n.includes('cauliflower') || n.includes('cabbage') || n.includes('curry leave')) {
    return 'Vegetables';
  }
  return 'Other';
}

