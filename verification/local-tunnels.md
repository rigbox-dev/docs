# Local tunnel documentation readiness

This is a private development review. The earlier v0.13 documentation publication
authorization in `preview-review.md` does not establish tunnel availability or
approve publication of these new pages.

## Reviewed sources

- Server API export: clean `e017834503efecd6c9efbb420fb3b078d6e60b93`, private draft PR 501.
- CLI: clean `4da4d9ea5f53a102ffc1249164d181ad9196c6c0`, private draft PR 206,
  prepared version 0.13.0. The earlier Linux manual CI run 37085587564 passed
  at `c17456f5ca0bd285faf193959c9c8f7ad25072f0`; it does not verify this candidate.
- Examples: local commit `f04d92a`, held from public publication.
- The tunnel specification is extracted from the compiled gateway's offline
  public OpenAPI export. `tunnels-api-source.json` records its source revision,
  export digest, five operation digests and split-specification digest.
- The CLI reference comes from the canonical Clap exporter, with examples checked
  by the CLI's offline parser. Parser acceptance does not prove a runtime request
  succeeds or that the service is available.

## Static checks

On 2026-10-03 UTC, the CLI generator, tunnel API generator, source comparison,
navigation generator and documentation checks passed. The inventory has 371 pages
and 214 unique navigation entries. Pinned Mintlify 4.2.375 build validation and
broken-link checks passed. None of these checks establishes mobile focus behavior,
provider authentication, successful tunnel operation or deployed cache behavior.

## Mobile publication gate

The standing Safari requirement includes a synchronous font-floor guard before
interactive startup, protection across component overrides and portal dialogs,
reduced Page Zoom, rotation and iPad split view. An ordinary 16px minimum or a
script that starts after hydration does not meet that requirement.

Native iPhone 16 / iOS 18.6 Safari testing of the local Create tunnel API playground
found a 14px authorization input with no `--touch-form-font-floor`. With the
software keyboard visible, viewport scale remained approximately 0.85 at 85%
Page Zoom in portrait, and 0.75 at 75% in portrait and landscape, before and after
fresh focus. Those runs did not reproduce a focus zoom, but their computed font
size fails the requirement. The 85% landscape focus case and iPad/split-view
cases remain untested. Local search requires Mintlify login and was disabled;
its keyboard behavior was not certified. Owned preview processes and test tabs
were removed, and the prior Safari settings were restored.

