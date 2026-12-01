# Web notifications research

Yes, web apps can send notifications, but the reliable form needs a service worker, HTTPS, and a user opt-in. Standard Web Push is a server-to-browser channel: the site's server sends an encrypted message to a browser push service, the service worker wakes up, and it shows a notification, even when the tab is closed. Requesting permission must follow a user gesture such as a button tap. On iPhone and iPad, Web Push works only for web apps saved to the Home Screen, from iOS and iPadOS 16.4 onward. The page Notification API (`new Notification()`) works only while the page is open and is limited on mobile. A static Astro site on Cloudflare Workers therefore needs a small backend (a Worker is enough) that holds the VAPID private key and sends the pushes. Without a backend, the only option is an in-page notification while a tab is open. Dates below are as of 2026-11-29.

## 1. Web Push (Push API + service worker)

- **Requirements.** Web Push needs a secure context (HTTPS), a registered service worker, and the user's permission. The client subscribes with `PushManager.subscribe()`, passing `applicationServerKey` (the public VAPID key) so the push service can authenticate the sender. The subscription's endpoint is a URL on the browser vendor's push service, and it must not expose user identity. [W3C Push API, Working Draft 21 Nov 2026](https://www.w3.org/TR/push-api/) · [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API) (last modified 28 May 2025)
- **Permission.** Ask only in response to a user action, such as a "Turn on alerts" button. [web.dev, Push notifications overview](https://web.dev/articles/push-notifications-overview) (page dated 10 Nov 2020, so treat as dated guidance) · [MDN Using the Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API) (last modified 2 Sep 2026)
- **VAPID.** Generate a key pair once. The public key goes to the client; the private key stays on the server, and the server signs each push with it. web.dev says Chrome requires VAPID and Firefox treats it as optional; Apple's documentation for Safari was not retrievable (see open questions). [web.dev](https://web.dev/articles/push-notifications-overview) · [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
- **Server side.** The server stores each subscription (endpoint and keys), encrypts the payload (RFC 8291 / 8188 encryption, required by the Push API), signs the request with VAPID, and POSTs it to the endpoint. Chrome and Firefox endpoints are hosted by their vendors; Apple's push service is `*.push.apple.com`, which must be allowed for the server's outbound requests. [WebKit, Web Push for Web Apps on iOS and iPadOS, 16 Feb 2023](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) · [web.dev](https://web.dev/articles/push-notifications-overview)
- **`userVisibleOnly`.** Every subscription must set `userVisibleOnly: true`; each push must show a notification. WebKit requires it and rejects silent pushes. [W3C Push API](https://www.w3.org/TR/push-api/) · [WebKit, Meet Declarative Web Push, 27 Mar 2025](https://webkit.org/blog/16535/meet-declarative-web-push/)

## 2. Notifications API

- **`new Notification(title, options)`** shows a notification directly from the page. It works only while the page is running, so it is foreground or same-session only. MDN says it throws a `TypeError` on most mobile browsers, so mobile code should use the service worker instead. [MDN Using the Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API)
- **`ServiceWorkerRegistration.showNotification(title, options)`** is the path that works in the background. It is called from the service worker, including from a `push` event handler, so it can run when no page is open. The spec defines `notificationclick` and `notificationclose` events fired on the service worker. [WHATWG Notifications Living Standard, last updated 12 Nov 2026](https://notifications.spec.whatwg.org/)
- **Permission.** `Notification.requestPermission()` returns `default`, `granted`, or `denied`. `denied` cannot be reversed by the site; the user must change it in browser settings. Chrome and Firefox require a secure context. Cross-origin iframes can no longer request the permission. [MDN Using the Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API) · [MDN Notification](https://developer.mozilla.org/en-US/docs/Web/API/Notification) (last modified 6 Nov 2026)

## 3. Platform support (as of 2026-11-29)

| Platform | Standard Web Push | Page `new Notification()` | Notes |
| --- | --- | --- | --- |
| Chrome / Edge desktop | Supported (primary source not retrieved; see open questions) | Supported | Use the service worker path for consistency. |
| Chrome Android | Supported (not verified against a primary Chrome page) | Throws `TypeError` (MDN) | Use `showNotification()` from the service worker. Chrome has a lighter, non-blocking permission prompt on Android. [Chrome, Lighter notification prompts on Android](https://developer.chrome.com/blog/notification-prompts-android?hl=en) (surfaced through search; not fetched directly) |
| Firefox desktop / Android | Supported (not verified against a primary page) | Supported on desktop | Firefox Web Push support date (2016) was seen only in a search summary of WebKit's post, not checked directly. |
| Safari on macOS | Supported since Safari 16.1 on macOS Ventura | Supported | Web Push came to Safari 16 on macOS Ventura (WebKit, 7 Jun 2022). [WebKit, Meet Web Push, 7 Jun 2022](https://webkit.org/blog/12945/meet-web-push/) · [WebKit 13878](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) |
| Safari on iOS / iPadOS | **Home Screen web apps only**, iOS and iPadOS 16.4+ | Not for regular Safari tabs | Requires "Add to Home Screen"; permission is requested from a user gesture. Notification settings can be managed per web app, and Focus integration applies. [WebKit 13878](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) |
| Windows | Chrome and Edge use the OS notification center | Same as desktop | Not verified against a primary Windows source. |

## 4. Limits and gotchas

- **Permission prompt.** Request permission from a user action, not on page load. Chrome's docs and web.dev say gesture-initiated prompts are granted far more often. Chrome's newer permission chip shows non-gesture requests in a quieter UI. The gesture requirement for notifications is not confirmed on a current Chrome page (see open questions). [web.dev, Web permissions best practices](https://web.dev/articles/permissions-best-practices) · [Chrome, Permissions request chip](https://developer.chrome.com/blog/permissions-chip/) (both from search results, not fetched)
- **States.** `default` (never asked), `granted`, `denied` (blocked). A site cannot re-prompt after `denied`; show instructions instead. [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API)
- **iOS.** Permission only works after "Add to Home Screen" in Safari, and only in response to a tap. Regular Safari tabs cannot receive Web Push on iPhone. [WebKit 13878](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- **Background.** A push can be delivered and shown with no page open, but only if a service worker exists and the browser is running. Browsers may throttle or drop messages that are not shown promptly. Silent pushes are not allowed on WebKit. [W3C Push API](https://www.w3.org/TR/push-api/) · [WebKit Declarative Web Push](https://webkit.org/blog/16535/meet-declarative-web-push/)
- **Declarative Web Push.** Shipped on iOS and iPadOS 18.4 for Home Screen web apps, and on macOS in Safari 18.5 (per WebKit and a WebKit feature summary surfaced by search). It displays a notification from a push payload without JavaScript running in the service worker; it falls back to standard Web Push elsewhere. I did not confirm Chrome or Firefox implementation. [WebKit, Meet Declarative Web Push, 27 Mar 2025](https://webkit.org/blog/16535/meet-declarative-web-push/) · [MacRumors, Safari Web Push Update in macOS 15.5, 12 May 2025](https://www.macrumors.com/2025/05/12/safari-web-push-update-macos-15-5/) (from search, not fetched)
- **Badge API.** `navigator.setAppBadge()` and `clearAppBadge()` need a secure context and an installed app. iOS and iPadOS 16.4 added support for Home Screen web apps. [MDN Badging API](https://developer.mozilla.org/en-US/docs/Web/API/Badging_API) (last modified 25 Jul 2024) · [WebKit 13878](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- **Recent changes.** Apple's Declarative Web Push (2025) and the iOS 16.4 Home Screen work are the main recent changes that were verified. Chrome and Firefox changes after 2025 were not verified.

## 5. What this means for a static Astro site on Cloudflare Workers

- **Push needs a backend.** A static site cannot hold the VAPID private key or send pushes on its own. A Cloudflare Worker (the same platform as the site) can store subscriptions, hold the key as a secret, and send pushes. Subscriptions need storage such as a KV or D1 binding; this is an architecture decision not made here. [Cloudflare Workers](https://developers.cloudflare.com/workers/) (not fetched for this note)
- **Client pieces.** A service worker file at the site root, a `push` handler that calls `showNotification()`, a permission button, and a subscription endpoint. For iOS, the page must point users to Add to Home Screen first.
- **No-backend option.** Show `new Notification()` only while a tab is open, for example when a fresh time becomes available during a visit. This does not reach users who have closed the site, and it fails on Android Chrome (TypeError). A banner or in-page alert is a cheaper alternative.
- **Data rules.** Notifications about prayer times are a visitor-noticeable change, so AGENTS.md would require a `whats-new` entry. Notification content must come from the masjid's own verified source only, as the project's data rules state.

## Sources

Accessed 2026-11-29 unless noted.

- W3C, Push API, Working Draft 21 Nov 2026: https://www.w3.org/TR/push-api/
- WHATWG, Notifications Living Standard, last updated 12 Nov 2026: https://notifications.spec.whatwg.org/
- MDN, Push API (last modified 28 May 2025): https://developer.mozilla.org/en-US/docs/Web/API/Push_API
- MDN, Using the Notifications API (last modified 2 Sep 2026): https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API
- MDN, Notification interface (last modified 6 Nov 2026): https://developer.mozilla.org/en-US/docs/Web/API/Notification
- MDN, Badging API (last modified 25 Jul 2024): https://developer.mozilla.org/en-US/docs/Web/API/Badging_API
- WebKit, Meet Web Push (7 Jun 2022): https://webkit.org/blog/12945/meet-web-push/
- WebKit, Web Push for Web Apps on iOS and iPadOS (16 Feb 2023): https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- WebKit, Meet Declarative Web Push (27 Mar 2025): https://webkit.org/blog/16535/meet-declarative-web-push/
- web.dev, Push notifications overview (last updated 10 Nov 2020): https://web.dev/articles/push-notifications-overview
- web.dev, Web permissions best practices (from search, not fetched): https://web.dev/articles/permissions-best-practices
- Chrome for Developers, Lighter notification prompts on Android (from search, not fetched): https://developer.chrome.com/blog/notification-prompts-android?hl=en
- Chrome for Developers, Permissions request chip (from search, not fetched): https://developer.chrome.com/blog/permissions-chip/
- MacRumors, Safari Web Push Update in macOS 15.5, 12 May 2025 (from search, not fetched): https://www.macrumors.com/2025/05/12/safari-web-push-update-macos-15-5/

## Open questions / unverified

- Chrome and Edge notification gesture rule on developer.chrome.com was not retrieved. The current Chrome permissions page and Chrome Platform Status were not read. Search results were inconclusive.
- Apple's developer doc "Sending web push notifications in web apps and browsers" was not retrievable (the page renders with JavaScript). Its requirements were not checked against Apple's text; the claims above come from WebKit posts.
- Chrome and Firefox implementation status for Declarative Web Push is unknown.
- Firefox Android and Firefox desktop specifics (permission rules, badge support) were not verified against a primary page.
- Windows-specific behavior (notification center, Focus Assist) was not verified.
- The web.dev overview is dated 2020; Chrome's current push requirements may differ.
- Chrome on iOS was not covered; it uses WebKit on iOS, so the Home Screen rule is expected to apply, but this was not verified.
- Cloudflare Worker push sending and VAPID libraries were not checked against Cloudflare docs in this note.
