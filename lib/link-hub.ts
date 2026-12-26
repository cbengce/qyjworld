// Only these explicit campaign labels may select a merchant smart link.
export const linkChannels = ["tiktok", "instagram", "facebook", "xiaohongshu", "whatsapp", "google_maps"] as const;
export type LinkChannel = typeof linkChannels[number];
export type LinkSearch = { utm_source?: string | string[]; source?: string | string[] };

export function linkChannel(search: LinkSearch): LinkChannel | null {
  const value = search.utm_source ?? search.source;
  if (typeof value !== "string") return null;
  return linkChannels.find(channel => channel === value.trim().toLowerCase()) ?? null;
}

export function httpsLink(value: string | null | undefined, hosts?: readonly string[]): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    if (hosts && !hosts.includes(url.hostname)) return null;
    return value.trim();
  } catch {
    return null;
  }
}

export const DEFAULT_GRAB_LINK = "https://r.grab.com/o/mGaBa3go";
export const DEFAULT_FOODPANDA_LINK = "https://www.foodpanda.sg/restaurant/tjwf/qing-yun-jian-macpherson-mall-tjwf";
export const DEFAULT_PICKUP_LINK = "https://order.qyjworld.com";

// Exact platform-specific URLs supplied by the merchant. An explicit, valid
// environment override can replace an individual link without a code change.
export const DEFAULT_CHANNEL_GRAB_LINKS: Partial<Record<LinkChannel, string>> = {
  whatsapp: "https://r.grab.com/o/sI1qE2Li",
  google_maps: "https://r.grab.com/o/whkYlaLg"
};

const grabHosts = ["r.grab.com", "food.grab.com"] as const;

export function grabLink(channel: LinkChannel | null, specific: Partial<Record<LinkChannel, string | undefined>>, fallback?: string) {
  return httpsLink(channel ? specific[channel] : undefined, grabHosts)
    || httpsLink(channel ? DEFAULT_CHANNEL_GRAB_LINKS[channel] : undefined, grabHosts)
    || httpsLink(fallback, grabHosts)
    || DEFAULT_GRAB_LINK;
}

export function taggedInternalPath(path: string, channel: LinkChannel | null) {
  return channel ? `${path}?utm_source=${channel}` : path;
}
