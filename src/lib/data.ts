import { generateAffiliateLinks } from "./affiliate"
import type { AffiliateLinks, Store } from "./affiliate"

export type { Store, AffiliateLinks }

export interface Product {
  id: string
  name: string
  nameKr: string
  price: string
  store: Store
  image: string
  affiliateUrl: string
  affiliateLinks?: AffiliateLinks
}

export interface Pin {
  id: string
  x: number
  y: number
  product: Product
}

export interface ReferenceImage {
  id: string
  url: string
  alt: string
  pins: Pin[]
}

export interface Concept {
  id: string
  slug: string
  name: string
  nameKr: string
  continent: string
  country: string
  description: string
  longDescription: string
  colorPalette: {
    primary: string
    secondary: string
    accent: string
    primaryLabel: string
    secondaryLabel: string
    accentLabel: string
  }
  image: string
  references: ReferenceImage[]
}

function p(
  id: string,
  name: string,
  nameKr: string,
  price: string,
  store: Store,
  image: string,
  keyword: string,
): Product {
  const affiliateUrl = generateAffiliateLinks(keyword)[store]
  return { id, name, nameKr, price, store, image, affiliateUrl, affiliateLinks: generateAffiliateLinks(keyword) }
}

function pin(id: string, x: number, y: number, product: Product): Pin {
  return { id, x, y, product }
}

function ref(id: string, url: string, alt: string, pins: Pin[]): ReferenceImage {
  return { id, url, alt, pins }
}

const U = "https://images.unsplash.com"

