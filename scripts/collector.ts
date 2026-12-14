import "dotenv/config"
import { fetchImages } from "./image-fetcher"
import {
  analyzeImage,
  extractProducts,
  validateStyleConsistency,
} from "./gemini"
import type { GeminiProductResult } from "./gemini"
import { getSupabase } from "./supabase-client"
import { generateAffiliateLinks } from "../src/lib/affiliate"

const KEYWORD_MATRIX: Record<string, string[]> = {
  // Asia
  bali_tropical_resort: [
    "bali resort interior design",
    "balinese villa living room",
    "tropical balinese bathroom",
    "bali indoor outdoor concept",
  ],
  japanese_wabi_sabi: [
    "japanese tatami room interior",
    "wabi sabi bedroom decor zen",
    "japanese minimal living room shoji",
    "traditional japanese tea room",
  ],
  korean_hanok_modern: [
    "korean hanok modern interior",
    "korean traditional style home",
    "한옥 인테리어 거실",
    "modern hanok bedroom design",
  ],
  chinese_zen_minimal: [
    "chinese zen interior study room",
    "zen minimalist tea room decor",
    "chinese traditional living room",
    "ming dynasty style interior",
  ],

  // Europe
  scandinavian_hygge: [
    "scandinavian hygge living room",
    "nordic minimalist bedroom white",
    "scandinavian kitchen light wood",
    "hygge cozy home decor",
  ],
  parisian_elegance: [
    "parisian haussmann living room",
    "french elegance bedroom decor",
    "parisian apartment moldings",
    "french country chic interior",
  ],
  tuscan_countryside: [
    "tuscan farmhouse kitchen decor",
    "italian rustic living room",
    "tuscan villa interior design",
    "italian countryside home",
  ],
  spanish_colonial: [
    "spanish colonial interior house",
    "spanish villa courtyard decor",
    "spanish revival living room",
    "mediterranean revival interior",
  ],
  english_cottage: [
    "english cottage living room cozy",
    "british country home decor",
    "cottagecore bedroom interior",
    "english country house study",
  ],
  greek_aegean_white: [
    "greek cycladic white interior",
    "aegean sea view bedroom",
    "greek island minimalist home",
    "whitewashed greek living room",
  ],

  // Americas
  american_vintage: [
    "american 1950s retro interior",
    "mid century vintage living room",
    "americana retro kitchen decor",
    "vintage 1960s bedroom style",
  ],
  mid_century_modern: [
    "mid century modern living room walnut",
    "eames era interior design",
    "atomic age interior decor",
    "mid century modern bedroom teak",
  ],
  hawaiian_coastal: [
    "hawaii beach house interior",
    "tropical coastal living room decor",
    "hawaiian style bedroom breezy",
    "island coastal home design",
  ],
  california_minimal: [
    "california minimal modern home",
    "west coast indoor outdoor living",
    "california neutral bedroom decor",
    "minimalist california beach house",
  ],
  mexican_terracotta: [
    "mexican talavera tile kitchen",
    "mexican hacienda living room",
    "colorful mexican home decor artisan",
    "mexican colonial interior design",
  ],
  brazilian_tropical: [
    "brazilian modernist interior design",
    "tropical brazilian living room vibrant",
    "brazilian mid century furniture",
    "south american tropical home decor",
  ],

  // Africa / Middle East
  moroccan_boho: [
    "moroccan riad interior courtyard",
    "berber style living room morocco",
    "moroccan zellij tile bathroom",
    "moroccan bedroom textile layers",
  ],

  // Global / Special
  industrial_loft: [
    "industrial loft exposed brick living",
    "concrete warehouse apartment decor",
    "industrial style bedroom metal",
    "nyc style loft interior design",
  ],
  minimalist_brutalism: [
    "brutalist concrete living room minimal",
    "raw concrete interior home decor",
    "brutalist bedroom monochrome",
    "minimalist brutalist furniture",
  ],
  biophilic_eco: [
    "biophilic living room green wall",
    "eco friendly sustainable home interior",
    "indoor jungle apartment decor",
    "biophilic bedroom natural light",
  ],
}

interface CollectorResult {
  style: string
  keyword: string
  fetched: number
  tagged: number
  accepted: number
  rejected: number
  inserted: number
  errors: string[]
}

function generatePreciseKeyword(products: GeminiProductResult[], style: string): string {
  if (products.length > 0) {
    const valid = products.filter((p) => p.search_keyword.length > 4 && !["의자", "테이블", "조명", "러그", "화분", "탁자", "소파"].includes(p.search_keyword.trim()))
    if (valid.length > 0) return valid[0].search_keyword
  }
  const styleFallback: Record<string, string> = {
    "Korean Hanok": "한옥 수납장 원목",
    "Wabi-Sabi": "와비사비 도자기 화병",
    "Chinese Zen Minimal": "중국 선 명상 방석",
    Scandinavian: "북유럽 원목 테이블",
    "Mid-Century Modern": "미드센추리 사이드보드",
    Balinese: "발리 라탄 암체어",
    Moroccan: "모로칸 랜턴 조명",
    Parisian: "파리지앵 골드 미러",
    "Industrial Loft": "인더스트리얼 메탈 조명",
    "Minimalist Brutalism": "콘크리트 사이드 테이블",
    Biophilic: "실내 공기정화 식물",
    "Brazilian Tropical": "트로피컬 러그",
    "American Vintage": "레트로 에임스 체어",
    "Hawaiian Coastal": "마크라메 월행잉",
    "California Minimal": "린넨 소파",
    "Mexican Terracotta": "탈라베라 타일",
    "Greek Aegean": "에게 블루 화병",
    "Tuscan Countryside": "투스칸 철제 샹들리에",
    "Spanish Colonial": "스페니쉬 철제 미러",
    "English Cottage": "플로럴 암체어",
  }
  return styleFallback[style] || `${style} 인테리어 소품`
}

