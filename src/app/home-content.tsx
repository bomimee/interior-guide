"use client"

import { useState, useCallback } from "react"
import { useSearchParams, usePathname, useRouter } from "next/navigation"
import { concepts } from "@/lib/data"
import ConceptCard from "@/components/ConceptCard"
import GlobalMap from "@/components/GlobalMap"
import CategoryFilter from "@/components/explorer/CategoryFilter"
import AdSenseSlot from "@/components/AdSenseSlot"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function HomeContent() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const [searchQuery, setSearchQuery] = useState("")
  const continentParam = searchParams.get("continent")
  const slugParam = searchParams.get("style")

  const selectedContinent = continentParam
    ? continentParam.charAt(0).toUpperCase() + continentParam.slice(1)
    : null

  const selectedSlug = slugParam || null

  const createQueryString = useCallback(
    (name: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(name, value)
      } else {
        params.delete(name)
      }
      return params.toString()
    },
    [searchParams]
  )

  const handleSelectContinent = (continent: string | null) => {
    const qs = createQueryString("continent", continent?.toLowerCase() ?? null)
    router.push(pathname + "?" + qs)
  }

  const handleSelectSlug = (slug: string | null) => {
    const qs = createQueryString("style", slug)
    router.push(pathname + "?" + qs)
  }

  const handleClearContinent = () => {
    router.push(pathname + "?" + createQueryString("continent", null))
  }

  const filtered = concepts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nameKr.includes(searchQuery) ||
      c.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.continent.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesContinent = selectedContinent
      ? c.continent.toLowerCase() === selectedContinent.toLowerCase()
      : true
    const matchesSlug = selectedSlug ? c.slug === selectedSlug : true
    return matchesSearch && matchesContinent && matchesSlug
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Global Interior <span className="text-zinc-500">Inspiration</span>
        </h1>
        <p className="mt-3 text-lg text-zinc-500 max-w-2xl mx-auto">
          Explore curated interior design concepts from around the world.
          Click on products to find affiliate links from top home stores.
        </p>
      </section>

      <section className="mb-10">
        <GlobalMap onSelectContinent={handleSelectContinent} />
      </section>

      <section className="mb-6">
        <CategoryFilter
          selectedContinent={selectedContinent}
          selectedSlug={selectedSlug}
          onSelectContinent={handleSelectContinent}
          onSelectSlug={handleSelectSlug}
        />
      </section>

      <AdSenseSlot type="banner" className="mb-10 rounded-xl" />

      <section className="mb-8">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by style, country, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 rounded-xl border-zinc-200 bg-white text-base"
          />
        </div>
        {selectedContinent && (
          <div className="mt-4 text-center">
            <button
              onClick={handleClearContinent}
              className="text-sm text-zinc-500 underline underline-offset-4 hover:text-zinc-800 transition-colors"
            >
              Clear continent filter: {selectedContinent}
            </button>
          </div>
        )}
      </section>

      <section>
        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((concept) => (
              <ConceptCard key={concept.id} concept={concept} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-lg">No concepts found matching your search.</p>
          </div>
        )}
      </section>

      <AdSenseSlot type="in-feed" className="mt-10 rounded-xl" />
    </div>
  )
}
