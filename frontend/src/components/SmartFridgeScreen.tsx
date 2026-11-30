import React, { useState, useRef, useMemo } from 'react';
import {
  Refrigerator,
  Camera,
  Upload,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Filter,
  RefreshCw,
  X,
  Check,
  ChevronDown,
  Info
} from 'lucide-react';
import { Camera as CapCamera, CameraResultType, CameraSource } from '@capacitor/camera';
import { FridgeItem, IngredientCategory, ExpiryStatus } from '../types/recipe.js';
import {
  getFridgeInventory,
  addFridgeItem,
  updateFridgeItem,
  removeFridgeItem,
  getExpiryStatus,
  getPrioritizedFridgeItems,
  inferIngredientCategory
} from '../services/fridgeStorage.js';
import { uploadAndAnalyzeFridgeImage } from '../services/api.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { translateIngredientName } from '../services/centralTranslationService.js';

interface SmartFridgeScreenProps {
  onCookWithIngredients: (ingredients: string[]) => void;
  isOnline: boolean;
  onNotification: (type: 'info' | 'success' | 'warning' | 'error', message: string) => void;
}

export const SmartFridgeScreen: React.FC<SmartFridgeScreenProps> = ({
  onCookWithIngredients,
  isOnline,
  onNotification
}) => {
  const { language, t } = useLanguage();
  const [inventory, setInventory] = useState<FridgeItem[]>(() => getFridgeInventory());
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'expiring_soon' | 'fresh' | 'expired'>('all');
  const [sortBy, setSortBy] = useState<'expiring_soon' | 'name' | 'category' | 'recent'>('expiring_soon');

  // Scanner & Upload state
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [detectedScanItems, setDetectedScanItems] = useState<Array<{
    name: string;
    category: IngredientCategory;
    quantity?: string;
    confidence: 'high' | 'medium' | 'low';
    expiryDate: string | null;
  }> | null>(null);

  // Manual Add / Edit Modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<Partial<FridgeItem> | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Status summaries
  const statusStats = useMemo(() => {
    let freshCount = 0;
    let expiringCount = 0;
    let expiredCount = 0;
    let unsetCount = 0;

    inventory.forEach((item) => {
      const stat = getExpiryStatus(item.expiryDate);
      if (stat.status === 'fresh') freshCount++;
      else if (stat.status === 'expiring_soon') expiringCount++;
      else if (stat.status === 'expired') expiredCount++;
      else unsetCount++;
    });

    return { freshCount, expiringCount, expiredCount, unsetCount, total: inventory.length };
  }, [inventory]);

  // Filtered and sorted items
  const displayItems = useMemo(() => {
    let list = [...inventory];

    // Status filter
    if (filterStatus !== 'all') {
      list = list.filter((i) => getExpiryStatus(i.expiryDate).status === filterStatus);
    }

    // Category filter
    if (filterCategory !== 'all') {
      list = list.filter((i) => i.category === filterCategory);
    }

    // Sort
    if (sortBy === 'expiring_soon') {
      return getPrioritizedFridgeItems(list);
    }
    if (sortBy === 'name') {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'category') {
      return list.sort((a, b) => a.category.localeCompare(b.category));
    }
    // recent
    return list.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
  }, [inventory, filterStatus, filterCategory, sortBy]);

  // Handle camera capture via Capacitor or fallback to input
  const handleCaptureCamera = async () => {
    try {
      const photo = await CapCamera.getPhoto({
        quality: 85,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });

      if (photo.base64String) {
        await processFridgePhoto(photo.base64String, 'image/jpeg');
      }
    } catch (err) {
      console.warn('[Camera] Fallback to HTML input:', err);
      fileInputRef.current?.click();
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const base64 = evt.target?.result as string;
      if (base64) {
        await processFridgePhoto(base64, file.type || 'image/jpeg');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const processFridgePhoto = async (base64OrDataUrl: string, mime: string) => {
    setIsScanning(true);
    try {
      const res = await uploadAndAnalyzeFridgeImage(base64OrDataUrl, mime);
      if (res.success && res.detectedIngredients.length > 0) {
        setDetectedScanItems(res.detectedIngredients);
        onNotification(
          'success',
          `AI Vision identified ${res.detectedIngredients.length} ingredients from your fridge!`
        );
      } else {
        onNotification('warning', res.message || 'No ingredients detected. Please try another angle.');
      }
    } catch (err: any) {
      onNotification('error', err?.message || 'Error processing fridge photo.');
    } finally {
      setIsScanning(false);
    }
  };

  // Add detected items to fridge inventory
  const handleConfirmDetectedItems = () => {
    if (!detectedScanItems) return;

    detectedScanItems.forEach((item) => {
      addFridgeItem({
        name: item.name,
        category: item.category,
        quantity: item.quantity || '1 unit',
        expiryDate: item.expiryDate || '', // Keep null/empty if not identified
        confidence: item.confidence
      });
    });

    setInventory(getFridgeInventory());
    setDetectedScanItems(null);
    onNotification(
      'success',
      `Saved ${detectedScanItems.length} items to your Smart Fridge inventory!`
    );
  };

  // Save Add / Edit Item
  const handleSaveItemModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name?.trim()) return;

    const name = editingItem.name.trim();
    const category = editingItem.category || inferIngredientCategory(name);
    const quantity = editingItem.quantity?.trim() || '1 unit';
    const expiryDate = editingItem.expiryDate || '';

    if (editingItem.id) {
      // Edit
      const updated = updateFridgeItem(editingItem.id, {
        name,
        category,
        quantity,
        expiryDate
      });
      setInventory(updated);
      onNotification('info', `Updated "${name}" in Smart Fridge`);
    } else {
      // Add
      addFridgeItem({
        name,
        category,
        quantity,
        expiryDate,
        confidence: 'high'
      });
      setInventory(getFridgeInventory());
      onNotification('success', `Added "${name}" to Smart Fridge!`);
    }

    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string, name: string) => {
    const updated = removeFridgeItem(id);
    setInventory(updated);
    onNotification('info', `Removed "${name}" from Fridge`);
  };

  // Suggest recipes from fridge (prioritizing expiring soon!)
  const handleCookWithFridge = (onlyExpiringSoon: boolean = false) => {
    let itemsToCook = inventory.filter((i) => {
      const stat = getExpiryStatus(i.expiryDate);
      return stat.status !== 'expired';
    });

    if (onlyExpiringSoon) {
      const expiring = itemsToCook.filter((i) => getExpiryStatus(i.expiryDate).status === 'expiring_soon');
      if (expiring.length > 0) itemsToCook = expiring;
    }

    if (itemsToCook.length === 0) {
      onNotification('warning', 'No usable ingredients in fridge. Please add some fresh items first!');
      return;
    }

    const ingredientNames = itemsToCook.map((i) => i.name);
    onCookWithIngredients(ingredientNames);
  };

  const categories: IngredientCategory[] = [
    'Vegetables',
    'Fruits',
    'Dairy',
    'Grains',
    'Spices',
    'Meat and seafood',
    'Other'
  ];

  return (
    <div className="space-y-5 animate-fadeIn pb-24">
      {/* 1. Feature Hero Banner */}
      <div className="bg-gradient-to-br from-forest via-forest-light to-forest text-white rounded-app p-5 sm:p-6 shadow-mobile-card relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-saffron/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-saffron-light text-xs font-bold border border-white/15">
              <Refrigerator className="w-3.5 h-3.5 text-saffron" />
              <span>Smart Fridge AI</span>
            </div>
            <span className="text-[11px] text-cream-200/90 font-bold">
              {inventory.length} Items Tracked
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
            Track Freshness & Prevent Food Waste
          </h1>

          <p className="text-xs text-cream-200 font-medium leading-relaxed max-w-lg">
            Scan your fridge shelf with AI Vision. Monitor expiry countdowns, prioritize items to cook before they spoil, and generate instant recipes.
          </p>

          {/* Action Row: Camera, Upload, Add Manual */}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={handleCaptureCamera}
              disabled={isScanning}
              className="px-4 py-2.5 rounded-full bg-saffron hover:bg-saffron-dark text-white font-extrabold text-xs flex items-center gap-2 shadow-xs active:scale-95 transition-all"
            >
              <Camera className="w-4 h-4" />
              <span>{isScanning ? 'Analyzing Photo...' : 'Scan Fridge Photo'}</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isScanning}
              className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/20 active:scale-95 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Picture</span>
            </button>

            <button
              onClick={() => {
                setEditingItem({ name: '', quantity: '1 unit', category: 'Vegetables', expiryDate: '' });
                setIsEditModalOpen(true);
              }}
              className="px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center gap-1.5 border border-white/20 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>
        </div>
      </div>

      {/* 2. Detected Photo Ingredients Modal / Drawer if photo was analyzed */}
      {detectedScanItems && (
        <div className="p-4 rounded-2xl bg-saffron/10 border border-saffron/30 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-saffron" />
              <span className="font-extrabold text-xs text-forest">
                Detected {detectedScanItems.length} Ingredients from Photo
              </span>
            </div>
            <button
              onClick={() => setDetectedScanItems(null)}
              className="text-ink-subtle hover:text-ink text-xs font-bold"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-ink-muted">
            Review the items identified by AI Vision. Packaging dates were extracted via OCR when visible; tap date to set or edit.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto no-scrollbar">
            {detectedScanItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-surface border border-forest/10 shadow-xs text-xs"
              >
                <div>
                  <span className="font-bold text-ink block">{translateIngredientName(item.name, language)}</span>
                  <span className="text-[10px] text-ink-muted">
                    {item.quantity || '1 unit'} • {item.category} • {item.confidence} confidence
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-saffron block">
                    {item.expiryDate ? `Exp: ${item.expiryDate}` : 'Date: Enter manually'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              onClick={() => setDetectedScanItems(null)}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-ink-muted hover:text-ink"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDetectedItems}
              className="px-4 py-1.5 rounded-full bg-forest text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Add All to Fridge ({detectedScanItems.length})</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. Expiry Countdown Summary Tiles */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        <button
          onClick={() => setFilterStatus(filterStatus === 'expiring_soon' ? 'all' : 'expiring_soon')}
          className={`p-2.5 rounded-2xl border transition-all ${
            filterStatus === 'expiring_soon'
              ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-300'
              : 'bg-amber-50/70 border-amber-200/80 hover:bg-amber-100/60'
          }`}
        >
          <span className="text-[10px] font-bold text-amber-900 uppercase block">Expiring Soon</span>
          <span className="text-lg font-black text-amber-700">{statusStats.expiringCount}</span>
        </button>

        <button
          onClick={() => setFilterStatus(filterStatus === 'fresh' ? 'all' : 'fresh')}
          className={`p-2.5 rounded-2xl border transition-all ${
            filterStatus === 'fresh'
              ? 'bg-emerald-100 border-emerald-400 ring-2 ring-emerald-300'
              : 'bg-emerald-50/70 border-emerald-200/80 hover:bg-emerald-100/60'
          }`}
        >
          <span className="text-[10px] font-bold text-emerald-900 uppercase block">Fresh</span>
          <span className="text-lg font-black text-emerald-700">{statusStats.freshCount}</span>
        </button>

        <button
          onClick={() => setFilterStatus(filterStatus === 'expired' ? 'all' : 'expired')}
          className={`p-2.5 rounded-2xl border transition-all ${
            filterStatus === 'expired'
              ? 'bg-rose-100 border-rose-400 ring-2 ring-rose-300'
              : 'bg-rose-50/70 border-rose-200/80 hover:bg-rose-100/60'
          }`}
        >
          <span className="text-[10px] font-bold text-rose-900 uppercase block">Expired</span>
          <span className="text-lg font-black text-rose-700">{statusStats.expiredCount}</span>
        </button>

        <button
          onClick={() => setFilterStatus('all')}
          className={`p-2.5 rounded-2xl border transition-all ${
            filterStatus === 'all'
              ? 'bg-cream-200 border-forest/30 ring-2 ring-forest/20'
              : 'bg-cream-100 border-forest/10 hover:bg-cream-200'
          }`}
        >
          <span className="text-[10px] font-bold text-ink-muted uppercase block">Total Items</span>
          <span className="text-lg font-black text-forest">{statusStats.total}</span>
        </button>
      </div>

      {/* 4. Priority Recommendation: "Cook with Expiring Soon" */}
      {statusStats.expiringCount > 0 && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-xs text-amber-900 block">
                {statusStats.expiringCount} item(s) need cooking soon!
              </span>
              <span className="text-[11px] text-amber-800 leading-normal">
                Reduce food waste by turning your expiring ingredients into tasty recipes right now.
              </span>
            </div>
          </div>

          <button
            onClick={() => handleCookWithFridge(true)}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 shadow-xs active:scale-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cook with Expiring Soon ({statusStats.expiringCount})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 5. Inventory Filters & Quick Search Bar */}
      <div className="flex items-center justify-between gap-2 text-xs">
        {/* Category Pill Scroller */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 flex-1">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
              filterCategory === 'all'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-cream-200 text-ink-muted hover:text-ink'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
                filterCategory === cat
                  ? 'bg-forest text-white shadow-xs'
                  : 'bg-cream-200 text-ink-muted hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Suggest Recipes from Entire Fridge */}
        <button
          onClick={() => handleCookWithFridge(false)}
          className="px-3.5 py-1.5 rounded-full bg-forest text-white font-extrabold text-xs shrink-0 flex items-center gap-1.5 shadow-xs hover:bg-forest-light active:scale-95 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-saffron" />
          <span>Find Recipes</span>
        </button>
      </div>

      {/* 6. Fridge Inventory Items Grid */}
      <div className="space-y-2">
        {displayItems.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-cream-100/60 border border-forest/10 space-y-2">
            <Refrigerator className="w-10 h-10 text-ink-subtle mx-auto" />
            <p className="font-bold text-xs text-ink">No ingredients found in this view</p>
            <p className="text-[11px] text-ink-muted">
              Snap a photo of your fridge or tap "+ Add Item" to populate your inventory.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {displayItems.map((item) => {
              const expiry = getExpiryStatus(item.expiryDate);

              return (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-surface border border-forest/15 shadow-xs flex items-center justify-between gap-3 hover:border-forest/30 transition-all"
                >
                  <div className="flex-1 space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-ink truncate block">
                        {translateIngredientName(item.name, language)}
                      </span>
                      {language !== 'en' && item.name !== translateIngredientName(item.name, language) && (
                        <span className="text-[10px] text-ink-subtle truncate">({item.name})</span>
                      )}
                      <span className="text-[10px] px-2 py-0.2 rounded-md bg-cream-200 text-ink-muted font-bold shrink-0">
                        {item.quantity}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-ink-muted font-semibold">{item.category}</span>
                      <span className="text-ink-subtle">•</span>

                      {/* Expiry Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold ${
                          expiry.status === 'expired'
                            ? 'bg-rose-100 text-rose-800'
                            : expiry.status === 'expiring_soon'
                            ? 'bg-amber-100 text-amber-900 font-extrabold'
                            : expiry.status === 'fresh'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-cream-200 text-ink-muted'
                        }`}
                      >
                        <Clock className="w-2.5 h-2.5" />
                        <span>{expiry.label}</span>
                      </span>
                    </div>
                  </div>

                  {/* Actions: Edit Expiry / Delete */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => {
                        setEditingItem(item);
                        setIsEditModalOpen(true);
                      }}
                      className="w-8 h-8 rounded-full bg-cream-100 hover:bg-cream-200 text-ink-muted flex items-center justify-center transition-all"
                      title="Edit item or expiry date"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDeleteItem(item.id, item.name)}
                      className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center transition-all"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 7. Modal for Adding / Editing Ingredient and Expiry Date */}
      {isEditModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-surface rounded-app max-w-sm w-full p-5 border border-forest/15 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-forest">
                {editingItem.id ? 'Edit Fridge Ingredient' : 'Add Ingredient to Fridge'}
              </h3>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingItem(null);
                }}
                className="text-ink-subtle hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveItemModal} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Ingredient Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tomatoes, Fresh Paneer, Milk"
                  value={editingItem.name || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-ink block mb-1">Quantity</label>
                  <input
                    type="text"
                    placeholder="e.g. 500g, 4 pcs"
                    value={editingItem.quantity || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, quantity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="font-bold text-ink block mb-1">Category</label>
                  <select
                    value={editingItem.category || 'Vegetables'}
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
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-ink block">Expiry / Best Before Date</label>
                  <span className="text-[10px] text-ink-muted">Never invented by AI</span>
                </div>
                <input
                  type="date"
                  value={editingItem.expiryDate || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, expiryDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setEditingItem(null);
                  }}
                  className="px-3.5 py-2 rounded-full text-ink-muted hover:text-ink font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-forest text-white font-extrabold shadow-xs hover:bg-forest-light active:scale-95 transition-all"
                >
                  Save to Fridge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

