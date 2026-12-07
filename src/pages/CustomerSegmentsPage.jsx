import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { RefreshCw, Users, Sparkles } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { getCustomerSegments } from '../data/demoData';

const BAR_SHADES = ['#111111', '#52525B', '#71717A', '#A1A1AA'];

export default function CustomerSegmentsPage() {
  const { state, refreshSegments } = useAppState();
  const [refreshing, setRefreshing] = useState(false);

  const { personas, channels } = getCustomerSegments(
    state.business,
    state.products,
    state.segmentSeed
  );

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      refreshSegments();
      setRefreshing(false);
    }, 350);
  };

  return (
    <div className="space-y-[21px]">
      {/* Header Row */}
      <div className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px] flex flex-wrap items-center justify-between gap-[13px]">
        <div className="flex items-center gap-[13px]">
          <div className="w-[42px] h-[42px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0">
            <Users className="w-[26px] h-[26px] text-[#09090B]" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
              Local Customer Groups for {state.business.name}
            </h2>
            <p className="text-[13px] text-[#71717A]">
              Plain-English breakdown of who visits your {state.business.location} shop and what brings them back.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[8px] bg-[#0A0A0A] text-white text-[13px] font-semibold hover:bg-[#262626] cursor-pointer"
        >
          <RefreshCw className={`w-[16px] h-[16px] ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh AI Segments</span>
        </button>
      </div>

      {/* 3 Persona Cards */}
      <section aria-label="Customer Persona Cards" className="grid grid-cols-1 lg:grid-cols-3 gap-[21px]">
        {personas.map((persona) => (
          <article
            key={persona.id}
            className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-baseline justify-between gap-[13px] mb-[8px]">
                <h3 className="font-heading font-bold text-[20px] text-[#09090B]">
                  {persona.name}
                </h3>
                <span className="font-heading font-extrabold text-[26px] text-[#09090B] tabular-nums">
                  {persona.share}%
                </span>
              </div>

              {/* Monochrome Progress Bar */}
              <div className="w-full h-[6px] rounded-[8px] bg-[#E4E4E7] overflow-hidden mb-[13px]">
                <div
                  className="h-full bg-[#0A0A0A] rounded-[8px]"
                  style={{ width: `${persona.share}%` }}
                />
              </div>

              <div className="flex flex-wrap gap-[6px] mb-[13px]">
                {persona.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-[8px] py-[3px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold uppercase tracking-[0.06em] text-[#52525B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-[13px] text-[#52525B] leading-[1.6] mb-[21px]">
                {persona.summary}
              </p>
            </div>

            <div className="p-[13px] rounded-[8px] bg-[#FAFAFA] border border-[#E4E4E7]">
              <div className="flex items-center gap-[6px] text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A] mb-[4px]">
                <Sparkles className="w-[12px] h-[12px] text-[#09090B]" />
                <span>Suggested Offer</span>
              </div>
              <p className="text-[13px] font-medium text-[#09090B] leading-[1.5]">
                {persona.offer}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* Horizontal Monochrome Audience Share by Channel Chart */}
      <section className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]">
        <div className="mb-[21px]">
          <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
            Audience Share by Channel
          </h2>
          <p className="text-[13px] text-[#71717A]">
            Where local shoppers discover and respond to {state.business.name} promotions
          </p>
        </div>

        <div className="w-full h-[260px]">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={240}>
            <BarChart
              data={channels}
              layout="vertical"
              margin={{ top: 4, right: 28, left: 20, bottom: 4 }}
            >
              <CartesianGrid stroke="#E4E4E7" strokeDasharray="3 3" horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 50]}
                unit="%"
                tick={{ fill: '#71717A', fontSize: 12 }}
                axisLine={{ stroke: '#E4E4E7' }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="channel"
                width={96}
                tick={{ fill: '#09090B', fontSize: 13, fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [`${value}%`, 'Share']}
                contentStyle={{
                  backgroundColor: '#0A0A0A',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
                itemStyle={{ color: '#FFFFFF' }}
              />
              <Bar dataKey="share" barSize={26} radius={[0, 6, 6, 0]} isAnimationActive={false}>
                {channels.map((entry, idx) => (
                  <Cell key={entry.channel} fill={BAR_SHADES[idx % BAR_SHADES.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
