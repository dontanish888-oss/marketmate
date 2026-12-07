import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { RefreshCw, ArrowUpRight, Eye, MousePointerClick, ShoppingBag, TrendingUp } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { getDashboardSuggestions } from '../data/demoData';

const KPI_CARDS = [
  { label: 'Total Reach', value: '12,450', delta: '+8.2%', icon: Eye },
  { label: 'Clicks', value: '1,840', delta: '+12.4%', icon: MousePointerClick },
  { label: 'Conversions', value: '312', delta: '+5.1%', icon: ShoppingBag },
  { label: 'Est. ROI', value: '3.4x', delta: '+0.6x', icon: TrendingUp },
];

export default function DashboardPage({ onNavigate }) {
  const { state, refreshSuggestions } = useAppState();
  const [range, setRange] = useState('7d');

  const chartData = range === '7d' ? state.engagement7d : state.engagement30d;
  const suggestions = getDashboardSuggestions(
    state.business,
    state.products,
    state.suggestionSeed
  );
  const focalLabel = range === '7d' ? 'Wed' : 'Wk 2';

  return (
    <div className="space-y-[21px]">
      {/* 4 KPI Cards */}
      <section aria-label="Key Performance Indicators" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[21px]">
        {KPI_CARDS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]"
            >
              <div className="flex items-center justify-between mb-[13px]">
                <span className="text-[13px] font-medium text-[#71717A]">{kpi.label}</span>
                <Icon className="w-[16px] h-[16px] text-[#52525B]" />
              </div>
              <div className="flex items-baseline justify-between gap-[8px]">
                <span className="font-heading font-bold text-[26px] text-[#09090B] tabular-nums">
                  {kpi.value}
                </span>
                <span className="inline-flex items-center gap-[2px] px-[8px] py-[2px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold text-[#111111] tabular-nums">
                  <ArrowUpRight className="w-[12px] h-[12px]" />
                  {kpi.delta}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* 61.8% Chart + 38.2% AI Suggestions */}
      <section className="grid grid-cols-1 lg:grid-cols-[61.8fr_38.2fr] gap-[21px] items-start">
        {/* 61.8% Chart Card */}
        <div className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]">
          <div className="flex flex-wrap items-center justify-between gap-[13px] mb-[21px]">
            <div>
              <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
                Campaign Engagement Over Time
              </h2>
              <p className="text-[13px] text-[#71717A]">
                People reached (bars) vs. link clicks (line) for {state.business.name}
              </p>
            </div>

            <div className="inline-flex p-[3px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7]">
              <button
                type="button"
                onClick={() => setRange('7d')}
                className={`px-[13px] py-[6px] rounded-[6px] text-[13px] font-medium cursor-pointer ${
                  range === '7d' ? 'bg-[#0A0A0A] text-white' : 'text-[#52525B] hover:text-[#09090B]'
                }`}
              >
                7 Days
              </button>
              <button
                type="button"
                onClick={() => setRange('30d')}
                className={`px-[13px] py-[6px] rounded-[6px] text-[13px] font-medium cursor-pointer ${
                  range === '30d' ? 'bg-[#0A0A0A] text-white' : 'text-[#52525B] hover:text-[#09090B]'
                }`}
              >
                30 Days
              </button>
            </div>
          </div>

          {/* 1.618:1 Aspect Ratio Container */}
          <div className="relative aspect-[1.618/1] min-h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={260}>
              <ComposedChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="#E4E4E7" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#71717A', fontSize: 12 }}
                  axisLine={{ stroke: '#E4E4E7' }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: '#71717A', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: '#71717A', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A0A0A',
                    border: '1px solid #262626',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#FFFFFF' }}
                  labelStyle={{ color: '#A1A1AA', marginBottom: '4px' }}
                />
                <ReferenceLine
                  yAxisId="left"
                  x={focalLabel}
                  stroke="#A1A1AA"
                  strokeDasharray="4 4"
                />
                <Bar
                  yAxisId="left"
                  dataKey="reach"
                  name="Reach"
                  fill="#111111"
                  radius={[4, 4, 0, 0]}
                  barSize={range === '7d' ? 28 : 42}
                  isAnimationActive={false}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="clicks"
                  name="Clicks"
                  stroke="#52525B"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#FFFFFF', stroke: '#09090B', strokeWidth: 2 }}
                  activeDot={{ r: 5, fill: '#0A0A0A', stroke: '#FFFFFF', strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 38.2% AI Improvement Suggestions */}
        <div className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]">
          <div className="flex items-center justify-between gap-[13px] mb-[21px]">
            <div>
              <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
                AI Improvement Suggestions
              </h2>
              <p className="text-[13px] text-[#71717A]">
                Quick wins tailored to your shop
              </p>
            </div>
            <button
              type="button"
              onClick={refreshSuggestions}
              className="inline-flex items-center gap-[6px] px-[13px] py-[8px] rounded-[8px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#09090B] hover:bg-[#F4F4F5] cursor-pointer shrink-0"
            >
              <RefreshCw className="w-[14px] h-[14px]" />
              <span>Refresh</span>
            </button>
          </div>

          <div className="space-y-[13px]">
            {suggestions.map((tip) => (
              <div
                key={tip.id}
                className="p-[13px] rounded-[8px] border border-[#E4E4E7] bg-[#FAFAFA]"
              >
                <div className="mb-[8px]">
                  <span
                    className={`inline-block px-[8px] py-[2px] rounded-[8px] text-[10px] font-bold uppercase tracking-[0.06em] ${
                      tip.badge === 'HIGH IMPACT'
                        ? 'bg-[#111111] text-white'
                        : tip.badge === 'RECOMMENDED'
                          ? 'bg-[#52525B] text-white'
                          : 'bg-[#E4E4E7] text-[#09090B]'
                    }`}
                  >
                    [{tip.badge}]
                  </span>
                </div>
                <h3 className="font-heading font-bold text-[15px] text-[#09090B] mb-[4px]">
                  {tip.title}
                </h3>
                <p className="text-[13px] text-[#52525B] leading-[1.5]">{tip.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-[21px] pt-[13px] border-t border-[#E4E4E7] flex items-center justify-between">
            <span className="text-[13px] text-[#71717A]">Ready to post a tip?</span>
            <button
              type="button"
              onClick={() => onNavigate('studio')}
              className="text-[13px] font-semibold text-[#09090B] hover:underline underline-offset-4 cursor-pointer"
            >
              Open AI Content Studio →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
