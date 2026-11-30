import { GroceryItem, WeeklyMealPlan, FridgeItem, IngredientCategory } from '../types/recipe.js';
import { inferIngredientCategory, getExpiryStatus, addFridgeItem } from './fridgeStorage.js';

const GROCERY_STORAGE_KEY = 'aimantra_grocery_list';

// Benchmark Indian grocery item prices in ₹ (for estimation, user can tap to edit)
const ESTIMATED_PRICES_DB: Record<string, number> = {
  // Vegetables
  onion: 35,
  onions: 35,
  tomato: 40,
  tomatoes: 40,
  potato: 30,
  potatoes: 30,
  garlic: 25,
  ginger: 20,
  'green chillies': 15,
  'green chilies': 15,
  coriander: 15,
  'curry leaves': 10,
  spinach: 25,
  capsicum: 30,
  cauliflower: 35,
  carrot: 35,
  carrots: 35,
  lemon: 10,

  // Dairy
  milk: 60,
  paneer: 90,
  curd: 35,
  yogurt: 35,
  butter: 55,
  ghee: 140,
  cheese: 95,

  // Meat & Seafood & Eggs
  egg: 45,
  eggs: 45,
  chicken: 160,
  mutton: 350,
  fish: 180,
  prawns: 220,

  // Grains & Flours
  rice: 80,
  'basmati rice': 110,
  atta: 55,
  'wheat flour': 55,
  maida: 45,
  'toor dal': 85,
  dal: 80,
  'moong dal': 90,
  'chana dal': 75,
  'urad dal': 85,
  poha: 35,
  rava: 40,
  oats: 65,

  // Spices & Condiments
  oil: 110,
  'mustard oil': 120,
  turmeric: 25,
  cumin: 35,
  'mustard seeds': 20,
  'garam masala': 35,
  'red chili powder': 30,
  salt: 20,
  sugar: 45,
  jaggery: 50
};

export function estimateItemPrice(name: string): number {
  const n = name.toLowerCase().trim();
  if (ESTIMATED_PRICES_DB[n]) return ESTIMATED_PRICES_DB[n];

  const matchedKey = Object.keys(ESTIMATED_PRICES_DB).find((k) => n.includes(k) || k.includes(n));
  if (matchedKey) return ESTIMATED_PRICES_DB[matchedKey];

  // Default fallback estimate based on category
  const cat = inferIngredientCategory(n);
  if (cat === 'Meat and seafood') return 150;
  if (cat === 'Dairy') return 60;
  if (cat === 'Grains') return 60;
  if (cat === 'Vegetables') return 30;
  if (cat === 'Spices') return 25;
  return 35;
}

