import { Suspense } from "react";
import { GroupOrderAttribution } from "@/components/group-orders/attribution";
import { notFound } from "next/navigation";
import { BRAND, Locale } from "@/lib/constants";
import { isLocale } from "@/lib/i18n/routing";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getPrimaryStore } from "@/lib/stores";
import { effectiveStoreHoursForDate, storeAddressLines, storeDirectionsUrl } from "@/lib/store-types";
import { StructuredData } from "@/components/structured-data";
import { getCurrentUser, getAdminAuthorizationForUser } from "@/lib/data";
import { getActivePartnerForUser } from "@/lib/partners/access";
import { createClient } from "@/lib/supabase/server";

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const user = await getCurrentUser();
  let account = null;
  if (user) {
    const admin = await getAdminAuthorizationForUser(user.id);
    const partner = admin ? null : await getActivePartnerForUser(createClient(), user.id);
    account = {
      label: admin ? (admin.role === "super_admin" ? "Super Admin" : "Admin") : partner ? "Partner" : user.user_metadata?.account_type === "guest" ? (locale === "zh" ? "访客账号" : "Guest account") : (locale === "zh" ? "已登录" : "Signed in"),
      email: user.email ?? "",
      href: `/${locale}/${admin ? "admin" : partner ? "partner/dashboard" : user.user_metadata?.account_type === "guest" ? "guest" : "member"}`
    };
  }
  const store = await getPrimaryStore();
  const effectiveHours = store ? effectiveStoreHoursForDate(store) : null;
  const effectiveOpeningHours = effectiveHours?.intervals
    .filter((interval) => !interval.isClosed)
    .map((interval) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][effectiveHours.dayOfWeek],
      opens: interval.opensAt?.slice(0, 5),
      closes: interval.closesAt?.slice(0, 5),
      validFrom: effectiveHours.date,
      validThrough: effectiveHours.date
    })) ?? [];
  const storeSchema = store ? {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "FoodEstablishment", "CafeOrCoffeeShop"],
    "@id": `${BRAND.domain}/#location`, name: BRAND.nameEn, url: BRAND.domain,
    logo: `${BRAND.domain}/assets/qing-yun-jian-logo-official.png`,
    brand: { "@id": `${BRAND.domain}/#organization` },
    address: { "@type": "PostalAddress", streetAddress: storeAddressLines(store).slice(0, 2).join(", "), addressLocality: store.city, postalCode: store.postal_code, addressCountry: store.country_code },
    servesCuisine: "Tea", hasMap: storeDirectionsUrl(store),
    hasMenu: `${BRAND.domain}/${locale}/menu`,
    image: `${BRAND.domain}/assets/story/store-welcome-v5.webp`,
    telephone: store.phone || undefined, email: store.public_email || undefined,
    geo: store.latitude !== null && store.longitude !== null ? { "@type": "GeoCoordinates", latitude: store.latitude, longitude: store.longitude } : undefined,
    openingHoursSpecification: effectiveOpeningHours.length ? effectiveOpeningHours : undefined
  } : null;

  return (
    <>
      {storeSchema && <StructuredData data={storeSchema} />}
      <Suspense fallback={null}><GroupOrderAttribution /></Suspense>
      <Header locale={locale} orderingUrl={store?.ordering_url} account={account} />
      <div lang={locale}>{children}</div>
      <Footer locale={locale} store={store} />
    </>
  );
}
