interface FetchedImage {
  imageUrl: string
  source: "unsplash" | "pexels"
  authorName: string
  authorProfileUrl: string
}

interface UnsplashResult {
  urls: { regular: string }
  user: { name: string; links: { html: string } }
}

interface PexelsPhoto {
  src: { large: string }
  photographer: string
  photographer_url: string
}

interface PexelsResponse {
  photos: PexelsPhoto[]
}

const MOCK_IMAGES: FetchedImage[] = [
  {
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c04d4c6a?w=800&q=80",
    source: "unsplash",
    authorName: "Mock Photographer",
    authorProfileUrl: "https://unsplash.com",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    source: "unsplash",
    authorName: "Mock Photographer",
    authorProfileUrl: "https://unsplash.com",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1591401834059-97f3e3a8c8b6?w=800&q=80",
    source: "pexels",
    authorName: "Mock Photographer",
    authorProfileUrl: "https://pexels.com",
  },
]

async function fetchUnsplash(query: string, perPage = 3): Promise<FetchedImage[]> {
  const apiKey = process.env.UNSPLASH_ACCESS_KEY
  if (!apiKey) {
    throw new Error("Missing Unsplash Access Key: set UNSPLASH_ACCESS_KEY in .env")
  }

  const url = new URL("https://api.unsplash.com/search/photos")
  url.searchParams.set("query", query)
  url.searchParams.set("per_page", String(perPage))
  url.searchParams.set("orientation", "landscape")

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Client-ID ${apiKey}` },
  })

  if (!res.ok) {
    throw new Error(`Unsplash API error: ${res.status} ${res.statusText}`)
  }

  const data = await res.json()
  const results: UnsplashResult[] = data.results || []

  return results.map((item: UnsplashResult) => ({
    imageUrl: item.urls.regular,
    source: "unsplash" as const,
    authorName: item.user.name,
    authorProfileUrl: item.user.links.html,
  }))
}

async function fetchPexels(query: string, perPage = 3): Promise<FetchedImage[]> {
  const apiKey = process.env.PEXELS_API_KEY
  if (!apiKey) {
    throw new Error("Missing Pexels API Key: set PEXELS_API_KEY in .env")
  }

  const url = new URL("https://api.pexels.com/v1/search")
  url.searchParams.set("query", query)
  url.searchParams.set("per_page", String(perPage))
  url.searchParams.set("orientation", "landscape")

  const res = await fetch(url.toString(), {
    headers: { Authorization: apiKey },
  })

  if (!res.ok) {
    throw new Error(`Pexels API error: ${res.status} ${res.statusText}`)
  }

  const data = (await res.json()) as PexelsResponse
  const photos: PexelsPhoto[] = data.photos || []

  return photos.map((item: PexelsPhoto) => ({
    imageUrl: item.src.large,
    source: "pexels" as const,
    authorName: item.photographer,
    authorProfileUrl: item.photographer_url,
  }))
}

export async function fetchImages(
  query: string,
  sources: ("unsplash" | "pexels")[] = ["unsplash", "pexels"],
  perPage = 3,
): Promise<FetchedImage[]> {
  // Mock mode: when no API keys are configured, return mock images
  const hasUnsplashKey = !!process.env.UNSPLASH_ACCESS_KEY
  const hasPexelsKey = !!process.env.PEXELS_API_KEY

  if (!hasUnsplashKey && !hasPexelsKey) {
    return MOCK_IMAGES
  }

  const results: FetchedImage[] = []

  for (const source of sources) {
    try {
      const images =
        source === "unsplash"
          ? await fetchUnsplash(query, perPage)
          : await fetchPexels(query, perPage)
      results.push(...images)
    } catch (err) {
      console.warn(`[image-fetcher] ${source} failed for "${query}":`, (err as Error).message)
    }
  }

  return results
}
