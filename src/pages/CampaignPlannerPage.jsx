import React from 'react';
import { Plus, Check, CalendarCheck } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

export default function CampaignPlannerPage() {
  const { state, toggleCampaignTask, generateCampaign } = useAppState();
  const tasks = state.campaignTasks;
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-[21px]">
      {/* Header + Generate New Campaign */}
      <div className="flex flex-wrap items-center justify-between gap-[13px]">
        <div>
          <h2 className="font-heading font-bold text-[20px] text-[#09090B]">
            7-Day Marketing Checklist
          </h2>
          <p className="text-[13px] text-[#71717A]">
            Step-by-step weekly execution plan for {state.business.name}
          </p>
        </div>

        <button
          type="button"
          onClick={generateCampaign}
          className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[8px] bg-[#0A0A0A] text-white text-[13px] font-semibold hover:bg-[#262626] cursor-pointer"
        >
          <Plus className="w-[16px] h-[16px]" />
          <span>+ Generate New Campaign</span>
        </button>
      </div>

      {/* Dynamic Progress Banner */}
      <section
        aria-label="Campaign Progress"
        className="bg-white border border-[#E4E4E7] rounded-[8px] p-[21px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-[13px] mb-[13px]">
          <div className="flex items-center gap-[13px]">
            <div className="w-[42px] h-[42px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center shrink-0">
              <CalendarCheck className="w-[26px] h-[26px] text-[#09090B]" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#71717A]">
                Weekly Progress
              </div>
              <div className="font-heading font-bold text-[20px] text-[#09090B] tabular-nums">
                {completedCount} of {totalCount} steps completed
              </div>
            </div>
          </div>

          <span className="font-heading font-bold text-[26px] text-[#09090B] tabular-nums">
            {percent}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-full h-[10px] rounded-[8px] bg-[#E4E4E7] overflow-hidden"
        >
          <div
            className="h-full bg-[#0A0A0A] rounded-[8px] transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </section>

      {/* Interactive 7-Day Checklist Table */}
      <section className="bg-white border border-[#E4E4E7] rounded-[8px] overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E4E4E7] bg-[#FAFAFA]">
              <th className="py-[13px] pl-[21px] pr-[8px] w-[48px] text-[13px] font-semibold text-[#71717A]">
                Done
              </th>
              <th className="py-[13px] px-[8px] w-[76px] text-[13px] font-semibold text-[#71717A]">
                Day
              </th>
              <th className="py-[13px] px-[13px] text-[13px] font-semibold text-[#71717A]">
                Task
              </th>
              <th className="py-[13px] px-[8px] w-[112px] text-[13px] font-semibold text-[#71717A]">
                Platform
              </th>
              <th className="py-[13px] pl-[8px] pr-[21px] w-[118px] text-[13px] font-semibold text-[#71717A]">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E4E7]">
            {tasks.map((item) => (
              <tr
                key={item.id}
                className={item.completed ? 'bg-[#FAFAFA]' : 'bg-white hover:bg-[#FAFAFA]'}
              >
                <td className="py-[14px] pl-[21px] pr-[8px]">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleCampaignTask(item.id)}
                      aria-label={`Mark ${item.day} task as ${item.completed ? 'pending' : 'completed'}`}
                      className="peer sr-only"
                    />
                    <span
                      className={`w-[20px] h-[20px] rounded-[6px] border flex items-center justify-center peer-focus-visible:outline-2 peer-focus-visible:outline-[#0A0A0A] peer-focus-visible:outline-offset-2 ${
                        item.completed
                          ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white'
                          : 'bg-white border-[#A1A1AA] text-transparent'
                      }`}
                    >
                      <Check className="w-[14px] h-[14px]" />
                    </span>
                  </label>
                </td>
                <td className="py-[14px] px-[8px] text-[13px] font-semibold text-[#09090B] tabular-nums whitespace-nowrap">
                  {item.day}
                </td>
                <td
                  className={`py-[14px] px-[13px] text-[14px] ${
                    item.completed ? 'line-through text-[#71717A]' : 'text-[#09090B] font-medium'
                  }`}
                >
                  {item.task}
                </td>
                <td className="py-[14px] px-[8px] whitespace-nowrap">
                  <span className="inline-block px-[10px] py-[4px] rounded-[8px] bg-[#F4F4F5] border border-[#E4E4E7] text-[10px] font-semibold uppercase tracking-[0.06em] text-[#09090B]">
                    {item.platform}
                  </span>
                </td>
                <td className="py-[14px] pl-[8px] pr-[21px] whitespace-nowrap">
                  <span
                    className={`inline-block px-[10px] py-[4px] rounded-[8px] text-[10px] font-semibold uppercase tracking-[0.06em] ${
                      item.completed
                        ? 'bg-[#0A0A0A] text-white'
                        : 'bg-[#F4F4F5] border border-[#E4E4E7] text-[#52525B]'
                    }`}
                  >
                    {item.completed ? 'Completed' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
