import React, { useState, useRef } from 'react';
import {
  Camera as CameraIcon,
  Upload,
  X,
  Check,
  RotateCcw,
  Sparkles,
  AlertCircle,
  Plus
} from 'lucide-react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { uploadAndAnalyzeImage } from '../services/api.js';
import { SupportedLanguage } from '../types/recipe.js';

interface CameraScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIngredientsConfirmed: (newIngredients: string[]) => void;
  language: SupportedLanguage;
}

export const CameraScannerModal: React.FC<CameraScannerModalProps> = ({
  isOpen,
  onClose,
  onIngredientsConfirmed,
  language
}) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [rawBase64, setRawBase64] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedItems, setDetectedItems] = useState<string[]>([]);
  const [newChipInput, setNewChipInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDemoScan, setIsDemoScan] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const maxDim = 1200;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(event.target?.result as string);
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          resolve(compressed);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleTakeNativePhoto = async () => {
    setErrorMessage(null);
    try {
      const photo = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });

      if (photo.base64String) {
        const fullBase64 = `data:image/jpeg;base64,${photo.base64String}`;
        setImagePreview(fullBase64);
        setRawBase64(photo.base64String);
        await runAnalysis(photo.base64String, 'image/jpeg');
      }
    } catch (err: any) {
      console.warn('[Camera] Fallback to HTML input:', err?.message);
      if (fileInputRef.current) {
        fileInputRef.current.click();
      }
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (JPEG, PNG, WebP).');
      return;
    }

    setErrorMessage(null);

    try {
      const compressedDataUrl = await compressImage(file);
      setImagePreview(compressedDataUrl);

      const base64WithoutPrefix = compressedDataUrl.replace(/^data:image\/\w+;base64,/, '');
      setRawBase64(base64WithoutPrefix);

      await runAnalysis(base64WithoutPrefix, 'image/jpeg');
    } catch (err: any) {
      setErrorMessage(`Failed to process photo: ${err?.message || 'Error'}`);
    }
  };

  const runAnalysis = async (base64: string, mimeType: string) => {
    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const response = await uploadAndAnalyzeImage(base64, mimeType);
      if (response.success && response.detectedIngredients) {
        setDetectedItems(response.detectedIngredients);
        setIsDemoScan(Boolean(response.isDemo));
      } else {
        throw new Error(response.message || 'No ingredients detected.');
      }
    } catch (err: any) {
      setErrorMessage(`Analysis notice: ${err.message}. You can confirm or add ingredients manually.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRemoveChip = (index: number) => {
    setDetectedItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddManualChip = () => {
    const text = newChipInput.trim().toLowerCase();
    if (!text) return;
    if (!detectedItems.includes(text)) {
      setDetectedItems((prev) => [...prev, text]);
    }
    setNewChipInput('');
  };

  const handleConfirm = () => {
    if (detectedItems.length === 0) {
      setErrorMessage('Please confirm at least one detected ingredient.');
      return;
    }
    onIngredientsConfirmed(detectedItems);
    handleResetAndClose();
  };

  const handleResetAndClose = () => {
    setImagePreview(null);
    setRawBase64(null);
    setDetectedItems([]);
    setErrorMessage(null);
    setIsAnalyzing(false);
    onClose();
  };

  const retryPhoto = () => {
    setImagePreview(null);
    setRawBase64(null);
    setDetectedItems([]);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-surface rounded-t-[28px] sm:rounded-app w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl border border-forest/15 flex flex-col">
        {/* Top Header */}
        <div className="px-4 py-3 border-b border-forest/10 flex items-center justify-between bg-cream-50">
          <div className="flex items-center gap-1.5">
            <CameraIcon className="w-4 h-4 text-forest" />
            <h3 className="font-extrabold text-sm text-forest">Ingredient Camera Scanner</h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1 rounded-full text-ink-subtle hover:text-ink"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1 text-xs">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            capture="environment"
            className="hidden"
          />

          {!imagePreview ? (
            <div className="border-2 border-dashed border-forest/20 rounded-2xl p-6 text-center space-y-3 bg-cream-100/50">
              <div className="w-12 h-12 mx-auto rounded-full bg-forest-surface flex items-center justify-center text-forest">
                <CameraIcon className="w-6 h-6" />
              </div>

              <div>
                <h4 className="font-bold text-sm text-ink">Take a Photo of Ingredients</h4>
                <p className="text-[11px] text-ink-muted max-w-xs mx-auto mt-0.5">
                  Point at your kitchen counter or open fridge. Gemini identifies produce, groceries, and spices.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={handleTakeNativePhoto}
                  className="w-full py-2.5 rounded-full bg-forest text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                >
                  <CameraIcon className="w-4 h-4 text-saffron" />
                  <span>Take Photo with Camera</span>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2.5 rounded-full bg-surface text-forest border border-forest/20 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-cream-100 active:scale-95"
                >
                  <Upload className="w-4 h-4 text-forest" />
                  <span>Select from Gallery</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden bg-black max-h-48 flex items-center justify-center">
                <img
                  src={imagePreview}
                  alt="Scanned ingredients"
                  className="w-full h-full object-cover max-h-48"
                />

                {isAnalyzing && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-1">
                    <Sparkles className="w-6 h-6 text-saffron animate-spin" />
                    <span className="font-bold text-xs">Gemini AI analyzing ingredients...</span>
                  </div>
                )}

                <button
                  onClick={retryPhoto}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 text-[10px] flex items-center gap-1 font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retake</span>
                </button>
              </div>

              {errorMessage && (
                <div className="flex items-center gap-1.5 p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {!isAnalyzing && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-ink">
                    <span>Detected Items ({detectedItems.length}):</span>
                    {isDemoScan && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                        Demo Scan
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {detectedItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-surface text-forest-dark border border-forest/15 text-xs font-bold"
                      >
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="capitalize">{item}</span>
                        <button
                          onClick={() => handleRemoveChip(idx)}
                          className="hover:text-rose-600 ml-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Add missed item */}
                  <div className="flex items-center gap-1.5 pt-1">
                    <input
                      type="text"
                      value={newChipInput}
                      onChange={(e) => setNewChipInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddManualChip();
                        }
                      }}
                      placeholder="Add item missed by scan..."
                      className="flex-1 bg-cream-100 rounded-full px-3 py-1.5 text-xs border border-forest/15 focus:ring-1 focus:ring-forest focus:outline-none"
                    />
                    <button
                      onClick={handleAddManualChip}
                      className="p-1.5 rounded-full bg-forest text-white active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {imagePreview && !isAnalyzing && (
          <div className="p-3 border-t border-forest/10 bg-cream-50 flex items-center justify-between gap-2">
            <button
              onClick={retryPhoto}
              className="px-3 py-2 text-xs font-bold text-ink-muted hover:text-ink"
            >
              Cancel
            </button>

            <button
              onClick={handleConfirm}
              disabled={detectedItems.length === 0}
              className={`px-5 py-2.5 rounded-full text-xs font-bold text-white shadow-mobile-cta active:scale-95 transition-all ${
                detectedItems.length === 0
                  ? 'bg-ink-subtle/50 cursor-not-allowed shadow-none'
                  : 'bg-forest hover:bg-forest-light'
              }`}
            >
              Confirm ({detectedItems.length}) Items
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