async function insertInterior(record: {
  image_url: string
  original_source: string
  author_name: string
  author_profile_url: string
  concept_style: string
  space_type: string
  dominant_colors: string[]
  key_items: string[]
  keyword: string
  affiliate_links: Record<string, string>
}): Promise<boolean> {
  let sb
  try {
    sb = getSupabase()
  } catch {
    console.log(`  [mock-insert] ${record.concept_style} | "${record.keyword}" | ${record.image_url.slice(0, 50)}...`)
    return true
  }

  const { data: existing } = await sb
    .from("interiors")
    .select("id")
    .eq("image_url", record.image_url)
    .maybeSingle()

  if (existing) {
    console.log(`  [duplicate] already exists.`)
    return false
  }

  const { error } = await sb.from("interiors").insert(record)
  if (error) throw new Error(`Supabase insert error: ${error.message}`)
  return true
}

async function processKeyword(style: string, keyword: string, imagesPerSource: number): Promise<CollectorResult> {
  const result: CollectorResult = { style, keyword, fetched: 0, tagged: 0, accepted: 0, rejected: 0, inserted: 0, errors: [] }

  const images = await fetchImages(keyword, ["unsplash", "pexels"], imagesPerSource)
  result.fetched = images.length

  if (images.length === 0) {
    result.errors.push("No images fetched")
    return result
  }

  for (const img of images) {
    try {
      const tags = await analyzeImage(img.imageUrl, style)
      result.tagged++

      if (tags.style_confidence < 0.5 || tags.concept_style === "UNSURE") {
        result.rejected++
        console.log(`  [REJECT] confidence=${tags.style_confidence.toFixed(2)} style="${tags.concept_style}" (expected="${style}")`)
        continue
      }

      const consistent = validateStyleConsistency(style, tags.concept_style)
      if (!consistent) {
        result.rejected++
        console.log(`  [INCONSISTENT] "${style}" ≠ "${tags.concept_style}" — rejecting.`)
        continue
      }

      result.accepted++

      const products: GeminiProductResult[] = await extractProducts(img.imageUrl)
      const preciseKeyword = generatePreciseKeyword(products, tags.concept_style)
      const affiliateLinks = generateAffiliateLinks(preciseKeyword)

      const inserted = await insertInterior({
        image_url: img.imageUrl,
        original_source: img.source,
        author_name: img.authorName,
        author_profile_url: img.authorProfileUrl,
        concept_style: tags.concept_style,
        space_type: tags.space_type,
        dominant_colors: tags.dominant_colors,
        key_items: tags.key_items,
        keyword: preciseKeyword,
        affiliate_links: affiliateLinks,
      })
      if (inserted) result.inserted++
    } catch (err) {
      result.errors.push(`[${img.source}] ${(err as Error).message}`)
    }
  }

  return result
}

async function main() {
  console.log("=".repeat(70))
  console.log("  SpaceTone — Strict Global Category Collector & Auto-Classifer")
  console.log("  v2: 2-pass Gemini validation | Precise affiliate keyword mapping")
  console.log("=".repeat(70))

  const imagesPerSource = Number(process.env.IMAGES_PER_KEYWORD) || 3
  const allResults: CollectorResult[] = []
  let totalFetched = 0, totalTagged = 0, totalAccepted = 0, totalRejected = 0, totalInserted = 0, totalErrors = 0

  for (const [style, keywords] of Object.entries(KEYWORD_MATRIX)) {
    console.log(`\n--- Style: ${style} ---`)
    for (const keyword of keywords) {
      console.log(`\n  Keyword: "${keyword}"`)
      const result = await processKeyword(style, keyword, imagesPerSource)
      allResults.push(result)
      totalFetched += result.fetched
      totalTagged += result.tagged
      totalAccepted += result.accepted
      totalRejected += result.rejected
      totalInserted += result.inserted
      totalErrors += result.errors.length
      for (const err of result.errors) console.error(`    ✗ ${err}`)
      console.log(`    ✓ fetched=${result.fetched} tagged=${result.tagged} accepted=${result.accepted} rejected=${result.rejected} inserted=${result.inserted}`)
      await new Promise((r) => setTimeout(r, 200))
    }
  }

  console.log("\n" + "=".repeat(70))
  console.log("  COLLECTION COMPLETE")
  console.log("=".repeat(70))
  console.log(`  Total fetched images : ${totalFetched}`)
  console.log(`  Total AI-tagged      : ${totalTagged}`)
  console.log(`  ✓ Accepted           : ${totalAccepted}`)
  console.log(`  ✗ Rejected (quality) : ${totalRejected}`)
  console.log(`  Total DB inserts     : ${totalInserted}`)
  console.log(`  Total errors         : ${totalErrors}`)
  console.log("=".repeat(70))
  console.log("\n  Rejection rate: " + (totalTagged > 0 ? ((totalRejected / totalTagged) * 100).toFixed(1) + "%" : "N/A"))
  console.log("=".repeat(70))
}

main().catch((err) => {
  console.error("Fatal error:", err)
  process.exit(1)
})
