export function trackAffiliateClick(productName: string, store: string, url: string) {
  if (typeof window !== "undefined") {
    try {
      const event = {
        type: "affiliate_click",
        product: productName,
        store,
        url,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
      }
      console.log("[Affiliate Tracking]", event)
      if (typeof window.gtag !== "undefined") {
        window.gtag("event", "affiliate_click", {
          product_name: productName,
          store,
          url,
        })
      }
    } catch {
      console.warn("Tracking unavailable")
    }
  }
}

export function openAffiliateLink(
  productName: string,
  store: string,
  url: string,
) {
  trackAffiliateClick(productName, store, url)
  window.open(url, "_blank", "noopener,noreferrer")
}