The supported [Mintlify custom-script mechanism](https://www.mintlify.com/docs/customize/custom-scripts)
runs after interactivity. The reviewed
[public configuration schema](https://www.mintlify.com/docs.json) does not expose the internal
`integrations.customScripts.beforeInteractive` path. Do not ship an unsupported
configuration field or a late script while claiming the early guard is present.
Supported [per-page `playground: simple` or `playground: none`](https://www.mintlify.com/docs/api-playground/overview)
can remove the new endpoint request-builder inputs, but cannot establish compliance for site search and all
other controls. Documentation publication remains open pending a supported early
hook or a reviewed hosting solution and native verification.

A local fixed-upstream proxy prototype in `edge/prototype/` now inserts the exact
verified shared guard and first important CSS layer immediately after the validated
viewport, before bootstrap. Its 22 tests passed, covering parser boundaries, CSP,
protocol bypasses, authority normalization, cache responses, aborts and byte limits.
It preserves the reviewed CSP and rejects incompatible documents. A fresh audit
reported no vulnerabilities in its pinned parser graph on 2026-10-03 UTC.

Native iPhone 16 / iOS 18.6 Safari with the full software keyboard verified 19px
at 85% portrait and 22px at 75% portrait and landscape through this local proxy;
focus left viewport scale unchanged in each case. These are local simulator
results. Hosted delivery/cache behavior, 85% landscape, iPad/split view, search,
other editable variants and physical devices remain unverified. The parser checks
the original head; later body or dynamic provider viewport changes remain an
explicit trust assumption. `.mintignore` excludes the prototype and internal
verification records from the published site. No hosting or DNS change was made.

## Service and release gates

The clean `e0178345` candidate has [PR CI run 37094400359](https://github.com/jona62/rig-mvp/actions/runs/37094400359)
and [isolated process smoke run 37094421646](https://github.com/jona62/rig-mvp/actions/runs/37094421646)
in progress at this receipt refresh. No outcome, Linux release capacity pass or
sustained process-smoke result is claimed for this candidate. Earlier failures
below remain part of the release gate.

The stronger local debug capacity tests failed, including a preconnected run in
which all 512 streams started and later closed under control-plane overload.
Linux release tests at `98ee087c` failed the synthetic offer and raw 512-stream
gates: 42 capacity rejections plus 167 transport failures in the former, and 217
early stream closures plus 99 control rejections in the latter. A separate
preconnected run kept all 512 streams alive for sixty seconds with all 64,795
control calls successful, but little timing margin. That scoped pass does not
close the failed gates. Linux release run 37088466372 at `7b85dda3` then failed
all three gates under the unchanged limits. Synthetic load returned 4,427 valid
responses, 174 queue-deadline refusals and 836 transport failures among 5,437
realized calls. Mean execution-permit occupancy was 8.983 ms and mean queue wait
58.780 ms, with all eight permits occupied at peak. Raw startup reached 484 of
512 streams, with 451 early closures and 206 measured control refusals. The
preconnected run started 506 of 512, with six startup admission refusals, two
measured refusals and two early closures; measured control rate fell to 767.1/s.
Its mean held time was 10.209 ms and mean queue wait 26.125 ms. Ordinary-query p95
rose from 0.629 to 3.518 ms while all ordinary queries succeeded. These bounded
measurements attribute queue pressure, not a specific database or provider stage.
Fixed stage diagnostics are locally implemented for the next run. Two debug
saturation checks also failed their unchanged 100 ms ordinary-query bounds.

Linux release run 37090557209 at `573394dd` again failed all three unchanged
capacity gates. Synthetic traffic returned 5,177 valid grants, 54 capacity refusals
and 209 transport failures among 5,440 calls. Both watcher fixtures started all
512 streams, then lost 234 raw and 52 preconnected flows. Their control rates
were 743.55/s and 1,071.52/s, with 117 and 24 measured refusals. Preconnected
execution-held mean was 6.696 ms; transaction awaits accounted for about 67%
of held time. The fixed stage wall times include scheduling/pool waits, not
query-only execution. All 2,993 realized ordinary queries succeeded; p95 rose
from 0.361 to 2.137 ms. A minimal round-trip optimization is being tested under
the same admission locks, deadlines, workload and acceptance criteria.

The first actual relay ELF/systemd fixture failed without sufficient phase evidence.
Its repaired gate passed in CI run 37088466372: both disabled and enabled phases
completed ten samples over about five seconds, with no restarts or memory-limit
events and clean shutdown. Maximum sampled RSS was 5,337,088 and 6,868,992 bytes;
each phase peaked at ten descriptors and two tasks. The report records PR merge
`84059cac4da10bf33cfdcace5bd9ffef1d8671b5`; its Git tree is identical to head
`7b85dda3` (`eed4e08a6401809e1d71d997b78b6389a8008db0`). This establishes narrow
actual startup/idle behavior under the unchanged unit, with fixture control
refusing grants. It does not establish throughput, provider, DNS or fleet behavior.

The actual release-ELF startup gate also passed at `573394dd`, with clean
disabled/enabled idle phases and no restart or cgroup limit events. Maximum RSS
was 5,562,368 and 7,041,024 bytes. The fresh audit policy gate passed while the
reviewed RSA/Paste advisories remained visible and unpatched.

Hosted process smoke run 37088495106 failed at exact head `7b85dda3` before
measurement. Job routing confirms every ordinary/self-hosted CI job was skipped.
The isolated release relay/Caddy/primary fixture reached 160 live carriers but
only 27 of 40 required long flows, with 30 startup control errors. No sustained
HTTP/WebSocket/SSE or Stop result was obtained. Its 21 resource samples stayed
within the unchanged unit limits, without restart or memory-limit events, and
teardown was clean. Maximum sampled RSS was 31,227,904 bytes with 349 descriptors
and two tasks. New fixed status/stage diagnostics observe the actual control
authority, without changing startup or traffic criteria. Its ordinary health/list
probes do not establish customer-app p95. A full thirty-minute result remains required.

Guarded process smoke 37090573267 at exact `573394dd` also failed before
measurement: 160 live carriers, only 21/40 long flows, and 32 actual control
503 refusals. There is no sustained HTTP/SSE/WS, ordinary-query or Stop result.
Sampled RSS peaked at 31,580,160 bytes, with no restart/cgroup limit events and
clean teardown. These are retained failures, not successful process-load gates.

Independent review found a sibling-cookie injection/flooding path: filtering
response cookie domains cannot stop arbitrary customer JavaScript from setting a
shared parent cookie. Configuration requires exactly two DNS labels: an exact
PRIVATE PSL suffix with an exact ICANN suffix as its one-label parent, separated
from every configured control origin. This server check does not certify a
browser's PSL. The first-entry browser gate uses bound same-origin initiation,
a fresh committed sibling form POST, and a one-use probe-body secret. Its
stateless HMAC pass is bound to the nonce, policy and active Session, with fixed
expiry and no cumulative visitor-pass slots. Its pass remains separate from
viewer authorization. Independent source review found no remaining concrete
POST/HMAC/manual-entry blocker. Early
frozen-source Chrome and Firefox diagnostics pass basic entry, deterministic
fresh login, stale-site refusal, opaque-popup refusal and sibling Domain-cookie
denial. Those diagnostics predate the POST/HMAC refinements. Linux WebKit Public
entry passes; its manual Private initiation failed because the engine omits
`Sec-Fetch-User`. The reviewed uniform manual-form fix preserves exact Origin,
required site/mode/destination metadata, nonce and CSRF binding without claiming
proof of a human click. The final source-hashed candidate fixture now passes all
seven cases in each of Chromium 151.0.7922.34, Firefox 153.0 and Linux WebKit 26.5.
Each engine first rejects an untrusted CA, then keeps certificate verification
enabled. The independent prefix check also attempts a `__Host-` cookie with an
otherwise valid `Domain` equal to the current host; each engine rejects it, so
this result is distinct from refusing an invalid sibling or public-suffix Domain.
The source-bound receipt maps the accepted relay and executable harness hashes
to clean `e0178345`; the frozen debug binary SHA-256 is
`8b1076fdcf102ec5769b824e503d7986c930a1ab1f01f4c1109aa3da1dfaa7a9`.
The narrow trusted probe form allows self plus the exact reserved probe
origin so Chromium can follow the verified POST303-to-callbackGET200 sequence;
other documents retain self-only form policies. The earlier failure is retained.
The relay suite passes 80 tests and strict all-targets Clippy. This is a debug
test executable, real pinned Caddy, ephemeral fixture TLS and deterministic
identity responses; native Safari, production identity/TLS and deployment remain
unverified.
App delivery must wait for the supported browser's verified boundary. No actual
production content domain is configured, registered or added to the PSL.

Pending browser entry has an explicit availability residual: eight entries can
fill one tunnel's quota at a low request rate, denying fresh visitors while
existing signed passes remain usable. Entry and Probe phases each expire after
30 seconds, allowing nearly one minute of total retention. Before customer
enablement, operational edge deny/challenge controls, occupancy/refusal
monitoring, other-tunnel isolation and recovery must be verified. Memory caps
and ordinary high-request-rate alarms do not establish availability under attack.

Real PostgreSQL also showed that cancelling a SQLx admission future left a blocked
statement and earlier locks live beyond five seconds under the 30-second session
timeout. A scoped 600 ms admission deadline and transaction-local 300 ms statement
timeout now have tests for late-lock expiry, cancellation release, exhausted-pool
deadline, same-connection timeout restoration and nonyielding late completion.
The newer minimal owner-hint optimization removes only a preliminary owner
lookup. Explicit READ COMMITTED guarantees the final fresh snapshot without
changing a pooled connection's configured default; maintained identity writers
lock the parent account before child changes. A committed child provenance
downgrade during a lock wait is denied. The broader owner-disable finding was
withdrawn after correcting a test that rolled back rather than committed.
Rust 1.93.1 normal store tests passed (67), the actual-primary tunnel suite passed
(31), five actual identity/writer tests passed, and strict store all-targets
Clippy passed. Eight actual-primary gateway tests and strict affected all-targets
Clippy also pass after genuine proof setup. Capacity/process fixture preparation
and performance remeasurement remain open. The
latest cancellation test released earlier locks in approximately 288 ms while
the blocker remained held; the exhausted-pool deadline returned in approximately
602 ms. An earlier unfiltered ignored-test invocation failed
unrelated fixtures without their required test database variables; it is not
reported as a product pass. No global timeout, retry or capacity increase
is proposed. Runner-only soak variables are explicitly allowlisted as test-only
in the environment coverage guard and remain outside deployed templates.

Customer availability also requires real identity-provider checks, owned content
domain and trusted public HTTPS, supported operating-system/browser checks,
shared-edge load and recovery verification, and authenticated CLI publication.
The operational signing root is unenrolled. No release tag, operational private
key, unsigned customer release or public documentation push is prepared by this
review. The local service retains its existing permissions; encryption and access
policy do not sandbox the application or laptop.
