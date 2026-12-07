import React, { useEffect, useState } from 'react';
import { Save, Plus, Trash2, Check, Store, Package } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { BUSINESS_CATEGORIES, BUSINESS_TONES } from '../data/demoData';

export default function BusinessProfilePage() {
  const { state, updateBusiness, addProduct, deleteProduct } = useAppState();
  const [form, setForm] = useState(state.business);
  const [savedFlag, setSavedFlag] = useState(false);

  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [productError, setProductError] = useState('');

  useEffect(() => {
    setForm(state.business);
  }, [state.business]);

  const handleSaveBusiness = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    updateBusiness({
      name: form.name.trim(),
      category: form.category,
      location: form.location.trim() || 'Downtown',
      tone: form.tone,
    });
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 2000);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProductName.trim()) {
      setProductError('Please enter a product name.');
      return;
    }
    const priceNum = Number(newProductPrice);
    if (newProductPrice === '' || Number.isNaN(priceNum) || priceNum < 0) {
      setProductError('Please enter a valid price.');
      return;
    }
    setProductError('');
    addProduct(newProductName, priceNum);
    setNewProductName('');
    setNewProductPrice('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[61.8fr_38.2fr] gap-[21px] items-start">
      {/* 61.8% Business Details Form */}
      <section className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px] sm:p-[34px]">
        <div className="flex items-center gap-[13px] mb-[21px]">
          <div className="w-[42px] h-[42px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0">
            <Store className="w-[26px] h-[26px] text-[#09090B]" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
              Business Details
            </h2>
            <p className="text-[13px] text-[#71717A]">
              Changes sync instantly to your sidebar, AI Content Studio, and weekly plans.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveBusiness} className="space-y-[21px]">
          <div>
            <label htmlFor="biz-name" className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
              Business Name
            </label>
            <input
              id="biz-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Brew & Bloom Café"
              className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white text-[16px] text-[#09090B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[21px]">
            <div>
              <label htmlFor="biz-category" className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
                Category
              </label>
              <select
                id="biz-category"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] text-[#09090B]"
              >
                {BUSINESS_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="biz-location" className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
                Neighborhood / Location
              </label>
              <input
                id="biz-location"
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                placeholder="e.g., Downtown"
                className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] text-[#09090B]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="biz-tone" className="block text-[13px] font-medium text-[#09090B] mb-[8px]">
              Brand Voice &amp; Tone
            </label>
            <select
              id="biz-tone"
              value={form.tone}
              onChange={(e) => setForm((prev) => ({ ...prev, tone: e.target.value }))}
              className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] text-[#09090B]"
            >
              {BUSINESS_TONES.map((tone) => (
                <option key={tone} value={tone}>
                  {tone}
                </option>
              ))}
            </select>
            <p className="mt-[6px] text-[12px] text-[#71717A]">
              Used automatically when generating captions, offers, and customer suggestions.
            </p>
          </div>

          <div className="pt-[8px] flex flex-wrap items-center gap-[13px]">
            <button
              type="submit"
              className="inline-flex items-center gap-[8px] px-[21px] py-[10px] rounded-[8px] bg-[#0A0A0A] text-white text-[14px] font-semibold hover:bg-[#262626] cursor-pointer"
            >
              {savedFlag ? (
                <>
                  <Check className="w-[16px] h-[16px]" />
                  <span>Saved &amp; Synced</span>
                </>
              ) : (
                <>
                  <Save className="w-[16px] h-[16px]" />
                  <span>Save Business Profile</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* 38.2% Products List */}
      <section className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]">
        <div className="flex items-center justify-between gap-[13px] mb-[21px]">
          <div className="flex items-center gap-[13px]">
            <div className="w-[26px] h-[26px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center">
              <Package className="w-[16px] h-[16px] text-[#09090B]" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
                Products &amp; Menu
              </h2>
              <p className="text-[13px] text-[#71717A]">
                Synced directly to AI Content Studio
              </p>
            </div>
          </div>
          <span className="px-[8px] py-[2px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold text-[#09090B] tabular-nums">
            {state.products.length} ITEMS
          </span>
        </div>

        <form onSubmit={handleAddProduct} className="mb-[21px] p-[13px] rounded-[8px] bg-[#FAFAFA] border border-[#E4E4E7] space-y-[8px]">
          <div className="text-[12px] font-semibold text-[#09090B]">Add New Product</div>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_100px] gap-[8px]">
            <input
              type="text"
              aria-label="Product name"
              placeholder="Product name"
              value={newProductName}
              onChange={(e) => setNewProductName(e.target.value)}
              className="px-[10px] py-[8px] rounded-[8px] border border-[#E4E4E7] bg-white text-[13px]"
            />
            <input
              type="number"
              step="0.01"
              min="0"
              aria-label="Product price"
              placeholder="Price ($)"
              value={newProductPrice}
              onChange={(e) => setNewProductPrice(e.target.value)}
              className="px-[10px] py-[8px] rounded-[8px] border border-[#E4E4E7] bg-white text-[13px] tabular-nums"
            />
          </div>
          {productError && (
            <p className="text-[12px] text-[#09090B] font-medium">{productError}</p>
          )}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-[6px] px-[13px] py-[8px] rounded-[8px] bg-[#0A0A0A] text-white text-[13px] font-medium hover:bg-[#262626] cursor-pointer"
          >
            <Plus className="w-[16px] h-[16px]" />
            <span>Add Product</span>
          </button>
        </form>

        <ul className="space-y-[8px]">
          {state.products.length === 0 ? (
            <li className="p-[21px] text-center rounded-[8px] border border-dashed border-[#E4E4E7] text-[13px] text-[#71717A]">
              No products yet. Add your first item above.
            </li>
          ) : (
            state.products.map((product) => (
              <li
                key={product.id}
                className="flex items-center justify-between gap-[13px] px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] bg-white"
              >
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[#09090B] truncate">
                    {product.name}
                  </div>
                  <div className="text-[12px] text-[#71717A] tabular-nums">
                    ${Number(product.price).toFixed(2)}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Delete ${product.name}`}
                  onClick={() => deleteProduct(product.id)}
                  className="p-[8px] rounded-[8px] text-[#71717A] hover:text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-[16px] h-[16px]" />
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
