"use client"

import { concepts, continents, continentLabels } from "@/lib/data"

interface CategoryFilterProps {
  selectedContinent: string | null
  selectedSlug: string | null
  onSelectContinent: (continent: string | null) => void
  onSelectSlug: (slug: string | null) => void
}

export default function CategoryFilter({
  selectedContinent,
  selectedSlug,
  onSelectContinent,
  onSelectSlug,
}: CategoryFilterProps) {
  const filteredConcepts = selectedContinent
    ? concepts.filter((c) => c.continent === selectedContinent)
    : concepts

  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => { onSelectContinent(null); onSelectSlug(null) }}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
            !selectedContinent && !selectedSlug
              ? "bg-zinc-900 text-white"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
          }`}
        >
          All Styles
        </button>
        {continents.map((continent) => (
          <button
            key={continent}
            onClick={() => {
              onSelectContinent(selectedContinent === continent ? null : continent)
              onSelectSlug(null)
            }}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
              selectedContinent === continent
                ? "bg-zinc-900 text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {continentLabels[continent] || continent}
          </button>
        ))}
      </div>

      {selectedContinent && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {filteredConcepts.map((c) => (
            <button
              key={c.slug}
              onClick={() => onSelectSlug(selectedSlug === c.slug ? null : c.slug)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                selectedSlug === c.slug
                  ? "bg-zinc-800 text-white"
                  : "bg-white border border-zinc-200 text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              {c.nameKr}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
