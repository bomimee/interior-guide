import { GoogleGenAI } from "@google/genai"
import { generateAffiliateLinks } from "../src/lib/affiliate"

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ""

export interface GeminiTagResult {
  concept_style: string
  style_confidence: number
  space_type: string
  dominant_colors: string[]
  key_items: string[]
}

export interface GeminiProductResult {
  product_name: string
  product_name_kr: string
  search_keyword: string
  category: string
}

const VALID_STYLES = [
  "Scandinavian", "Balinese", "Wabi-Sabi", "Moroccan", "Parisian",
  "American Vintage", "Mid-Century Modern", "Hawaiian Coastal", "California Minimal",
  "Mexican Terracotta", "Greek Aegean", "Tuscan Countryside", "Spanish Colonial",
  "English Cottage", "Korean Hanok", "Chinese Zen Minimal", "Industrial Loft",
  "Minimalist Brutalism", "Biophilic", "Brazilian Tropical",
] as const

export type ValidStyle = typeof VALID_STYLES[number]

const MOCK_TAGS: Record<string, GeminiTagResult> = {
  scandinavian: { concept_style: "Scandinavian", style_confidence: 0.9, space_type: "Living Room", dominant_colors: ["#F5F0EB", "#C4B5A0", "#4A7C7C"], key_items: [ "Nordic Floor Lamp", "Sheepskin Throw", "Light Oak Coffee Table", "Wool Area Rug", "Potted Olive Tree" ] },
  balinese: { concept_style: "Balinese", style_confidence: 0.9, space_type: "Bedroom", dominant_colors: ["#4A6B5D", "#D4A574", "#F5E6D0"], key_items: ["Teak Canopy Bed", "Rattan Armchair", "Bamboo Pendant Light", "Batik Throw Pillow", "Potted Palm"] },
  wabi_sabi: { concept_style: "Wabi-Sabi", style_confidence: 0.9, space_type: "Living Room", dominant_colors: ["#E8DED5", "#8B7E74", "#A0522D"], key_items: ["Handcrafted Clay Vase", "Linen Throw Blanket", "Low Mango Wood Table", "Stoneware Teapot", "Dried Pampas Grass"] },
  moroccan: { concept_style: "Moroccan", style_confidence: 0.9, space_type: "Living Room", dominant_colors: ["#C75B39", "#2B5E7B", "#E8C872"], key_items: ["Berber Wool Rug", "Mosaic Inlay Table", "Metal Cutout Lantern", "Leather Pouf Ottoman", "Gold Tea Set"] },
  parisian: { concept_style: "Parisian", style_confidence: 0.85, space_type: "Bedroom", dominant_colors: ["#F0EBE3", "#8B7355", "#7A9B8F"], key_items: ["Tufted Velvet Headboard", "Ornate Gilt Mirror", "Crystal Chandelier", "Silk Blend Curtains", "Vintage Nightstand"] },
  american_vintage: { concept_style: "American Vintage", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#E8D5B7", "#CC704B", "#4A90D9"], key_items: ["Eames Style Lounge Chair", "Formica Retro Table", "Turntable Record Player", "Glass Globe Pendant", "Geometric Hooked Rug"] },
  mid_century: { concept_style: "Mid-Century Modern", style_confidence: 0.9, space_type: "Living Room", dominant_colors: ["#F0E6D3", "#C0854A", "#D4645C"], key_items: ["Tapered Leg Teak Sideboard", "Wishbone Dining Chair", "Arc Floor Lamp", "Abstract Geometric Art", "Sputnik Chandelier"] },
  hawaiian_coastal: { concept_style: "Hawaiian Coastal", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#F5F0E8", "#7AB8C9", "#D4946A"], key_items: ["Macrame Wall Hanging", "Driftwood Wall Mirror", "Rattan Sofa", "Potted Monstera", "Seagrass Textured Rug"] },
  california_minimal: { concept_style: "California Minimal", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#F7F3EE", "#D4C5B0", "#8FA88A"], key_items: ["Linen Upholstered Sofa", "Live Edge Coffee Table", "Potted Succulent Arrangement", "Neutral Jute Rug", "Woven Storage Basket"] },
  mexican_terracotta: { concept_style: "Mexican Terracotta", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#C8674B", "#F0D5A8", "#2B6B5E"], key_items: ["Talavera Handpainted Vase", "Woven Wool Rug", "Carved Wooden Wall Decor", "Colorful Striped Throw", "Handblown Glassware"] },
  greek_aegean: { concept_style: "Greek Aegean", style_confidence: 0.85, space_type: "Bedroom", dominant_colors: ["#F8F6F0", "#4A90D9", "#D4A574"], key_items: ["White Linen Bedding Set", "Ceramic Blue Ribbed Vase", "Woven Seagrass Basket", "Natural Oak Bed Frame", "Washed Linen Curtains"] },
  tuscan: { concept_style: "Tuscan Countryside", style_confidence: 0.85, space_type: "Kitchen", dominant_colors: ["#E8D5B7", "#A0522D", "#5C7A4A"], key_items: ["Wrought Iron Scroll Chandelier", "Terracotta Baking Dish", "Rustic Farmhouse Table", "Handpainted Ceramic Pitcher", "Herb Planter Box"] },
  spanish_colonial: { concept_style: "Spanish Colonial", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#F5EDE0", "#8B6F4A", "#C75B39"], key_items: ["Wrought Iron Candle Chandelier", "Dark Walnut Bench", "Talavera Accent Pillow", "Tooled Leather Armchair", "Handforged Iron Sconce"] },
  english_cottage: { concept_style: "English Cottage", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#F0E8D8", "#C4886A", "#7A9B7A"], key_items: ["Chintz Floral Armchair", "Oak Glass Front Bookcase", "Porcelain Tea Set", "Braided Wool Rug", "Lace Trimmed Cushion"] },
  korean_hanok: { concept_style: "Korean Hanok", style_confidence: 0.9, space_type: "Living Room", dominant_colors: ["#F0EBE0", "#8B7D6B", "#4A5D46"], key_items: ["Traditional Wooden Stool", "Hanji Paper Floor Lamp", "Minimalist Ceramic Teapot", "Linen Floor Cushion", "Bamboo Mat Roll"] },
  chinese_zen: { concept_style: "Chinese Zen Minimal", style_confidence: 0.85, space_type: "Study", dominant_colors: ["#F5F0E8", "#3C3C3C", "#8B4513"], key_items: ["Bamboo Roman Shade Blind", "Ink Stone Calligraphy Set", "Scholars Stone Display", "Dark Wood Tea Tray", "Silk Brocade Cushion"] },
  industrial_loft: { concept_style: "Industrial Loft", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#D4D0C8", "#5C5C5C", "#8B4513"], key_items: ["Vintage Metal Floor Lamp", "Distressed Leather Sofa", "Reclaimed Wood Coffee Table", "Black Pipe Wall Shelving", "Metal Mesh Factory Cart"] },
  brutalism: { concept_style: "Minimalist Brutalism", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#B8B8B0", "#3A3A3A", "#D4A017"], key_items: ["Cast Concrete Coffee Table", "Blackened Steel Side Chair", "Geometric Plaster Sculpture", "Charcoal Wool Rug", "Polished Brass Accent Lamp"] },
  biophilic: { concept_style: "Biophilic", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#E8EDE0", "#5C7A4A", "#8B6F4A"], key_items: ["Living Moss Wall Frame", "Bamboo TV Stand", "Stacked Stone Planter", "Natural Hemp Area Rug", "Reclaimed Wood Stool"] },
  brazilian_tropical: { concept_style: "Brazilian Tropical", style_confidence: 0.85, space_type: "Living Room", dominant_colors: ["#F5E6D0", "#2D8B6F", "#E86B5E"], key_items: ["Handwoven Brazilian Rug", "Tropical Leaf Print Cushion", "Carved Wooden Sculpture", "Bentwood Rattan Chair", "Potted Fiddle Leaf Fig"] },
}

const DEFAULT_MOCK: GeminiTagResult = {
  concept_style: "Scandinavian", style_confidence: 0.7, space_type: "Living Room", dominant_colors: ["#F5F0EB", "#C4B5A0", "#4A7C7C"], key_items: ["Nordic Floor Lamp", "Light Oak Coffee Table", "Sheepskin Throw"],
}

const MOCK_PRODUCTS: GeminiProductResult[] = [
  { product_name: "Natural Oak Wood Coffee Table With Lower Shelf", product_name_kr: "내추럴 원목 2단 커피 테이블", search_keyword: "내추럴 원목 2단 커피테이블", category: "table" },
  { product_name: "Nordic Minimal Matt Black Floor Reading Lamp", product_name_kr: "북유럽 미니멀 매트 블랙 플로어 조명", search_keyword: "북유럽 미니멀 매트블랙 플로어스탠드", category: "lighting" },
  { product_name: "Hand-tufted Wool Beige Abstract Area Rug", product_name_kr: "핸드터프트 울 베이지 추상 러그", search_keyword: "핸드터프트 울 베이지 추상 러그", category: "rug" },
  { product_name: "Linen Cotton Blend Textured Throw Pillow Set", product_name_kr: "린넨 코튼 혼방 텍스처 쿠션 세트", search_keyword: "린넨 코튼 텍스처 쿠션 2종 세트", category: "textile" },
  { product_name: "White Ceramic Minimalist Tabletop Flower Vase", product_name_kr: "화이트 세라믹 미니멀 탁상 화병", search_keyword: "화이트 세라믹 미니멀 탁상 화병", category: "decor" },
]

const ANALYSIS_PROMPT = `You are a strict interior design style classifier. Analyze the image and return ONLY valid JSON with these fields:

{
  "concept_style": "ONE of the following styles (pick the SINGLE best match): Scandinavian, Balinese, Wabi-Sabi, Moroccan, Parisian, American Vintage, Mid-Century Modern, Hawaiian Coastal, California Minimal, Mexican Terracotta, Greek Aegean, Tuscan Countryside, Spanish Colonial, English Cottage, Korean Hanok, Chinese Zen Minimal, Industrial Loft, Minimalist Brutalism, Biophilic, Brazilian Tropical",
  "style_confidence": 0.0-1.0,
  "space_type": "ONE of: Living Room, Bedroom, Kitchen, Bathroom, Dining Room, Home Office, Patio, Hallway, Study",
  "dominant_colors": ["#hex1", "#hex2", "#hex3"],
  "key_items": ["item1", "item2", "item3", "item4", "item5"]
}

CRITICAL CLASSIFICATION RULES — READ CAREFULLY:

FOR KOREAN HANOK vs JAPANESE WABI-SABI vs CHINESE ZEN:
- Korean Hanok: 창호지 patterned sliding doors, ondol underfloor heating wooden floors, 대청마루 (wooden floored hall), 황토 (yellow clay) wall finish, curved tile eaves visible, low sit-down furniture at floor level, 정 (jeong) spatial division with paper doors, brass/copper tableware, vibrant color accents (obangsaek — red/blue/yellow/white/black) in small decor, 수납장 (horizontal wooden chests)
- Wabi-Sabi: tatami mat flooring (straw mats, green edges), shoji screen sliding doors (wooden lattice + white washi paper), tokonoma alcove with scroll/ikebana, single minimal branch arrangement, chabana tea flower, dark brown/black rikyu tones, matcha tea bowl (chawan) with irregular shape, very dark brown or black exposed beams, nijiriguchi small crawl entrance
- Chinese Zen: calligraphy scrolls on wall, scholar's rocks (gongshi/觀賞石), brush pot with writing brushes, dark rosewood/hongmu furniture, round moon gate/doorway, lattice window patterns (binglie), incense burner, qin (guqin) instrument, tea pet figurines on tea tray

If unsure or mixed (style_confidence < 0.5), return {"style_confidence": 0, "concept_style": "UNSURE"}.

FOR ALL STYLES — verify distinguishing elements are visible before classifying:
- Scandinavian: clean white walls, light wood floors, functional minimal furniture, hygge candles
- Mid-Century Modern: tapered splayed legs, organic swooping curves, molded plywood, starburst clocks
- Industrial Loft: exposed brick wall, visible ductwork, concrete ceiling, steel beams
- Biophilic: living green wall, large potted plants as room dividers, natural stone surfaces

dominant_colors: exactly 3 hex codes for 60% dominant, 30% secondary, 10% accent.
key_items: 5 specific furniture/decor item names with material and function.
Return ONLY the JSON. NO markdown fences, NO extra text.`

const PRODUCT_PROMPT = `You are a precise furniture product identifier for Korean home shopping. Analyze this interior image and identify furniture/decor items. Return a JSON array of objects.

RULES:
- Identify exactly 3-5 specific furniture/decor items clearly visible.
- Each item MUST have a search_keyword that is SPECIFIC and SHOPPABLE on Korean platforms (쿠팡, 오늘의집, IKEA Korea).

STRUCTURE FOR search_keyword (required format):
  [Material] + [Form/Shape] + [Color/Finish] + [Function/Type]
  
  GOOD examples:
  - "내추럴 원목 라탄 등받이 다이닝 체어"
  - "미드센추리 모던 아크릴 모듈 2단 협탁"
  - "북유럽 장스탠드 플로어 조명 크림"
  - "핸드터프트 워셔블 사계절 러그"
  - "화이트 세라믹 미니멀 플로어 화병"
  
  BAD examples (too vague — DO NOT use):
  - "의자" (chair)
  - "테이블" (table)
  - "조명" (lighting)
  - "러그" (rug)
  - "화분" (plant pot)

category must be one of: table, chair, lighting, textile, decor, storage, bed, shelf, rug, plant, art, kitchen, mirror
product_name: English product name with material/style adjectives
product_name_kr: Korean product name — must match the search_keyword style

Return ONLY valid JSON array. NO markdown fences, NO extra text, NO explanation.`

function parseGeminiTagResponse(text: string): GeminiTagResult {
  const cleaned = text.trim().replace(/```json\s*/g, "").replace(/```\s*/g, "")
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error(`No JSON object found in response:\n${text.slice(0, 200)}`)
  try {
    const parsed = JSON.parse(jsonMatch[0]) as GeminiTagResult
    if (parsed.style_confidence === undefined) parsed.style_confidence = 0.7
    if (parsed.concept_style === "UNSURE") parsed.style_confidence = 0
    return parsed
  } catch {
    throw new Error(`Failed to parse Gemini tag response:\n${text.slice(0, 200)}`)
  }
}

function parseProductResponse(text: string): GeminiProductResult[] {
  const cleaned = text.trim().replace(/```json\s*/g, "").replace(/```\s*/g, "")
  const arrMatch = cleaned.match(/\[[\s\S]*\]/)
  if (!arrMatch) return MOCK_PRODUCTS
  try {
    const parsed = JSON.parse(arrMatch[0]) as GeminiProductResult[]
    return parsed.filter((p) => p.search_keyword && p.product_name && p.category)
  } catch {
    return MOCK_PRODUCTS
  }
}

function normalizeStyleKey(style: string): string {
  return style
    .toLowerCase()
    .replace(/[\s-]+/g, "_")
    .replace(/[^a-z0-9_]/g, "")
}

export function validateStyleConsistency(styleHint: string, geminiStyle: string): boolean {
  if (!geminiStyle || geminiStyle === "UNSURE") return false
  const hintKey = normalizeStyleKey(styleHint)
  const geminiKey = normalizeStyleKey(geminiStyle)
  if (hintKey === geminiKey) return true
  const confusionMap: Record<string, string[]> = {
    korean_hanok: ["wabi_sabi", "chinese_zen_minimal"],
    japanese_wabi_sabi: ["korean_hanok", "chinese_zen_minimal"],
    chinese_zen_minimal: ["korean_hanok", "wabi_sabi"],
    bali_tropical: ["brazilian_tropical", "hawaiian_coastal"],
    scandinavian: ["mid_century_modern", "california_minimal"],
    parisian: ["english_cottage", "spanish_colonial"],
    american_vintage: ["mid_century_modern", "industrial_loft"],
  }
  const risky = confusionMap[hintKey] || []
  if (risky.includes(geminiKey)) {
    console.warn(`  [style-warn] "${styleHint}" → Gemini returned "${geminiStyle}" (possible confusion)`)
    return false
  }
  return true
}

export async function analyzeImage(imageUrl: string, styleHint?: string): Promise<GeminiTagResult> {
  if (!GEMINI_API_KEY) {
    console.warn("[gemini] No API key. Using mock tags.")
    const mockKey = styleHint || ""
    const result = MOCK_TAGS[mockKey] || MOCK_TAGS[normalizeStyleKey(mockKey)] || DEFAULT_MOCK
    return { ...result, style_confidence: result.style_confidence ?? 0.7 }
  }
  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ role: "user", parts: [{ text: ANALYSIS_PROMPT }, { fileData: { mimeType: "image/jpeg", fileUri: imageUrl } }] }],
    })
    const text = response.text
    if (!text) { console.warn("[gemini] Empty response."); return { ...DEFAULT_MOCK, style_confidence: 0 } }
    const result = parseGeminiTagResponse(text)
    if (!VALID_STYLES.includes(result.concept_style as ValidStyle) && result.concept_style !== "UNSURE") {
      console.warn(`  [style-reject] "${result.concept_style}" is not a valid style. Flagging as unsure.`)
      return { ...result, concept_style: "UNSURE", style_confidence: 0 }
    }
    if (result.style_confidence < 0.5 || result.concept_style === "UNSURE") {
      return { ...result, style_confidence: 0, concept_style: "UNSURE" }
    }
    return result
  } catch (err) {
    const msg = (err as Error).message
    console.warn(`[gemini] API call failed (${msg.slice(0, 80)}...). Using mock.`)
    const mockKey = styleHint || ""
    return { ...(MOCK_TAGS[mockKey] || DEFAULT_MOCK), style_confidence: 0.4 }
  }
}

export async function extractProducts(imageUrl: string): Promise<GeminiProductResult[]> {
  if (!GEMINI_API_KEY) {
    console.warn("[gemini] No API key. Using mock products.")
    return MOCK_PRODUCTS
  }
  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY })
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ role: "user", parts: [{ text: PRODUCT_PROMPT }, { fileData: { mimeType: "image/jpeg", fileUri: imageUrl } }] }],
    })
    const text = response.text
    if (!text) return MOCK_PRODUCTS
    const products = parseProductResponse(text)
    return products.length > 0 ? products : MOCK_PRODUCTS
  } catch {
    return MOCK_PRODUCTS
  }
}