export const concepts: Concept[] = [
  {
    id: "1",
    slug: "bali-tropical-resort",
    name: "Bali Tropical Resort",
    nameKr: "발리 트로피컬",
    continent: "Asia",
    country: "Indonesia",
    description: "Bali's tropical interiors blend natural materials, lush greenery, and warm earthy tones for serene indoor-outdoor living.",
    longDescription: "Balinese interior design draws from the island's rich cultural heritage and tropical environment. Key elements include teak wood furniture, hand-carved decor, rattan accents, lush indoor plants, and open-air layouts. The color palette centers on warm earth tones complemented by vibrant tropical greens.",
    colorPalette: { primary: "#D4A574", secondary: "#8B6914", accent: "#2D5A27", primaryLabel: "Sand Beige (60%)", secondaryLabel: "Teak Wood (30%)", accentLabel: "Tropical Green (10%)" },
    image: `${U}/photo-1721222203415-69033eaf3bd1?w=800&q=80`,
    references: [
      ref("b1", `${U}/photo-1760067537956-a206c6181f56?w=1200&q=80`, "Outdoor lounge with sofas", [
        pin("bp1", 30, 45, p("bp1", "Rattan Armchair", "라탄 암체어", "₩289,000", "IKEA", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "rattan armchair")),
        pin("bp2", 65, 30, p("bp2", "Bamboo Pendant Light", "대나무 펜던트 조명", "₩45,000", "쿠팡", `${U}/photo-1513506003901-1e6a229e2d15?w=400&q=80`, "bamboo pendant light")),
      ]),
      ref("b2", `${U}/photo-1737531049186-a20c1f203f50?w=1200&q=80`, "Balinese bedroom with canopy bed", [
        pin("bp3", 50, 55, p("bp3", "Teak Wood Bed Frame", "티크 침대 프레임", "₩1,200,000", "오늘의집", `${U}/photo-1505693416388-ac5ce068fe85?w=400&q=80`, "teak wood bed frame")),
      ]),
      ref("b3", `${U}/photo-1721989516956-a9b06801038f?w=1200&q=80`, "Balinese kitchen with wooden table", []),
      ref("b4", `${U}/photo-1580214751863-7ce4346f5e53?w=1200&q=80`, "Balinese bedroom with natural linen", []),
    ],
  },
  {
    id: "2",
    slug: "scandinavian-hygge",
    name: "Scandinavian Hygge",
    nameKr: "스칸디나비안 휘게",
    continent: "Europe",
    country: "Sweden",
    description: "Nordic design emphasizes minimalism, functionality, and cozy hygge with light wood tones and soft textiles.",
    longDescription: "Nordic interior design prioritizes functionality without sacrificing beauty. Clean lines, light-colored woods, cozy textiles, and a neutral palette create bright, airy spaces. The concept of 'hygge' — coziness and well-being — is central to Nordic design.",
    colorPalette: { primary: "#F5F0EB", secondary: "#C4B5A0", accent: "#4A7C7C", primaryLabel: "Warm White (60%)", secondaryLabel: "Light Wood (30%)", accentLabel: "Sage Green (10%)" },
    image: `${U}/photo-1631679706909-1844bbd07221?w=800&q=80`,
    references: [
      ref("n1", `${U}/photo-1724582586413-6b69e1c94a17?w=1200&q=80`, "Scandinavian minimalist bedroom", [
        pin("np1", 40, 50, p("np1", "Nordic Floor Lamp", "북유럽 플로어 램프", "₩159,000", "IKEA", `${U}/photo-1507473885765-e6ed057ab6fe?w=400&q=80`, "nordic floor lamp")),
        pin("np2", 70, 35, p("np2", "Sheepskin Throw", "시어스킨 블랭킷", "₩85,000", "ZARA Home", `${U}/photo-1555041469-a586c61ea9bc?w=400&q=80`, "sheepskin throw")),
      ]),
      ref("n2", `${U}/photo-1554995207-c18c203602cb?w=1200&q=80`, "Bright Nordic living room", []),
      ref("n3", `${U}/photo-1616137303871-05ce745f9cdb?w=1200&q=80`, "Scandinavian wall decor", []),
      ref("n4", `${U}/photo-1618311332215-2ead26bc35c1?w=1200&q=80`, "Nordic kitchen with white cabinets", []),
    ],
  },
  {
    id: "3",
    slug: "moroccan-boho",
    name: "Moroccan Boho",
    nameKr: "모로칸 보헤미안",
    continent: "Africa",
    country: "Morocco",
    description: "Moroccan interiors blend rich colors, intricate geometric patterns, and ornate craftsmanship with bohemian flair.",
    longDescription: "Moroccan design features vibrant tilework (zellij), carved plaster, colorful textiles, and ornate metal lanterns. The boho influence adds layered textures, eclectic patterns, and a free-spirited aesthetic. Warm terracotta, deep blues, and gold create a sumptuous palette.",
    colorPalette: { primary: "#C8674B", secondary: "#2B4C6F", accent: "#D4A017", primaryLabel: "Terracotta (60%)", secondaryLabel: "Deep Blue (30%)", accentLabel: "Gold (10%)" },
    image: `${U}/photo-1539020140153-e479b8c22e70?w=800&q=80`,
    references: [
      ref("m1", `${U}/flagged/photo-1595520356953-41f628be588c?w=1200&q=80`, "Moroccan living room with textiles", [
        pin("mp1", 55, 40, p("mp1", "Moroccan Lantern", "모로칸 랜턴", "₩67,000", "쿠팡", `${U}/photo-1513506003901-1e6a229e2d15?w=400&q=80`, "moroccan lantern")),
        pin("mp2", 25, 60, p("mp2", "Berber Cushion", "베르베르 쿠션", "₩42,000", "H&M Home", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "berber cushion")),
      ]),
      ref("m2", `${U}/photo-1706794440336-0eafae67d549?w=1200&q=80`, "Moroccan staircase with tile work", []),
      ref("m3", `${U}/photo-1762537628452-1ba35ae454e4?w=1200&q=80`, "Moroccan geometric mosaic tiles", []),
      ref("m4", `${U}/photo-1590250998460-ebbc33182ce7?w=1200&q=80`, "Moroccan metal lamp detail", []),
    ],
  },
  {
    id: "4",
    slug: "parisian-elegance",
    name: "Parisian Elegance",
    nameKr: "파리지앵 엘레강스",
    continent: "Europe",
    country: "France",
    description: "Parisian chic combines timeless elegance with effortless sophistication — Haussmannian moldings, antiques, and curated art.",
    longDescription: "Parisian interior style is about effortless elegance. High ceilings with ornate moldings, herringbone parquet floors, antique mirrors, and a mix of vintage and modern furniture. The palette is neutral with pops of black, gold, and muted pastels.",
    colorPalette: { primary: "#F2ECE4", secondary: "#8B7D6B", accent: "#1A1A1A", primaryLabel: "Cream (60%)", secondaryLabel: "Warm Taupe (30%)", accentLabel: "Parisian Black (10%)" },
    image: `${U}/photo-1716139368053-40ed3648fb69?w=800&q=80`,
    references: [
      ref("p1", `${U}/photo-1687877954051-3c24d2c60c7d?w=1200&q=80`, "Parisian living room with fireplace", [
        pin("pp1", 45, 35, p("pp1", "Gilded Wall Mirror", "금박 벽거울", "₩350,000", "오늘의집", `${U}/photo-1615873968403-89e068629265?w=400&q=80`, "gilded wall mirror")),
      ]),
      ref("p2", `${U}/photo-1725711362462-a0333461e1df?w=1200&q=80`, "Elegant Parisian entryway", []),
      ref("p3", `${U}/photo-1505409628601-edc9af17fda6?w=1200&q=80`, "Parisian dining room", []),
      ref("p4", `${U}/photo-1560449752-3fd4bdbe7df0?w=1200&q=80`, "French interior with bookshelf", []),
    ],
  },
  {
    id: "5",
    slug: "japanese-wabi-sabi",
    name: "Japanese Wabi-Sabi",
    nameKr: "일본 와비사비",
    continent: "Asia",
    country: "Japan",
    description: "Wabi-sabi finds beauty in imperfection — handcrafted ceramics, natural linen, weathered wood, and a muted earthy palette.",
    longDescription: "Wabi-sabi is a Japanese philosophy centered on accepting imperfection and transience. Natural materials like clay, wood, and linen; handcrafted objects with visible irregularities; a muted, earthy color palette; and an uncluttered, mindful approach to space.",
    colorPalette: { primary: "#D4C9B8", secondary: "#9B8B7A", accent: "#5C6B52", primaryLabel: "Natural Linen (60%)", secondaryLabel: "Weathered Wood (30%)", accentLabel: "Clay Green (10%)" },
    image: `${U}/photo-1700709678022-8e0c4767434e?w=800&q=80`,
    references: [
      ref("w1", `${U}/photo-1683735669803-2cf67a3edda5?w=1200&q=80`, "Wabi-sabi dining room", [
        pin("wp1", 35, 50, p("wp1", "Handcrafted Clay Vase", "수제 도자기 화병", "₩55,000", "쿠팡", `${U}/photo-1586023492125-27b2c04d4c6a?w=400&q=80`, "handcrafted clay vase")),
        pin("wp2", 70, 60, p("wp2", "Linen Throw Blanket", "린넨 담요", "₩98,000", "ZARA Home", `${U}/photo-1555041469-a586c61ea9bc?w=400&q=80`, "linen throw blanket")),
      ]),
      ref("w2", `${U}/photo-1683735779537-80cc2d52ce29?w=1200&q=80`, "Wabi-sabi living room", []),
      ref("w3", `${U}/photo-1764445274404-f2e14fd3f20c?w=1200&q=80`, "Japanese room with shoji screens", []),
      ref("w4", `${U}/photo-1767356326848-026d55abd24f?w=1200&q=80`, "Japanese tea room with tatami", []),
    ],
  },
  {
    id: "6",
    slug: "american-vintage",
    name: "American Vintage",
    nameKr: "아메리칸 빈티지",
    continent: "Americas",
    country: "United States",
    description: "American vintage style celebrates mid-20th century charm with retro furniture, bold colors, and nostalgic accents.",
    longDescription: "American vintage interior draws from 1950s-70s design with iconic pieces like Eames chairs, Formica tables, retro appliances, and bold geometric patterns. Mix of warm wood tones, pastel colors, and chrome accents create a playful yet sophisticated nostalgic atmosphere.",
    colorPalette: { primary: "#E8D5B7", secondary: "#CC704B", accent: "#4A90D9", primaryLabel: "Warm Cream (60%)", secondaryLabel: "Retro Orange (30%)", accentLabel: "Mint Blue (10%)" },
    image: `${U}/photo-1554995207-c18c203602cb?w=800&q=80`,
    references: [
      ref("av1", `${U}/photo-1586105251261-72a756497a11?w=1200&q=80`, "Vintage American living room", [
        pin("avp1", 40, 45, p("avp1", "Eames Style Chair", "에임스 체어", "₩450,000", "오늘의집", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "eames lounge chair")),
      ]),
      ref("av2", `${U}/photo-1567016432779-094069958ea5?w=1200&q=80`, "Retro American diner kitchen", []),
      ref("av3", `${U}/photo-1600210492486-724fe5c67fb0?w=1200&q=80`, "Mid-century modern bedroom", []),
    ],
  },
  {
    id: "7",
    slug: "mid-century-modern",
    name: "Mid-Century Modern",
    nameKr: "미드센추리 모던",
    continent: "Americas",
    country: "United States",
    description: "Mid-century modern features clean lines, organic curves, and a seamless blend of form and function from the 1950s-60s.",
    longDescription: "Mid-century modern design emphasizes simplicity, honest use of materials, and integration with nature. Iconic tapered legs, organic shapes, warm wood tones, and bold accent colors define this timeless style that remains one of the most popular interior aesthetics worldwide.",
    colorPalette: { primary: "#F0E6D3", secondary: "#C0854A", accent: "#D4645C", primaryLabel: "Warm Beige (60%)", secondaryLabel: "Teak (30%)", accentLabel: "Coral Red (10%)" },
    image: `${U}/photo-1555041469-a586c61ea9bc?w=800&q=80`,
    references: [
      ref("mc1", `${U}/photo-1721989516956-a9b06801038f?w=1200&q=80`, "Mid-century modern living room", [
        pin("mcp1", 35, 50, p("mcp1", "Tapered Leg Coffee Table", "테이퍼드 다리 커피 테이블", "₩320,000", "IKEA", `${U}/photo-1505693416388-ac5ce068fe85?w=400&q=80`, "tapered leg coffee table")),
      ]),
      ref("mc2", `${U}/photo-1600607687939-ce8a6c25118c?w=1200&q=80`, "Modern mid-century dining room", []),
      ref("mc3", `${U}/photo-1618220179428-22790b461013?w=1200&q=80`, "Mid-century bedroom with wood paneling", []),
    ],
  },
  {
    id: "8",
    slug: "hawaiian-coastal",
    name: "Hawaiian Coastal",
    nameKr: "하와이안 코스탈",
    continent: "Americas",
    country: "United States",
    description: "Hawaiian coastal style brings the relaxed island vibe indoors with light airy colors, natural textures, and ocean-inspired decor.",
    longDescription: "Hawaiian coastal interior design blends tropical elements with beachy comfort. Light breezy fabrics, driftwood accents, coral motifs, and a palette of ocean blues, sandy beiges, and lush greens create a serene vacation-like atmosphere year-round.",
    colorPalette: { primary: "#F5F0E8", secondary: "#7AB8C9", accent: "#D4946A", primaryLabel: "Sandy White (60%)", secondaryLabel: "Ocean Blue (30%)", accentLabel: "Coral (10%)" },
    image: `${U}/photo-1507525428034-b723cf961d3e?w=800&q=80`,
    references: [
      ref("hc1", `${U}/photo-1580587771525-78b9dba3b914?w=1200&q=80`, "Hawaiian coastal living room", [
        pin("hcp1", 45, 40, p("hcp1", "Macrame Wall Hanging", "마크라메 벽걸이", "₩35,000", "네이버쇼핑", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "macrame wall hanging")),
      ]),
      ref("hc2", `${U}/photo-1582719478250-c89cae4dc85b?w=1200&q=80`, "Beach house bedroom", []),
      ref("hc3", `${U}/photo-1586105251261-72a756497a11?w=1200&q=80`, "Tropical coastal patio", []),
    ],
  },
  {
    id: "9",
    slug: "california-minimal",
    name: "California Minimal",
    nameKr: "캘리포니아 미니멀",
    continent: "Americas",
    country: "United States",
    description: "California minimal combines west-coast casual with clean modernist lines, natural light, and indoor-outdoor flow.",
    longDescription: "California minimal style is about effortless, sun-soaked living. Open floor plans, floor-to-ceiling windows, natural materials like linen and light oak, and a neutral palette punctuated by desert plant accents. It's minimalist without being cold — warm, inviting, and relaxed.",
    colorPalette: { primary: "#F7F3EE", secondary: "#D4C5B0", accent: "#8FA88A", primaryLabel: "Warm White (60%)", secondaryLabel: "Sand (30%)", accentLabel: "Sage (10%)" },
    image: `${U}/photo-1618220179428-22790b461013?w=800&q=80`,
    references: [
      ref("cm1", `${U}/photo-1600585154340-be6161a56a0c?w=1200&q=80`, "California minimal living room", [
        pin("cmp1", 50, 45, p("cmp1", "Linen Sectional Sofa", "린넨 소파", "₩1,800,000", "오늘의집", `${U}/photo-1555041469-a586c61ea9bc?w=400&q=80`, "linen sectional sofa")),
      ]),
      ref("cm2", `${U}/photo-1600607687939-ce8a6c25118c?w=1200&q=80`, "Minimal California bedroom", []),
      ref("cm3", `${U}/photo-1600585154526-990dced4db0d?w=1200&q=80`, "California indoor-outdoor patio", []),
    ],
  },
  {
    id: "10",
    slug: "mexican-terracotta",
    name: "Mexican Terracotta",
    nameKr: "멕시칸 테라코타",
    continent: "Americas",
    country: "Mexico",
    description: "Mexican interior design bursts with warm terracotta, vibrant hand-painted tiles, and rich artisan craftsmanship.",
    longDescription: "Mexican style is a celebration of color and craft. Hand-painted Talavera tiles, warm terracotta floors, vibrant textiles, carved wooden furniture, and lush indoor plants create spaces full of life and warmth. Every piece tells a story of Mexican heritage and artisanal tradition.",
    colorPalette: { primary: "#C8674B", secondary: "#F0D5A8", accent: "#2B6B5E", primaryLabel: "Terracotta (60%)", secondaryLabel: "Warm Gold (30%)", accentLabel: "Cactus Green (10%)" },
    image: `${U}/photo-1591401834059-97f3e3a8c8b6?w=800&q=80`,
    references: [
      ref("mt1", `${U}/photo-1586023492125-27b2c04d4c6a?w=1200&q=80`, "Mexican courtyard with tiles", [
        pin("mtp1", 40, 50, p("mtp1", "Talavera Tile Set", "탈라베라 타일 세트", "₩120,000", "네이버쇼핑", `${U}/photo-1513506003901-1e6a229e2d15?w=400&q=80`, "talavera tile")),
      ]),
      ref("mt2", `${U}/photo-1615873968403-89e068629265?w=1200&q=80`, "Mexican kitchen with colorful decor", []),
      ref("mt3", `${U}/photo-1592078615290-033ee584e267?w=1200&q=80`, "Vibrant Mexican bedroom", []),
    ],
  },
  {
    id: "11",
    slug: "greek-aegean-white",
    name: "Greek Aegean White",
    nameKr: "그리크 에게안 화이트",
    continent: "Europe",
    country: "Greece",
    description: "Greek island style features crisp white walls, blue accents, and a sun-drenched minimalist aesthetic reminiscent of the Aegean Sea.",
    longDescription: "Greek Cycladic interior design is defined by whitewashed walls, blue-domed accents, natural linen, and weathered wood. The aesthetic is clean, airy, and deeply connected to the Mediterranean landscape. Simple geometries, arched doorways, and sea views define this timeless coastal style.",
    colorPalette: { primary: "#F8F6F0", secondary: "#4A90D9", accent: "#D4A574", primaryLabel: "Whitewash (60%)", secondaryLabel: "Aegean Blue (30%)", accentLabel: "Warm Stone (10%)" },
    image: `${U}/photo-1533106497176-45ae19e68ba2?w=800&q=80`,
    references: [
      ref("g1", `${U}/photo-1600607687939-ce8a6c25118c?w=1200&q=80`, "Greek whitewashed living room", [
        pin("gp1", 50, 45, p("gp1", "Ceramic Blue Vase", "세라믹 블루 화병", "₩45,000", "IKEA", `${U}/photo-1615873968403-89e068629265?w=400&q=80`, "blue ceramic vase")),
      ]),
      ref("g2", `${U}/photo-1580587771525-78b9dba3b914?w=1200&q=80`, "Aegean sea view bedroom", []),
      ref("g3", `${U}/photo-1507525428034-b723cf961d3e?w=1200&q=80`, "Greek island patio", []),
    ],
  },
  {
    id: "12",
    slug: "tuscan-countryside",
    name: "Tuscan Countryside",
    nameKr: "투스칸 컨트리사이드",
    continent: "Europe",
    country: "Italy",
    description: "Tuscan design embodies rustic Italian warmth with exposed beams, terracotta floors, and farmhouse charm.",
    longDescription: "Tuscan interior design reflects the Italian countryside with warm earthy colors, rustic wooden beams, handmade ceramics, wrought iron accents, and stone walls. The palette features golden yellow, warm terracotta, olive green, and deep wine. It is about la dolce vita — the good life at a slower pace.",
    colorPalette: { primary: "#E8D5B7", secondary: "#A0522D", accent: "#5C7A4A", primaryLabel: "Warm Gold (60%)", secondaryLabel: "Terracotta (30%)", accentLabel: "Olive (10%)" },
    image: `${U}/photo-1600585154340-be6161a56a0c?w=800&q=80`,
    references: [
      ref("t1", `${U}/photo-1586023492125-27b2c04d4c6a?w=1200&q=80`, "Tuscan farmhouse kitchen", [
        pin("tp1", 30, 55, p("tp1", "Wrought Iron Chandelier", "철제 샹들리에", "₩280,000", "IKEA", `${U}/photo-1513506003901-1e6a229e2d15?w=400&q=80`, "wrought iron chandelier")),
      ]),
      ref("t2", `${U}/photo-1618220179428-22790b461013?w=1200&q=80`, "Italian country dining room", []),
      ref("t3", `${U}/photo-1505693416388-ac5ce068fe85?w=1200&q=80`, "Tuscan bedroom with linen", []),
    ],
  },
  {
    id: "13",
    slug: "spanish-colonial",
    name: "Spanish Colonial",
    nameKr: "스페니쉬 콜로니얼",
    continent: "Europe",
    country: "Spain",
    description: "Spanish Colonial style combines Old World elegance with warm stucco walls, wrought iron details, and Moorish influences.",
    longDescription: "Spanish Colonial interiors feature white stucco walls, dark wooden ceiling beams, wrought iron fixtures, colorful Talavera tiles, and arches. The style reflects Spain's Moorish heritage with intricate tilework, carved wood, and courtyard-centric layouts. Warm earth tones with pops of blue and yellow define the palette.",
    colorPalette: { primary: "#F5EDE0", secondary: "#8B6F4A", accent: "#C75B39", primaryLabel: "Stucco White (60%)", secondaryLabel: "Walnut (30%)", accentLabel: "Spanish Red (10%)" },
    image: `${U}/photo-1591401834059-97f3e3a8c8b6?w=800&q=80`,
    references: [
      ref("s1", `${U}/photo-1555169048-ee590a06ab39?w=1200&q=80`, "Spanish colonial courtyard", [
        pin("sp1", 50, 40, p("sp1", "Wrought Iron Mirror", "철제 벽거울", "₩175,000", "네이버쇼핑", `${U}/photo-1615873968403-89e068629265?w=400&q=80`, "wrought iron mirror")),
      ]),
      ref("s2", `${U}/photo-1706794440336-0eafae67d549?w=1200&q=80`, "Spanish tile staircase", []),
      ref("s3", `${U}/photo-1564507004663-b6dfb3c824d5?w=1200&q=80`, "Spanish colonial patio", []),
    ],
  },
  {
    id: "14",
    slug: "english-cottage",
    name: "English Cottage",
    nameKr: "잉글리쉬 코티지",
    continent: "Europe",
    country: "United Kingdom",
    description: "English Cottage style is the epitome of cozy — floral prints, antique wood, roaring fireplaces, and garden-fresh charm.",
    longDescription: "English Cottage interiors are cozy, layered, and full of character. Low ceilings with exposed beams, floral upholstery, antique wooden furniture, porcelain teacups, and overflowing bookshelves create a lived-in, storybook atmosphere. The palette is soft and floral with rose, lavender, sage, and buttermilk.",
    colorPalette: { primary: "#F0E8D8", secondary: "#C4886A", accent: "#7A9B7A", primaryLabel: "Buttermilk (60%)", secondaryLabel: "Rosewood (30%)", accentLabel: "Sage Green (10%)" },
    image: `${U}/photo-1600607687939-ce8a6c25118c?w=800&q=80`,
    references: [
      ref("e1", `${U}/photo-1586105251261-72a756497a11?w=1200&q=80`, "English cottage living room", [
        pin("ep1", 35, 50, p("ep1", "Floral Armchair", "플로럴 암체어", "₩650,000", "H&M Home", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "floral armchair")),
      ]),
      ref("e2", `${U}/photo-1618220179428-22790b461013?w=1200&q=80`, "Cozy cottage bedroom", []),
      ref("e3", `${U}/photo-1505693416388-ac5ce068fe85?w=1200&q=80`, "English garden view kitchen", []),
    ],
  },
  {
    id: "15",
    slug: "korean-hanok-modern",
    name: "Korean Hanok Modern",
    nameKr: "한옥 모던",
    continent: "Asia",
    country: "South Korea",
    description: "Modern Hanok style reinterprets traditional Korean architecture with clean lines, natural materials, and minimalist serenity.",
    longDescription: "Korean Hanok Modern blends traditional Korean architectural elements — curved tile roofs, wooden ondol floors, paper doors (hanji) — with contemporary minimalist design. The result is serene spaces that honor tradition while embracing modern living. Natural materials like wood, stone, and paper create warm, tranquil interiors.",
    colorPalette: { primary: "#F0EBE0", secondary: "#8B7D6B", accent: "#4A5D46", primaryLabel: "Hanji White (60%)", secondaryLabel: "Wood Tone (30%)", accentLabel: "Pine Green (10%)" },
    image: `${U}/photo-1767356326848-026d55abd24f?w=800&q=80`,
    references: [
      ref("k1", `${U}/photo-1764445274404-f2e14fd3f20c?w=1200&q=80`, "Modern hanok living room", [
        pin("kp1", 45, 50, p("kp1", "Traditional Wooden Stool", "전통 목각 의자", "₩120,000", "네이버쇼핑", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "traditional wooden stool korean")),
      ]),
      ref("k2", `${U}/photo-1777499576432-28cb3ff31e70?w=1200&q=80`, "Korean minimalist bedroom", []),
      ref("k3", `${U}/photo-1777041097323-2f2ab6734a82?w=1200&q=80`, "Hanok tea room with wooden table", []),
    ],
  },
  {
    id: "16",
    slug: "chinese-zen-minimal",
    name: "Chinese Zen Minimal",
    nameKr: "중국 선 미니멀",
    continent: "Asia",
    country: "China",
    description: "Chinese Zen minimalism draws from Taoist and Buddhist principles — empty space, natural materials, and profound simplicity.",
    longDescription: "Chinese Zen minimalism emphasizes emptiness (kong), asymmetry, and natural beauty. Dark woods, rice paper, bamboo, and simple ceramics create contemplative spaces. Calligraphy, scholar's rocks, and a single branch in a vase provide focal points. Every element is intentional and meaningful.",
    colorPalette: { primary: "#F5F0E8", secondary: "#3C3C3C", accent: "#8B4513", primaryLabel: "Rice Paper (60%)", secondaryLabel: "Ink Black (30%)", accentLabel: "Mahogany (10%)" },
    image: `${U}/photo-1700709678022-8e0c4767434e?w=800&q=80`,
    references: [
      ref("c1", `${U}/photo-1683735669803-2cf67a3edda5?w=1200&q=80`, "Zen minimalist study room", [
        pin("cp1", 40, 45, p("cp1", "Bamboo Scroll Blinds", "대나무 롤 블라인드", "₩65,000", "IKEA", `${U}/photo-1513506003901-1e6a229e2d15?w=400&q=80`, "bamboo roman blind")),
      ]),
      ref("c2", `${U}/photo-1764445274404-f2e14fd3f20c?w=1200&q=80`, "Minimal Chinese tea space", []),
      ref("c3", `${U}/photo-1683735779537-80cc2d52ce29?w=1200&q=80`, "Zen garden room", []),
    ],
  },
  {
    id: "17",
    slug: "industrial-loft",
    name: "Industrial Loft",
    nameKr: "인더스트리얼 로프트",
    continent: "Europe",
    country: "Global",
    description: "Industrial loft style celebrates raw architecture — exposed brick, steel beams, concrete floors, and open spaces.",
    longDescription: "Industrial design originated from converted factories and warehouses. Key features include exposed brick walls, ductwork, concrete or polished concrete floors, large steel-framed windows, and open-plan layouts. Furniture is utilitarian with metal, reclaimed wood, and leather accents. The aesthetic is raw, honest, and urban.",
    colorPalette: { primary: "#D4D0C8", secondary: "#5C5C5C", accent: "#8B4513", primaryLabel: "Concrete (60%)", secondaryLabel: "Steel (30%)", accentLabel: "Rust (10%)" },
    image: `${U}/photo-1600585154340-be6161a56a0c?w=800&q=80`,
    references: [
      ref("i1", `${U}/photo-1600607687939-ce8a6c25118c?w=1200&q=80`, "Industrial loft living space", [
        pin("ip1", 30, 50, p("ip1", "Metal Floor Lamp", "메탈 플로어 램프", "₩129,000", "IKEA", `${U}/photo-1507473885765-e6ed057ab6fe?w=400&q=80`, "industrial metal floor lamp")),
      ]),
      ref("i2", `${U}/photo-1618220179428-22790b461013?w=1200&q=80`, "Loft bedroom with exposed brick", []),
      ref("i3", `${U}/photo-1586023492125-27b2c04d4c6a?w=1200&q=80`, "Industrial kitchen with steel", []),
    ],
  },
  {
    id: "18",
    slug: "minimalist-brutalism",
    name: "Minimalist Brutalism",
    nameKr: "미니멀리스트 브루탈리즘",
    continent: "Europe",
    country: "Global",
    description: "Brutalist minimalism embraces raw concrete, geometric forms, and uncompromised structural honesty in interior spaces.",
    longDescription: "Brutalist interior design features unfinished concrete, bold geometric forms, and massive scale. The aesthetic is uncompromisingly honest about materials. Monochromatic palettes, dramatic lighting, and sparse furniture create spaces that feel both monumental and contemplative. Less is truly more.",
    colorPalette: { primary: "#B8B8B0", secondary: "#3A3A3A", accent: "#D4A017", primaryLabel: "Raw Concrete (60%)", secondaryLabel: "Charcoal (30%)", accentLabel: "Brass (10%)" },
    image: `${U}/photo-1600585154526-990dced4db0d?w=800&q=80`,
    references: [
      ref("br1", `${U}/photo-1600607687939-ce8a6c25118c?w=1200&q=80`, "Brutalist concrete living room", [
        pin("brp1", 50, 45, p("brp1", "Concrete Side Table", "콘크리트 사이드 테이블", "₩85,000", "오늘의집", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "concrete side table")),
      ]),
      ref("br2", `${U}/photo-1554995207-c18c203602cb?w=1200&q=80`, "Minimal brutalist bedroom", []),
      ref("br3", `${U}/photo-1505693416388-ac5ce068fe85?w=1200&q=80`, "Brutalist dining with concrete walls", []),
    ],
  },
  {
    id: "19",
    slug: "biophilic-eco",
    name: "Eco-Friendly Biophilic",
    nameKr: "바이오필릭 에코",
    continent: "Americas",
    country: "Global",
    description: "Biophilic design connects interiors with nature through living walls, natural light, organic materials, and indoor gardens.",
    longDescription: "Biophilic interior design is rooted in the human-nature connection. Living green walls, abundant natural light, natural ventilation, organic materials like wood and stone, and indoor water features create spaces that improve wellbeing. The palette draws from nature — forest greens, earth browns, sky blues, and sunlight yellows.",
    colorPalette: { primary: "#E8EDE0", secondary: "#5C7A4A", accent: "#8B6F4A", primaryLabel: "Natural Light (60%)", secondaryLabel: "Forest (30%)", accentLabel: "Earthy Brown (10%)" },
    image: `${U}/photo-1600585154340-be6161a56a0c?w=800&q=80`,
    references: [
      ref("ec1", `${U}/photo-1586023492125-27b2c04d4c6a?w=1200&q=80`, "Biophilic living room with green wall", [
        pin("ecp1", 35, 50, p("ecp1", "Indoor Plant Pot Set", "실내 화분 세트", "₩65,000", "오늘의집", `${U}/photo-1513506003901-1e6a229e2d15?w=400&q=80`, "indoor plant pot")),
      ]),
      ref("ec2", `${U}/photo-1618220179428-22790b461013?w=1200&q=80`, "Eco bedroom with natural light", []),
      ref("ec3", `${U}/photo-1615873968403-89e068629265?w=1200&q=80`, "Indoor garden corner", []),
    ],
  },
  {
    id: "20",
    slug: "brazilian-tropical",
    name: "Brazilian Tropical",
    nameKr: "브라질리안 트로피컬",
    continent: "Americas",
    country: "Brazil",
    description: "Brazilian tropical style bursts with vibrant colors, lush vegetation, and a joyful fusion of modern and indigenous design.",
    longDescription: "Brazilian interior design is a vibrant mix of modernism, indigenous craftsmanship, and tropical exuberance. Bright colors, tropical print textiles, handwoven rugs, wooden sculptures, and abundant greenery create lively, welcoming spaces. The palette draws from the country's rich natural landscape — rainforest greens, ocean blues, flower pinks, and golden sunlight.",
    colorPalette: { primary: "#F5E6D0", secondary: "#2D8B6F", accent: "#E86B5E", primaryLabel: "Golden Light (60%)", secondaryLabel: "Rainforest (30%)", accentLabel: "Tropical Pink (10%)" },
    image: `${U}/photo-1507525428034-b723cf961d3e?w=800&q=80`,
    references: [
      ref("brz1", `${U}/photo-1580587771525-78b9dba3b914?w=1200&q=80`, "Brazilian tropical living room", [
        pin("brzp1", 40, 50, p("brzp1", "Handwoven Area Rug", "핸드메이드 러그", "₩350,000", "네이버쇼핑", `${U}/photo-1592078615290-033ee584e267?w=400&q=80`, "brazilian handwoven rug")),
      ]),
      ref("brz2", `${U}/photo-1586023492125-27b2c04d4c6a?w=1200&q=80`, "Tropical bedroom with plants", []),
      ref("brz3", `${U}/photo-1618220179428-22790b461013?w=1200&q=80`, "Brazilian modernist dining room", []),
    ],
  },
]

export const continents = ["Asia", "Europe", "Africa", "Americas", "Oceania"]

export const continentLabels: Record<string, string> = {
  Asia: "아시아",
  Europe: "유럽",
  Africa: "아프리카",
  Americas: "미주",
  Oceania: "오세아니아",
}

export function getConceptBySlug(slug: string): Concept | undefined {
  return concepts.find((c) => c.slug === slug)
}

export function getConceptsByContinent(continent: string): Concept[] {
  return concepts.filter((c) => c.continent === continent)
}
