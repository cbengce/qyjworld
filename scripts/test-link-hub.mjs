import assert from "node:assert/strict";
import { DEFAULT_GRAB_LINK, grabLink, httpsLink, linkChannel, taggedInternalPath } from "../lib/link-hub.ts";

assert.equal(linkChannel({ utm_source: "TikTok" }), "tiktok");
assert.equal(linkChannel({ source: "instagram" }), "instagram");
assert.equal(linkChannel({ utm_source: "invalid", source: "tiktok" }), null);
assert.equal(linkChannel({ utm_source: ["tiktok", "facebook"] }), null);
assert.equal(linkChannel({ source: "https://bad.example" }), null);
assert.equal(grabLink("tiktok", { tiktok: "https://r.grab.com/o/test" }), "https://r.grab.com/o/test");
assert.equal(grabLink("facebook", { tiktok: "https://r.grab.com/o/test" }), DEFAULT_GRAB_LINK);
assert.equal(grabLink("tiktok", { tiktok: "https://r.grab.com.evil.example/o/test" }), DEFAULT_GRAB_LINK);
assert.equal(grabLink(null, {}, "https://food.grab.com/sg/test"), "https://food.grab.com/sg/test");
assert.equal(httpsLink("javascript:alert(1)"), null);
assert.equal(httpsLink("https://r.grab.com@evil.example/test", ["r.grab.com"]), null);
assert.equal(httpsLink("https://r.grab.com:8443/o/test", ["r.grab.com"]), null);
assert.equal(taggedInternalPath("/en/group-orders", "tiktok"), "/en/group-orders?utm_source=tiktok");
assert.equal(taggedInternalPath("/en", null), "/en");
console.log("Link hub routing tests passed.");
