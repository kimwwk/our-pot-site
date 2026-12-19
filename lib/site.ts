import type { Metadata } from "next"

// The site's public address. Canonical and Open Graph URLs, the sitemap and
// robots.txt all build on it, so moving to a new domain is a one-line change.
export const SITE_URL = "https://our-pot-site.kivov-digital.workers.dev"

export const SITE_NAME = "Our Pot"

export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.ourpot.app"

// Play Console reports store visits and installs by utm_source and utm_campaign,
// so each Play button on the site gets its own campaign.
export function playStoreLink(campaign: "nav" | "hero" | "footer") {
  return `${PLAY_STORE_URL}&utm_source=ourpot-site&utm_campaign=${campaign}`
}

// A page's openGraph replaces the layout's instead of merging with it, so each
// page spreads these shared fields and adds its own url.
export const sharedOpenGraph = {
  type: "website",
  siteName: SITE_NAME,
  images: [
    {
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Our Pot: a shared expense tracker for the two of you",
    },
  ],
} satisfies Metadata["openGraph"]
