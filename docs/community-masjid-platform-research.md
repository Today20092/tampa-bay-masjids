# Community masjid platform: research

Read date: **every linked URL below was read on 2026-11-29** (repository licence, activity and star
data through the GitHub API, shown as links to the repository). **Unverified** means I could not
confirm it from a primary source. **Assessment** marks my judgement rather than a sourced fact.
Notification and Home Screen behaviour is in [web-notifications-research.md](web-notifications-research.md)
and is not repeated here. This is not legal or tax advice.

## Verdicts

| Question | Verdict (assessment) |
| --- | --- |
| Pear / P2P | Unnecessary. Do not use it for this. |
| Native store apps or web | Web only (installable). Defer stores. |
| Existing open standard for iqama / Jumu'ah | None found. Publish this project's JSON with a JSON Schema. |
| Join an existing project | Talk to OpenMasjid and mosques.world. Neither replaces a small hosted editor for a multi-masjid directory today. |
| Data licence | CC0 for schedule data, with each masjid's consent. |
| Smallest v1 | Static site as now, plus one small per-masjid editing form that writes the same JSON. |

## 1. Pear / Holepunch

### Licences and maturity

| Component | Licence | Latest seen |
| --- | --- | --- |
| [pear](https://github.com/holepunchto/pear) | Apache-2.0 | pushed 2026-11-27 |
| [bare](https://github.com/holepunchto/bare) | Apache-2.0 | [1.39.0, 2026-11-27](https://registry.npmjs.org/bare) |
| [hypercore](https://github.com/holepunchto/hypercore) | MIT | [11.40.5, 2026-11-25](https://registry.npmjs.org/hypercore) |
| [hyperswarm](https://github.com/holepunchto/hyperswarm) / [hyperdht](https://github.com/holepunchto/hyperdht) | MIT | [4.17.2, 2026-09-22](https://registry.npmjs.org/hyperswarm) |
| [autobase](https://github.com/holepunchto/autobase) | Apache-2.0 | [7.28.2, 2026-09-08](https://registry.npmjs.org/autobase) |
| [react-native-bare-kit](https://github.com/holepunchto/react-native-bare-kit) | Apache-2.0 | [0.17.1, 2026-11-03](https://registry.npmjs.org/react-native-bare-kit) (pre-1.0) |
| [pear-mobile](https://github.com/holepunchto/pear-mobile) | Apache-2.0 | [4.3.0](https://registry.npmjs.org/pear-mobile); docs call it ["MVP and experimental"](https://docs.pears.com/pear/reference/pear/mobile.md) |
| [blind-peer](https://github.com/holepunchto/blind-peer), [blind-peering](https://github.com/holepunchto/blind-peering), [blind-relay](https://github.com/holepunchto/blind-relay) | Apache-2.0 | pushed Sep to Nov 2026 |
| [corestore](https://github.com/holepunchto/corestore) (storage helper) | GitHub detects none (**unverified**) | pushed 2026-11-25 |

The core is actively maintained (assessment from the dates above).

### Platforms

- Desktop: Pear documents [macOS, Linux and Windows apps](https://docs.pears.com/).
- Mobile: Bare lists [Android 10+ and iOS 15+ as Tier 1](https://github.com/holepunchto/bare#platform-support).
  A mobile app embeds Bare in a native or React Native app through [Bare Kit](https://docs.pears.com/pear/reference/pear/mobile.md).
- Browser: I found **no official statement of browser support** (**unverified**; treat as
  unsupported). Connections rely on [UDP hole punching](https://docs.pears.com/p2p/explanation/peer-to-peer-demystified.md).
  The Holepunch project that relays the DHT over other transports such as WebSocket,
  [hyperswarm-dht-relay](https://github.com/holepunchto/hyperswarm-dht-relay), is archived and says
  it is experimental and not for production.

### Availability when the publisher is offline

- ["Peer-to-peer availability is not automatic"](https://docs.pears.com/pear/explanation/availability-and-blind-peering.md):
  at least one online peer must hold the data, and a `pear seed` process must keep running.
- A [blind peer](https://docs.pears.com/p2p/explanation/blind-peering.md) is an always-on server that
  stores and serves cores without decrypting them. You run it or point at someone's
  [public key](https://docs.pears.com/p2p/how-to/blind-peering/keep-data-available-with-blind-peering.md).
  Its default disk budget is 100 GB. Whether free public blind peers exist is **unverified**.
- Hole punching [is not guaranteed](https://docs.pears.com/p2p/explanation/peer-to-peer-demystified.md)
  on some corporate or symmetric NATs. The fallback is a
  [blind relay](https://docs.pears.com/p2p/how-to/connect-to-peers/relay-connections-through-a-blind-relay.md)
  on a third machine such as a VPS. Peers also
  [see each other's IP address](https://docs.pears.com/p2p/explanation/peer-to-peer-demystified.md).

### Multiple writers, recovery, revocation

- [Autobase](https://github.com/holepunchto/autobase) combines several writers' logs into one view.
  It has `addWriter` and `removeWriter`; the last indexer cannot be removed; ordering is finalised
  while a majority of indexers keep writing. Rules such as "this person edits only this masjid"
  would be application code in `apply` (assessment). What happens when most indexers lose their
  keys is **unverified**.
- [keet-identity-key](https://docs.pears.com/p2p/how-to/manage-identity/create-a-portable-identity-with-keet-identity-key.md)
  derives an identity from a 24-word phrase that attests per-device keys. I found no documented
  device revocation or lost-phrase recovery (**unverified**).
- For release keys, losing the machine that holds write access to a normal drive
  [cannot be undone](https://docs.pears.com/pear/how-to/operate-an-app/manual-deployment/troubleshoot-desktop-releases.md);
  multisig production drives avoid that.

### App Store and Play

- Pear mobile apps use the [standard store submission flows](https://docs.pears.com/pear/how-to/operate-an-app/build-and-package/submit-to-app-stores.md).
  Over-the-air updates replace [only the JavaScript bundle](https://docs.pears.com/pear/explanation/pear-mobile-architecture.md);
  native changes need store review. Mac App Store builds keep the updater off.
- Apple [guideline 2.5.2](https://developer.apple.com/app-store/review/guidelines/) bars downloading
  code that introduces or changes features. Whether Pear's mobile updater passes review, including
  any interpreted-code allowance in Apple's licence agreement, is **unverified**.

### Verdict (assessment)

Poor fit. The data is a few kilobytes, public, changed about weekly, and must load for a first-time
visitor in a browser. Pear is built for installed apps, still needs an always-on machine for
availability, and gives non-technical volunteers key management with no recovery path I could
verify. It solves server independence, which signed or plain files on any host plus a public
repository already give. Revisit only if the requirement becomes "works with no server at all,
between installed apps".

## 2. Publishing alternatives and standards

### Is there an iqama / Jumu'ah standard?

**None found.**

- schema.org has [Mosque](https://schema.org/Mosque), recurring [Schedule](https://schema.org/Schedule)
  and [openingHoursSpecification](https://schema.org/openingHoursSpecification). A search of the
  [vocabulary file](https://schema.org/version/latest/schemaorg-current-https.jsonld) for
  prayer, worship, iqama, jumu and mosque matched only place-of-worship types. An issue search for
  [iqama](https://api.github.com/search/issues?q=repo:schemaorg/schemaorg+iqama) returned nothing.
- OpenStreetMap documents [`service_times`](https://wiki.openstreetmap.org/wiki/Key:service_times)
  ([40,833 uses](https://taginfo.openstreetmap.org/api/4/key/stats?key=service_times)) for religious
  services. The keys `iqama`, `iqamah`, `jumuah`, `jumah`, `jumu'ah`, `iqama_times`, `prayer_times`
  and `prayer:fajr` have [zero uses](https://taginfo.openstreetmap.org/api/4/key/stats?key=iqama)
  (same endpoint, each key). `service_times` cannot carry source and checked date (assessment).
- Projects define their own formats: [azaan-time-mosques](https://github.com/samiulhuda360/azaan-time-mosques),
  [adelaide-prayer-times](https://github.com/abda-1/adelaide-prayer-times), and the
  [Iqamah API](https://api.iqamah.net/).

[iCalendar (RFC 5545)](https://www.rfc-editor.org/rfc/rfc5545.txt) can export dated events, and
[RFC 7986](https://www.rfc-editor.org/rfc/rfc7986.txt) adds a suggested refresh interval. Assessment:
it is an export, not the master record; wording such as `sunset+7` would need resolved daily times.

### Comparison (ratings are assessment)

| Option | Admin ease | Hosting cost | Offline | Lock-in |
| --- | --- | --- | --- | --- |
| JSON (+ optional signature) over HTTPS | Needs an editor | Near zero ([static assets free](https://developers.cloudflare.com/workers/platform/pricing/index.md)) | Cached copy only | Very low |
| iCalendar feed | Calendar apps are familiar; weak data model | Near zero | Subscribers keep a copy | Very low |
| schema.org markup | Invisible to admins | None extra | None | Very low; no iqama term |
| OpenStreetMap tags | OSM account and tag syntax | None | Via extracts | Low; [ODbL](https://www.openstreetmap.org/copyright) |
| [Nostr](https://raw.githubusercontent.com/nostr-protocol/nips/master/01.md) ([calendar events](https://raw.githubusercontent.com/nostr-protocol/nips/master/52.md)) | Key custody is hard; [remote signer](https://raw.githubusercontent.com/nostr-protocol/nips/master/46.md) helps; [delegation is unrecommended](https://raw.githubusercontent.com/nostr-protocol/nips/master/26.md) | Public or own relays | Client cache | Low protocol lock-in; relay retention **unverified** |
| [ActivityPub](https://www.w3.org/TR/activitypub/) | Needs a server and account; posts, not schedules | Server | Server copies | Low; [Mastodon is AGPL](https://github.com/mastodon/mastodon) |
| [AT Protocol](https://atproto.com/guides/overview) | Account on a host server; custom schema (Lexicon) | Hosted or own server | Signed repository copies | Low to medium; [`did:plc` or `did:web`](https://atproto.com/specs/did); [MIT/Apache](https://github.com/bluesky-social/atproto) |
| [Matrix](https://spec.matrix.org/latest/) | Chat-shaped | Homeserver ([Synapse AGPL](https://github.com/element-hq/synapse)) | Replicated rooms | Low; heavy for this |
| CRDT: [Yjs](https://github.com/yjs/yjs), [Automerge](https://github.com/automerge/automerge), [Loro](https://github.com/loro-dev/loro) (all MIT) | Library, not a product | Still needs sync and storage | Strong | Low; solves concurrent editing this project barely has |

Signing the feed adds tamper evidence for mirrors but creates a key to manage. Defer until a third
party mirrors the data (assessment).

## 3. Safe editing by a masjid admin

### Git-based editors

| Tool | Licence | Notes |
| --- | --- | --- |
| [Pages CMS](https://github.com/hunvreus/pagescms) | MIT | Email-invited [collaborators need no GitHub account](https://pagescms.org/docs/configuration/collaborators/) and edit "one repository"; [self-hostable](https://github.com/hunvreus/pagescms) on Node or Cloudflare. Per-file permissions: **unverified**. |
| [Sveltia CMS](https://github.com/sveltia/sveltia-cms) | MIT | Out of beta. Editor account requirements **unverified**. |
| [Decap CMS](https://github.com/decaporg/decap-cms) | MIT | Non-Git users go through [Git Gateway, documented with Netlify Identity](https://decapcms.org/docs/git-gateway-backend/). |
| [Keystatic](https://github.com/Thinkmill/keystatic) | MIT | GitHub mode needs [repository write access](https://keystatic.com/docs/github-mode). |
| [TinaCMS](https://github.com/tinacms/tinacms) | Apache-2.0 | Hosting terms **unverified**. |

Assessment: none of these showed "admin of masjid A can edit only masjid A", which is the key rule.

### Small backends

| Option | Licence / self-host | Free limits |
| --- | --- | --- |
| Cloudflare Workers + D1 | Runtime [workerd is Apache-2.0](https://github.com/cloudflare/workerd); self-hosting D1 **unverified** | [100,000 requests/day, 10 ms CPU](https://developers.cloudflare.com/workers/platform/pricing/index.md); D1 [5M rows read and 100k written per day, 5 GB, 10 databases](https://developers.cloudflare.com/d1/platform/pricing/index.md); [7-day restore](https://developers.cloudflare.com/d1/reference/time-travel/index.md) |
| [PocketBase](https://pocketbase.io) | [MIT](https://github.com/pocketbase/pocketbase); single binary you host. The GitHub repo is archived and says it [moved](https://ganigeorgiev.com/pocketbase/pocketbase); [pre-1.0, no full backward compatibility](https://github.com/pocketbase/pocketbase) | No hosted tier checked; you pay for a server |
| Supabase | [Apache-2.0](https://github.com/supabase/supabase) | [500 MB, 50,000 monthly users, 2 projects, paused after a week of inactivity](https://supabase.com/pricing). Default email [only to team members, 2 per hour](https://supabase.com/docs/guides/auth/auth-smtp) |
| Convex | [FSL-1.1-Apache-2.0](https://github.com/get-convex/convex-backend/blob/main/LICENSE.md): bars competing use, converts to Apache later | [1M function calls, 0.5 GB database](https://www.convex.dev/pricing) |

Email: on the Workers Free plan, Cloudflare Email Sending reaches
[only verified destination addresses](https://developers.cloudflare.com/email-service/platform/pricing/index.md).
Sending sign-in links to arbitrary admins needs Workers Paid
([$5/month minimum](https://developers.cloudflare.com/workers/platform/pricing/index.md); 3,000
emails included) or another provider. Cloudflare Zero Trust lists
[$0 for under 50 users](https://www.cloudflare.com/plans/sase-zero-trust.md). Turnstile has a
[free plan](https://developers.cloudflare.com/turnstile/plans/index.md).

### Sign-in

- Passkeys: [WebAuthn Level 3 is a W3C Recommendation](https://www.w3.org/TR/webauthn-3/) (25 Aug
  2026). MIT libraries: [SimpleWebAuthn](https://github.com/MasterKale/SimpleWebAuthn),
  [Better Auth](https://github.com/better-auth/better-auth).
- Email links: [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) says email shall
  not be used for out-of-band authentication. It is a federal standard, but a useful caution.
- Assessment: passkey first; recovery is a new invite after re-verification. That costs no email.

### Verifying that someone represents a masjid

- Precedent: MAWAQIT asks that registrants be [administrators or board members, or have express
  permission](https://help.mawaqit.net/en/articles/8688215-how-to-add-a-new-mosque-to-mawaqit);
  account recovery needs a [supporting document and review](https://help.mawaqit.net/en/articles/6948386-how-to-change-the-administrator-of-my-mosque);
  extra admins are [invited by email](https://help.mawaqit.net/en/articles/12254552-how-to-add-a-second-admin-to-your-mawaqit-account).
- IRS lists cannot be the only check: qualifying churches (the IRS term)
  [need not apply for recognition](https://www.irs.gov/charities-non-profits/churches-integrated-auxiliaries-and-conventions-or-associations-of-churches).
- Suggested checks, any one plus owner approval (assessment): place a code on the masjid's own
  website; confirm from its official WhatsApp or published phone; hand an invite over in person.
  Do not collect utility bills or IDs. Keep two admins per masjid, an edit log, and revoke from the
  owner side.

## 4. Stores versus installable web app

### Cost and eligibility

| | Apple | Google Play |
| --- | --- | --- |
| Fee | [US$99/year](https://developer.apple.com/programs/whats-included/) | [US$25 once](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) |
| Organisation | [Legal entity and D-U-N-S; no DBAs or trade names](https://developer.apple.com/programs/enroll/) | [D-U-N-S](https://support.google.com/googleplay/android-developer/answer/13634885?hl=en), [free to request](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en). Google [displays legal name, D-U-N-S, address, email and phone](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en) |
| Individual / personal | Not eligible for the waiver | Accounts created after 13 Nov 2023: [closed test, 12 testers opted in for 14 continuous days](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en), plus [device verification](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) |
| Waiver | [Nonprofit legal entity (also education, government), free apps, no Paid Apps agreement, no digital sales; renew yearly](https://developer.apple.com/support/membership-fee-waiver/) | None found (**unverified**) |

Google's help says to choose an organisation account for [organisational or business
activity](https://support.google.com/googleplay/android-developer/answer/13634885?hl=en); its
mandatory list (finance, health, VPN, government) does not name nonprofits.

Android also now has [developer verification](https://developer.android.com/developer-verification),
effective 30 Sep 2026 in select regions with global rollout in 2027, which affects installs outside
Play on certified devices. A free limited-distribution account exists; Google's pages disagree on
its cap ([20 devices](https://developer.android.com/developer-verification) versus
[50](https://developer.android.com/developer-verification/guides/limited-distribution)).

### Review rules that matter

- Apple [4.2](https://developer.apple.com/app-store/review/guidelines/): must be more than a
  repackaged website. 4.2.2: not mainly web clippings, aggregators or link collections (catalogs
  excepted). 4.2.6: template-generated apps are rejected unless the content provider submits; one
  "picker" app for many clients is allowed. 5.2.2: need permission to show third-party service
  content. A wrapper of today's directory risks rejection (assessment).
- Apple donations: only [approved nonprofits fundraise in-app, with Apple Pay](https://developer.apple.com/app-store/review/guidelines/)
  (3.2.1(vi)); otherwise free apps collect outside the app, such as in Safari (3.2.2(iv)). Tipping
  the developer in-app uses in-app purchase (3.1.1).
- Google [Limited Functionality](https://support.google.com/googleplay/android-developer/answer/9898783?hl=en)
  rejects static or very thin apps; [webview spam](https://support.google.com/googleplay/android-developer/answer/9899034?hl=en)
  covers a webview of a site without the owner's permission.
- Google payments: [tax-exempt donations must not use Play billing](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en);
  [tips going 100% to a creator](https://support.google.com/googleplay/android-developer/answer/10281818?hl=en)
  with nothing digital in return need not either. Non-tax-exempt donations to a software project:
  **unverified**.

### Cross-platform options, if ever needed

[Capacitor](https://github.com/ionic-team/capacitor) MIT (closest to reusing the web code,
assessment), [Expo](https://github.com/expo/expo) MIT, [React Native](https://github.com/react/react-native)
MIT, [Flutter](https://github.com/flutter/flutter) BSD-3-Clause,
[Tauri](https://github.com/tauri-apps/tauri) MIT or Apache-2.0.

Verdict (assessment): the site is already installable. Stores add fees or a legal entity, review,
signing keys and release work, for one gain this project has not yet needed (native widgets or
alarms).

## 5. Licensing

### GPL / AGPL and Apple

- The [FSF's analysis](https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement)
  (written about GPLv2 and the store terms of that time; it says it applies to all GPL and AGPL
  versions) is that App Store terms impose further restrictions the licence forbids.
- Apple's [standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) now
  yields to the licences of included open-source components for some restrictions. Whether that
  cures the conflict is **unverified**.
- Apple's [developer agreement](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/)
  requires complying with open-source licences, and that they not reach Apple's software or conflict
  with its signing and content protection.
- Fix: [GPLv3 section 7 additional permissions](https://www.gnu.org/licenses/gpl-3.0.html). Only the
  [copyright holders can grant one](https://www.gnu.org/licenses/gpl-faq.html), so add it before
  outside contributions arrive. It cannot cover other projects' GPL code. Example wording:
  [Nextcloud iOS `COPYING.iOS`](https://raw.githubusercontent.com/nextcloud/ios/master/COPYING.iOS).
  Alternative: licence app code MPL, Apache or MIT.

### Code licence trade-offs (assessment unless linked)

| Licence | Keeps improvements open | Store friction | Note |
| --- | --- | --- | --- |
| MIT | No | Low | Simplest reuse |
| Apache-2.0 | No | Low | Patent terms; [GPLv3-compatible](https://www.gnu.org/licenses/license-list.html) |
| MPL-2.0 | Per file ([FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/)) | Low (**unverified**) | Middle ground; GPL-compatible by default |
| AGPL-3.0 | Yes, including [network use](https://www.gnu.org/licenses/agpl-3.0.html) | Needs section 7 permission | Matches OpenMasjid and mosques.world |

Recommendation: AGPL-3.0 with the App Store permission if stopping closed hosted forks matters most
(it also allows reusing the AGPL projects, whose code lacks your permission for store builds);
MPL-2.0 if easy reuse matters most. This repository currently tracks **no licence file** (checked
locally), so choose before inviting contributors.

### Data: CC0 or ODbL

- [CC0](https://creativecommons.org/publicdomain/zero/1.0/): copy and reuse without asking; no
  patent or trademark rights.
- [ODbL](https://opendatacommons.org/licenses/odbl/summary/): attribution, share-alike on adapted
  databases, keep open.
- OSMF says CC0 data is [generally compatible](https://osmfoundation.org/wiki/Licence/Licence_Compatibility),
  only for rights the publisher actually holds; sources demanding their own downstream attribution
  are incompatible. Imports also need [community review and a plan](https://wiki.openstreetmap.org/wiki/Import/Guidelines).
- Copying OSM data in can bring share-alike. Keeping each data type wholly non-OSM for a region
  keeps it a [collective database](https://osmfoundation.org/wiki/Licence/Community_Guidelines/Collective_Database_Guideline_Guideline).

Recommendation: CC0 for names, addresses and times that masjids supply; exclude logos and photos;
copy nothing from OSM, Google or other apps into the CC0 set. Whether current coordinates and place
IDs may be released as CC0 is **unverified**.

## 6. Donations and governance (US)

| Route | Fees | Catch |
| --- | --- | --- |
| [GitHub Sponsors](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-sponsors/about-billing-for-github-sponsors) | 0% from personal accounts; up to 6% from organisations | Tax deductibility not checked |
| [Open Source Collective](https://docs.oscollective.org/welcome-and-introduction-to-osc/fees) | 10% host fee plus processor fees | It is 501(c)(6): [donations are not deductible](https://opencollective.com/opensource). Needs an [open-source licence and an organisation repository; two admins "when possible"](https://docs.oscollective.org/interested-in-joining-osc/acceptance-criteria.md) |
| [Open Collective platform](https://opencollective.com/pricing) | $0 tier with platform tips | For organisations running their own collective |
| [HCB](https://hcb.hackclub.com/) 501(c)(3) fiscal sponsor | **Unverified** | Eligibility **unverified** |
| [Open Collective Foundation](https://opencollective.com/foundation) | Closed | Announced dissolution in 2024: hosts can disappear |

Own 501(c)(3): must be [organised and operated exclusively for exempt purposes, with no private
inurement, limited lobbying and no campaigning](https://www.irs.gov/charities-non-profits/charitable-organizations/exemption-requirements-501c3-organizations).
User fee [$600 (Form 1023) or $275 (1023-EZ)](https://www.irs.gov/charities-non-profits/form-1023-and-1023-ez-amount-of-user-fee);
the [EZ eligibility worksheet](https://www.irs.gov/instructions/i1023ez) screens for gross receipts
over $50,000 and assets over $250,000. Small organisations file 990-N, and
[three missed years revoke exemption](https://www.irs.gov/charities-non-profits/annual-filing-and-forms).
State incorporation and registration costs are **unverified**. Whether a software project qualifies
is **unverified**.

Assessment: do not take money yet. Costs are about zero. Start with a GitHub organisation, two
maintainers, a short contributing guide and a written rule: no paid tier, donations only. A licence
alone does not enforce that rule.

## 7. Existing projects

| Project | Licence | State on 2026-11-29 | Fit (assessment) |
| --- | --- | --- | --- |
| [OpenMasjidOS](https://github.com/OpenMasjid-Solutions/OpenMasjidOS), [Display](https://github.com/OpenMasjid-Solutions/OpenMasjidDisplay), [Companion](https://github.com/OpenMasjid-Solutions/OpenMasjidCompanion) | AGPL-3.0 | Active (OS pushed 10-23, Display 11-17, [app catalog](https://github.com/OpenMasjid-Solutions/OpenMasjidAPPS) 11-29); 2 to 4 contributors per repository; [site says free forever, no tiers](https://openmasjidsolutions.org) | Each masjid self-hosts on its own hardware. Display has an opt-in [web widget](https://github.com/OpenMasjid-Solutions/OpenMasjidDisplay#put-your-prayer-times-on-your-website) backed by [JSON](https://github.com/OpenMasjid-Solutions/OpenMasjidDisplay/blob/main/server/src/widget.ts): a good import source. Its [CLA lets the project offer commercial licences](https://github.com/OpenMasjid-Solutions/OpenMasjidDisplay/blob/main/CLA.md) |
| [mosques.world](https://github.com/wahabshaikh/mosques.world) | AGPL-3.0 | Created 09-26, pushed 11-10, 3 contributors | Closest in aim: community iqama times on Workers + D1. [Spec](https://github.com/wahabshaikh/mosques.world/blob/main/docs/spec/01-product.md): crowd verification, stewards later, data given back as ODbL. Young |
| [qivam-platform](https://github.com/MehadCodes/qivam-platform) (formerly CoderMehad) | AGPL-3.0 | **Archived**; last commit 05-23; 81 stars | Central API with [issued keys](https://github.com/MehadCodes/qivam-platform#readme) on AWS. Reference only |
| [mosqueAPI](https://github.com/ummahbuild/mosqueAPI) | MIT | 2 commits, February 2026; its listed domain `mosque.api` did not resolve | Do not depend on it |
| [mosque-signage](https://github.com/GitCreativeCode/mosque-signage) | GPL-3.0 | New (11-02), v0.2.0 on 11-27 | Local screen appliance, not a directory |
| [Iqamah API](https://api.iqamah.net/) ([examples](https://github.com/shakillangha/iqamah-prayer-times-api), MIT) | API free with credit | Live | Hosted service; service source and open data licence **unverified** |
| [MAWAQIT](https://github.com/mawaqit) | Client libraries and plugins under various licences | Active; [non-profit, free, no ads](https://help.mawaqit.net/en/articles/8688215-how-to-add-a-new-mosque-to-mawaqit) | **No core server or back office source found** among its public repositories (licence **unverified**). Its [API is private](https://help.mawaqit.net/en/articles/11991838-can-i-use-your-api); the official library says [third-party use is not authorized](https://github.com/mawaqit/mawaqit-py#readme). Do not pull data from it |

## Recommended smallest first version (assessment)

1. **Keep** the static Astro site, one JSON record per masjid in the public repository, and
   `/masjids.json`.
2. **Open the data:** add code and data licences, and publish a JSON Schema for the public file
   (source, checked date, dated periods and `sunset+N` wording included). This is the no-lock-in
   promise.
3. **Pilot before building:** ask one or two masjid admins how they would update times. The current
   WhatsApp route may be enough for some.
4. **Then one small editor** on the same Cloudflare account: invite link, passkey, one masjid per
   admin (D1 holds only accounts and an edit log). A form with five iqama times, Jumu'ah, optional
   date range, and "still correct". It validates with the existing `masjid-schema.ts` and writes the
   JSON to GitHub, so Git stays the master record and history. No email, CMS or CRDT needed.
5. **Respect the freshness rules:** standing times expire after 14 days or a clock change, so offer
   "still correct" and dated periods (up to 62 days) to cut logins.
6. **Publishing:** pull request with owner review at first; consider auto-publish for verified
   admins after the pilot.
7. **Optional later:** let a masjid point to its own JSON feed (same schema, its own website or an
   OpenMasjid install); the build imports it. Federation without a protocol.

This changes recorded decisions ("No database or accounts"; admins writing data directly) and the
source rules in `AGENTS.md`, so it needs the owner's approval first.

## Defer

Native apps; Pear and other P2P; Nostr, ActivityPub, AT Protocol, Matrix; CRDTs; feed signing; iCal
export; incorporation and donations; events, announcements and payments; push notifications.

## Key risks

- **Admins do not keep times current.** The biggest risk; the pilot tests it.
- **Wrong or malicious edits** from weak verification or a lost phone: per-masjid scope, edit log,
  quick revoke and revert.
- **Write credential:** a Worker able to write to the repository can publish the site if merges are
  automatic. Limit it to pull requests and check changed paths.
- **One maintainer:** recovery, domain, Cloudflare and GitHub access rest on one person.
- **Licence mistakes:** contributions accepted before a licence or store permission are hard to fix.
- **Data provenance:** copied OSM, Google or app data would break a CC0 promise.
- **Free tiers and policies change.** Recheck before building.

## Decisions only the owner can make

1. Is this still a Tampa Bay directory, or a platform other regions run?
2. May masjid admins publish without review? Does their form entry count as an official source?
3. AGPL-3.0 (with store permission) or MPL-2.0 / Apache for code?
4. CC0 or ODbL for data, and how masjids consent.
5. What proof makes someone a masjid representative, and who revokes it?
6. Build here, or contribute to mosques.world / OpenMasjid? Is a CLA with commercial licensing
   acceptable under "no paid tier"?
7. Is the maintainer's name public as an app developer, or are stores off until an entity exists?
8. Personal repository or GitHub organisation, and who is the second maintainer?
9. Accept donations at all, and through which host?

## Unverified (collected)

Pear browser support; public blind peers; Pear mobile updater approval by Apple; Autobase recovery
after indexer key loss; identity revocation or phrase recovery; corestore licence; relay retention
on Nostr; per-file permissions in git CMSs; Sveltia and Tina access terms; D1 self-hosting; any
Google Play fee waiver; Play treatment of non-deductible donations; whether Apple's EULA cures the
GPL conflict; MPL store friction; CC0 eligibility of current coordinates and place IDs; HCB fees and
eligibility; nonprofit qualification and state costs; Iqamah service source and data licence;
MAWAQIT core licence. No tool, app or store flow was installed or tried.
