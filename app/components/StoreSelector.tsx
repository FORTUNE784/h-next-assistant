"use client";

import { Store, STORES } from "@/app/types";

interface StoreSelectorProps {
  selected: Store | null;
  onChange: (store: Store) => void;
}

export default function StoreSelector({ selected, onChange }: StoreSelectorProps) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Store
      </h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {STORES.map((store) => {
          const active = selected?.id === store.id;
          return (
            <button
              key={store.id}
              onClick={() => onChange(store)}
              className={`px-3 py-2 rounded-lg border text-left transition-colors ${
                active
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <p className="text-sm font-medium leading-tight">{store.name}</p>
              <p className="text-xs text-gray-400 mt-0.5 leading-tight">{store.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
