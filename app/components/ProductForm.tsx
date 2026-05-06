"use client";

import { ProductData } from "@/app/types";

interface ProductFormProps {
  data: ProductData;
  onChange: (data: ProductData) => void;
}

export default function ProductForm({ data, onChange }: ProductFormProps) {
  function set(field: keyof ProductData, value: string) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Product
      </h2>
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Product Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Ultralight Running Jacket"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Category
            </label>
            <input
              type="text"
              value={data.category}
              onChange={(e) => set("category", e.target.value)}
              placeholder="e.g. Outerwear"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Key Features
          </label>
          <textarea
            rows={3}
            value={data.features}
            onChange={(e) => set("features", e.target.value)}
            placeholder="e.g. Windproof, packable, reflective strips, 3 pockets"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Target Audience
            </label>
            <input
              type="text"
              value={data.targetAudience}
              onChange={(e) => set("targetAudience", e.target.value)}
              placeholder="e.g. Recreational runners, 25–45"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Price Range
            </label>
            <input
              type="text"
              value={data.priceRange}
              onChange={(e) => set("priceRange", e.target.value)}
              placeholder="e.g. $80–$120"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
