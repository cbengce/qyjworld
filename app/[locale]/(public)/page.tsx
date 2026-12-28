import { DiscoveryLinks } from "@/components/content/discovery-links";
import { PegasusPortrait } from "@/components/pegasus-portrait";
import Image from "next/image";
import type { Metadata } from "next";
import { Locale } from "@/lib/constants";
import { localizedPath } from "@/lib/i18n/routing";
import { breadcrumbSchema, createPageMetadata } from "@/lib/seo";
import { formatPromotionDateRange, getHomepagePromotions, promotionStatusLabel } from "@/lib/promotions";
import { AscendCommunityCard } from "@/components/community/ascend-community-card";
import { PromotionCardImage } from "@/components/promotions/promotion-card-image";
import { ButtonLink } from "@/components/ui";
import { StructuredData } from "@/components/structured-data";
import { getPrimaryStore } from "@/lib/stores";
import { effectiveStoreHoursForDate, formatEffectiveStoreHours, storeAddressLines, storeDirectionsUrl, storeMapEmbedUrl } from "@/lib/store-types";
import { getMenuItems } from "@/lib/menu";
import { getPublicGallery } from "@/lib/gallery";
import { newestVideoFirst } from "@/lib/gallery-model";

// The gallery is owner-managed; render live so new publications appear immediately.
export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return createPageMetadata({
    locale: params.locale,
    title: params.locale === "zh" ? "青云间 | 新加坡气泡茶与团体订购" : "Premium Sparkling Tea Singapore | Qing Yun Jian",
    description: params.locale === "zh" ? "探索青云间现行茶饮菜单，计划到 MacPherson Mall 门店，并申请办公室或活动团体订茶。" : "Explore QING YUN JIAN sparkling tea, visit MacPherson Mall and plan office or event group orders in Singapore.",
    keywords: ["premium sparkling tea Singapore", "Oriental tea Singapore", "Qing Yun Jian", "MacPherson Mall tea"]
  });
}

const storyCards = [
  {
    index: "01",
    title: "Born in Singapore",
    text: "A modern tea ritual created for warm afternoons, meaningful conversations and everyday moments of ascent."
  },
  {
    index: "02",
    title: "Born to Ascend",
    text: "An uplifting brand language expressed through cleaner finishes, lighter textures and a calm sense of occasion."
  },
  {
    index: "03",
    title: "Sparkling Tea Reimagined",
    text: "Oriental tea notes meet fine bubbles and fruit clarity, creating a finish that feels refined rather than overly sweet."
  }
];

const teaCategories = [
  {
    title: "Sparkling Tea",
    text: "Fine bubbles, Oriental tea and bright fruit clarity."
  },
  {
    title: "Fruit Tea",
    text: "Fresh fruit character layered over carefully selected tea."
  },
  {
    title: "Fresh Milk Tea",
    text: "Tea-forward, smooth and composed without excessive sweetness."
  }
];

const benefits = ["Daily Member Drink (24–30% OFF)", "Points", "Referral Rewards"];

