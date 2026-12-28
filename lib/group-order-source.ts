const socialSources = ["instagram", "tiktok", "xiaohongshu", "facebook", "youtube"] as const;
export const groupOrderSources = ["unknown", "google", "chatgpt", "gemini", "perplexity", ...socialSources, "hotel", "gym", "tefuda", "friend", "other"] as const;
export type GroupOrderSource = typeof groupOrderSources[number];
export const groupOrderSourceLabels: Record<GroupOrderSource, [string, string]> = {
  unknown: ["Not specified", "未注明"], google: ["Google search", "Google 搜索"],
  chatgpt: ["ChatGPT", "ChatGPT"], gemini: ["Gemini", "Gemini"], perplexity: ["Perplexity", "Perplexity"],
  instagram: ["Instagram", "Instagram"], tiktok: ["TikTok", "TikTok"], xiaohongshu: ["Xiaohongshu", "小红书"],
  facebook: ["Facebook", "Facebook"], youtube: ["YouTube", "YouTube"],
  hotel: ["Hotel", "酒店"], gym: ["Gym", "健身房"], tefuda: ["TEFUDA", "TEFUDA"],
  friend: ["Friend / colleague", "朋友／同事"], other: ["Other", "其他"]
};

const aliases: Partial<Record<string, GroupOrderSource>> = {
  "chatgpt.com": "chatgpt", "chat.openai.com": "chatgpt",
  "gemini.google.com": "gemini", "perplexity.ai": "perplexity"
};
const referrers: Partial<Record<string, GroupOrderSource>> = {
  ...aliases, "instagram.com": "instagram", "tiktok.com": "tiktok",
  "xiaohongshu.com": "xiaohongshu", "xhslink.com": "xiaohongshu",
  "facebook.com": "facebook", "youtube.com": "youtube", "youtu.be": "youtube"
};
const storageKey = "qyj-group-order-attribution";
export const shortVideoIdPattern = /^[a-z0-9][a-z0-9_-]{0,63}$/;
export const groupOrderPaymentReferencePattern = /^[A-Za-z0-9][A-Za-z0-9_./-]{0,63}$/;
type Attribution = { source: GroupOrderSource; videoId?: string };

function knownSource(value: string): GroupOrderSource {
  return groupOrderSources.find(source => source === value) ?? "unknown";
}

export function sourceFromSearch(search: string): GroupOrderSource {
  const value = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase() || "";
  return Object.prototype.hasOwnProperty.call(aliases, value) ? aliases[value]! : knownSource(value);
}

export function isShortVideoSource(source: GroupOrderSource): boolean {
  return socialSources.some(platform => platform === source);
}

export function groupOrderAttribution(search: string, referrer: string): Attribution {
  const params = new URLSearchParams(search);
  let source = sourceFromSearch(search);
  if (source === "unknown" && referrer) {
    try {
      const host = new URL(referrer).hostname;
      source = Object.entries(referrers).find(([domain]) => host === domain || host.endsWith(`.${domain}`))?.[1] ?? "unknown";
    } catch { /* A malformed referrer has no attributable source. */ }
  }
  const videoId = params.get("utm_content") || "";
  return isShortVideoSource(source) && shortVideoIdPattern.test(videoId) ? { source, videoId } : { source };
}

export function rememberGroupOrderAttribution(): Attribution {
  const current = groupOrderAttribution(window.location.search, document.referrer);
  try {
    if (current.source !== "unknown") {
      const tagged = sourceFromSearch(window.location.search) !== "unknown";
      const stored = JSON.parse(window.sessionStorage.getItem(storageKey) || "null");
      if (tagged || !stored) {
        window.sessionStorage.setItem(storageKey, JSON.stringify(current));
        return current;
      }
    }
    const saved = JSON.parse(window.sessionStorage.getItem(storageKey) || "null");
    const source = knownSource(saved?.source);
    if (source !== "unknown") {
      const videoId = saved?.videoId;
      return isShortVideoSource(source) && typeof videoId === "string" && shortVideoIdPattern.test(videoId)
        ? { source, videoId } : { source };
    }
  } catch { /* Direct attribution still works when storage is unavailable. */ }
  return current;
}

export function summariseGroupSources(records: { source?: GroupOrderSource; status: string }[]) {
  return groupOrderSources.map(source => {
    const orders = records.filter(order => (order.source || "unknown") === source);
    return { source, requests: orders.length, confirmed: orders.filter(order => order.status === "confirmed").length, fulfilled: orders.filter(order => order.status === "fulfilled").length };
  }).filter(row => row.requests > 0);
}
