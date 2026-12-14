export type Store = "IKEA" | "오늘의집" | "쿠팡" | "H&M Home" | "ZARA Home" | "네이버쇼핑"

export interface AffiliateLinks {
  [store: string]: string
}

const STORE_URL_TEMPLATES: Record<Store, (keyword: string) => string> = {
  쿠팡: (keyword) =>
    `https://www.coupang.com/np/search?q=${encodeURIComponent(keyword)}&subid=spacetone`,
  오늘의집: (keyword) =>
    `https://ohou.se/productions/feed?query=${encodeURIComponent(keyword)}`,
  IKEA: (keyword) =>
    `https://www.ikea.com/kr/ko/search/?q=${encodeURIComponent(keyword)}`,
  "H&M Home": (keyword) =>
    `https://www2.hm.com/ko_kr/search/?q=${encodeURIComponent(keyword)}`,
  "ZARA Home": (keyword) =>
    `https://www.zarahome.com/kr/search/?q=${encodeURIComponent(keyword)}`,
  네이버쇼핑: (keyword) =>
    `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(keyword)}`,
}

export function generateAffiliateLinks(keyword: string): AffiliateLinks {
  const links: AffiliateLinks = {}
  for (const [store, builder] of Object.entries(STORE_URL_TEMPLATES)) {
    links[store] = builder(keyword)
  }
  return links
}

export function generateMultiKeywordLinks(keywords: string[]): AffiliateLinks[] {
  return keywords.map(generateAffiliateLinks)
}

export const STORE_COLORS: Record<string, string> = {
  IKEA: "bg-blue-100 text-blue-700",
  "오늘의집": "bg-green-100 text-green-700",
  쿠팡: "bg-red-100 text-red-700",
  "H&M Home": "bg-pink-100 text-pink-700",
  "ZARA Home": "bg-zinc-100 text-zinc-700",
  네이버쇼핑: "bg-yellow-100 text-yellow-700",
}

export const STORE_NAMES_KR: Record<string, string> = {
  IKEA: "IKEA",
  "오늘의집": "오늘의집",
  쿠팡: "쿠팡",
  "H&M Home": "H&M Home",
  "ZARA Home": "ZARA Home",
  네이버쇼핑: "네이버쇼핑",
}
