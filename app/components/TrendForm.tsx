"use client";

import { TrendData } from "@/app/types";

interface TrendFormProps {
  data: TrendData;
  onChange: (data: TrendData) => void;
}

export default function TrendForm({ data, onChange }: TrendFormProps) {
  function set(field: keyof TrendData, value: string) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Trend
      </h2>
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Trend Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. Quiet Luxury"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Trend Description
          </label>
          <textarea
            rows={2}
            value={data.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="e.g. Understated, high-quality pieces that prioritise craftsmanship over logos"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Keywords to Incorporate
          </label>
          <input
            type="text"
            value={data.keywords}
            onChange={(e) => set("keywords", e.target.value)}
            placeholder="e.g. minimalist, timeless, refined, effortless"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
          />
        </div>
      </div>
    </div>
  );
}
