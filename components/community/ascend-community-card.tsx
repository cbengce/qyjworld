import Image from "next/image";
import { ASCEND_COMMUNITY, getAscendCommunityInviteUrl } from "@/lib/community";

export function AscendCommunityCard({ compact = false, locale = "en" }: { compact?: boolean; locale?: string }) {
  const inviteUrl = getAscendCommunityInviteUrl();
  const zh = locale === "zh";
  const lines = zh ? ["活动资讯", "新茶饮", "会员礼遇", "相聚时刻"] : ASCEND_COMMUNITY.supportingLines;
  const joinLabel = zh ? "免费加入 WhatsApp 社群" : "Join the WhatsApp community for free";

  return (
    <section className={compact ? "bg-white px-5 py-16 md:px-8 md:py-20" : "bg-[#f8f5ed] px-5 py-20 md:px-8 md:py-28"}>
      <div
        className={
          compact
            ? "mx-auto grid min-w-0 max-w-5xl gap-8 overflow-hidden bg-[#f8f5ed] p-6 shadow-[0_22px_60px_rgba(10,24,20,0.07)] md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.55fr)] md:items-center md:p-9"
            : "qyj-fade-up mx-auto grid min-w-0 max-w-7xl gap-10 overflow-hidden bg-white p-7 shadow-[0_28px_75px_rgba(10,24,20,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(20rem,0.62fr)] md:items-center md:p-12"
        }
      >
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{zh ? "青云间社群" : "Community"}</p>
          <h2 className={`${compact ? "mt-4 text-4xl md:text-5xl" : "mt-5 text-5xl md:text-7xl"} break-words font-serif font-semibold leading-[0.98] text-forest`}>
            {zh ? (compact ? "保持联系" : "加入青云间社群") : compact ? ASCEND_COMMUNITY.compactHeading : ASCEND_COMMUNITY.heading}
          </h2>
          {compact ? (
            <p className="mt-5 max-w-2xl text-base leading-7 text-forest/65">{zh ? "加入社群，了解新茶饮、会员礼遇与活动资讯。" : ASCEND_COMMUNITY.compactText}</p>
          ) : (
            <div className="mt-7 grid gap-3 text-lg font-semibold text-forest/70 sm:grid-cols-2">
              {lines.map((line) => (
                <p key={line} className="border-t border-forest/10 pt-3">
                  {line}
                </p>
              ))}
            </div>
          )}
          <div className="mt-7 border-l-2 border-gold bg-[#f8f5ed] px-4 py-4 text-forest">
            <h3 className="text-lg font-bold">
              {zh ? "免费加入社群，领取月汐鼠标垫" : "Join for free and claim a Luna Tide mousepad"}
            </h3>
            <Image
              alt={zh ? "月汐收藏鼠标垫实物照片" : "Photo of the Luna Tide collectible mousepad"}
              className="mt-3 h-auto w-full max-w-xl rounded-lg"
              height={676}
              sizes="(min-width: 768px) 50vw, 85vw"
              src="/assets/community/luna-tide-mousepad.jpeg"
              width={1200}
            />
            <p className="mt-3 text-base leading-7 text-forest/80">
              {zh
                ? "加入青云间 Ascend Members WhatsApp 社群后，到 MacPherson Mall #01-23 门店向店员出示已加入的画面，即可免费领取。每人一份，送完即止。"
                : "Join the Ascend Members WhatsApp community for free. To claim your mousepad, visit us at MacPherson Mall, #01-23, and show our team that you’ve joined. One per person, while stocks last."}
            </p>
          </div>
          <p className="mt-7 text-sm font-semibold text-forest/55">{zh ? "扫描二维码或点击按钮加入。" : ASCEND_COMMUNITY.note}</p>
          {inviteUrl ? (
            <a
              className="focus-ring mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-7 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-ink"
              href={inviteUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {joinLabel}
            </a>
          ) : (
            <div className="mt-7 grid gap-2">
              <button
                className="inline-flex min-h-12 w-fit cursor-not-allowed items-center justify-center rounded-full bg-forest/35 px-7 text-sm font-bold text-white"
                disabled
                type="button"
              >
                {joinLabel}
              </button>
              <p className="break-words text-xs font-semibold text-forest/50">{zh ? "请扫描二维码加入社群。" : "Scan the QR code to join the community."}</p>
            </div>
          )}
        </div>

        <div className="min-w-0 justify-self-center">
          <div className="bg-white p-4 shadow-[0_18px_55px_rgba(10,24,20,0.10)]">
            <Image
              alt={ASCEND_COMMUNITY.qrAlt}
              className="h-auto w-[min(78vw,20rem)] object-contain md:w-[min(32vw,26rem)]"
              height={526}
              sizes="(min-width: 768px) min(32vw, 416px), min(78vw, 320px)"
              src={ASCEND_COMMUNITY.qrImagePath}
              title="Scan to join the QING YUN JIAN Ascend Community on WhatsApp"
              unoptimized
              width={526}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
