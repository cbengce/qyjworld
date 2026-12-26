# Link hub channel extension — 26 December 2026

Owner confirmed the merchant's WhatsApp and Google Maps Smart Links separately. The existing mobile link hub now resolves the appropriate URL based on the explicit campaign tag, maintaining a fallback for other sources. No changes to prices, offers, brand assets, store details, hours, database structure or external platform profiles.

- WhatsApp: https://qyjworld.com/links?utm_source=whatsapp → https://r.grab.com/o/sI1qE2Li
- Google Maps: https://qyjworld.com/links?utm_source=google_maps → https://r.grab.com/o/whkYlaLg
- Optional server configuration: GRAB_SMART_LINK_WHATSAPP and GRAB_SMART_LINK_GOOGLE_MAPS; valid HTTPS overrides for the approved Grab hosts take precedence. No arbitrary redirect queries are accepted.
- Existing site traffic recorder recognises these tags and displays both channels separately in Admin traffic. GA4 events record link destinations and traffic source. Provider completed-order tracking depends on Grab's attribution. The group-order request source data model is unchanged.
- Review: no new public content claims; routing tests and deployment check required. The user still needs to place the appropriate links in the external platforms. No changes to WhatsApp messages or Google Business Profile are claimed.
