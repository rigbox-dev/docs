# Local tunnel documentation readiness

This is a private development review. The earlier v0.13 documentation publication
authorization in `preview-review.md` does not establish tunnel availability or
approve publication of these new pages.

## Reviewed sources

- Server API export: clean `be1859b59f6ac52b12ef6c599c5347d4f56f3ae0`, private draft PR 501.
- CLI reference: clean `5a7900191c11ce7205e89a958b52a6561d7eb33d`, private draft PR 206,
  prepared version 0.13.0. The earlier Linux manual CI run 37085587564 passed
  at `c17456f5ca0bd285faf193959c9c8f7ad25072f0`; it does not verify this candidate.
- Examples: clean `08c3d540252aef24ee556d85449122e9c3f39979`, held from public publication.
- The tunnel specification is extracted from the compiled gateway's offline
  public OpenAPI export. `tunnels-api-source.json` records its source revision,
  export digest, five operation digests and split-specification digest.
- The CLI reference comes from the canonical Clap exporter, with examples checked
  by the CLI's offline parser. Parser acceptance does not prove a runtime request
  succeeds or that the service is available.

### Current CLI reference binding — 2026-10-03 UTC

The current reference uses actual offline exporter output from clean CLI
`5a7900191c11ce7205e89a958b52a6561d7eb33d`, not a rewritten revision field.
The raw export contains 151 local and 129 workspace command records (1,709,586
bytes, SHA-256 `68f1ae85969a00986e44f2e6a82bffeafbd0c07b593d0ffc4243a32c5d4c1fb3`).
The maintained generator normalizes JSON; the checked-in command surface has
SHA-256 `48888084bd2183e282f8842ef43d8dec3012ca0188f9c0a2415c1282332d4455`.
Its parsed content is identical to the historical `ae37691` surface apart from
the revision. All 157 generated command-page bodies, navigation and example
inventories are unchanged; only their source-revision lines change.

The existing source-built exporter was executed directly, without Cargo. Its
provenance receipt is `/tmp/rigbox-cli-5a790019-command-surface-receipt.json`,
SHA-256 `c9b85549cb0b1a418546571a26a9ecab722ff27d46be606debcc8372f0970d2c`.
It was built during reviewed pre-commit validation; the four reviewed changed
source hashes match the committed `5a790019` source. All 455 tracked-file hashes,
the CLI HEAD and clean status matched before and after export. The executable
reads the revision from Git at execution; that string alone is not binary/source
proof. The earlier native/Rosetta receipts remain bound to `ae37691`.

Offline generator, source comparison, navigation, documentation and all 297
example-parser checks passed for this refresh. These checks perform no command
operations, credential exchange, Cargo build or Mintlify download. The changes
remain held from public publication. The checks establish neither positive CLI
WSS nor backend acceptance or capacity.
The API source receipt now binds the actual `be1859b5` gateway export described
below; a later backend revision or digest alone cannot rebind its specification. Historical
`ae37691` bytes are preserved separately in
`/tmp/rigbox-cli-ae37691-docs-command-surface-before-5a790019.json`.

### Current API source binding — 2026-10-03 UTC

The locked native Rust 1.93.1 gateway was compiled and executed with
`cargo run --locked --offline -p rig-gateway -- --print-openapi` on clean server
`be1859b59f6ac52b12ef6c599c5347d4f56f3ae0`. Its actual stdout contains
446,741 bytes, SHA-256
`30f6f3a8fe8449b38cfbdcfa429b6d17c934a81075480618bef4c2b5b386d728`.
Tracked source hashes, HEAD and clean status were unchanged across the export.
The frozen native export receipt is `/tmp/rigbox-pinned-be185-openapi-export.json`,
SHA-256 `a9034e5aaefc8deb0059a9baf10ee2afffb3ed2edc4d020df423158c65de59ad`.
Its bytes equal the historical `52c2c1d4` export. This used isolated reduced-symbol
output; it is not a hosted or runtime proof.

