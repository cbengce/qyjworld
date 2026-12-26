# Social link hub — 2026-12-26

Content ID: /links · version 1 · audit by implementation assistant, 26 Dec 2026.
Owner requested a single TikTok bio destination on the existing website.

- Accuracy/source quality: existing official logo, brand line, primary store and ordering URL, current website navigation, existing WhatsApp community configuration, merchant-provided Grab link and official Foodpanda MacPherson Mall listing (https://www.foodpanda.sg/restaurant/tjwf/qing-yun-jian-macpherson-mall-tjwf).
- No invented history, testimonials, first-hand experience, health, legal or commercial claims; no price, promotion or operating-hours promises.
- Concise English navigation, standard platform names, no duplicate long-form copy or keyword stuffing; canonical /links and noindex/follow.
- Brand: existing official Pegasus artwork, Chinese name and user-requested closed-up English wordmark. No new logo art.
- Practical: self-pickup first; existing store admin source controls the pickup destination; existing contact page controls store details and hours. No schema or other page changes.
- Configuration: GRAB_SMART_LINK_DEFAULT and optional GRAB_SMART_LINK_TIKTOK, GRAB_SMART_LINK_INSTAGRAM, GRAB_SMART_LINK_FACEBOOK, GRAB_SMART_LINK_XIAOHONGSHU; FOODPANDA_ORDER_URL. The current Grab link is the fallback. Use exact merchant-issued links; do not append arbitrary campaign parameters to them. The existing NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL is used when it is a valid WhatsApp invitation; otherwise visitors are directed to the existing membership page and QR.
- Tracking: /links is a first-party public traffic path. Use https://qyjworld.com/links?utm_source=tiktok (or instagram, facebook, xiaohongshu). GA4 link_hub_click includes link_destination and traffic_source; separate Grab/Foodpanda click events are not completed-order attribution. The source-specific Grab URL must be supplied/configured before provider-side attribution can be verified. No arbitrary query strings retained by first-party endpoint.
- Decision: ready for technical validation and owner review. Remediation owner: website maintainer. No claim of successful deployment until verified.
- Environment variables are server configuration, not yet an Admin CMS; extending Admin to configure per-store delivery and social links should be a separately reviewed database/CMS change.
