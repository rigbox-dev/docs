# Local early Safari guard prototype

This local reverse proxy demonstrates that the existing verified form guard can run synchronously immediately after Mintlify's viewport meta, before its bootstrap or styles. It prepares a hosting decision. It does not change the published site, DNS, accounts, `docs.json`, or global playground configuration, and is not a production proxy.

Mintlify documents a supported [custom reverse proxy](https://www.mintlify.com/docs/deploy/reverse-proxy). Its [custom JavaScript mechanism](https://www.mintlify.com/docs/customize/custom-scripts) runs after the site becomes interactive, so it does not supply the required early execution guarantee. This prototype uses the maintained [parse5 SAX parser](https://parse5.js.org/classes/parse5-sax-parser.SAXParser.html) and Node HTTP transport rather than an HTML regex replacement or a custom protocol parser.

## Run locally

Use Node 22 or later. From this directory:

```sh
npm ci --ignore-scripts
npm test
```

In a separate terminal, run the pinned Mintlify preview from the docs root:

```sh
npx mintlify@4.2.375 dev --no-open
```

Then start this proxy:

```sh
node serve.mjs --preview
```

Open `http://localhost:3001/api-reference/tunnels/create`. The listener binds only literal `127.0.0.1`. The fixed preview upstream is `http://127.0.0.1:3000/`; `--preview` permits missing development CSP only on that literal loopback target. Enter no credentials and do not send API requests during visual verification.

Optional local instrumentation records only control style/geometry and viewport scale, never its value:

```sh
node serve.mjs --preview --measurement-file /tmp/rigbox-docs-guarded-native-proof.jsonl
```

The separate public observation mode accepts only credential-free GET/HEAD requests to the fixed `https://docs.rigbox.dev/` origin:

```sh
node serve.mjs --upstream https://docs.rigbox.dev/
```

This mode is for source review, not a complete browsing/authentication path. All redirects are refused. `record-public.mjs` makes one public GET to the fixed `/introduction` URL with no credentials and rejects redirects. Running it replaces the reviewed CSP/head fixture; review that diff before accepting a new contract.

## Delivery contract

- `assets/source.json` records the app commit, original shared paths, and SHA-256 hashes. `assets.mjs` verifies those bytes at startup. The guard and CSS are unchanged copies of `ui/shared/mobile/touch-forms.js` and `ui/shared/mobile/forms.css`; there is no new font algorithm.
- A synchronous classic inline script follows the exact unrestricted viewport meta. The inline CSS follows it before other styles, declaring the shared important layer first. There is no `async`, `defer`, module wrapper, late initialization, external asset fetch, scaling restriction, or visual shrinking. Classic scripts execute before HTML parsing continues. See [MDN script behavior](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#notes).
- The parser buffers at most 256 KiB of decoded head for at most five seconds. Both the SAX token boundaries and full parse5 document structure must validate before any app bytes reach the browser. Missing, duplicate, restricted or late head viewport, malformed/incomplete head, pre-viewport script/style/stylesheet, non-UTF-8 encoding, and any head `http-equiv` policy or redirect fail with a static 502.
- The CSP must match the single exact recorded upstream policy. Missing, multiple, changed or connection-nominated CSP/type fails closed; only explicit literal-loopback preview can omit CSP. The observed policy already permits inline scripts/styles. This proxy adds no CSP permission and preserves the original policy. It does not harden Mintlify's existing permissive policy.
- Original decoded HTML bytes are retained outside the one insertion. The remaining body streams with backpressure; decoded HTML is capped at 16 MiB. Oversized bodies or post-header failures close that response. Uploads are capped at 1 MiB; declared oversize uploads fail before upstream delivery. Upstream socket idle timeout is 15 seconds. These are local prototype bounds, not validated production resource budgets.
- Non-HTML API, actual `text/x-component` RSC and static payloads retain status, end-to-end headers and content-encoded payload bytes. HTTP transfer framing is handled by Node. Hop headers and `Connection` nominees are removed per [RFC 9110 section 7.6.1](https://httpwg.org/specs/rfc9110.html#section-7.6.1). An unexpected HTML response on RSC or POST is refused rather than providing an unguarded document route. Redirects and HTTP trailers/upgrades are unsupported exceptions to pass-through.
- Modified HTML is `no-store`; old length/encoding/digest validators, range support and upstream CDN cache overrides are removed. Every non-RSC GET/HEAD loses request conditionals/ranges before delivery and any resulting 304 fails closed, including when navigation hints or Content-Type are absent. This deliberately refetches static resources too; their response cache headers remain intact, but this prototype makes no production cache-efficiency claim. Existing browser/CDN documents still require an actual rollout/cache verification plan.
- Absolute-form, scheme-relative and backslash request targets are refused. URL normalization must retain the configured origin. No arbitrary upstream or hostname is accepted, no redirect is followed, and explicit direct agents bypass global/environment proxy discovery. Host/Origin/Fetch Metadata checks keep the local listener from becoming an open proxy. There are no uncertain-request retries. Downstream disconnect cancels upstream; raw stream errors close only that response.

The bounded validation applies to the original document head. It cannot preempt a viewport/CSP later inserted in the body or created by trusted provider JavaScript after bytes have streamed. It assumes the provider continues to emit its viewport/policy in the validated head. Whole-document validation or dynamic DOM hardening would be a different design, and this prototype makes no such guarantee. Shared document CSS does not protect cross-origin iframes or shadow-root controls; those need their own verified guard/styles.

## Observed evidence

`public-observation.json` records a credential-free public fetch of `https://docs.rigbox.dev/introduction` at `2026-10-03T01:49:02.113Z`: HTTP 200, UTF-8 HTML, 14,665-byte head, viewport insertion offset 348. The exact CSP and head hash are saved alongside the source fixture. Its policy is consistent with Mintlify's [CSP documentation](https://www.mintlify.com/docs/deploy/csp-configuration); actual response bytes are the contract used here.

`native-proof.json` records native Safari on an iPhone 16 simulator, iOS 18.6, using the actual pinned Mintlify preview through this proxy. The full software keyboard was visible; the bearer input stayed empty and no API request was sent.

| Page Zoom and orientation | Computed input/root floor | Scale before and after focus |
| --- | --- | --- |
| 85%, portrait | 19px / 19px | 0.8500000238418579 / 0.8500000238418579 |
| 75%, portrait, same-document zoom change | 22px / 22px | 0.75 / 0.75 |
| 75%, landscape after rotation | 22px / 22px | 0.75 / 0.75 |

This proves the local delivery path preserves the existing guard for those three cases. It does not certify hosted docs, physical devices, 85% landscape focus, iPad/split view, or all editable variants. Search was unavailable in the unauthenticated Mintlify preview, so its native keyboard behavior remains untested. The earlier unguarded preview had computed 14px with no root floor; lack of a visible zoom in that baseline was not treated as compliance.

The automated suite exercises the recorded public head, UTF-8/BOM/chunk boundaries, malformed/late head handling, strict CSP, compressed HTML, real raw RSC/static/API pass-through, protocol bypass attempts, cache/range/HEAD behavior, source/client aborts, uncertain-request retry refusal, normalized targets, redirect refusal, hop headers, byte ceilings and poisoned global proxy agents. `npm audit --omit=dev` reported zero vulnerabilities for the pinned parser dependency graph on 2026-10-03. This is a point-in-time report.

## Before any hosted rollout

1. Choose and review the actual supported Mintlify delivery topology. Its reverse-proxy instructions target the assigned `<subdomain>.mintlify.site` with configured base path, correct Origin and forwarding headers, and domain-verification routes. Do not reuse `https://docs.rigbox.dev/` as upstream after pointing that domain at a proxy; that would recurse. The prototype deliberately does not know or enroll that production upstream.
2. Build the production TLS/routing adapter and preserve all required methods, authentication, analytics, RSC/API/static routes and verification paths. The prototype's public GET/HEAD-only, redirect-refusing mode is intentionally incomplete for these flows. Add reviewed concurrency/time budgets, trailers/upgrades if required, cancellation and operational failure monitoring; exercise actual hosting transport behavior.
3. Preserve the existing CSP or use a separately reviewed compatible policy without weakening it. Policy/head changes must remain observable failures with a safe rollback; a background fixture refresh must not silently broaden the contract.
4. Keep the root `.mintignore` exclusion for `edge/` and internal `verification/` content, using the supported [.mintignore mechanism](https://www.mintlify.com/docs/organize/mintignore), or move delivery code to a dedicated repository. `.mjs` and `.txt` avoid Mintlify's global custom `.js`/`.css` loader; the explicit exclusion is the publication boundary.
5. Verify actual HTTPS response ordering, CSP, byte hashes, caches and returning-tab behavior after a controlled rollout. Repeat native Safari software-keyboard checks for search/playground/all editable variants at reduced Page Zoom, both orientations, iPad split view and physical devices. Keep pinch zoom and accessibility intact. Hosted compliance remains gated until those checks succeed.

This prototype is retained locally for review. Deployment, provider contact, account changes, DNS changes and public publication remain separate steps.
