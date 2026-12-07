import { GoogleGenAI, Type } from '@google/genai';
import { generateStudioContent } from '../data/demoData';

/**
 * Generates platform-specific marketing copy and a counter discount offer
 * using the Google Gemini API when VITE_GEMINI_API_KEY is configured,
 * falling back cleanly to local demoData templates when missing or on error.
 */
export async function generateMarketingCopy({
  business,
  products,
  selectedProduct,
  platform,
  contentType,
  variant = 0,
}) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === 'your_key_here') {
    const fallback = generateStudioContent({
      business,
      product: selectedProduct,
      platform,
      contentType,
      variant,
    });
    return { ...fallback, usedGemini: false };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const catalogSummary =
      products.length > 0
        ? products.map((p) => `${p.name} ($${Number(p.price).toFixed(2)})`).join(', ')
        : 'House Specials';

    const targetName = selectedProduct?.name || business.name;
    const targetPrice = selectedProduct ? `$${Number(selectedProduct.price).toFixed(2)}` : '';

    const prompt = [
      `You are MarketMate AI, a plain-English marketing assistant for small local businesses.`,
      `Business Name: ${business.name}`,
      `Category: ${business.category}`,
      `Location: ${business.location}`,
      `Brand Tone: ${business.tone}`,
      `Full Product Catalog: ${catalogSummary}`,
      `Featured Product: ${targetName}${targetPrice ? ` (${targetPrice})` : ''}`,
      `Target Platform: ${platform}`,
      `Content Type: ${contentType}`,
      `Creative Variation Seed: ${variant}`,
      `Write a concise, jargon-free ${platform} post promoting ${targetName} (include relevant local hashtags for Instagram/Facebook, or a direct reply CTA for WhatsApp) and one practical counter discount offer that fits ${business.name}.`,
    ].join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseJsonSchema: {
          type: Type.OBJECT,
          properties: {
            caption: {
              type: Type.STRING,
              description: 'Ready-to-post caption and hashtags for the chosen platform.',
            },
            offer: {
              type: Type.STRING,
              description: 'One short, practical counter discount offer for local customers.',
            },
          },
          required: ['caption', 'offer'],
          propertyOrdering: ['caption', 'offer'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    if (typeof parsed.caption === 'string' && parsed.caption.trim() && typeof parsed.offer === 'string' && parsed.offer.trim()) {
      return {
        caption: parsed.caption.trim(),
        offer: parsed.offer.trim(),
        usedGemini: true,
      };
    }
  } catch {
    // Fall back silently to local deterministic generator so the live demo never breaks
  }

  const fallback = generateStudioContent({
    business,
    product: selectedProduct,
    platform,
    contentType,
    variant,
  });
  return { ...fallback, usedGemini: false };
}
