import type { Metadata } from "next";
import Image from "next/image";
import { BRAND } from "@/lib/constants";
import { getPrimaryStore } from "@/lib/stores";
import { getAscendCommunityInviteUrl } from "@/lib/community";
import { DEFAULT_FOODPANDA_LINK, DEFAULT_PICKUP_LINK, grabLink, httpsLink, linkChannel, taggedInternalPath, type LinkSearch } from "@/lib/link-hub";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order & connect",
  description: "Order Qing Yun Jian tea for self-pickup or delivery, join the WhatsApp community and visit our store.",
  alternates: { canonical: "/links", languages: {} },
  robots: { index: false, follow: true },
  openGraph: {
    title: `${BRAND.nameZh} · ${BRAND.line}`,
    description: "Order tea, join our community and visit us.",
    url: "/links",
    images: ["/assets/qing-yun-jian-logo-official.png"]
  }
};

type HubLink = { label: string; detail: string; href: string; kind: string; primary?: boolean; colour: string; symbol: string };

export default async function LinksPage({ searchParams }: { searchParams: LinkSearch }) {
  const channel = linkChannel(searchParams);
  const store = await getPrimaryStore();
  const pickup = httpsLink(store?.ordering_url) || DEFAULT_PICKUP_LINK;
  const grab = grabLink(channel, {
    tiktok: process.env.GRAB_SMART_LINK_TIKTOK,
    instagram: process.env.GRAB_SMART_LINK_INSTAGRAM,
    facebook: process.env.GRAB_SMART_LINK_FACEBOOK,
    xiaohongshu: process.env.GRAB_SMART_LINK_XIAOHONGSHU,
    whatsapp: process.env.GRAB_SMART_LINK_WHATSAPP,
    google_maps: process.env.GRAB_SMART_LINK_GOOGLE_MAPS
  }, process.env.GRAB_SMART_LINK_DEFAULT);
  const foodpanda = httpsLink(process.env.FOODPANDA_ORDER_URL, ["www.foodpanda.sg", "foodpanda.sg"]) || DEFAULT_FOODPANDA_LINK;
  const community = httpsLink(getAscendCommunityInviteUrl(), ["chat.whatsapp.com"]);
  const internal = (path: string) => taggedInternalPath(path, channel);
  const links: HubLink[] = [
    { label: "Order for Self-Pickup", detail: "Collect your tea in-store", href: pickup, kind: "pickup", primary: true, colour: "bg-white/15 text-white", symbol: "↗" },
    { label: "Order on GrabFood", detail: "Delivery via Grab", href: grab, kind: "grabfood", colour: "bg-[#e4f4e5] text-[#146d38]", symbol: "G" },
    { label: "Order on Foodpanda", detail: "Delivery via foodpanda", href: foodpanda, kind: "foodpanda", colour: "bg-[#fce5ee] text-[#b21d63]", symbol: "p" },
    { label: "Official Website", detail: "Explore our teas and story", href: internal("/en"), kind: "website", colour: "bg-[#e7f2ed] text-[#285c4c]", symbol: "↗" },
    { label: "Join WhatsApp Community", detail: community ? "Join the Ascend Community" : "Community invitation & QR code", href: community || internal("/en/membership"), kind: "community", colour: "bg-[#e4f4e5] text-[#146d38]", symbol: "W" },
    { label: "Corporate & Group Orders", detail: "Offices, events and gatherings", href: internal("/en/group-orders"), kind: "group", colour: "bg-[#f5ecda] text-[#755621]", symbol: "+" },
    { label: "Visit Our Store", detail: store?.name || "Location & opening hours", href: internal("/en/contact"), kind: "visit", colour: "bg-[#e7f2ed] text-[#285c4c]", symbol: "↗" }
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#d5eee6_0%,_#f5f9f4_44%,_#fffbf2_100%)] px-4 pb-8 pt-8 text-[#153c32] sm:pt-12">
      <div className="mx-auto max-w-[460px]">
        <header className="mb-7 text-center">
          <Image src="/assets/qing-yun-jian-logo-official.png" alt="QINGYUNJIAN official Pegasus logo" width={112} height={112} priority sizes="112px" className="mx-auto rounded-2xl object-contain shadow-lg" />
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-wide">{BRAND.nameZh}</h1>
          <p className="mt-1 text-sm font-bold tracking-[0.18em]">QINGYUNJIAN</p>
          <p className="mt-3 text-base text-[#356255]">{BRAND.line}</p>
        </header>
        <nav aria-label="Order and connect" className="grid gap-3">
          {links.map(link => (
            <a key={link.kind} href={link.href} data-hub-link={link.kind} className={`focus-ring group flex min-h-[66px] items-center gap-3 rounded-2xl border px-4 py-3 transition hover:-translate-y-0.5 hover:shadow-md ${link.primary ? "border-[#185744] bg-[#185744] text-white shadow-md" : "border-[#dce9e2] bg-white text-[#153c32] shadow-sm"}`}>
              <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl font-bold ${link.colour}`}>{link.symbol}</span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-[15px] font-bold leading-5">{link.label}</span>
                <span className={`mt-0.5 block text-xs leading-4 ${link.primary ? "text-white/85" : "text-[#56756a]"}`}>{link.detail}</span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-xl opacity-60 transition group-hover:translate-x-1">›</span>
            </a>
          ))}
        </nav>
        <footer className="mt-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#87652a]">{BRAND.tagline}</p>
          <p className="mt-3 text-xs text-[#56756a]"><a className="focus-ring underline underline-offset-4" href={internal("/en/privacy")}>Privacy Policy</a></p>
        </footer>
      </div>
    </main>
  );
}
