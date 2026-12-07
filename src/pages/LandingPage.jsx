import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Users,
  CalendarCheck,
  TrendingUp,
  ArrowRight,
  Check,
  Minus,
  Store,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

const FEATURES = [
  {
    icon: Sparkles,
    tag: 'INSTANT COPY',
    title: 'One-Click Local Posts',
    description:
      'Pick a menu item or product, choose Instagram, WhatsApp, or Facebook, and get ready-to-share captions with local offers.',
  },
  {
    icon: Users,
    tag: 'CLEAR AUDIENCES',
    title: 'Know Who Buys From You',
    description:
      'See simple groups like students, remote workers, and neighborhood families — plus the exact perk that brings each group back.',
  },
  {
    icon: CalendarCheck,
    tag: 'GUIDED EXECUTION',
    title: '7-Day Action Checklists',
    description:
      'Skip complex spreadsheets. Follow five plain-English steps each week and check them off as your campaign goes live.',
  },
  {
    icon: TrendingUp,
    tag: 'REAL OUTCOMES',
    title: 'Plain-English Results',
    description:
      'Track people reached, link clicks, store visits, and estimated return on spend without learning agency jargon.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Add your shop & top items',
    description:
      'Enter your business name, neighborhood, friendly voice, and a few signature products with prices.',
  },
  {
    step: '02',
    title: 'Generate posts & offers',
    description:
      'Create tailored WhatsApp updates, Instagram captions, and limited-time counter offers in one click.',
  },
  {
    step: '03',
    title: 'Follow your weekly plan',
    description:
      'Check off daily tasks in your 7-day planner and watch reach and repeat visits grow over time.',
  },
];

const COMPARISON_ROWS = [
  {
    label: 'Monthly Cost',
    marketmate: 'Free / ₹299/mo',
    agencies: '₹25,000+ / mo',
    enterprise: '₹12,000+ / mo',
  },
  {
    label: 'Setup Time',
    marketmate: 'Under 2 minutes',
    agencies: '2–4 weeks',
    enterprise: 'Days of training',
  },
  {
    label: 'Built for Local Shops',
    marketmate: true,
    agencies: 'Mixed',
    enterprise: false,
  },
  {
    label: 'Jargon-Free Workflows',
    marketmate: true,
    agencies: false,
    enterprise: false,
  },
  {
    label: 'WhatsApp & Offer Ready',
    marketmate: true,
    agencies: 'Extra fee',
    enterprise: 'Complex add-on',
  },
];