The maintained generator extracted the same five tunnel operations and component
closure: `openapi/tunnels-api.json` and all operation hashes are unchanged.
Only the source receipt and this readiness record change. Historical failures
below remain retained. At earlier server `52c2c1d4`, all 568 ordinary Rust tests in the three affected server
packages, strict all-target Clippy for those packages, 56 admin tests and 17 audit
helpers passed locally. [Normal CI run 37107356997](https://github.com/jona62/rig-mvp/actions/runs/37107356997)
completed with failure; its actual merge checkout has the same tree as that historical
branch commit. The retained Linux OpenAPI contains exactly the same 446,741 bytes,
the merge revision and an empty post-export status file. Its artifact receipt is
`/tmp/rigbox-ci-52-openapi-source-receipt.json`, SHA-256
`f0133736403d6a84bf0bffd6e81021d5de5696cce109ef6fd984d987ac8ae324`.

PostgreSQL 15 passed 41 lifecycle/revocation, six guarded-BEGIN, four COMMIT/drop,
one cancellation-classifier and five immutable-identity tests. Gateway primary
integration passed 18/19; the blocked-admission fixture failed the unchanged
ordinary-query 100 ms bound at 229.542 ms. All three mandatory release capacity
gates failed. Their limits and assertions remain unchanged; the latency cause is
under investigation. The separate workspace Rust/all-target Clippy, frontend,
admin and configuration/migration jobs passed. Actual release ELF/unit startup
and journald capture passed through the strict identity-bound parser.

The [isolated short process smoke](https://github.com/jona62/rig-mvp/actions/runs/37107614632)
passed all ten browser preparations, the simultaneous initial 160-carrier gate,
all 40 long flows, ten seconds of HTTP/SSE/WebSocket traffic, ten Stop checks and
clean teardown. Its fixture identity and connector do not establish shipping CLI,
real-provider, customer-app p95 or fleet behavior. The same-head
[thirty-minute soak](https://github.com/jona62/rig-mvp/actions/runs/37108322532)
completed with failure. Its retained fixture reports 216,065 finite HTTP
completions with 59,976 errors, and 576,696 measurement control responses with
17 errors, all 503s. Ordinary health and tunnel-list probes each completed
18,000 calls without errors; all ten Stop checks passed. The actual relay
remained running without restart or OOM and shut down cleanly. The fixture
result has a null measurement after the fixture failed, so it provides no exact
measured duration or retained baseline comparison. The first fixture error site
was not retained; the reported errors would fail the unchanged validation.
The identity-verified
journal tail contains 32 valid cumulative aggregates and reached its bound;
it cannot identify individual failed requests or establish their cause.
The receipt is `/tmp/rigbox-ci-52-process-thirty-minute-receipt-r1.json`, SHA-256
`891f04d92644d6bd7b157782ce2d20533df71257a74c721d7f01f0006b1b8b75`.
Capacity and the remaining production gates stay open. No public publication
occurs.

### Current implementation and profiling — 2026-10-03 UTC

Current private server `380bc8a0` retains the reviewed acquire-before-accept
socket fix, after integrating main `ed576371` with pinned SSH host checks and
unchanged tunnel deployment lanes. All 53 ordinary gateway tunnel tests and
strict all-target gateway/runtime Clippy passed locally for its `f85f8f52` parent.
The accepted-connection
64-slot cap, parser bounds and deadlines are unchanged; kernel queue waiting
precedes the eight-second accepted-connection timer. The relay caller budget
bounds waiting but does not establish immediate backend cancellation.
[Current full hosted CI](https://github.com/jona62/rig-mvp/actions/runs/37117258038)
is running on this exact branch head. This CI-only change runs six mandatory
tunnel/identity PostgreSQL suites with the shipping release profile; their
selectors, assertions and timing limits are unchanged. Ordinary debug workspace
tests, strict Clippy and all three release capacity gates remain required.
The API receipt continues to bind the actual compiled `be1859b5` export.
Test-only soak reporting retains the
caught failure stage and completed or partial elapsed time. This does not identify
the earliest background error or relax validation; no new hosted soak pass is claimed.

[The completed be1859b5 database job](https://github.com/jona62/rig-mvp/actions/runs/37116252559/job/111183536252)
passed 40 of 41 lifecycle tests. The cumulative-budget fixture's active-CALL age
observation failed with `RowNotFound`; its two callers cannot be distinguished
from the retained log. This is not a demonstrated timeout-result assertion failure.
All three release capacity gates failed: synthetic traffic had 210 control 503s
out of 4,896 requests, with zero transport errors, and both watcher fixtures
started 483 of 512 streams. The new CI dispatch cancelled the remaining jobs
after this database job had completed; no overall be185 CI success is claimed.
The qualified receipt is `/tmp/rigbox-ci-be185-qualified-receipt.json`, SHA-256
`264dd31a4d3baf1c1483dda2847c6287ff9a0c881c6f132f21e6e1615919c066`.

The separate diagnostic `5dbb3645` reuses only exact-owner viewer identity facts,
retaining all denial predicates, source checks and locked final authorization.
Baseline primary checkout health checks are restored. Owned native PostgreSQL
17.7 passed nine lookup tests, 21 gateway tests, one separate SQLx smoke and one
separate blocked-headroom test; package checks and strict all-target Clippy passed.
The cluster was stopped and removed and executed source hashes stayed unchanged.
Its receipt SHA-256 is `0773281bc5dc8acd50be730f5d81e3e9c242d2366968d3acf48af846fdf7a45c`.
The first native attempt retained two fixture failures: an impossible verified
identity with a NULL timestamp and two global profiler subscribers in one process.
The corrected schema-valid denial case and separate profiler processes preserve
the same denial, workload and timing assertions. The small native plan executes
two rather than four identity scans, while the viewer table still executes a scan;
this is not a speed or Linux capacity claim. The frozen 891-source ledger and
seven diagnostic guard tests pass. [Its Linux query-only comparison](https://github.com/jona62/rig-mvp/actions/runs/37117418885)
is running; this candidate remains outside app PR 501.

The test-only `be1859b5` fix adapts the canonical admission migration to strictly
generated account-deletion fixture schemas. Production SQL is unchanged; every
migration is retained, with only the adapted migration checksum recomputed.
Owned native PostgreSQL 17.7 passed all 13 data-store deletion tests, ten
worker/route tests and six ordinary schema-safety guards. Package checks and
strict all-target data-store/auth Clippy passed. The commit/source proof is
`/tmp/rigbox-account-fixture-fix-commit-proof.json`, SHA-256
`5541fc9c1f7a5a4eb88010cb0503b7c5cd17b805eaa766d9dfd2e6bf2d99d6a6`.
The owned cluster was stopped and removed. This does not establish Linux success.

[Completed normal CI at f85f8f52](https://github.com/jona62/rig-mvp/actions/runs/37114765244)
passed all 41 lifecycle/revocation, six BEGIN, four COMMIT/drop, one classifier,
five identity and 19 gateway primary tests. The account-deletion suite failed
all 13 tests while applying the admission function: its isolated schemas had no
`public.tunnels` row type. That is the reproduced failure addressed above.
All three release capacity gates still failed. The synthetic gate issued 5,440
requests, with 5,337 successful responses and 103 503s, zero transport errors,
and all 250 ordinary queries successful with an 8.149 ms maximum. The two
watcher fixtures started 507 and 509 of 512 streams; startup control 503s mapped
to five and three content 404s. Simultaneous-connect measurement had 132 control
503s and ended with 243 active local streams. Preconnected measurement had all
64,920 control calls successful and no carrier/local early closes, but its
startup still failed. All lease renewals and ordinary queries succeeded and
teardown was clean. Separate normal jobs passed. Its clean Linux API export
matches the same 446,741 bytes. The qualified receipt is
`/tmp/rigbox-ci-f85-qualified-receipt.json`, SHA-256
`6cbeb24bba690317be2982f9bc823ee49107d707d9ecfc5e02b960d83cebdd1f`.

[Historical normal CI at12c4871c](https://github.com/jona62/rig-mvp/actions/runs/37113473051)
completed with failure. Its actual merge checkout `f3e4d6dc` has the same tree
as that branch head. All other normal jobs passed, including workspace Rust and
Clippy, frontends, admin, scoped dependency review, configuration/migrations and
edge/actual ELF-unit-journal checks. Lifecycle/revocation passed 40/41; the
repeatable-read-default race hit the unchanged statement timeout and failed its
expected-result assertion. Its cause is not attributed to concurrency or infrastructure.
All three mandatory release capacity gates failed: the synthetic test had 4,929
successful responses, 158 503s and 353 transport errors out of 5,440. The two
watcher fixtures started 495 and 494 of 512 streams; the simultaneous-connect
case ended with 190 active local streams, and the preconnected case with 494.
Lease renewals and ordinary queries succeeded; preconnected app bytes before
the burst remained zero. Those results precede the socket fix and do not prove
current-head behavior. The qualified receipt is
`/tmp/rigbox-ci-12c-qualified-receipt.json`, SHA-256
`2d5f463c774040dbe4d17372c114e352cfe395dd905e95c565152c010f87bf08`.
A separate native lifecycle attempt passed 28 tests but correctly refused 13 at
its existing endpoint-isolation guard; it cannot stand in for full CI validation.

The native PostgreSQL 17.7 counter baseline had 74 connection drops/transport
errors and seven 503s out of 5,440 requests. The reviewed acquire-before-accept
candidate passed the unchanged native gate with all 5,440 requests successful.
This does not establish Linux capacity. [Its default-debug Linux diagnostic](https://github.com/jona62/rig-mvp/actions/runs/37112232239)
removed transport errors but issued only 3,264 requests, below the unchanged
4,800 minimum; it returned 1,364 503s. Its blocked ordinary query reached
187.717 ms against the unchanged 100 ms bound. Backpressure and connection
checkout remain unresolved; the profiling collector's overhead is included.

The shipping socket change follows the independently reviewed minimal patch;
its full current-head capacity results remain pending.
[The identical release-optimized comparison](https://github.com/jona62/rig-mvp/actions/runs/37112911933)
at `275777bafecee0da9aa341a6de6d43f6fb02bf71` completed with failure, retaining
source, workload, caps, deadlines, database health checks and CPU budget. Its
compiler artifact confirms optimization level 3 and disabled debug assertions.
The blocked ordinary-query gate passed at 0.727 ms. The synthetic test issued
4,896 requests, passing the unchanged 4,800 count gate, but failed its unchanged
all-success assertion with 4,673 successful responses and 223 503s. Drops and
transport errors remained zero; all 250 ordinary queries succeeded, with a
22.525 ms maximum. All tracked profile spans drained without structural faults.
The release archive is `/tmp/rigbox-linux-profile-275.zip`, SHA-256
`f02c38ae5d30fd927768f04fc3ed0c4ee492df68acb6de4a1f7b03a681e444d8`.
The retained debug/release comparison is
`/tmp/rigbox-linux-release-health-ping-comparison.json`, SHA-256
`b9ac332ec7cb88f58d4410a60b9905e6468ba1baabb7b363d0e8f4a67ee7ea92`.

[A diagnostic-only checkout-health comparison](https://github.com/jona62/rig-mvp/actions/runs/37114124928)
completed with failure at `8b43b07062206abfdd09ad3617d0fb58e161c88a`. It disables the
primary pool's checkout ping and therefore also the smoke pool derived from its
options. SQLx return cleanup, background/explicit replica checks, original
security predicates, deadlines, workload and CPU budget remain intact. Seven
guard tests and native strict gateway/data-store Clippy passed. The unchanged
synthetic gate issued 5,439 requests, with 5,241 successful responses and 198 503s;
it failed its all-success assertion. Drops and transport errors remained zero.
The blocked ordinary-query gate passed at 0.596 ms; all 250 ordinary queries in
the synthetic gate succeeded, with a 33.37 ms maximum. All profile spans drained
without structural faults. The retained archive is
`/tmp/rigbox-linux-profile-8b.zip`, SHA-256
`16b7c3e8e20071b1f5b105d1fa47eb6404ff8b1b25734cc10ad731bd64c51c63`.
This result does not establish sufficient capacity. The checkout-health
experiment remains outside the shipping implementation branch.

Three additional stale-connection guards passed on an owned copy of that
diagnostic source with native PostgreSQL 17.7: lookup and post-source-verification
connection loss denied admission, separate subsequent requests reconnected with
the required pool settings, and loss of an executed query result did not replay
its marker. Recovery HTTP completed before the replacement session was inspected.
Strict all-target gateway Clippy also passed. The receipt is
`/tmp/rigbox-stale-primary-native-result.json`, SHA-256
`77d202389595b184d5a8aea6ab876098e820e5dbfb59d309a8348046f5f66cb8`.
These tests are not yet integrated into the implementation or diagnostic branch.
They establish native functional behavior, not PostgreSQL 15 Linux capacity,
production recovery, or lost-COMMIT-response behavior.
All production and publication gates remain open.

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

The clean `39b4f39c` candidate contains the guarded BEGIN and relay diagnostic
changes described below. Its completed [PR CI run 37097118952](https://github.com/jona62/rig-mvp/actions/runs/37097118952)
failed: the debug primary integration suite passed nine tests and failed two,
and all three unchanged release capacity gates failed. The PR merge checkout
`a8f5e02c7e93a21a47e846ef1404037965401ce7` has the same reviewed file tree.
Broad Rust/check/lint, workspace tests, configuration/migration, guarded-BEGIN/identity,
all four frontend builds and actual ELF startup/Caddy/isolation gates passed.
Later database fixtures were skipped after the debug failure; the separate
process-soak job was skipped in this normal run. The scoped audit passed with
the reviewed RSA/Paste exceptions still visible. The Rust 1.93.1 source-aware
offline gateway export completed with 151 paths and the same full-export SHA-256
as `e0178345`, leaving the five generated tunnel operations and split specification
unchanged.

The blocked-admission debug check returned seven 200s, 56 complete 503s and one
500, failing its expected 200-or-complete-503 assertion. Its ordinary-query maximum
was 122.116 ms, above the unchanged 100 ms bound. The slow-source debug check also
failed its ordinary-query 100 ms timeout. Genuine browser barrier preparation
passed; it does not establish sustained capacity.

Release synthetic traffic realized 5,437 of 5,440 scheduled calls: 3,190 valid
grants, 227 control 503s and 2,020 transport/timeout errors. Mean execution-held
time was 12.572 ms and queue wait 80.721 ms. All 249 realized ordinary queries
succeeded; under-load p95 was 3.847 ms and maximum 40.784 ms.

The raw 512-connection/request burst established all carriers but only 505/512
streams; 498 remained at measurement end. It recorded seven startup control
503s, seven measured control 503s and seven early stream/carrier closures. The
37,943 successful measured calls among 37,950 realized calls yielded 632.49/s.
The preconnected 512-request burst established all carriers but only 509/512
streams; 505 remained at measurement end. It recorded three startup control 503s,
four measured control 503s and four early stream/carrier closures. The 38,527
successful measured calls among 38,531 realized calls yielded 642.17/s. Each
fixture renewed 416 leases with zero lease failures and shut down cleanly, but
failed its unchanged startup/survival gate. All realized ordinary queries passed
(2,993 raw and 2,994 preconnected); under-load p95 was 5.031 and 4.234 ms, with
maxima of 31.274 and 37.154 ms respectively. Measured relay aggregates recorded
seven raw and four preconnected admission refusals at `send_headers`, with the
same numbers of flow `control_error` terminations. Stage wall times include
pool waits and scheduling; they do not establish query-only cost, a root cause
or a performance improvement.

The separate [ten-second actual-process smoke 37097140431](https://github.com/jona62/rig-mvp/actions/runs/37097140431)
failed at exact clean `39b4f39c`: all ten genuine browser preparations and initial
160-carrier readiness passed, but only 26/40 required long flows became ready.
The 176 attaches are cumulative, not a simultaneous-live count. Startup completed
6,001 control 200s and 19 control 503s; the gateway diagnostics recorded exactly
19 execution-wait expirations. Measurement remained null, with no sustained or
Stop result. Twenty-one samples peaked at 31,440,896 RSS bytes, 336 descriptors
and two tasks, without restart or memory-limit events; actual ELF identity and
clean teardown passed. Execution-held mean was 8.011 ms; transaction, viewer and
tunnel lookup awaits averaged 5.137, 2.440 and 1.578 ms respectively. These
include pool waits and scheduling and do not isolate database query cost. The
process artifact still lacks relay journal aggregates, so pre-permit cancellation
and watcher termination causes cannot be inferred.

A subsequent combined preliminary tunnel/optional-viewer lookup has a frozen
local receipt from dirty source under `39b4f39c`, before the separately assigned
typed-503 correction. Its 36 actual-primary store tests, 15 actual-primary gateway
functional tests, 67 normal store tests (157 ignored), 47 gateway tunnel unit
tests (19 ignored), strict store/gateway all-targets Clippy and formatting passed
on Rust 1.93.1. The receipt uses isolated PostgreSQL with injected source-principal
and provider liveness, not live identity-provider verification. Invalid viewer
cookies preserve tunnel metadata; Public admission ignores viewer cookies and
source liveness. Final fresh authorization after all existing locks remains
unchanged. The combined lookup removes a duplicate preliminary round trip when
an eligible cookie is supplied; no performance rerun or speedup is established.
This frozen receipt does not validate later source edits.

The historical premerge admission-status candidate is source-bound to app commit
`109f89f4d0e3e55328359531625acbb802bb4d6b`. The typed-503 receipt was recorded
against dirty source under `39b4f39c`; all 13 frozen source hashes match that
premerge commit. Its 36 actual-PostgreSQL tunnel tests, five guarded BEGIN tests,
one actual non-cancellation SQLSTATE classifier test and 68 normal store unit
tests passed on Rust 1.93.1. The eleven admission-race tests are included in the
36, rather than additional tests. Four new actual-primary gateway status tests
and post-change strict all-targets Clippy were unexecuted locally at `109f89f4`;
the lint attempt stopped at toolchain preflight without linting this source.

The typed marker covers the bounded 600 ms admission deadline, late successful
completion and admission-bound database error `57014`. That SQLSTATE includes
explicit query cancellation and does not uniquely prove a statement timeout.
Exactly two internal gateway admission mappings use generic 503 for that marker;
other storage/lookup failures remain 500 and authorization denial remains 403.
Independent source review found the locked admission body unchanged. These
results establish neither the cause of `39b4f39c`'s unexpected 500 nor a capacity
improvement. Receipt SHA-256 values verified against the preserved files are:

- `/tmp/rigbox-typed503-validation.json`: `c34ab8b460cb964f30635ea03022177a7cb79340e279e7ae37fecb5a9df87082`.
- `/tmp/rigbox-admission503-independent-review.json`: `d4952ca551fe53a54e5a56f4db582d0301f2e332180662a53acc044f529a820f`.

Private merge integration is pending CI. The API source and specification receipts
above retain their original revision; this refresh makes no current merged-export
or merged-specification claim.

Bounded journal capture passed 26 journal helper, 11 process-soak helper and 22
binary-runtime helper tests, plus Python compilation, function-size and diff
checks. These are local offline helper results. Hosted systemd journal capture
has not executed, and the exact `39b4f39c` smoke contains no retained journal
aggregates. Neither change relaxes the existing workload or acceptance criteria.

The clean `e0178345` candidate failed [PR CI run 37094400359](https://github.com/jona62/rig-mvp/actions/runs/37094400359)
and [isolated process smoke run 37094421646](https://github.com/jona62/rig-mvp/actions/runs/37094421646).
The PR checkout `b2f30bd476547f4db010c753c6f6416262e2622c` has an identical tree
to the reviewed head. The scoped debug primary integration suite passed eight
tests and failed three: blocked-admission ordinary-query headroom, slow-source
ordinary-query timeout and browser barrier preparation. The last prepared only
510/512 carriers, with 21 control 503s and one 500, and delivered zero app bytes.
All three unchanged release capacity gates also failed. Earlier failures below
remain part of the release gate.

The release synthetic offer returned 2,803 valid grants, 311 capacity refusals
and 2,326 transport errors among 5,440 calls. Mean execution-held time was
14.344 ms and queue wait 88.642 ms, with all eight permits occupied at peak.
Raw startup reached 508/512 streams; all 508 closed early, as did all 512
carriers. The 5,947 completed measured control calls were successful, but
realized control rate fell to 99.11/s; startup had four control refusals.
Preconnected startup reached 503/512, with nine startup refusals, one measured
refusal and 65 early stream losses; 438 remained at measurement end and control
rate was 557.32/s. These are failed workload gates despite successful lease
renewals and clean teardown. All realized ordinary queries succeeded, but
under-load p95 rose to 3.667, 3.146 and 4.503 ms respectively; raw maximum was
329.277 ms. Stage wall times include pool waits and scheduling, not query-only
execution. The subsequent guarded-BEGIN remeasurement at `39b4f39c` also failed
all three unchanged capacity gates above; these failures remain open.

The guarded BEGIN validation receipt binds reviewed dirty source hashes under
`82abf37b70426f5fc3c88b2bb2ab4ed3b51bdc2f`, not a clean release revision. Fixed
READ COMMITTED BEGIN and the transaction-local 300 ms statement timeout now use
one maintained SQLx SimpleQuery round trip; a starting-only close-on-drop guard
closes a cancelled or failed starting connection. The 600 ms outer admission
deadline and authorization locks/checks remain unchanged. Five guarded cleanup/pooling
tests, two manual unguarded baselines, 31 configured primary tunnel tests, five
identity tests and 67 normal store tests passed, with 151 ignored in the normal
invocation; strict store Clippy and formatting also passed on Rust 1.93.1.
Observed cancellation-to-backend-close times were below 1 ms after early blocker
release and 299 ms with the blocker held. Error `22012` closed in 2 ms and
timeout `57014` in 306 ms; normal success retained the backend and restored
the 30-second/repeatable-read defaults. These fixture durations are not universal
backend teardown bounds or a demonstrated capacity/performance fix.

The subsequent relay candidate adds fixed cumulative control-stage and terminal
outcome counters, plus separate session/flow termination reasons. Snapshots
retain no request identifiers, credentials, URLs or error text. Changed
aggregate logs have at least five seconds between observations, weak ownership
and saturating counters; authorization and capacity criteria remain unchanged.
Fixture phase deltas describe completion windows, while maxima retain lifetime
scope. All 89 relay tests, one gateway phase-delta test, three-package check and
strict all-targets Clippy passed on Rust 1.93.1.

Fresh browser acceptance passed seven cases per engine in Chromium 151.0.7922.34,
Firefox 153.0 and Linux WebKit 26.5 against frozen debug test binary
`d21e4df1beeaf58ee1d495780cc92e64057d581f76fd02f551d13ed5ba891a3a`,
relay source aggregate
`343ca8a4ddbee8f1aadd511e44543fd5061ad0a79389813eae96894cab9afd01`.
All 67 files in the frozen relay build manifest still match clean `39b4f39c`,
including relay/protocol/carrier sources and the dependency lock. The frozen
binary was built from the earlier dirty `82abf37b` checkout; matching source
hashes bind this acceptance to the clean candidate's identical reviewed source,
not to a newly built release binary.
Verified fixture TLS and untrusted-CA refusal passed in each engine. Native
Safari, real provider, deployed TLS and release-ELF throughput remain unverified.
Earlier failures are retained; sustained Linux capacity was remeasured on this
candidate and failed all three unchanged gates above. Browser acceptance does
not close those workload gates.

At `e0178345`, actual release-ELF startup passed the disabled and enabled
five-second idle phases under the unchanged production unit. Each had ten
samples, ten descriptors and two tasks; maximum RSS was 5,431,296 and 7,151,616
bytes, with no restart or cgroup memory-limit events and clean teardown. The
scoped fresh-audit policy also passed while the reviewed
RSA `RUSTSEC-2023-0071` findings remained unpatched and the Paste
`RUSTSEC-2024-0436` warning remained visible; the exception review expires
December 31, 2026. Neither gate proves
throughput or deployed behavior.

The separately guarded ten-second smoke at exact `e0178345` passed genuine
browser-boundary setup for all ten fixture accounts and established the
required 160 carriers, but only 25/40 long flows became ready. It failed before
measurement with 22 actual startup control 503 refusals. There is no measured
HTTP/SSE/WS, ordinary-query or Stop result. Twenty-two resource samples peaked
at 31,408,128 RSS bytes, 339 descriptors and two tasks, with no restart or cgroup
limit events and clean teardown. The fixture uses the actual release relay ELF,
unchanged unit, pinned Caddy, real isolated primary and canonical test connector;
identity evidence is mocked. Its health/list probes do not establish
customer-app p95, real-provider, public-DNS or full-CLI success. The full
thirty-minute soak remains open.

The updated CLI source passed required local hooks at `ae37691e`.
[Linux manual CI 37095697813](https://github.com/rigbox-dev/cli/actions/runs/37095697813)
completed successfully at 2026-10-03 04:16:11 UTC: check, strict all-targets
Clippy, workspace tests and Python helper/release suites passed. The library
unit result was 889 passed and one optional example-planner test ignored.
Its two new black-box checks launch the Cargo-built production command on native
Darwin arm64/Rust 1.95.0 with isolated preferences and a sentinel credential. Twenty
complete repeated suites passed, totaling forty tests. Without consent neither
loopback endpoint receives a connection. With consent the API sees one TCP
connection and one certificate-rejection alert, zero completed TLS handshakes
and zero decrypted HTTP bytes; the local app sees only one TCP preprobe and zero
HTTP bytes. Both runs emit no Ready event or secret output. Children and listeners
have bounded cleanup; host DNS and trust stores are unchanged. This proves the
normal source-built command's negative API-TLS and consent behavior, not a
signed/published release artifact or positive CLI WSS. The 297 generated command
examples parse offline. The optional example-planner fixture was ignored by the
hooks and Linux CI without its separately configured examples checkout. A
separate native Darwin/Rust 1.95.0 run against clean examples `08c3d54` passed
`advertised_examples_match_the_deployment_planner` with one passed and 889
filtered tests. The repaired `check-related-repositories.sh` wrapper also ran
the exact one-test gate and rejects empty/nonpassing selections. That offline
local result is separate from Linux's ignored test; it performs no deployment
and does not prove service runtime acceptance.

### Translated Intel CLI refusal checks — 2026-10-03

Clean CLI revision `ae37691e719753ea0eec71ba27ce12dce750849e` passed both real-command integration tests on macOS 15.5 (24F74), arm64, using existing Rosetta (`sysctl.proc_translated=1`). Rust 1.95.0 built `x86_64-apple-darwin`; the test runner was `arch -x86_64`, with the default unoptimized/debuginfo profile. Only the pinned Rust target standard library was added; host DNS and trust stores were unchanged.

`cargo test --locked --offline --target x86_64-apple-darwin --test tunnel_black_box -- --nocapture` passed **2/2**, with no failures or ignored tests (2.43 seconds):

- `shipping_command_rejects_untrusted_api_before_credential_or_app_http`: one API TCP connection and certificate rejection, zero completed TLS handshakes or decrypted HTTP bytes; one expected local TCP preprobe, zero local application HTTP bytes. No Ready event or sentinel secret output.
- `unattended_command_requires_consent_before_any_endpoint_connection`: zero API or local endpoint connections. This covers unattended default-Private exposure acknowledgment, not the separate Public-policy CAS acknowledgment.

`cargo clippy --locked --offline --target x86_64-apple-darwin --bin rig --test tunnel_black_box -- -D warnings` also passed. The initial compilation failed with **ENOSPC before tests ran**; its log is retained. An unchanged-profile retry passed after free space recovered; the cause of that recovery is unspecified.

Independently verified SHA-256 values:

- Cargo-built production `rig`: `f446e527583314405131ea96a629ff9a9724c93f3d5379110c805137323379bc`.
- Integration-test executable: `f1bc39fab22e208b82af43de104d139559618e81071bc57d85829fdea19a8812`.
- Test source `tests/tunnel_black_box.rs`: `2a41aed84c3015f6c22ab374d959f618e4712bcb9b47ca2d9ee65b81de052baa`.
- Receipt: `494e04cb85f2d4a8a55d2b914cdd51addc3de9bbf8166a90b2ae067f8b961735`.

The receipt at `/tmp/rigbox-cli-ae37691-rosetta-acceptance.json` binds both Mach-O x86_64 executables, five source/manifest files and three logs; all hashes matched, and the checkout remained clean. Verification result: `/tmp/rigbox-cli-ae37691-rosetta-evidence-verification.json`.

This exercises the normal Cargo-built production command with sentinel credentials and owned loopback fixtures. It does not establish physical Intel execution, signed/published release-artifact behavior, positive CLI WSS connectivity, or acceptance through a real public edge.

### Earlier server validation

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
These earlier measurements preceded the fixed-stage diagnostics used in the
later runs above. Two debug saturation checks also failed their unchanged 100 ms
ordinary-query bounds.

Linux release run 37090557209 at `573394dd` again failed all three unchanged
capacity gates. Synthetic traffic returned 5,177 valid grants, 54 capacity refusals
and 209 transport failures among 5,440 calls. Both watcher fixtures started all
512 streams, then lost 234 raw and 52 preconnected flows. Their control rates
were 743.55/s and 1,071.52/s, with 117 and 24 measured refusals. Preconnected
execution-held mean was 6.696 ms; transaction awaits accounted for about 67%
of held time. The fixed stage wall times include scheduling/pool waits, not
query-only execution. All 2,993 realized ordinary queries succeeded; p95 rose
from 0.361 to 2.137 ms. Subsequent round-trip changes have the scoped local
validation described above; capacity remains open under the same admission
locks, deadlines, workload and acceptance criteria.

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
Clippy also pass after genuine proof setup. Later capacity and process gates
failed at `39b4f39c` as recorded above. The subsequent combined lookup and journal
helper changes have no performance remeasurement. The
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
