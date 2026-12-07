import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DEMO_STATE,
  STORAGE_KEY,
  generateSevenDayCampaign,
  generateStudioContent,
} from '../data/demoData';

const AppStateContext = createContext(null);

function loadStoredState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_DEMO_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_DEMO_STATE,
      ...parsed,
      auth: { ...INITIAL_DEMO_STATE.auth, ...(parsed.auth || {}) },
      business: { ...INITIAL_DEMO_STATE.business, ...(parsed.business || {}) },
      products: Array.isArray(parsed.products) ? parsed.products : INITIAL_DEMO_STATE.products,
      campaignTasks: Array.isArray(parsed.campaignTasks)
        ? parsed.campaignTasks
        : INITIAL_DEMO_STATE.campaignTasks,
      studioDraft: { ...INITIAL_DEMO_STATE.studioDraft, ...(parsed.studioDraft || {}) },
    };
  } catch {
    return INITIAL_DEMO_STATE;
  }
}

export function AppStateProvider({ children }) {
  const [state, setState] = useState(loadStoredState);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => {
    setToast({ id: Date.now(), message });
  };

  const updateBusiness = (nextBusiness) => {
    setState((prev) => ({
      ...prev,
      business: { ...prev.business, ...nextBusiness },
    }));
    showToast('Business profile saved & synced across all tools.');
  };

  const addProduct = (name, price) => {
    const trimmed = name.trim();
    const numericPrice = Number(price);
    if (!trimmed || Number.isNaN(numericPrice) || numericPrice < 0) return false;
    const newProduct = {
      id: `prod-${Date.now()}`,
      name: trimmed,
      price: numericPrice,
    };
    setState((prev) => ({
      ...prev,
      products: [...prev.products, newProduct],
      studioDraft: {
        ...prev.studioDraft,
        productId: prev.studioDraft.productId || newProduct.id,
      },
    }));
    showToast(`Added "${trimmed}" to your catalog.`);
    return true;
  };

  const deleteProduct = (productId) => {
    setState((prev) => {
      const remaining = prev.products.filter((p) => p.id !== productId);
      const nextProductId =
        prev.studioDraft.productId === productId
          ? remaining[0]?.id || ''
          : prev.studioDraft.productId;
      return {
        ...prev,
        products: remaining,
        studioDraft: {
          ...prev.studioDraft,
          productId: nextProductId,
        },
      };
    });
    showToast('Product removed from catalog.');
  };

  const updateStudioDraft = (patch) => {
    setState((prev) => ({
      ...prev,
      studioDraft: { ...prev.studioDraft, ...patch },
    }));
  };

  const regenerateStudio = (overrides = {}, variant = 0) => {
    setState((prev) => {
      const nextDraft = { ...prev.studioDraft, ...overrides };
      const selectedProduct =
        prev.products.find((p) => p.id === nextDraft.productId) || prev.products[0];
      const generated = generateStudioContent({
        business: prev.business,
        product: selectedProduct,
        platform: nextDraft.platform,
        contentType: nextDraft.contentType,
        variant,
      });
      return {
        ...prev,
        studioDraft: {
          ...nextDraft,
          productId: selectedProduct?.id || '',
          caption: generated.caption,
          offer: generated.offer,
        },
      };
    });
  };

  const refreshSuggestions = () => {
    setState((prev) => ({
      ...prev,
      suggestionSeed: prev.suggestionSeed + 1,
    }));
    showToast('Refreshed AI recommendations.');
  };

  const refreshSegments = () => {
    setState((prev) => ({
      ...prev,
      segmentSeed: prev.segmentSeed + 1,
    }));
    showToast('Customer segments updated.');
  };

  const toggleCampaignTask = (taskId) => {
    setState((prev) => ({
      ...prev,
      campaignTasks: prev.campaignTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const generateCampaign = () => {
    setState((prev) => {
      const nextSeed = prev.campaignSeed + 1;
      return {
        ...prev,
        campaignSeed: nextSeed,
        campaignTasks: generateSevenDayCampaign(prev.business, prev.products, nextSeed),
      };
    });
    showToast('Generated a fresh 7-day campaign plan.');
  };

  const authenticateUser = ({ mode, name, email, businessName }) => {
    setState((prev) => ({
      ...prev,
      auth: {
        isAuthenticated: true,
        isDemoMode: false,
        userName: name?.trim() || prev.auth.userName,
        userEmail: email?.trim() || prev.auth.userEmail,
      },
      business:
        mode === 'signup' && businessName?.trim()
          ? { ...prev.business, name: businessName.trim() }
          : prev.business,
    }));
    showToast(mode === 'signup' ? 'Workspace created.' : 'Signed in.');
  };

  const enterLiveDemo = () => {
    setState((prev) => ({
      ...prev,
      auth: { ...prev.auth, isAuthenticated: true, isDemoMode: true },
    }));
  };

  const resetDemoData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState({
      ...INITIAL_DEMO_STATE,
      auth: { ...INITIAL_DEMO_STATE.auth, isAuthenticated: true, isDemoMode: true },
    });
    showToast('Reset to Brew & Bloom Café demo data.');
  };

  return (
    <AppStateContext.Provider
      value={{
        state,
        toast,
        showToast,
        updateBusiness,
        addProduct,
        deleteProduct,
        updateStudioDraft,
        regenerateStudio,
        refreshSuggestions,
        refreshSegments,
        toggleCampaignTask,
        generateCampaign,
        authenticateUser,
        enterLiveDemo,
        resetDemoData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
