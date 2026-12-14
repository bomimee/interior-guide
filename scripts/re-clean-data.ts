import "dotenv/config"
import {
  analyzeImage,
  extractProducts,
  validateStyleConsistency,
  type GeminiTagResult,
  type GeminiProductResult,
} from "./gemini"
import { generateAffiliateLinks } from "../src/lib/affiliate"
import { getSupabase } from "./supabase-client"

interface DbRecord {
  id: string
  image_url: string
  concept_style: string
  space_type: string
  keyword: string
  affiliate_links: Record<string, string>
  dominant_colors: string[]
  key_items: string[]
  created_at?: string
}

interface CleanStats {
  total: number
  style_changed: number
  style_rejected: number
  products_regenerated: number
  errors: number
  skipped: number
}

function generatePreciseKeyword(products: GeminiProductResult[], style: string): string {
  if (products.length > 0) {
    const valid = products.filter((p) => p.search_keyword.length > 4 && !["의자", "테이블", "조명", "러그", "화분", "탁자", "소파"].includes(p.search_keyword.trim()))
    if (valid.length > 0) return valid[0].search_keyword
  }
  const styleMap: Record<string, string> = {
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
  return styleMap[style] || `${style} 인테리어 소품`
}

async function cleanRecord(record: DbRecord): Promise<{ changed: boolean; style: string; keyword: string }> {
  const styleHint = record.concept_style
  const geminiTag: GeminiTagResult = await analyzeImage(record.image_url, styleHint)

  if (geminiTag.style_confidence < 0.5 || geminiTag.concept_style === "UNSURE") {
    console.log(`  [REJECT] confidence=${geminiTag.style_confidence.toFixed(2)} style="${geminiTag.concept_style}"`)
    return { changed: false, style: record.concept_style, keyword: record.keyword }
  }

  const consistent = validateStyleConsistency(styleHint, geminiTag.concept_style)
  const styleChanged = !consistent || geminiTag.concept_style !== record.concept_style

  let newStyle = record.concept_style
  if (styleChanged && consistent && geminiTag.style_confidence >= 0.6) {
    newStyle = geminiTag.concept_style
  }

  const products: GeminiProductResult[] = await extractProducts(record.image_url)
  const newKeyword = generatePreciseKeyword(products, newStyle)

  return { changed: styleChanged || newKeyword !== record.keyword, style: newStyle, keyword: newKeyword }
}

async function updateRecord(id: string, style: string, keyword: string, links: Record<string, string>): Promise<boolean> {
  let sb
  try {
    sb = getSupabase()
  } catch {
    return true
  }
  const { error } = await sb
    .from("interiors")
    .update({ concept_style: style, keyword, affiliate_links: links })
    .eq("id", id)
  if (error) {
    console.error(`    [db-error] ${error.message}`)
    return false
  }
  return true
}

async function main() {
  console.log("=".repeat(70))
  console.log("  SpaceTone — AI Data Re-Clean & Re-Classification Pipeline")
  console.log("  Strict Gemini Validation | Precise Affiliate Keyword Regeneration")
  console.log("=".repeat(70))

  const stats: CleanStats = { total: 0, style_changed: 0, style_rejected: 0, products_regenerated: 0, errors: 0, skipped: 0 }

  let sb: ReturnType<typeof getSupabase> | null = null
  try {
    sb = getSupabase()
    console.log("\n  ✓ Supabase connected.\n")
  } catch (err) {
    console.log(`\n  [mock-mode] ${(err as Error).message}`)
    console.log("  Running in mock mode — no DB updates will be performed.\n")
  }

  const { data: records, error } = sb
    ? await sb.from("interiors").select("*").order("created_at", { ascending: false })
    : { data: null, error: null }

  if (error) {
    console.error(`\n  ✗ Failed to fetch records: ${error.message}`)
    process.exit(1)
  }

  const dbRecords: DbRecord[] = (records || []).map((r: Record<string, unknown>) => ({
    id: r.id as string,
    image_url: r.image_url as string,
    concept_style: r.concept_style as string,
    space_type: r.space_type as string,
    keyword: (r.keyword as string) || "",
    affiliate_links: (r.affiliate_links as Record<string, string>) || {},
    dominant_colors: (r.dominant_colors as string[]) || [],
    key_items: (r.key_items as string[]) || [],
  }))

  stats.total = dbRecords.length
  console.log(`  Found ${stats.total} records to process.\n`)

  for (let i = 0; i < dbRecords.length; i++) {
    const record = dbRecords[i]
    console.log(`[${i + 1}/${stats.total}] id=${record.id.slice(0, 8)}... style="${record.concept_style}"`)

    try {
      const { changed, style, keyword } = await cleanRecord(record)

      if (!changed) {
        console.log(`  [SKIP] no changes needed.`)
        stats.skipped++
        continue
      }

      const oldStyle = record.concept_style
      if (style !== record.concept_style) {
        stats.style_changed++
        console.log(`  [STYLE] "${oldStyle}" → "${style}"`)
      }
      if (keyword !== record.keyword) {
        stats.products_regenerated++
        console.log(`  [KEYWORD] "${record.keyword}" → "${keyword}"`)
      }

      const newLinks = generateAffiliateLinks(keyword)

      if (sb) {
        const ok = await updateRecord(record.id, style, keyword, newLinks)
        if (ok) {
          console.log(`  [DB] updated.`)
        } else {
          stats.errors++
        }
      } else {
        console.log(`  [mock-update] style="${style}" keyword="${keyword}"`)
      }
    } catch (err) {
      stats.errors++
      console.error(`  [ERROR] ${(err as Error).message}`)
    }

    if (i < dbRecords.length - 1) {
      await new Promise((r) => setTimeout(r, 300))
    }
    console.log()
  }

  console.log("=".repeat(70))
  console.log("  CLEAN COMPLETE")
  console.log("=".repeat(70))
  console.log(`  Total processed  : ${stats.total}`)
  console.log(`  Style changed    : ${stats.style_changed}`)
  console.log(`  Style rejected   : ${stats.style_rejected}`)
  console.log(`  Keywords updated : ${stats.products_regenerated}`)
  console.log(`  Skipped (clean)  : ${stats.skipped}`)
  console.log(`  Errors           : ${stats.errors}`)
  console.log("=".repeat(70))
}

main().catch((err) => {
  console.error("Fatal error:", err)
  process.exit(1)
})
