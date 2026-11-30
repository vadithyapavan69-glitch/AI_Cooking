import React, { useState, useMemo } from 'react';
import {
  ShoppingCart,
  Plus,
  Trash2,
  Edit2,
  Check,
  Refrigerator,
  Coins,
  ArrowRight,
  Filter,
  Sparkles,
  Info,
  Calendar,
  X,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { GroceryItem, IngredientCategory } from '../types/recipe.js';
import {
  getSavedGroceryList,
  addCustomGroceryItem,
  toggleGroceryItemPurchased,
  updateGroceryItem,
  removeGroceryItem,
  clearPurchasedGroceryItems,
  clearAllGroceryItems,
  movePurchasedGroceryToFridge,
  populateGroceryFromMealPlan
} from '../services/groceryStorage.js';
import { getFridgeInventory } from '../services/fridgeStorage.js';
import { getSavedMealPlan } from '../services/mealPlanStorage.js';
import { useLanguage } from '../i18n/LanguageContext.js';

interface GroceryAssistantScreenProps {
  onNotification: (type: 'info' | 'success' | 'warning' | 'error', message: string) => void;
  onNavigateToFridge: () => void;
  onNavigateToMealPlan: () => void;
}

export const GroceryAssistantScreen: React.FC<GroceryAssistantScreenProps> = ({
  onNotification,
  onNavigateToFridge,
  onNavigateToMealPlan
}) => {
  const { t } = useLanguage();
  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>(() => getSavedGroceryList());
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Manual Add Item Form state
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [newItemName, setNewItemName] = useState<string>('');
  const [newItemQuantity, setNewItemQuantity] = useState<string>('1 unit');
  const [newItemCategory, setNewItemCategory] = useState<IngredientCategory>('Vegetables');
  const [newItemPrice, setNewItemPrice] = useState<string>('30');

  // Edit item state
  const [editingItem, setEditingItem] = useState<GroceryItem | null>(null);

  const categories: IngredientCategory[] = [
    'Vegetables',
    'Fruits',
    'Dairy',
    'Grains',
    'Spices',
    'Meat and seafood',
    'Other'
  ];

  // Totals & Cost Calculations
  const costStats = useMemo(() => {
    let totalEstimated = 0;
    let purchasedTotal = 0;
    let pendingCount = 0;
    let purchasedCount = 0;

    groceryItems.forEach((item) => {
      totalEstimated += item.estimatedPrice || 0;
      if (item.isPurchased) {
        purchasedTotal += item.estimatedPrice || 0;
        purchasedCount++;
      } else {
        pendingCount++;
      }
    });

    return {
      totalEstimated,
      purchasedTotal,
      pendingTotal: totalEstimated - purchasedTotal,
      pendingCount,
      purchasedCount,
      totalCount: groceryItems.length
    };
  }, [groceryItems]);

  // Grouped by Category
  const groupedByCategory = useMemo(() => {
    const map = new Map<IngredientCategory, GroceryItem[]>();
    categories.forEach((cat) => map.set(cat, []));

    groceryItems.forEach((item) => {
      const cat = item.category || 'Other';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat)!.push(item);
    });

    return map;
  }, [groceryItems]);

  const handleToggleCheck = (id: string) => {
    const updated = toggleGroceryItemPurchased(id);
    setGroceryItems(updated);
  };

  const handleDeleteItem = (id: string, name: string) => {
    const updated = removeGroceryItem(id);
    setGroceryItems(updated);
    onNotification('info', `Removed "${name}" from grocery list`);
  };

  const handleClearPurchased = () => {
    const remaining = clearPurchasedGroceryItems();
    setGroceryItems(remaining);
    onNotification('info', 'Cleared all purchased items from list');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your grocery list?')) {
      clearAllGroceryItems();
      setGroceryItems([]);
      onNotification('info', 'Grocery list cleared');
    }
  };

  // Add Custom Item Submit
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    addCustomGroceryItem(
      newItemName,
      newItemQuantity,
      newItemCategory,
      Number(newItemPrice) || 30
    );

    setGroceryItems(getSavedGroceryList());
    setNewItemName('');
    setNewItemQuantity('1 unit');
    setIsAddModalOpen(false);
    onNotification('success', `Added "${newItemName}" to grocery checklist!`);
  };

  // Save Item Edit
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const updated = updateGroceryItem(editingItem.id, {
      name: editingItem.name,
      quantity: editingItem.quantity,
      category: editingItem.category,
      estimatedPrice: Number(editingItem.estimatedPrice) || 0
    });

    setGroceryItems(updated);
    setEditingItem(null);
    onNotification('info', `Updated "${editingItem.name}"`);
  };

  // Auto-sync from Meal Plan & Smart Fridge
  const handleSyncFromMealPlan = () => {
    const mealPlan = getSavedMealPlan();
    const fridge = getFridgeInventory();

    const result = populateGroceryFromMealPlan(mealPlan, fridge);
    setGroceryItems(result.items);

    if (result.addedCount > 0) {
      onNotification(
        'success',
        `Added ${result.addedCount} missing ingredients! (${result.skippedFridgeCount} items already available in your Smart Fridge were skipped).`
      );
    } else {
      onNotification(
        'info',
        `All meal plan ingredients are already present in your Smart Fridge or grocery list!`
      );
    }
  };

  // Transfer purchased grocery items directly to Smart Fridge
  const handleMovePurchasedToFridge = () => {
    const purchased = groceryItems.filter((i) => i.isPurchased);
    if (purchased.length === 0) {
      onNotification('warning', 'No purchased items checked off yet. Check off items as you buy them!');
      return;
    }

    const { movedCount } = movePurchasedGroceryToFridge(purchased);
    setGroceryItems(getSavedGroceryList());
    onNotification(
      'success',
      `Transferred ${movedCount} bought items into your Smart Fridge inventory! 🧊`
    );
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-24">
      {/* 1. Header Hero Banner */}
      <div className="bg-gradient-to-br from-forest via-forest-light to-forest text-white rounded-app p-5 sm:p-6 shadow-mobile-card relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-saffron/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-saffron-light text-xs font-bold border border-white/15">
              <ShoppingCart className="w-3.5 h-3.5 text-saffron" />
              <span>Smart Grocery Assistant</span>
            </div>
            <span className="text-[11px] text-cream-200/90 font-bold">
              {costStats.pendingCount} to buy • {costStats.purchasedCount} done
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
            Aisle-Organized Grocery & Budget Checklist
          </h1>

          <p className="text-xs text-cream-200 font-medium leading-relaxed max-w-lg">
            Automatically aggregates missing ingredients from your weekly meal plan, skips items already stocked in your Smart Fridge, and tracks your shopping budget.
          </p>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={handleSyncFromMealPlan}
              className="px-4 py-2.5 rounded-full bg-saffron hover:bg-saffron-dark text-white font-extrabold text-xs flex items-center gap-2 shadow-xs active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Calculate from Meal Plan</span>
            </button>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/20 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Item</span>
            </button>

            {costStats.purchasedCount > 0 && (
              <button
                onClick={handleMovePurchasedToFridge}
                className="px-3.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-xs active:scale-95 transition-all animate-bounce"
              >
                <Refrigerator className="w-4 h-4" />
                <span>Move Bought to Fridge ({costStats.purchasedCount})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Budget & Shopping Summary Tiles */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-3 rounded-2xl bg-surface border border-forest/15 shadow-xs">
          <span className="text-[10px] font-bold text-ink-muted uppercase block">Est. Cart Total</span>
          <span className="text-lg font-black text-forest">₹{costStats.totalEstimated}</span>
          <span className="text-[9px] text-ink-subtle block">All items combined</span>
        </div>

        <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/80 shadow-xs">
          <span className="text-[10px] font-bold text-amber-900 uppercase block">Pending to Buy</span>
          <span className="text-lg font-black text-amber-700">₹{costStats.pendingTotal}</span>
          <span className="text-[9px] text-amber-800/80 block">{costStats.pendingCount} items remaining</span>
        </div>

        <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 shadow-xs">
          <span className="text-[10px] font-bold text-emerald-900 uppercase block">Purchased in Cart</span>
          <span className="text-lg font-black text-emerald-700">₹{costStats.purchasedTotal}</span>
          <span className="text-[9px] text-emerald-800/80 block">{costStats.purchasedCount} checked off</span>
        </div>
      </div>

      {/* 3. Price Disclaimer Notice */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-cream-100 border border-forest/10 text-[10px] text-ink-muted">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-saffron shrink-0" />
          <span>
            Prices are estimated regional grocery averages. Tap any item to edit price or quantity manually.
          </span>
        </div>
        {groceryItems.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {costStats.purchasedCount > 0 && (
              <button
                onClick={handleClearPurchased}
                className="text-forest font-bold hover:underline"
              >
                Clear Purchased
              </button>
            )}
            <button
              onClick={handleClearAll}
              className="text-rose-600 font-bold hover:underline"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* 4. Category Filter Scroller */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
            activeCategory === 'all'
              ? 'bg-forest text-white shadow-xs'
              : 'bg-cream-200 text-ink-muted hover:text-ink'
          }`}
        >
          All Items ({costStats.totalCount})
        </button>
        {categories.map((cat) => {
          const count = groupedByCategory.get(cat)?.length || 0;
          if (count === 0 && activeCategory !== cat) return null;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
                activeCategory === cat
                  ? 'bg-forest text-white shadow-xs'
                  : 'bg-cream-200 text-ink-muted hover:text-ink'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* 5. Grocery Items Grouped by Category */}
      <div className="space-y-4">
        {groceryItems.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-cream-100/60 border border-forest/10 space-y-3">
            <ShoppingCart className="w-10 h-10 text-ink-subtle mx-auto" />
            <p className="font-bold text-xs text-ink">Your grocery checklist is empty</p>
            <p className="text-[11px] text-ink-muted max-w-sm mx-auto">
              Tap "Calculate from Meal Plan" to automatically compute missing ingredients from your weekly meals while skipping items already in your fridge!
            </p>
            <div className="flex justify-center gap-2 pt-1">
              <button
                onClick={handleSyncFromMealPlan}
                className="px-4 py-2 rounded-full bg-forest text-white text-xs font-extrabold shadow-xs hover:bg-forest-light active:scale-95 transition-all"
              >
                Sync with Meal Plan
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 rounded-full bg-cream-200 text-ink text-xs font-bold hover:bg-cream-300 active:scale-95 transition-all"
              >
                + Add Item
              </button>
            </div>
          </div>
        ) : (
          categories.map((cat) => {
            if (activeCategory !== 'all' && activeCategory !== cat) return null;
            const items = groupedByCategory.get(cat) || [];
            if (items.length === 0) return null;

            return (
              <div key={cat} className="space-y-2">
                <div className="flex items-center justify-between text-xs px-1">
                  <span className="font-extrabold text-forest">{cat}</span>
                  <span className="text-[10px] text-ink-muted font-bold">
                    {items.length} item(s)
                  </span>
                </div>

                <div className="space-y-1.5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        item.isPurchased
                          ? 'bg-cream-100/50 border-forest/10 opacity-60'
                          : 'bg-surface border-forest/15 shadow-xs hover:border-forest/30'
                      }`}
                    >
                      {/* Checkbox */}
                      <button
                        onClick={() => handleToggleCheck(item.id)}
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                          item.isPurchased
                            ? 'bg-forest border-forest text-white'
                            : 'border-forest/30 bg-surface hover:border-forest'
                        }`}
                        title={item.isPurchased ? 'Mark as needed' : 'Mark as purchased'}
                      >
                        {item.isPurchased && <Check className="w-3.5 h-3.5" />}
                      </button>

                      {/* Item Details */}
                      <div
                        onClick={() => handleToggleCheck(item.id)}
                        className="flex-1 min-w-0 cursor-pointer space-y-0.5"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-bold text-xs truncate ${
                              item.isPurchased ? 'line-through text-ink-subtle' : 'text-ink'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="text-[10px] px-2 py-0.2 rounded-md bg-cream-200 text-ink-muted font-bold">
                            {item.quantity}
                          </span>
                        </div>

                        {item.recipeSources && item.recipeSources.length > 0 && (
                          <span className="text-[9px] text-ink-subtle block truncate">
                            Needed for: {item.recipeSources.join(', ')}
                          </span>
                        )}
                      </div>

                      {/* Price & Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-extrabold text-xs text-saffron-dark">
                          ₹{item.estimatedPrice}
                        </span>

                        <button
                          onClick={() => setEditingItem(item)}
                          className="w-7 h-7 rounded-full bg-cream-100 hover:bg-cream-200 text-ink-muted flex items-center justify-center transition-all"
                          title="Edit quantity or price"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>

                        <button
                          onClick={() => handleDeleteItem(item.id, item.name)}
                          className="w-7 h-7 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center transition-all"
                          title="Delete item"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 6. Modal for Adding Custom Grocery Item */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-surface rounded-app max-w-sm w-full p-5 border border-forest/15 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-forest">Add Custom Grocery Item</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-ink-subtle hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fresh Coconut, Cardamom Pods, Olive Oil"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-ink block mb-1">Quantity & Unit</label>
                  <input
                    type="text"
                    placeholder="e.g. 500g, 2 packets, 1 bottle"
                    value={newItemQuantity}
                    onChange={(e) => setNewItemQuantity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="font-bold text-ink block mb-1">Category</label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Estimated Price (₹)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="30"
                  value={newItemPrice}
                  onChange={(e) => setNewItemPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3.5 py-2 rounded-full text-ink-muted font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-forest text-white font-extrabold shadow-xs hover:bg-forest-light active:scale-95 transition-all"
                >
                  Add to List
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. Modal for Editing Existing Item */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-surface rounded-app max-w-sm w-full p-5 border border-forest/15 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-forest">Edit Grocery Item</h3>
              <button onClick={() => setEditingItem(null)} className="text-ink-subtle hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-ink block mb-1">Quantity</label>
                  <input
                    type="text"
                    value={editingItem.quantity}
                    onChange={(e) => setEditingItem({ ...editingItem, quantity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="font-bold text-ink block mb-1">Category</label>
                  <select
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Estimated Price (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={editingItem.estimatedPrice}
                  onChange={(e) => setEditingItem({ ...editingItem, estimatedPrice: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-3.5 py-2 rounded-full text-ink-muted font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-forest text-white font-extrabold shadow-xs hover:bg-forest-light active:scale-95 transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

