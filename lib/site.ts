export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.ourpot.app"

// Play Console reports store visits and installs by utm_source and utm_campaign,
// so each Play button on the site gets its own campaign.
export function playStoreLink(campaign: "nav" | "hero" | "footer") {
  return `${PLAY_STORE_URL}&utm_source=ourpot-site&utm_campaign=${campaign}`
}