export default function LandingPage({ onEnterApp }) {
  const { enterLiveDemo, authenticateUser } = useAppState();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    password: '',
  });
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (authModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!authModalOpen && dialog.open) {
      dialog.close();
    }
  }, [authModalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) setAuthModalOpen(false);
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const openModal = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleTryDemo = () => {
    enterLiveDemo();
    onEnterApp('dashboard');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    authenticateUser({
      mode: authMode,
      name: formData.name || 'Shop Owner',
      email: formData.email || 'owner@localshop.com',
      businessName: formData.businessName,
    });
    setAuthModalOpen(false);
    onEnterApp('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#09090B]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E4E4E7]">
        <div className="max-w-[1280px] mx-auto px-[21px] lg:px-[34px] py-[13px] flex items-center justify-between gap-[13px]">
          <a href="#top" className="flex items-center gap-[13px]">
            <div className="w-[26px] h-[26px] rounded-[8px] bg-[#0A0A0A] text-white flex items-center justify-center font-heading font-extrabold text-[13px]">
              M
            </div>
            <span className="font-heading font-bold text-[16px] tracking-tight">
              MarketMate AI
            </span>
          </a>

          <nav aria-label="Landing Sections" className="hidden md:flex items-center gap-[21px]">
            <a href="#features" className="text-[13px] font-medium text-[#52525B] hover:text-[#09090B]">
              Features
            </a>
            <a href="#how-it-works" className="text-[13px] font-medium text-[#52525B] hover:text-[#09090B]">
              How It Works
            </a>
            <a href="#compare" className="text-[13px] font-medium text-[#52525B] hover:text-[#09090B]">
              Compare
            </a>
            <a href="#pricing" className="text-[13px] font-medium text-[#52525B] hover:text-[#09090B]">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-[8px] sm:gap-[13px]">
            <button
              type="button"
              onClick={() => openModal('login')}
              className="px-[13px] py-[8px] rounded-[8px] text-[13px] font-medium text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={handleTryDemo}
              className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-[8px] bg-[#0A0A0A] text-white text-[13px] font-medium hover:bg-[#262626] cursor-pointer"
            >
              <span>Try Live Demo</span>
              <ArrowRight className="w-[16px] h-[16px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section (61.8% / 38.2% split) */}
      <section id="top" className="max-w-[1280px] mx-auto px-[21px] lg:px-[34px] py-[34px] lg:py-[55px]">
        <div className="grid grid-cols-1 lg:grid-cols-[61.8fr_38.2fr] gap-[34px] items-center">
          <div>
            <div className="inline-flex items-center gap-[8px] px-[10px] py-[4px] rounded-[8px] border border-[#E4E4E7] bg-white text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-[21px]">
              <Store className="w-[16px] h-[16px] text-[#09090B]" />
              <span>Built for cafés, local shops & home kitchens</span>
            </div>

            <h1 className="font-heading font-extrabold text-[42px] sm:text-[55px] lg:text-[68px] leading-[1.04] text-[#09090B] mb-[21px]">
              Smart Marketing Assistant for Small Businesses
            </h1>

            <p className="text-[16px] leading-[1.6] text-[#52525B] max-w-[600px] mb-[34px]">
              Promote daily specials, understand your neighborhood regulars, and follow a simple
              weekly plan — without hiring an agency or learning complex marketing tools.
            </p>

            <div className="flex flex-wrap items-center gap-[13px]">
              <button
                type="button"
                onClick={handleTryDemo}
                className="inline-flex items-center gap-[8px] px-[21px] py-[13px] rounded-[8px] bg-[#0A0A0A] text-white text-[16px] font-semibold hover:bg-[#262626] cursor-pointer"
              >
                <span>Try Live Demo</span>
                <ArrowRight className="w-[16px] h-[16px]" />
              </button>
              <button
                type="button"
                onClick={() => openModal('signup')}
                className="inline-flex items-center gap-[8px] px-[21px] py-[13px] rounded-[8px] border border-[#E4E4E7] bg-white text-[#09090B] text-[16px] font-semibold hover:bg-[#FAFAFA] cursor-pointer"
              >
                <span>Get Started Free</span>
              </button>
            </div>

            <p className="mt-[13px] text-[13px] text-[#71717A]">
              Pre-loaded with <span className="font-semibold text-[#09090B]">Brew &amp; Bloom Café</span> demo data. Explore all screens immediately.
            </p>
          </div>

          {/* Right 1.618:1 Monochrome UI Preview with focal rule at 38.2% vertical line */}
          <div className="w-full">
            <div className="relative aspect-[1.618/1] w-full rounded-[8px] border border-[#E4E4E7] bg-white shadow-sm overflow-hidden">
              {/* Vertical 38.2% Golden Ratio focal divider */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[38.2%] w-[1px] bg-[#E4E4E7]"
              />

              <div className="grid grid-cols-[38.2fr_61.8fr] h-full">
                {/* Left 38.2% Focal Column */}
                <div className="bg-[#0A0A0A] text-white p-[13px] sm:p-[21px] flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.08em] text-[#A1A1AA] mb-[8px]">
                      Active Shop
                    </div>
                    <div className="font-heading font-bold text-[13px] sm:text-[16px] leading-snug">
                      Brew &amp; Bloom Café
                    </div>
                    <div className="text-[10px] text-[#A1A1AA] mt-[2px]">Downtown · Cozy</div>
                  </div>

                  <div className="space-y-[8px]">
                    <div className="rounded-[8px] bg-[#262626] p-[8px]">
                      <div className="text-[10px] text-[#A1A1AA]">Est. ROI</div>
                      <div className="font-heading font-bold text-[20px] tabular-nums">3.4x</div>
                    </div>
                    <div className="text-[10px] text-[#A1A1AA] tabular-nums">
                      3 of 5 tasks done
                    </div>
                  </div>
                </div>

                {/* Right 61.8% Workspace Preview */}
                <div className="p-[13px] sm:p-[21px] flex flex-col justify-between bg-white">
                  <div className="flex items-center justify-between gap-[8px]">
                    <span className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A]">
                      Weekly Reach
                    </span>
                    <span className="px-[8px] py-[2px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold tabular-nums">
                      +8.2%
                    </span>
                  </div>

                  <div>
                    <div className="font-heading font-bold text-[26px] leading-none tabular-nums mb-[13px]">
                      12,450
                    </div>
                    {/* Monochrome miniature bar visualization */}
                    <div className="flex items-end gap-[6px] h-[55px]">
                      {[42, 58, 51, 74, 92, 84, 68].map((h, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t-[3px]"
                          style={{
                            height: `${h}%`,
                            backgroundColor: idx === 4 ? '#0A0A0A' : idx >= 3 ? '#52525B' : '#A1A1AA',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-[8px] border-t border-[#E4E4E7] flex items-center justify-between gap-[8px]">
                    <span className="text-[10px] text-[#71717A] truncate">
                      Iced Caramel Latte · Instagram
                    </span>
                    <span className="text-[10px] font-semibold text-[#09090B] shrink-0">
                      Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Card Features Grid */}
      <section id="features" className="max-w-[1280px] mx-auto px-[21px] lg:px-[34px] py-[55px] border-t border-[#E4E4E7]">
        <div className="mb-[34px] max-w-[680px]">
          <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[8px]">
            Features
          </div>
          <h2 className="font-heading font-bold text-[26px] sm:text-[42px] leading-[1.12] text-[#09090B]">
            Everything a neighborhood business needs to grow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[21px]">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-[21px]">
                    <div className="w-[42px] h-[42px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center">
                      <Icon className="w-[26px] h-[26px] text-[#09090B]" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A]">
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-[20px] text-[#09090B] mb-[8px]">
                    {feat.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#52525B]">{feat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3-Step How It Works */}
      <section id="how-it-works" className="max-w-[1280px] mx-auto px-[21px] lg:px-[34px] py-[55px] border-t border-[#E4E4E7]">
        <div className="grid grid-cols-1 lg:grid-cols-[38.2fr_61.8fr] gap-[34px] items-start">
          <div>
            <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[8px]">
              How It Works
            </div>
            <h2 className="font-heading font-bold text-[26px] sm:text-[42px] leading-[1.12] text-[#09090B] mb-[13px]">
              From menu item to full weekly campaign in minutes
            </h2>
            <p className="text-[16px] text-[#52525B] leading-[1.6]">
              No ad dashboards or complicated setup. Three straightforward steps get your next promotion out the door.
            </p>
          </div>

          <div className="space-y-[13px]">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px] flex items-start gap-[21px]"
              >
                <div className="w-[42px] h-[42px] rounded-[8px] bg-[#0A0A0A] text-white font-heading font-bold text-[16px] tabular-nums flex items-center justify-center shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[20px] text-[#09090B] mb-[4px]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#52525B] leading-[1.6]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monochrome Competitor Comparison Table */}
      <section id="compare" className="max-w-[1280px] mx-auto px-[21px] lg:px-[34px] py-[55px] border-t border-[#E4E4E7]">
        <div className="mb-[34px]">
          <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[8px]">
            Compare
          </div>
          <h2 className="font-heading font-bold text-[26px] sm:text-[42px] leading-[1.12] text-[#09090B]">
            Built for owners, not marketing departments
          </h2>
        </div>

        <div className="bg-white border border-[#E4E4E7] rounded-[8px] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E4E4E7] bg-[#FAFAFA]">
                <th className="py-[13px] px-[21px] text-[13px] font-semibold text-[#71717A]">
                  What Matters
                </th>
                <th className="py-[13px] px-[21px] text-[13px] font-bold text-white bg-[#0A0A0A]">
                  MarketMate AI
                </th>
                <th className="py-[13px] px-[21px] text-[13px] font-semibold text-[#09090B]">
                  Agencies
                </th>
                <th className="py-[13px] px-[21px] text-[13px] font-semibold text-[#09090B]">
                  Enterprise Tools
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7] text-[13px]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label}>
                  <td className="py-[13px] px-[21px] font-medium text-[#09090B]">{row.label}</td>
                  <td className="py-[13px] px-[21px] font-semibold bg-[#FAFAFA] border-x border-[#E4E4E7] text-[#09090B]">
                    {row.marketmate === true ? (
                      <span className="inline-flex items-center gap-[6px]">
                        <Check className="w-[16px] h-[16px]" /> Yes
                      </span>
                    ) : (
                      row.marketmate
                    )}
                  </td>
                  <td className="py-[13px] px-[21px] text-[#52525B]">
                    {row.agencies === false ? (
                      <span className="inline-flex items-center gap-[6px] text-[#71717A]">
                        <Minus className="w-[16px] h-[16px]" /> No
                      </span>
                    ) : (
                      row.agencies
                    )}
                  </td>
                  <td className="py-[13px] px-[21px] text-[#52525B]">
                    {row.enterprise === false ? (
                      <span className="inline-flex items-center gap-[6px] text-[#71717A]">
                        <Minus className="w-[16px] h-[16px]" /> No
                      </span>
                    ) : (
                      row.enterprise
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2 Pricing Tiers */}
      <section id="pricing" className="max-w-[1280px] mx-auto px-[21px] lg:px-[34px] py-[55px] border-t border-[#E4E4E7]">
        <div className="mb-[34px]">
          <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[8px]">
            Pricing
          </div>
          <h2 className="font-heading font-bold text-[26px] sm:text-[42px] leading-[1.12] text-[#09090B]">
            Simple pricing that pays for itself in one weekend
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[61.8fr_38.2fr] gap-[21px]">
          {/* Growth Pro Featured Tier (61.8% or paired cleanly) — let's make Starter Free 38.2% or equal/61.8-38.2 */}
          <div className="bg-[#0A0A0A] text-white border border-[#0A0A0A] rounded-[8px] p-[34px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-[13px] mb-[13px]">
                <span className="text-[20px] font-heading font-bold">Growth Pro</span>
                <span className="px-[10px] py-[4px] rounded-[8px] bg-[#262626] text-white text-[10px] uppercase tracking-[0.08em] font-semibold">
                  MOST POPULAR
                </span>
              </div>
              <div className="flex items-baseline gap-[8px] mb-[13px]">
                <span className="font-heading font-extrabold text-[42px] tabular-nums">₹299</span>
                <span className="text-[13px] text-[#A1A1AA]">/ month</span>
              </div>
              <p className="text-[13px] text-[#A1A1AA] mb-[21px]">
                Unlimited AI captions, customer segment refreshes, and custom 7-day campaign plans for growing shops.
              </p>
              <ul className="space-y-[8px] text-[13px] mb-[34px]">
                {[
                  'Unlimited Instagram, WhatsApp & Facebook posts',
                  'Full product catalog & offer generator',
                  'Smart customer segment refreshes',
                  'Interactive 7-day campaign planner',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-[8px]">
                    <Check className="w-[16px] h-[16px] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-[13px]">
              <button
                type="button"
                onClick={() => openModal('signup')}
                className="px-[21px] py-[13px] rounded-[8px] bg-white text-[#0A0A0A] text-[13px] font-semibold hover:bg-[#E4E4E7] cursor-pointer"
              >
                Start Growth Pro Free Trial
              </button>
              <button
                type="button"
                onClick={handleTryDemo}
                className="px-[21px] py-[13px] rounded-[8px] border border-[#52525B] text-white text-[13px] font-semibold hover:bg-[#262626] cursor-pointer"
              >
                Try Live Demo
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E4E4E7] rounded-[8px] p-[34px] flex flex-col justify-between">
            <div>
              <div className="text-[20px] font-heading font-bold text-[#09090B] mb-[13px]">
                Starter Free
              </div>
              <div className="flex items-baseline gap-[8px] mb-[13px]">
                <span className="font-heading font-extrabold text-[42px] tabular-nums">₹0</span>
                <span className="text-[13px] text-[#71717A]">/ forever</span>
              </div>
              <p className="text-[13px] text-[#52525B] mb-[21px]">
                Everything you need to test MarketMate AI for your shop or café with zero commitment.
              </p>
              <ul className="space-y-[8px] text-[13px] text-[#09090B] mb-[34px]">
                {[
                  '1 business profile & 5 products',
                  '10 AI captions & offers per month',
                  'Core customer audience breakdown',
                  'Weekly checklist tracker',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-[8px]">
                    <Check className="w-[16px] h-[16px] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openModal('signup')}
              className="w-full px-[21px] py-[13px] rounded-[8px] border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B] text-[13px] font-semibold hover:bg-[#E4E4E7] cursor-pointer"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E4E4E7] bg-white py-[21px] px-[21px] lg:px-[34px]">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-[13px] text-[13px] text-[#71717A]">
          <span>MarketMate AI — Executive Growth Workspace for Local Businesses</span>
          <span>LocalStorage Demo Mode · Strict Monochrome Edition</span>
        </div>
      </footer>

      {/* Accessible Auth Modal using native <dialog> */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="auth-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          setAuthModalOpen(false);
        }}
        onClose={() => setAuthModalOpen(false)}
        className="m-auto w-[92vw] max-w-[440px] rounded-[8px] border border-[#E4E4E7] bg-white p-0 text-[#09090B] shadow-xl"
      >
        <div className="p-[21px] sm:p-[34px]">
          <div className="flex items-start justify-between gap-[13px] mb-[21px]">
            <div>
              <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[4px]">
                MarketMate AI
              </div>
              <h1 id="auth-dialog-title" className="font-heading font-bold text-[26px] leading-tight">
                {authMode === 'signup' ? 'Create your shop workspace' : 'Welcome back'}
              </h1>
            </div>
            <button
              type="button"
              aria-label="Close dialog"
              onClick={() => setAuthModalOpen(false)}
              className="p-[6px] rounded-[8px] text-[#71717A] hover:text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              <X className="w-[16px] h-[16px]" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-2 gap-[8px] p-[4px] bg-[#F4F4F5] rounded-[8px] border border-[#E4E4E7] mb-[21px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'signup'}
              onClick={() => setAuthMode('signup')}
              className={`py-[8px] px-[12px] rounded-[6px] text-[13px] font-semibold cursor-pointer ${
                authMode === 'signup'
                  ? 'bg-[#0A0A0A] text-white shadow-sm'
                  : 'bg-transparent text-[#52525B] hover:text-[#09090B] hover:bg-white/70'
              }`}
            >
              Sign Up Free
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'login'}
              onClick={() => setAuthMode('login')}
              className={`py-[8px] px-[12px] rounded-[6px] text-[13px] font-semibold cursor-pointer ${
                authMode === 'login'
                  ? 'bg-[#0A0A0A] text-white shadow-sm'
                  : 'bg-transparent text-[#52525B] hover:text-[#09090B] hover:bg-white/70'
              }`}
            >
              Login
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-[13px]">
            {authMode === 'signup' && (
              <>
                <div>
                  <label className="block text-[13px] font-medium mb-[6px]" htmlFor="auth-name">
                    Your Name
                  </label>
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    autoFocus
                    required
                    placeholder="e.g., Maya Lin"
                    value={formData.name}
                    onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                    className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] text-[14px] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-[6px]" htmlFor="auth-biz">
                    Shop or Café Name (optional)
                  </label>
                  <input
                    id="auth-biz"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    placeholder="Leave blank to use Brew & Bloom Café"
                    value={formData.businessName}
                    onChange={(e) => setFormData((d) => ({ ...d, businessName: e.target.value }))}
                    className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] text-[14px] bg-white"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[13px] font-medium mb-[6px]" htmlFor="auth-email">
                Email Address
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                autoFocus={authMode === 'login'}
                required
                placeholder="owner@brewandbloom.local"
                value={formData.email}
                onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] text-[14px] bg-white"
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium mb-[6px]" htmlFor="auth-password">
                Password
              </label>
              <input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData((d) => ({ ...d, password: e.target.value }))}
                className="w-full px-[13px] py-[10px] rounded-[8px] border border-[#E4E4E7] text-[14px] bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-[12px] rounded-[8px] bg-[#0A0A0A] text-white text-[14px] font-semibold hover:bg-[#262626] cursor-pointer"
            >
              {authMode === 'signup' ? 'Launch My Workspace' : 'Sign In to Workspace'}
            </button>
          </form>

          <div className="mt-[13px] pt-[13px] border-t border-[#E4E4E7] text-center">
            <button
              type="button"
              onClick={() => {
                setAuthModalOpen(false);
                handleTryDemo();
              }}
              className="text-[13px] font-medium text-[#52525B] hover:text-[#09090B] underline underline-offset-4 cursor-pointer"
            >
              Skip signup &amp; explore live demo instead
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