export default async function HomePage({ params }: { params: { locale: Locale } }) {
  const zh = params.locale === "zh";
  const singaporeToday = new Intl.DateTimeFormat("sv-SE", {timeZone: "Asia/Singapore",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const isNewYearSeason = singaporeToday >= "2026-12-26" && singaporeToday <= "2027-01-10";
  const [homepagePromotions, store, featuredDrinks, gallery] = await Promise.all([getHomepagePromotions(), getPrimaryStore(), getMenuItems({ featuredOnly: true }), getPublicGallery().catch(error => { console.error("Homepage gallery unavailable", error); return []; })]);
  const latestVideos = gallery.filter(entry => entry.media === "video" && !entry.archived).sort(newestVideoFirst).slice(0, 3);
  const addressLines = store ? storeAddressLines(store) : [];
  const effectiveHours = store ? effectiveStoreHoursForDate(store) : null;
  const hoursDisplay = effectiveHours ? formatEffectiveStoreHours(effectiveHours) : "";

  return (
    <main className="qyj-playful-home bg-[#f8f5ed]">
      <StructuredData data={breadcrumbSchema(params.locale, [{ name: "Home" }])} />
      {isNewYearSeason ? (
        <section className="relative overflow-hidden bg-[#e4f4ef] px-5 py-12 text-forest md:px-8 md:py-20" aria-label={zh ? "青云间 2027 新年" : "QINGYUNJIAN New Year 2027"}>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,#fff5d9,transparent_48%),radial-gradient(ellipse_at_10%_90%,#d0ece5,transparent_55%),linear-gradient(120deg,#f9f5e9,#e1f2eb)]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="text-center lg:text-left">
              <div className="mx-auto mb-6 w-24 overflow-hidden rounded-2xl bg-black shadow-lg lg:mx-0">
                <Image src="/assets/qing-yun-jian-logo-official.png" width={360} height={360} sizes="96px" alt="QINGYUNJIAN official gold Pegasus logo" className="h-auto w-full object-contain" priority />
              </div>
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#896628]">Sparkling Tea Reimagined</p>
              <p className="mt-5 text-lg font-semibold tracking-wider text-[#896628]">{zh ? "新年快乐 · 2027" : "Happy New Year · 2027"}</p>
              <h1 className="mt-3 font-serif text-5xl font-bold leading-[1.04] text-forest sm:text-6xl md:text-7xl">{zh ? "2027，闪耀启程！" : "Sparkle Up Your 2027!"}</h1>
              <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-forest/75 lg:mx-0">{zh ? "新的旅程，从一杯青云间气泡茶开始。与朋友、家人和同事一起，欢庆新年。" : "A fresh year, a new journey. Celebrate with sparkling tea, shared with friends, family and colleagues."}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                <ButtonLink href={store?.ordering_url || localizedPath(params.locale, "/menu")} className="rounded-full bg-forest px-7 py-3 font-bold text-white">{store?.ordering_url ? (zh ? "在线下单 · 门店自取" : "Order for pickup") : (zh ? "查看茶饮菜单" : "View tea menu")} →</ButtonLink>
                <ButtonLink href={`${localizedPath(params.locale, "/group-orders")}#choose-drinks`} className="rounded-full border border-forest/30 bg-white/80 px-7 py-3 font-bold text-forest">{zh ? "申请团购报价" : "Request a group quotation"} →</ButtonLink>
                <ButtonLink href={localizedPath(params.locale, "/menu")} className="rounded-full border border-forest/30 px-7 py-3 font-bold text-forest">{zh ? "查看菜单" : "View Menu"}</ButtonLink>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-[#c8ab68]/50 bg-white/70 p-3 shadow-[0_20px_65px_rgba(31,87,71,.16)]">
              <Image src="/assets/hero-pegasus-family-eleven-v1.webp" width={1672} height={941} sizes="(min-width:1024px) 620px, 90vw" alt={zh ? "青云间十一只飞马在云间欢聚" : "The eleven QingyunJian Pegasus characters gathering among clouds"} className="h-auto w-full rounded-[1.4rem]" priority />
              <p className="py-4 text-center text-xs font-bold uppercase tracking-[.22em] text-[#896628]">Born to Ascend</p>
            </div>
          </div>
        </section>
      ) : (
      <section className="relative overflow-hidden bg-[#fff8ec] text-forest" aria-label={params.locale === "zh" ? "探索你的茶饮性格" : "Discover your tea personality"}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,#d7eee5_0%,transparent_55%),radial-gradient(ellipse_at_10%_80%,#ffe0cd_0%,transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-12 pt-8 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:py-16">
          <div className="text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest/65">Sparkling Tea Reimagined</p>
            <h1 className="mt-4 font-sans text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{params.locale === "zh" ? "找到属于你的茶饮性格。" : "Find your tea personality."}</h1>
            <p className="mt-5 text-lg leading-7 text-forest/75">{params.locale === "zh" ? "十一只 Pegasus，总有一只像你。" : "Eleven Pegasus. One that feels like you."}</p>
            <div className="mt-7 hidden lg:block">
              <ButtonLink className="rounded-full bg-forest px-8 text-white shadow-lg hover:-translate-y-1 hover:bg-ink" href={localizedPath(params.locale, "/ascend")}>{params.locale === "zh" ? "发现我的 Pegasus" : "Discover My Pegasus"} <span aria-hidden="true" className="ml-3">→</span></ButtonLink>
              <p className="mt-3 text-sm text-forest/65">{params.locale === "zh" ? "五道问题 · 你的专属茶饮分享卡" : "5 questions · Your personalised tea card"}</p>
              <ButtonLink className="mt-5 rounded-full border border-forest/30 px-8 hover:bg-white" href={localizedPath(params.locale, "/menu")}>{params.locale === "zh" ? "探索菜单" : "Explore the Menu"} →</ButtonLink>
            </div>
          </div>
          <div className="qyj-pegasus-float relative overflow-hidden rounded-[2rem] shadow-[0_18px_60px_rgba(67,115,88,0.12)]">
            <Image src="/assets/hero-pegasus-family-eleven-v1.webp" width={1672} height={941} priority sizes="(min-width: 1024px) 720px, 100vw" alt={params.locale === "zh" ? "青云间十一只彩色 Pegasus 小飞马，在花朵、气泡与云朵间相聚" : "The eleven colourful QingyunJian Pegasus characters together among clouds, flowers and sparkling bubbles"} className="h-auto w-full" />
          </div>
          <div className="flex flex-col items-center text-center lg:hidden">
            <ButtonLink className="w-full max-w-sm rounded-full bg-forest px-8 text-white shadow-lg hover:-translate-y-1 hover:bg-ink" href={localizedPath(params.locale, "/ascend")}>{params.locale === "zh" ? "发现我的 Pegasus" : "Discover My Pegasus"} <span aria-hidden="true" className="ml-3">→</span></ButtonLink>
            <p className="mt-3 text-sm text-forest/65">{params.locale === "zh" ? "五道问题 · 你的专属茶饮分享卡" : "5 questions · Your personalised tea card"}</p>
            <ButtonLink className="mt-5 rounded-full border border-forest/30 px-8 hover:bg-white" href={localizedPath(params.locale, "/menu")}>{params.locale === "zh" ? "探索菜单" : "Explore the Menu"} →</ButtonLink>
          </div>
        </div>
      </section>
      )}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="flex flex-col justify-between gap-6 qyj-together bg-[#e6edde] p-7 md:flex-row md:items-center md:p-10">
          <PegasusPortrait name="Cloudlift" className="h-36 w-36 shrink-0" /><div><p className="text-xs font-bold uppercase tracking-[.2em] text-forest/65">{params.locale === "zh" ? "青云间 · 团体订购" : "Tea, together"}</p><h2 className="mt-3 font-serif text-3xl text-forest md:text-4xl">{params.locale === "zh" ? "好茶，一起分享。" : "Bring a little tea to the whole team."}</h2><p className="mt-3 max-w-xl text-forest/70">{params.locale === "zh" ? "办公室茶歇、朋友聚会与活动。选择茶饮和杯数，提交您的团单需求。" : "Office tea breaks, gatherings and events. Choose your drinks and send us your group order request."}</p></div>
          <ButtonLink href={`${localizedPath(params.locale, "/group-orders")}#choose-drinks`}>{zh ? "申请团购报价 →" : "Request a group quotation →"}</ButtonLink>
        </div>
      </section>


      {<section id="latest-videos" className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-4xl font-semibold text-forest md:text-5xl">{zh ? "最新视频" : "Latest Videos"}</h2>
          <ButtonLink href={localizedPath(params.locale, "/gallery") + "?media=video"} className="rounded-full border border-forest/20 bg-white px-6 text-forest">{zh ? "观看全部视频" : "Watch All Videos"} →</ButtonLink>
        </div>
        {latestVideos.length > 0 && <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestVideos.map(entry => (
            <article key={entry.slug} className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-[0_12px_35px_rgba(18,60,47,0.07)]">
              <video controls playsInline preload="none" poster={entry.thumbnail || undefined} src={entry.asset} className="aspect-[4/5] w-full bg-[#152a24] object-contain" aria-label={entry.title[params.locale]} />
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-forest">{entry.title[params.locale]}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-forest/70">{entry.caption[params.locale]}</p>
                <ButtonLink href={localizedPath(params.locale, "/gallery/" + entry.slug)} className="mt-3 rounded-full border border-forest/20 px-5 text-forest">{zh ? "视频详情" : "Video details"} →</ButtonLink>
              </div>
            </article>
          ))}
        </div>}
      </section>}

      <section className="bg-[#f8f5ed] px-5 py-24 md:px-8 md:py-32">
        <div className="qyj-fade-up mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{zh ? "精选茶饮" : "Featured Collection"}</p>
              <h2 className="mt-5 max-w-4xl font-serif text-5xl font-semibold leading-[0.98] text-forest md:text-7xl">
                {zh ? "精选气泡茶，开启明亮茶时刻。" : "Signature sparkling tea, composed for lift."}
              </h2>
            </div>
            <ButtonLink
              className="w-fit rounded-full border border-forest/20 bg-white px-7 text-forest shadow-[0_18px_45px_rgba(10,24,20,0.07)] hover:-translate-y-0.5"
              href={localizedPath(params.locale, "/menu")}
            >
              {zh ? "探索菜单" : "Explore Menu"}
            </ButtonLink>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {featuredDrinks.map((drink) => (
              <article key={drink.id} className="qyj-fade-up qyj-drink-card group overflow-hidden shadow-[0_18px_45px_rgba(10,24,20,0.07)] transition duration-300 hover:-translate-y-1">
                <div className="px-6 pt-6"><PegasusPortrait name={drink.name_en} className="mx-auto h-56 w-full max-w-[260px]" /></div>
                <div className="p-7 md:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="font-serif text-3xl font-semibold text-forest">{drink.name_zh}</p>
                      <h3 className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-gold">{drink.name_en}</h3>
                    </div>
                    <span className="mt-1 h-px min-w-12 flex-1 bg-forest/10" />
                  </div>
                  <p className="mt-5 leading-7 text-forest/60">{zh ? drink.description_zh || drink.description_en : drink.description_en}</p>
                  <ButtonLink
                    className="mt-7 rounded-full border border-forest/20 px-6 text-forest hover:-translate-y-0.5 hover:border-forest"
                    href={localizedPath(params.locale, "/menu")}
                  >
                    {zh ? "查看菜单" : "View Menu"}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="story" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{params.locale === "zh" ? "我们的故事" : "OUR STORY"}</p>
              <h2 className="mt-5 font-serif text-5xl font-semibold leading-[0.98] text-forest md:text-7xl">
                {zh ? "让日常茶饮，更有自己的格调。" : "A Lighter Kind of Luxury."}
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-forest/60 md:justify-self-end">
              {zh ? "受东方茶文化启发，源自新加坡，青云间以更明亮、现代的方式表达茶。" : "Inspired by Oriental tea culture and crafted in Singapore, Qing Yun Jian brings tea into a brighter, more contemporary expression."}
            </p>
          </div>

          <ButtonLink href={localizedPath(params.locale, "/about")} className="mt-8">{params.locale === "zh" ? "阅读我们的故事" : "Explore Our Story"} →</ButtonLink>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {storyCards.map((card, index) => (
              <article key={card.title} className="qyj-story-card bg-[#fbfaf6] p-7 md:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{card.index}</p>
                <PegasusPortrait name={["Drift", "Monsoon", "Cloudlift"][index]} className="float-right h-28 w-32" /><p className="mt-6 font-serif text-4xl font-semibold leading-tight text-forest">{zh ? ["源自新加坡", "向上而生", "重新想象气泡茶"][index] : card.title}</p>
                <p className="mt-6 text-base leading-7 text-forest/60">{zh ? ["为日常相聚与分享，带来现代的茶饮表达。", "飞马与云间意象，表达志向与向上升腾。", "从现行菜单探索茶饮与气泡的搭配。"][index] : card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e9f0ec] px-5 py-24 md:px-8 md:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_18%_22%,rgba(200,148,66,0.14),transparent_24rem),radial-gradient(circle_at_84%_70%,rgba(18,60,47,0.10),transparent_22rem),linear-gradient(90deg,rgba(18,60,47,0.035)_1px,transparent_1px),linear-gradient(rgba(18,60,47,0.025)_1px,transparent_1px)] [background-size:auto,auto,44px_44px,44px_44px]" />
        <div className="pointer-events-none absolute -right-20 top-16 h-64 w-64 rounded-full border border-forest/10" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full border border-gold/20" />
        <div className="qyj-fade-up relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{zh ? "茶饮系列" : "Tea Categories"}</p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-[0.98] text-forest sm:text-5xl md:text-7xl">
              {zh ? "三种表达，一段茶饮旅程。" : "THREE EXPRESSIONS. ONE JOURNEY."}
            </h2>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {teaCategories.map((category, index) => (
              <article
                key={category.title}
                className="qyj-fade-up qyj-story-card relative overflow-hidden border border-forest/10 bg-[#fbfaf6]/90 p-7 transition duration-300 hover:-translate-y-1 md:p-9"
              >
                <PegasusPortrait name={["Luna Tide", "Clearsky", "Evenfall"][index]} className="float-right ml-3 h-32 w-28" />
                <p className="font-serif text-4xl font-semibold leading-tight text-forest">{zh ? ["气泡茶", "水果茶", "鲜奶茶"][index] : category.title}</p>
                <p className="mt-6 text-base leading-7 text-forest/60">{zh ? ["茶与气泡的组合，按具体介绍选一杯。", "从列出的水果风味与茶饮搭配探索。", "查看茶与奶的搭配，并确认需要的细节。"][index] : category.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {homepagePromotions.length > 0 ? (
        <section className="overflow-hidden bg-white px-5 py-24 md:px-8 md:py-32">
          <div className="qyj-fade-up mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{zh ? "活动资讯" : "WHAT’S ON"}</p>
                <h2 className="mt-5 max-w-4xl font-serif text-5xl font-semibold leading-[0.98] text-forest md:text-7xl">
                  {zh ? "新意，正在升起。" : "Something New Is Rising."}
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:justify-self-end">
                <ButtonLink
                  className="rounded-full border border-forest/20 bg-white px-7 text-forest shadow-[0_18px_45px_rgba(10,24,20,0.07)] hover:-translate-y-0.5"
                  href={localizedPath(params.locale, "/promotions")}
                >
                  {zh ? "查看所有活动" : "View All Promotions"}
                </ButtonLink>
                <ButtonLink
                  className="rounded-full bg-forest px-7 text-white shadow-[0_18px_45px_rgba(10,24,20,0.10)] hover:-translate-y-0.5 hover:bg-ink"
                  href={localizedPath(params.locale, "/ascend/leaderboard")}
                >
                  {zh ? "查看社群榜单" : "View Community Leaderboard"}
                </ButtonLink>
              </div>
            </div>

            <div className="mt-14 grid gap-6">
              {homepagePromotions.map((promotion) => {
                const coverImage = promotion.cover_image_url || promotion.image_url;
                const homepageCopy = promotion.subtitle && promotion.description ? `${promotion.subtitle} ${promotion.description}` : promotion.subtitle || promotion.description;
                const ctaHref = promotion.cta_url || localizedPath(params.locale, `/promotions/${promotion.slug}`);
                const ctaLabel = promotion.cta_label || "View Promotion";

                return (
                <article
                  key={promotion.id}
                  className="qyj-fade-up grid overflow-hidden bg-[#f8f5ed] shadow-[0_28px_75px_rgba(10,24,20,0.08)] lg:grid-cols-[minmax(0,45%)_minmax(0,55%)] lg:items-center"
                >
                  {coverImage ? (
                    <div className="lg:flex lg:justify-center">
                      <PromotionCardImage alt={`${promotion.title} campaign artwork`} mode={promotion.image_display_mode ?? "auto"} src={coverImage} variant="homepage" />
                    </div>
                  ) : null}
                  <div className="p-7 md:p-10 lg:flex lg:h-full lg:flex-col lg:justify-center lg:p-12">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-gold/35 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold">
                        {promotionStatusLabel(promotion)}
                      </span>
                      <span className="text-sm font-semibold text-forest/55">
                        {formatPromotionDateRange(promotion.start_date, promotion.end_date)}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-4xl font-semibold leading-tight text-forest">{promotion.title}</h3>
                    {homepageCopy ? (
                      <p className="mt-5 max-h-24 max-w-2xl overflow-hidden text-lg leading-8 text-forest/65 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3]">
                        {homepageCopy}
                      </p>
                    ) : null}
                    <ButtonLink
                      className="mt-7 rounded-full border border-forest/20 px-6 text-forest hover:-translate-y-0.5 hover:border-forest"
                      href={ctaHref}
                    >
                      {ctaLabel}
                    </ButtonLink>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <AscendCommunityCard locale={params.locale} />

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-center">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{zh ? "会员" : "Membership"}</p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl font-semibold leading-[0.98] text-forest md:text-7xl">
              {zh ? "把会员礼遇，带进日常茶时刻。" : "Membership That Rewards Every Visit."}
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-8 text-forest/60">
              {zh ? "加入青云间，了解每日指定饮品礼遇、积分及推荐奖励，具体条件请查看会员资料。" : "Join Qing Yun Jian for daily member drink privileges, points, and referral rewards across the soft launch period."}
            </p>
          </div>

          <div className="min-w-0 bg-forest p-6 text-white shadow-[0_35px_110px_rgba(18,60,47,0.22)] md:p-10">
            <div className="grid gap-px bg-white/12 md:grid-cols-[1.25fr_0.75fr]">
              <div className="bg-forest p-6 md:p-8 md:pr-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">{zh ? "会员" : "Membership"}</p>
                <p className="mt-5 whitespace-nowrap font-serif text-6xl font-semibold md:text-[4.3rem]">S$39.90</p>
              </div>
              <div className="bg-forest p-6 md:p-8 md:justify-self-end md:pl-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">{zh ? "有效期" : "Validity"}</p>
                <p className="mt-5 font-serif text-6xl font-semibold md:text-7xl">60</p>
                <p className="mt-2 text-lg font-semibold text-white/70">{zh ? "天" : "Days"}</p>
              </div>
            </div>

            <div className="mt-7 grid gap-1">
              {benefits.map((benefit, index) => (
                <div key={benefit} className="flex items-center justify-between gap-5 border-b border-white/12 py-4 text-base font-semibold md:text-lg">
                  <span>{zh ? ["每日指定会员饮品（优惠条件见会员资料）", "积分", "推荐奖励"][index] : benefit}</span>
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-gold">{zh ? "包含" : "Included"}</span>
                </div>
              ))}
            </div>

            <ButtonLink className="mt-9 w-full rounded-full bg-gold text-ink hover:-translate-y-0.5 hover:bg-[#d4a559]" href={localizedPath(params.locale, "/register")}>
              {zh ? "加入会员" : "Join Now"}
            </ButtonLink>
          </div>
        </div>
      </section>

      {store && <section className="bg-white px-5 py-24 md:px-8 md:py-32">
        <div className="qyj-fade-up mx-auto grid max-w-7xl gap-12 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:items-stretch">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{zh ? "到店指南" : "VISIT US"}</p>
            <h2 className="mt-5 font-serif text-[2.4rem] font-semibold leading-[0.98] text-forest md:text-[3.6rem]">
              {zh ? "欢迎到青云间" : "Visit Qing Yun Jian"}
              <br />
              {zh ? "门店：" : "at "}{store.name}
            </h2>
          </div>

          <div className="grid min-w-0 gap-8 overflow-hidden bg-[#f8f5ed] p-7 md:p-12">
            <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(10rem,0.72fr)]">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{zh ? "地址" : "Address"}</p>
                <p className="mt-4 font-serif text-4xl font-semibold leading-[1.22] text-forest md:text-[2.5rem]">
                  {addressLines.map((line, index) => <span className={index ? "block md:text-[2.125rem]" : "block"} key={line}>{line}</span>)}
                </p>
              </div>
              {hoursDisplay && <div className="min-w-0 text-sm font-semibold leading-7 text-forest/65 lg:justify-self-end lg:text-right">
                <p className="text-xs uppercase tracking-[0.18em] text-gold">{zh ? "营业时间" : "Opening Hours"}</p>
                <p className="mt-4">{zh ? "今日" : "Today"}: {hoursDisplay}</p>
              </div>}
            </div>
            <div className="relative aspect-[16/10] min-h-[18rem] w-full min-w-0 overflow-hidden">
              <iframe
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={storeMapEmbedUrl(store)}
                title={`Google Map showing Qing Yun Jian at ${store.name}`}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink className="rounded-full bg-forest px-8 text-white hover:-translate-y-0.5 hover:bg-ink" href={storeDirectionsUrl(store)}>
                {zh ? "规划到店" : "Plan Your Visit"}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>}
    <DiscoveryLinks locale={params.locale} />
    </main>
  );
}

