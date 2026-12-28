import Link from "next/link";
import { DiscoveryLinks } from "@/components/content/discovery-links";
import type { Metadata } from "next";
import { BRAND, Locale } from "@/lib/constants";
import { getMenuItems } from "@/lib/menu";
import type { MenuItem } from "@/lib/menu-types";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";
import { MenuCatalogue } from "@/components/menu/menu-catalogue";
import { getPrimaryStore } from "@/lib/stores";
import { StructuredData } from "@/components/structured-data";

function menuSchema(locale: Locale, items: MenuItem[]) {
  const sections = new Map<string, MenuItem[]>();

  for (const item of items) {
    const category = item.menu_categories?.name_en || "Qing Yun Jian Collection";
    sections.set(category, [...(sections.get(category) || []), item]);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${BRAND.domain}/${locale}/menu#menu`,
    name: "QING YUN JIAN Menu",
    url: `${BRAND.domain}/${locale}/menu`,
    hasMenuSection: Array.from(sections, ([category, sectionItems]) => ({
      "@type": "MenuSection",
      name: category,
      hasMenuItem: sectionItems.map((item) => {
        return {
          "@type": "MenuItem",
          "@id": `${BRAND.domain}/${locale}/menu#${item.id}`,
          url: `${BRAND.domain}/${locale}/menu/${encodeURIComponent(item.id)}`,
          name: locale === "zh" ? item.name_zh || item.name_en : item.name_en,
          alternateName: locale === "zh" ? item.name_en : item.name_zh,
          description: locale === "zh" ? item.description_zh || item.description_en : item.description_en,
          image: item.image_url
            ? item.image_url.startsWith("http") ? item.image_url : `${BRAND.domain}${item.image_url}`
            : undefined
        };
      })
    }))
  };
}

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return createPageMetadata({
    locale: params.locale,
    path: "/menu",
    title: params.locale === "zh" ? "青云间新加坡茶饮菜单" : "Sparkling Tea Menu Singapore | QING YUN JIAN",
    description: params.locale === "zh" ? "查看青云间现行茶饮介绍、价格与售卖状态，探索自己的一杯或办公室团体订购。" : "Explore the current QING YUN JIAN tea menu, drink descriptions, pricing and availability in Singapore. Plan your own cup or an office group order.",
    keywords: ["sparkling tea menu Singapore", "fruit tea Singapore", "milk tea Singapore", "Qing Yun Jian menu"]
  });
}

export default async function MenuPage({ params }: { params: { locale: Locale } }) {
  const [items, store] = await Promise.all([getMenuItems(), getPrimaryStore()]);
  return (
    <>
      <StructuredData data={[
        breadcrumbSchema(params.locale, [{ name: "Home" }, { name: "Menu", path: "/menu" }]),
        menuSchema(params.locale, items)
      ]} />
      {store?.ordering_url && (
        <div className="bg-[#f8f5ed] px-5 py-4 text-center">
          <a
            className="focus-ring inline-flex min-h-11 items-center rounded-full bg-forest px-6 py-2 text-sm font-bold text-white"
            href={store.ordering_url}
          >
            {params.locale === "zh" ? "在线下单 · 门店自取" : "Order online for pickup"}
          </a>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-x-4 bg-[#f8f5ed] px-5 py-3 text-center">
        <Link href={`/${params.locale}/group-orders#choose-drinks`} className="focus-ring inline-flex min-h-11 items-center rounded-full px-4 font-bold text-forest underline">
          {params.locale === "zh" ? "办公室及活动团购报价" : "Request an office or event tea quotation"}
        </Link>
        <Link href={`/${params.locale}/group-orders#pickup-bundles`} className="focus-ring inline-flex min-h-11 items-center rounded-full px-4 font-bold text-forest underline">
          {params.locale === "zh" ? "鲜果沙冰与月汐 · 5 或 10 杯自取组合" : "Fruit smoothies and Luna Tide · 5- or 10-cup pickup bundles"}
        </Link>
      </div>
      <MenuCatalogue items={items} locale={params.locale} />
      <DiscoveryLinks locale={params.locale} />
    </>
  );
}
