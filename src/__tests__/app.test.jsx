import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

function renderAt(path) {
  window.history.replaceState({}, '', path);
  return render(<App />);
}

describe('MarketMate AI App', () => {
  it('1. Landing page renders hero, navigation, comparison, and pricing', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', {
        name: /Smart Marketing Assistant for Small Businesses/i,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Try Live Demo/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Get Started Free/i }).length).toBeGreaterThan(0);
    expect(screen.getByText('Growth Pro')).toBeInTheDocument();
    expect(screen.getByText('Starter Free')).toBeInTheDocument();
  });

  it('2. Dashboard 7/30-day toggle switches chart series', () => {
    renderAt('/dashboard');

    expect(screen.getByText('Campaign Engagement Over Time')).toBeInTheDocument();
    expect(screen.getByText('Mon')).toBeInTheDocument();
    expect(screen.getByText('Sun')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '30 Days' }));
    expect(screen.getByText('Wk 1')).toBeInTheDocument();
    expect(screen.getByText('Wk 4')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '7 Days' }));
    expect(screen.getByText('Mon')).toBeInTheDocument();
  });

  it('3. Adding a product in BusinessProfilePage updates item count', () => {
    renderAt('/profile');

    expect(screen.getByText('3 ITEMS')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Product name'), {
      target: { value: 'Matcha Oat Latte' },
    });
    fireEvent.change(screen.getByLabelText('Product price'), {
      target: { value: '5.25' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Add Product/i }));

    expect(screen.getByText('4 ITEMS')).toBeInTheDocument();
    expect(screen.getByText('Matcha Oat Latte')).toBeInTheDocument();
    expect(screen.getByText('$5.25')).toBeInTheDocument();
  });

  it('4. ContentStudioPage generates copy with safe fallback', async () => {
    renderAt('/studio');

    fireEvent.click(screen.getByRole('button', { name: 'WhatsApp' }));
    fireEvent.change(screen.getByLabelText('Content Type'), {
      target: { value: 'Weekend Special' },
    });

    const captionBefore = screen.getByLabelText('Generated post caption and hashtags').value;
    fireEvent.click(screen.getByRole('button', { name: /Generate with AI/i }));

    await waitFor(() => {
      const captionAfter = screen.getByLabelText('Generated post caption and hashtags').value;
      expect(captionAfter).not.toBe(captionBefore);
      expect(captionAfter).toContain('Reply "ORDER"');
    });
  });

  it('5. CustomerSegmentsPage refreshes segments', async () => {
    renderAt('/segments');

    expect(screen.getByText('42%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Refresh AI Segments/i }));

    await waitFor(() => {
      expect(screen.getByText('44%')).toBeInTheDocument();
      expect(screen.getByText('33%')).toBeInTheDocument();
    });
  });

  it('6. CampaignPlannerPage checkbox updates progress %', () => {
    renderAt('/planner');

    expect(screen.getByText('3 of 5 steps completed')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();

    const day5Checkbox = screen.getByRole('checkbox', {
      name: /Mark Day 5 task as completed/i,
    });
    fireEvent.click(day5Checkbox);

    expect(screen.getByText('4 of 5 steps completed')).toBeInTheDocument();
    expect(screen.getByText('80%')).toBeInTheDocument();
  });
});