export function getSavedGroceryList(): GroceryItem[] {
  try {
    const raw = localStorage.getItem(GROCERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('[GroceryStorage] Error loading grocery items:', err);
    return [];
  }
}

export function saveGroceryList(items: GroceryItem[]): void {
  try {
    localStorage.setItem(GROCERY_STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('[GroceryStorage] Error saving grocery items:', err);
  }
}

export function addCustomGroceryItem(
  name: string,
  quantity: string = '1 unit',
  category?: IngredientCategory,
  customPrice?: number
): GroceryItem {
  const current = getSavedGroceryList();
  const cat = category || inferIngredientCategory(name);
  const price = customPrice !== undefined ? customPrice : estimateItemPrice(name);

  const newItem: GroceryItem = {
    id: `groc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: name.trim(),
    category: cat,
    quantity: quantity.trim(),
    estimatedPrice: price,
    isPurchased: false,
    addedAt: new Date().toISOString(),
    isCustom: true
  };

  const updated = [newItem, ...current];
  saveGroceryList(updated);
  return newItem;
}

export function toggleGroceryItemPurchased(id: string): GroceryItem[] {
  const current = getSavedGroceryList();
  const updated = current.map((item) =>
    item.id === id ? { ...item, isPurchased: !item.isPurchased } : item
  );
  saveGroceryList(updated);
  return updated;
}

export function updateGroceryItem(id: string, updates: Partial<GroceryItem>): GroceryItem[] {
  const current = getSavedGroceryList();
  const updated = current.map((item) => (item.id === id ? { ...item, ...updates } : item));
  saveGroceryList(updated);
  return updated;
}

export function removeGroceryItem(id: string): GroceryItem[] {
  const current = getSavedGroceryList();
  const updated = current.filter((item) => item.id !== id);
  saveGroceryList(updated);
  return updated;
}

export function clearPurchasedGroceryItems(): GroceryItem[] {
  const current = getSavedGroceryList();
  const remaining = current.filter((item) => !item.isPurchased);
  saveGroceryList(remaining);
  return remaining;
}

export function clearAllGroceryItems(): void {
  saveGroceryList([]);
}

// Automatically calculate missing ingredients from weekly meal plan,
// checking against Smart Fridge to avoid adding already available items,
// and combining duplicates across recipes!
export function populateGroceryFromMealPlan(
  mealPlan: WeeklyMealPlan,
  fridgeInventory: FridgeItem[]
): {
  addedCount: number;
  skippedFridgeCount: number;
  items: GroceryItem[];
} {
  // Collect all ingredients needed across every day and meal
  const neededMap = new Map<string, { quantities: string[]; recipeNames: Set<string> }>();

  mealPlan.days.forEach((day) => {
    day.meals.forEach((slot) => {
      const recipe = slot.recipe;
      const rName = recipe.name;

      (recipe.ingredients || []).forEach((ing) => {
        const cleanName = ing.name.trim();
        const norm = cleanName.toLowerCase();

        if (!neededMap.has(norm)) {
          neededMap.set(norm, { quantities: [], recipeNames: new Set() });
        }
        const entry = neededMap.get(norm)!;
        if (ing.quantity) entry.quantities.push(ing.quantity);
        entry.recipeNames.add(rName);
      });
    });
  });

  // Identify items that are already in the Smart Fridge and NOT expired
  const unexpiredFridgeItems = fridgeInventory.filter((f) => {
    const status = getExpiryStatus(f.expiryDate);
    return status.status !== 'expired';
  });

  const fridgeNames = unexpiredFridgeItems.map((f) => f.name.toLowerCase().trim());

  let skippedFridgeCount = 0;
  const newGroceryItems: GroceryItem[] = [];

  neededMap.forEach((data, normName) => {
    // Check if ingredient exists in unexpired Smart Fridge items
    const inFridge = fridgeNames.some((fn) => fn.includes(normName) || normName.includes(fn));

    if (inFridge) {
      skippedFridgeCount++;
      return; // Skip adding ingredients already available in the Smart Fridge!
    }

    // Capitalize first letter of each word
    const displayName = normName.replace(/\b\w/g, (c) => c.toUpperCase());
    const category = inferIngredientCategory(normName);
    const estimatedPrice = estimateItemPrice(normName);

    // Combine quantities or show total count
    let combinedQuantity = '1 pack';
    if (data.quantities.length === 1) {
      combinedQuantity = data.quantities[0];
    } else if (data.quantities.length > 1) {
      combinedQuantity = `${data.quantities.length} servings across dishes`;
    }

    newGroceryItems.push({
      id: `groc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: displayName,
      category,
      quantity: combinedQuantity,
      estimatedPrice,
      isPurchased: false,
      recipeSources: Array.from(data.recipeNames).slice(0, 3),
      addedAt: new Date().toISOString()
    });
  });

  // Merge with existing grocery list, avoiding exact duplicates
  const existing = getSavedGroceryList();
  const existingNames = new Set(existing.map((i) => i.name.toLowerCase().trim()));

  const toAdd = newGroceryItems.filter((i) => !existingNames.has(i.name.toLowerCase().trim()));
  const merged = [...toAdd, ...existing];
  saveGroceryList(merged);

  return {
    addedCount: toAdd.length,
    skippedFridgeCount,
    items: merged
  };
}

// Transfer checked/purchased grocery items to Smart Fridge inventory,
// and remove them from the grocery list!
export function movePurchasedGroceryToFridge(purchasedItems: GroceryItem[]): {
  movedCount: number;
} {
  if (purchasedItems.length === 0) return { movedCount: 0 };

  purchasedItems.forEach((item) => {
    // Add to Smart Fridge inventory with today's date
    addFridgeItem({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      expiryDate: '', // User will enter or set
      confidence: 'high',
      notes: `Bought from grocery checklist on ${new Date().toLocaleDateString()}`
    });
  });

  // Remove moved items from grocery list
  const current = getSavedGroceryList();
  const purchasedIds = new Set(purchasedItems.map((p) => p.id));
  const remaining = current.filter((item) => !purchasedIds.has(item.id));
  saveGroceryList(remaining);

  return { movedCount: purchasedItems.length };
}

