"use client"

import { useState, useEffect } from "react"
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps"
import { concepts } from "@/lib/data"
import { Skeleton } from "@/components/ui/skeleton"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

const conceptLocations = [
  { slug: "bali-tropical-resort", name: "Bali", coordinates: [115.092, -8.3405] as [number, number] },
  { slug: "scandinavian-hygge", name: "Stockholm", coordinates: [18.0686, 59.3293] as [number, number] },
  { slug: "moroccan-boho", name: "Marrakech", coordinates: [-7.9815, 31.6295] as [number, number] },
  { slug: "parisian-elegance", name: "Paris", coordinates: [2.3522, 48.8566] as [number, number] },
  { slug: "japanese-wabi-sabi", name: "Kyoto", coordinates: [135.7681, 35.0116] as [number, number] },
  { slug: "american-vintage", name: "New York", coordinates: [-74.006, 40.7128] as [number, number] },
  { slug: "mid-century-modern", name: "Palm Springs", coordinates: [-116.545, 33.8303] as [number, number] },
  { slug: "hawaiian-coastal", name: "Honolulu", coordinates: [-157.858, 21.3069] as [number, number] },
  { slug: "california-minimal", name: "Los Angeles", coordinates: [-118.2437, 34.0522] as [number, number] },
  { slug: "mexican-terracotta", name: "Mexico City", coordinates: [-99.1332, 19.4326] as [number, number] },
  { slug: "greek-aegean-white", name: "Santorini", coordinates: [25.396, 36.3932] as [number, number] },
  { slug: "tuscan-countryside", name: "Tuscany", coordinates: [11.3426, 43.4067] as [number, number] },
  { slug: "spanish-colonial", name: "Seville", coordinates: [-5.9845, 37.3891] as [number, number] },
  { slug: "english-cottage", name: "Cotswolds", coordinates: [-1.8333, 51.8333] as [number, number] },
  { slug: "korean-hanok-modern", name: "Seoul", coordinates: [126.978, 37.5665] as [number, number] },
  { slug: "chinese-zen-minimal", name: "Suzhou", coordinates: [120.584, 31.299] as [number, number] },
  { slug: "industrial-loft", name: "Berlin", coordinates: [13.405, 52.52] as [number, number] },
  { slug: "minimalist-brutalism", name: "London", coordinates: [-0.1276, 51.5074] as [number, number] },
  { slug: "biophilic-eco", name: "Copenhagen", coordinates: [12.5683, 55.6761] as [number, number] },
  { slug: "brazilian-tropical", name: "Rio de Janeiro", coordinates: [-43.1729, -22.9068] as [number, number] },
]

interface GlobalMapProps {
  onSelectContinent?: (continent: string) => void
}

export default function GlobalMap({ onSelectContinent }: GlobalMapProps) {
  const [tooltip, setTooltip] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white" style={{ height: 400 }}>
        <Skeleton className="h-full w-full rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <ComposableMap
        projectionConfig={{ scale: 150 }}
        style={{ width: "100%", height: "auto" }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                onClick={() => {
                  const continent = geo.properties.continent
                  if (continent && onSelectContinent) onSelectContinent(continent)
                }}
                onMouseEnter={() => setTooltip(geo.properties.name)}
                onMouseLeave={() => setTooltip(null)}
                style={{
                  default: { fill: "#e4e4e7", stroke: "#d4d4d8", outline: "none" },
                  hover: { fill: "#d4d4d8", stroke: "#a1a1aa", outline: "none", cursor: "pointer" },
                  pressed: { fill: "#a1a1aa", stroke: "#71717a", outline: "none" },
                }}
              />
            ))
          }
        </Geographies>
        {conceptLocations.map((loc) => {
          const concept = concepts.find((c) => c.slug === loc.slug)
          return (
            <Marker key={loc.slug} coordinates={loc.coordinates}>
              <a href={`/concept/${loc.slug}`}>
                <circle r={4} fill="#18181b" stroke="white" strokeWidth={1.5} />
              </a>
              <text
                textAnchor="middle"
                y={-12}
                style={{ fontSize: 10, fontWeight: 600, fill: "#18181b", fontFamily: "system-ui" }}
              >
                {concept?.nameKr || loc.name}
              </text>
            </Marker>
          )
        })}
      </ComposableMap>
      {tooltip && (
        <div className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-1.5 text-xs text-white backdrop-blur-sm">
          {tooltip}
        </div>
      )}
    </div>
  )
}
