import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw, Loader2, Tag } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CONTENT_TYPES, PLATFORMS } from '../data/demoData';
import { generateMarketingCopy } from '../services/geminiService';

export default function ContentStudioPage() {
  const { state, updateStudioDraft, showToast } = useAppState();
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [variantCounter, setVariantCounter] = useState(1);
  const [generationSource, setGenerationSource] = useState('template');

  const { studioDraft, products, business } = state;

  const selectedProduct =
    products.find((p) => p.id === studioDraft.productId) || products[0] || null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    const nextVariant = variantCounter + 1;
    setVariantCounter(nextVariant);
    try {
      const result = await generateMarketingCopy({
        business,
        products,
        selectedProduct,
        platform: studioDraft.platform,
        contentType: studioDraft.contentType,
        variant: nextVariant,
      });
      updateStudioDraft({
        productId: selectedProduct?.id || '',
        caption: result.caption,
        offer: result.offer,
      });
      setGenerationSource(result.usedGemini ? 'gemini' : 'template');
      showToast(
        result.usedGemini
          ? `Gemini AI generated ${studioDraft.platform} post for ${selectedProduct?.name || business.name}.`
          : `Generated ${studioDraft.platform} post for ${selectedProduct?.name || business.name}.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (text, key) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard fallback ignored cleanly in headless contexts
    }
    setCopiedKey(key);
    showToast(key === 'caption' ? 'Caption copied to clipboard.' : 'Discount offer copied.');
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[38.2fr_61.8fr] gap-[21px] items-start">
      {/* 38.2% Settings Card */}
      <section className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px] space-y-[21px]">
        <div>
          <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
            Campaign Settings
          </h2>
          <p className="text-[13px] text-[#71717A]">
            Tailored to {business.name} ({business.tone})
          </p>
        </div>

        {/* Synced Product Dropdown */}
        <div>
          <label htmlFor="studio-product" className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
            Select Product
          </label>
          <select
            id="studio-product"
            value={selectedProduct?.id || ''}
            onChange={(e) => updateStudioDraft({ productId: e.target.value })}
            className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] text-[#09090B]"
          >
            {products.length === 0 ? (
              <option value="">No products available</option>
            ) : (
              products.map((prod) => (
                <option key={prod.id} value={prod.id}>
                  {prod.name} (${Number(prod.price).toFixed(2)})
                </option>
              ))
            )}
          </select>
        </div>

        {/* Platform Pills */}
        <div>
          <div className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
            Platform
          </div>
          <div className="grid grid-cols-3 gap-[8px]">
            {PLATFORMS.map((platform) => {
              const active = studioDraft.platform === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => updateStudioDraft({ platform })}
                  className={`py-[8px] px-[8px] rounded-[8px] border text-[13px] font-medium cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-[#09090B] border-[#E4E4E7] hover:bg-[#F4F4F5]'
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Type */}
        <div>
          <label htmlFor="studio-type" className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
            Content Type
          </label>
          <select
            id="studio-type"
            value={studioDraft.contentType}
            onChange={(e) => updateStudioDraft({ contentType: e.target.value })}
            className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] text-[#09090B]"
          >
            {CONTENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full inline-flex items-center justify-center gap-[8px] px-[21px] py-[12px] rounded-[8px] bg-[#0A0A0A] text-white text-[14px] font-semibold hover:bg-[#262626] disabled:opacity-60 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-[16px] h-[16px] animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-[16px] h-[16px]" />
              <span>Generate with AI</span>
            </>
          )}
        </button>
      </section>

      {/* 61.8% Output Cards */}
      <section className="space-y-[21px]">
        {/* Editable Caption + Hashtags Card */}
        <div className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]">
          <div className="flex flex-wrap items-center justify-between gap-[13px] mb-[13px]">
            <div>
              <div className="flex items-center gap-[8px]">
                <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
                  Ready-to-Post Caption
                </h2>
                <span className="px-[8px] py-[2px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold uppercase tracking-[0.06em] text-[#52525B]">
                  {studioDraft.platform}
                </span>
                <span className="px-[8px] py-[2px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold uppercase tracking-[0.06em] text-[#71717A]">
                  {generationSource === 'gemini' ? 'Gemini AI' : 'Smart Template'}
                </span>
              </div>
              <p className="text-[13px] text-[#71717A]">
                Edit freely before copying to your {studioDraft.platform} account.
              </p>
            </div>

            <div className="flex items-center gap-[8px]">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="inline-flex items-center gap-[6px] px-[13px] py-[8px] rounded-[8px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <RefreshCw className={`w-[14px] h-[14px] ${isGenerating ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy(studioDraft.caption, 'caption')}
                className="inline-flex items-center gap-[6px] px-[13px] py-[8px] rounded-[8px] bg-[#0A0A0A] text-white text-[13px] font-medium hover:bg-[#262626] cursor-pointer"
              >
                {copiedKey === 'caption' ? (
                  <>
                    <Check className="w-[14px] h-[14px]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-[14px] h-[14px]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <textarea
            aria-label="Generated post caption and hashtags"
            rows={7}
            value={studioDraft.caption}
            onChange={(e) => updateStudioDraft({ caption: e.target.value })}
            className="w-full p-[13px] rounded-[8px] border border-[#E4E4E7] bg-[#FAFAFA] text-[14px] leading-[1.6] text-[#09090B] resize-y"
          />

          <div className="mt-[8px] flex items-center justify-between text-[12px] text-[#71717A] tabular-nums">
            <span>{studioDraft.contentType} · {selectedProduct?.name || business.name}</span>
            <span>{studioDraft.caption.length} characters</span>
          </div>
        </div>

        {/* Recommended Discount Offer Card */}
        <div className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]">
          <div className="flex items-start justify-between gap-[13px]">
            <div className="flex items-start gap-[13px]">
              <div className="w-[42px] h-[42px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                <Tag className="w-[20px] h-[20px] text-[#09090B]" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[4px]">
                  Recommended Discount Offer
                </div>
                <p className="text-[16px] font-medium text-[#09090B] leading-[1.5]">
                  {studioDraft.offer}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(studioDraft.offer, 'offer')}
              className="inline-flex items-center gap-[6px] px-[13px] py-[8px] rounded-[8px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer shrink-0"
            >
              {copiedKey === 'offer' ? (
                <>
                  <Check className="w-[14px] h-[14px]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-[14px] h-[14px]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
