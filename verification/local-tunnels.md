# Local tunnel documentation readiness

This is a private development review. The earlier v0.13 documentation publication
authorization in `preview-review.md` does not establish tunnel availability or
approve publication of these new pages.

## Reviewed sources

- Server API export: actual clean main CI checkout of merged repair PR 521 at
  `68a615a1ec2abfb157d1ce0aa4d8734ba8fa1573`; earlier merged `4ad9695a` and native `99a80361`
  export and runtime qualifications remain separately recorded below.
- CLI reference: clean `722c420453a08025485aad25f3aa7c30aee1dec1`, whose tree
  matches merged PR 206 at `f590f571ec2578a7b667121f83adc78989a86734`,
  prepared version 0.13.0. The earlier Linux manual CI run 37085587564 passed
  at `c17456f5ca0bd285faf193959c9c8f7ad25072f0`; it does not verify this candidate.
- Examples: clean `08c3d540252aef24ee556d85449122e9c3f39979`, held from public publication.
- The tunnel specification is extracted from the compiled gateway's offline
  public OpenAPI export. `tunnels-api-source.json` records its source revision,
  export digest, five operation digests and split-specification digest.
- The CLI reference comes from the canonical Clap exporter, with examples checked
  by the CLI's offline parser. Parser acceptance does not prove a runtime request
  succeeds or that the service is available.

### Merged app source and load-report policy — 2026-10-03 UTC

Server/UI [PR 501](https://github.com/jona62/rig-mvp/pull/501) was squash-merged
at `4ad9695a3d73ff35fdbc45561f3b03ab28b4a938` on 2026-10-03 at 19:05:48
America/New_York. Its tree `85b67a6ae80f8a93ea37b206cc8e5134529e4cba` exactly
matches reviewed head `6a52f8b20db7ee005eceb08922c1fad1b294651f`.
Only `.github/workflows/ci.yml` changes between functionally qualified `99a80361`
and that reviewed head. The user explicitly authorized merging without waiting
for load-test success. The three original release workloads now record failures
through `continue-on-error`; their commands, offered load, assertions, deadlines,
limits and durability settings are unchanged. Functional, access-control,
dependency and deployment checks remain required. No capacity pass or removal
of an exposure acknowledgement is inferred from the merge.

The frozen merge receipt `/tmp/rigbox-app-merged-4ad9695a-receipt.json` has
SHA-256 `760344b04209859f14f5449f04f280fb17cdce9f508e60fa02229bed3f3f7a7d`.
[Production deployment 37160642813](https://github.com/jona62/rig-mvp/actions/runs/37160642813)
and [main CI 37160642979](https://github.com/jona62/rig-mvp/actions/runs/37160642979)
started at this exact merge revision. Their terminal results and the deployment
repair are recorded below; neither merge nor build progress establishes activation.
The redundant premerge PR run 37160566536 at `6a52f8b` was confirmed cancelled.
The feature can deploy disabled while the owned content domain and signed CLI
release prerequisites remain open. Documentation and examples remain unpublished.

### Initial deployment failure and merged repair — 2026-10-03 UTC

The initial production run at `4ad9695a` failed at gateway environment validation:
`CLERK_CONSOLE_ORIGIN` was required by the template but absent from the existing
environment. The compute canary deployed and passed verification. Live pytest
selected 134 tests and completed with 125 passed, nine skipped and seven warnings
in 190.35 seconds. The failed gateway job performed only read-only preflight and
local rendering before validation; gateway synchronization and service restarts
never ran. Its successful fleet-summary job is not independent fleet-health proof.
Anonymous verified HTTPS responses remained HTTP `200` and byte-identical to
baseline; public OpenAPI remained at 148 paths without the three tunnel paths.
The effective rendered environment reported the content domain absent.
Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-deploy-4ad9695a-jvvb016f/terminal-qualification.json`
has SHA-256 `1af3981203771ad62efe08c62373d47c86ea4d2489137f1155d8ee19636b352e`.

Repair [PR 521](https://github.com/jona62/rig-mvp/pull/521) was merged at
`68a615a1ec2abfb157d1ce0aa4d8734ba8fa1573` on 2026-10-03 at 19:37:53
America/New_York. Only the Python deployment renderer and its tests change from
`4ad9695a`; server, frontend and API schema sources are unchanged. When absent,
the renderer supplies the existing runtime default `https://rigbox.dev` for the
console origin, preserving explicit settings and required validation. The old
compatibility fixture had incorrectly supplied the new key; its corrected absence
reproduced the production error before the fix. Eleven configuration, three
secret-masking and four config-redaction tests passed after the repair, followed
by an independent read-only review. The Linux/systemd isolation script refused
before any action on macOS and is not claimed as a fresh local pass.
Receipt `/tmp/rigbox-console-origin-fix-qualification.json` has SHA-256
`a7b00ffe28dfdf66a75523bf3206cea6e36c05c54418e8da976e83f03f12a4ec`.
The reviewed and squash-merged trees match; merge receipt
`/tmp/rigbox-console-origin-repair-merge.json` has SHA-256
`ac20e7de22470662dbfcb1d25abb6be830512a9203ef2066eaa98ee8a1081509`.

[Repair deployment 37162392040](https://github.com/jona62/rig-mvp/actions/runs/37162392040)
completed successfully at exact `68a615a1`: 17 jobs passed, none failed and the
single-node rolling job was skipped as expected. Compute canary and gateway
health checks passed, including migration-bundle verification and gateway
environment validation. The catch-up deployment used the last successful
deployment as its baseline and deployed both gateway and compute binaries.
Live pytest selected 134 tests: 125 passed, nine skipped and seven warnings in
187.92 seconds. Anonymous verified HTTPS checks returned HTTP `200`; the served
151-path OpenAPI schema is semantically identical to the actual source export,
including all five tunnel operations. The content domain remains absent, so
tunnel activation is disabled; the signed public CLI release remains unpublished.
Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-deploy-68a615a1-klw5n4_9/terminal-qualification.json`
has SHA-256 `532eef9f66d86cd8d65cb7856527849f44203a58708a407297fb45ee501d3460`.
These results verify the deployment and existing live suite, not tunnel capacity
or a new cybersecurity audit.

[Main CI 37162392234](https://github.com/jona62/rig-mvp/actions/runs/37162392234)
completed all required functional checks at exact `68a615a1`. The full Rust job
passed workspace checks, strict Clippy and 1,753 tests with zero failures and
266 ignored tests across 26 emitted summaries. All 25 required PostgreSQL
functional steps completed successfully, including tunnel lifecycle, gateway
and relay transactions, revocation, disabled-owner refusal and workspace cleanup.
The functional-completion snapshot at
`/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-ci-main-68a615a1-kca0v6pb/functional-completion-snapshot.json`
has SHA-256 `6061aa6df2ef1578ca60d34f46dcb2471cb5b9a90c1e1733591601fb0c869acc`.
The run subsequently finished successfully. Its completed database log records
251 passing ignored functional cases. All three nonblocking release load
assertions failed: synthetic traffic completed 4,794 controls (4,690 valid HTTP
`200` and 104 HTTP `503`); raw and preconnected traffic kept all 512 streams alive
but missed both polling floors. Their valid HTTP `200` counts were 39,545
(37,188 admission and 2,357 state) and 40,331 (37,933 admission and 2,398 state).
No client transport errors occurred in these three reports. They do not establish
production capacity. The terminal receipt at
`/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-ci-main-68a615a1-kca0v6pb/terminal-qualification.json`
has SHA-256 `6c64a89a80a756815623d912d2f92f4f7388f98b8c475e1db5895488937d2eca`.
Redundant premerge PR CI 37162325538 at `49877cd4` was confirmed cancelled.

### Post-merge load reports — 4ad9695a

The original main CI run was superseded by the repair and finished cancelled.
Its database job completed successfully under the new reporting policy: all 251
ignored functional PostgreSQL cases passed, while all three unchanged release
load assertions failed. Rust checks and strict Clippy passed; ordinary workspace
tests were cancelled before any completed summary, so no Rust test total is
claimed for this run. PostgreSQL 15.19 had `fsync`, `full_page_writes` and
`synchronous_commit` enabled. All five recorded criteria-source hashes matched
the checked source.

The synthetic report completed 4,896 controls: 4,801 valid HTTP `200` and 95
HTTP `503`, with no transport errors. The raw watcher report kept all 512 streams
alive and recorded 46,854 valid HTTP `200` controls: 44,075 admission polls and
2,779 state polls, below both unchanged floors. The preconnected report started
512 streams and kept 500 alive; its 47,240 controls contained 47,228 valid HTTP
`200` and 12 HTTP `503`, with 12 stream/carrier losses. Its polling floors also
failed. All sampled ordinary shared queries succeeded; maximum latencies were
40.118, 39.480 and 33.844 ms respectively. These measurements do not establish
production throughput or an isolated benefit from the SQL optimization.

The raw and preconnected relay admission-permit wait means were 647.320 and
637.759 ms; their send-header means were 40.965 and 40.674 ms. These are aggregates
over completion windows, not matched request cohorts. The counters recorded 12
refused responses, 12 send-header refusals and 12 flow-control error terminations;
their equality does not establish a per-request match. These
reports remain performance follow-up rather than merge or rollout blockers.
Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-ci-main-4ad9695a-o_xi7hby/terminal-qualification.json`
has SHA-256 `d36a9338fa206bc575f2e8188cddc316953252582e90686bafa3617b4c33ccb0`.

### Historical documented CLI reference binding — 2bc0c1cd

The earlier reference used actual offline exporter output from clean CLI
`2bc0c1cddb388ad59d0a9a2ab8349a29a35436ab`, not a rewritten revision field.
The raw export contains 151 local and 129 workspace command records (1,709,586
bytes, SHA-256 `a7ab8eb20e882b583fec860c813e5a0be4651c186490352e8d21ad98d8882e58`).
The maintained generator normalizes JSON; the checked-in command surface has
SHA-256 `ed9047dc27b46def2c86c4e4d43f782545bfd6ed53260a9a58df8d256bc63778`.
Its parsed content is identical to the historical `a2fed697`, `5a790019` and
`ae37691` surfaces apart from the revision. All 157 generated command-page bodies,
navigation and example inventories are unchanged; only source-revision lines change.

The exporter was freshly built with locked, offline Rust 1.95.0 from clean
`2bc0c1cd`, using the existing reduced-symbol cache, two build jobs and no
incremental compilation. Build receipt `/tmp/rigbox-cli-2bc0c1cd-docs-export-7yuclgpy/build-receipt.json`
has SHA-256 `82ac73e35939f578741c0c2be387713dd14b90ebf1442203c6c299e41c99ea73`.
The guarded build stayed above the 3 GiB live disk floor after starting above
4 GiB. The actual export receipt is `/tmp/rigbox-cli-2bc0c1cd-docs-export-7yuclgpy/export-receipt.json`,
SHA-256 `1818e59cebad8e461b5b44c21cb58bf555199d275415317bf6b7f7fa523dca3d`.
Its executable SHA-256 is
`06b4d3cd954e60b770f657b749b807315dd4bf6820e3c1d8f778415ec9423e21`.
All 455 tracked-file hashes, HEAD and clean status matched before and after
both build and export. The executable reads Git revision at execution; that
string alone is not binary/source proof. Historical native/Rosetta receipts
remain bound to `ae37691`.

The normal merge commit's formatting and workspace tests passed, and the normal
push hooks passed their check, strict all-target Clippy, workspace tests and both
Python suites at `2bc0c1cd`. The push receipt is
`/tmp/rigbox-cli-main-normal-push-ra99hewc/receipt.json`, SHA-256
`91ef2ac49e6cc2a201908d052ef0b98c0c849c3459618d39c71ac387d40793c8`.
[Linux CI 37147544871](https://github.com/rigbox-dev/cli/actions/runs/37147544871)
passed at exact `2bc0c1cd`: job 111274505852 passed the locked workspace check,
strict all-target Clippy, 1,500 Rust tests with one ignored, and the three-test and
14-test Python suites. Receipt `/tmp/rigbox-cli-2bc-linux-ci-receipt.json` has
SHA-256 `1c002b58d849cc4d8a99a6a4329aa75a5020db0147bb54ae241cfd62b8b2c124`.
It binds the 243,556-byte raw log, SHA-256
`1de0853792bf52809c9ced6fbdafe5c9877771f4103ec25677655818e5be1ec6`.
The historical [Linux CI](https://github.com/rigbox-dev/cli/actions/runs/37118817422)
remains bound to `a2fed697`. No signed release or positive shipping-CLI WSS result
is claimed here.

Offline generator, source comparison, navigation, documentation and all 297
example-parser checks passed for this refresh. The parser performed no command
operations or credential exchange. These checks do not establish backend
acceptance or capacity; no Mintlify download or publication occurred. The API
receipt now binds the actual `99a80361` gateway export below.
Historical export proofs remain at
`/tmp/rigbox-cli-a2fed697-command-surface-receipt.json` (SHA-256
`7409efd09aa2613b20780f09f3299b7a7b26fa984dcea262183813567a7fe50f`),
`/tmp/rigbox-cli-5a790019-command-surface-receipt.json` (SHA-256
`c9b85549cb0b1a418546571a26a9ecab722ff27d46be606debcc8372f0970d2c`)
and `/tmp/rigbox-cli-ae37691-docs-command-surface-before-5a790019.json`.

### Current CLI reference binding — merged CLI source

CLI [PR 206](https://github.com/rigbox-dev/cli/pull/206) was squash-merged on
2026-10-03 at `f590f571ec2578a7b667121f83adc78989a86734`. Its tree
`2e6b06c22a642d110ba3b9355ab743b089c12117` exactly matches the tested candidate
`722c420453a08025485aad25f3aa7c30aee1dec1`. Normal commit/push hooks passed
formatting, locked workspace checks, strict all-target Clippy, 1,516 Rust tests
with zero failures and one ignored, plus Python suites of three and fourteen
checks. All 457 frozen source hashes stayed unchanged. Main's app-release
delete command and explicit inactive-workspace prerequisites were preserved;
the two version conflicts retain the unpublished version `0.13.0`.

The fresh actual clean-candidate CLI export is 1,722,012 bytes with SHA-256
`109931254d47343f65dd6cbae26b9260c74d1845a55aa5fb5ba84bb7f00f660b`.
Its receipt at
`/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-cli-722c-docs-export-jnbv6i6_/receipt.json`
has SHA-256 `ccc3229eb49dee9920c8c1d19beaa1d57ea9d5c7f63dd0ee335ce4368a1c34e2`.
The current command reference uses this actual exporter output without rewriting
its revision field. It adds `app-release delete`, including its `rm` alias, in
local and workspace modes. Existing command objects change only in the
`app-release` parent to list the new subcommand; other existing command objects
are identical to the earlier export. No new Linux test run is
claimed for `722c4204` or the squash commit.

The maintained generator now verifies 158 command pages and all 299 examples
parse through the preserved compiled `722c4204` offline parser without executing
operations. The normalized command surface has SHA-256
`0766ff1e4ef477a211aee0141fc5f2d9b8150ae725024897675c9d68b22cf9c2`.
All 156 earlier pages other than the `app-release` parent have identical bodies
after substituting the actual source-revision line. Navigation, source comparison,
documentation links, legacy anchors and API-reference checks pass for 376 pages
and 218 navigation entries. Receipt `/tmp/rigbox-docs-merged-source-refresh-receipt.json`
has SHA-256 `c5d40b64f678c85b41a203c9615789f82ff7906f31bd8ad7bf12698b6fd96015`.
These checks qualify the unpublished documentation refresh; they do not establish
runtime service acceptance or a signed CLI release.

The merge and equal-tree receipt at
`/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-cli-main-5be-integration-d1z_3sq6/merge-and-exporter-preservation.json`
has SHA-256 `8174b792d43dc3f5ac9d0b8c4c3b4fc9488f2a4b09fc7ddbc4ec90d34a439215`.
The merged CLI worktree and branches were removed after preserving the compiled
development docs parser and all qualification logs outside the worktree. This
source merge triggered no release workflow. CLI `0.13.0` remains unpublished;
public trust enrollment, signing and publication prerequisites remain open.
Backend PR 501 is merged under the load-report policy above. Its historical
capacity failures remain recorded below.

### Current API source binding — 2026-10-03 UTC

The current reference is generated from actual clean repair-main CI checkout
`68a615a1ec2abfb157d1ce0aa4d8734ba8fa1573` in
[run 37162392234](https://github.com/jona62/rig-mvp/actions/runs/37162392234).
Artifact `11287794026` supplies its fresh JSON, exact revision file and empty
Git status file. The executed export command remains
`cargo run --locked -p rig-gateway -- --print-openapi`; the output again contains
151 paths and 454,070 bytes, SHA-256
`7146d2a8d99dfdfaa2eb595b81a93c93bdb02e175fff8a7a02f00f84ba8c133d`.
Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-ci-main-68a615a1-kca0v6pb/openapi-artifact-qualification.json`
has SHA-256 `cc2099b70beb255c37e5b43f93c2bd1333b3091af0941f1dfdcdefbb7d2aab91`.
The maintained generator compares against these actual new bytes and source
metadata; all five operation digests, required components and split bytes remain
unchanged. The earlier `4ad9695a` and `99a80361` receipts below remain bound to
their actual exports. Schema equality does not turn historical runtime or load
outcomes into results at the repair revision.

### Historical merged API source binding — 4ad9695a

The actual merged-main CI export comes from clean
`4ad9695a3d73ff35fdbc45561f3b03ab28b4a938` in
[run 37160642979](https://github.com/jona62/rig-mvp/actions/runs/37160642979).
Its executed command is `cargo run --locked -p rig-gateway -- --print-openapi`.
The runtime export exits before configuration, database connections or listeners.
Artifact `11287619245` contains the fresh 454,070-byte, 151-path JSON, SHA-256
`7146d2a8d99dfdfaa2eb595b81a93c93bdb02e175fff8a7a02f00f84ba8c133d`,
the exact 40-character merge revision and an empty checkout-status file. Its
archive SHA-256 `abe0a03f8d39134aa4e381b0a89ab2b6cd069172ce89e5b02e0e2fbbf14ad5f3`
matches GitHub's declared artifact digest.
Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-ci-main-4ad9695a-o_xi7hby/openapi-artifact-qualification.json`
has SHA-256 `f42320111e240c4df570fbbf5f86d7db494aca2e6862f4ae46fe6909588eefb9`.

The maintained tunnel generator now records this actual merged source; it does
not rewrite the revision of the earlier native export. The five tunnel operation
digests, component closure and split specification bytes are unchanged. The full
export also equals the earlier native `99a80361` export byte for byte. This schema
qualification establishes neither deployment success nor capacity; those results
are recorded separately.

### Historical native API source binding — 99a80361

The actual locked, offline Rust 1.93.1 gateway export comes from clean local
`99a803615fd1911de40ab84dd14dafda28c4fa3a`, after the owner/viewer lookup change
and the latest main integration. Its command remains
`/Users/jonathanjames/.rustup/toolchains/1.93.1-aarch64-apple-darwin/bin/cargo run --locked --offline -p rig-gateway -- --print-openapi`.
The raw output contains 151 paths and 454,070 bytes, SHA-256
`7146d2a8d99dfdfaa2eb595b81a93c93bdb02e175fff8a7a02f00f84ba8c133d`.
All 918 recorded server-source hashes remained unchanged across compilation and
export. Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-openapi-99a80361-0j_ty68e/receipt.json`
has SHA-256 `4de3f7fb90225a8670a858d088a29c2a4dea65cf9859b3afc0c3207e2197d7bb`.
This compiled schema export does not establish deployment or capacity.

The full source comparison with actual `085c17a4` keeps the same 151 paths.
It adds DELETE on the existing app-release detail path and its
`DeleteAppReleaseResponse` schema. Five existing operations update their
annotated `409` responses: release preparation, activation, missing-blob checks,
blob upload, and GitHub project retry. No other existing operation or component
changes in that full source comparison. All six selected operation objects and
their required component closure are copied from the actual new export.

The app-release split grows from four to six paths and from five to eight
operations; a separate one-path GitHub split documents project retry. Four native
API pages and their navigation entries expose these operations. The required
`SourceFile` schema also changes from the older production split's embedded
`content_base64` to the actual exported digest and separate blob upload. That
schema repair reflects an older split-to-current difference, not an additional
`085c17a4` to `99a80361` source change. Exact operation, component, output and
source digests are in `deployment-api-coverage.json` under
`candidate_app_release_actions_refresh`; its historical `085c17a4` pagination
receipt remains intact.

The 117-path production master, unrelated existing split operations/components,
all CLI surfaces and 157 generated CLI pages remain unchanged. The five tunnel
operation digests and `openapi/tunnels-api.json` remain unchanged;
`tunnels-api-source.json` binds them to the actual new export. Offline generation,
source comparison, navigation, documentation and all 297 existing CLI
example-parser checks qualify the documentation refresh only. Historical API,
capacity, Safari and incident evidence below remains retained.

### Historical API source binding — 085c17a4

The actual locked, offline Rust 1.93.1 gateway export comes from clean local
`085c17a40993285c9fa404e8db09c51e5974fea3`, after integrating main `3c9c0237`
and the deployment-environment compatibility fix. Its command remains
`/Users/jonathanjames/.rustup/toolchains/1.93.1-aarch64-apple-darwin/bin/cargo run --locked --offline -p rig-gateway -- --print-openapi`.
The raw output contains 151 paths and 450,298 bytes, SHA-256
`96bfd8e9f22a0fad83452caf4521132815c75eb8454e4e10fc34635ce1357733`.
All 907 recorded server-source hashes remained unchanged across compilation and
export. Receipt `/tmp/rigbox-pinned-085c17a4-openapi-export.json` has SHA-256
`0f18ad6f363594de19893317195fc66d5658daec826577f66f78251f70cadaea`.
This is an actual compiled schema export, not deployed or capacity evidence.

Compared with the prior actual `da939265` export, the app-release list GET now
uses cursor pagination and the exported `Page_AppRelease` schema. Only that GET
and its required new schema change in the existing four-path app-release split.
The 117-path master snapshot remains byte-identical, as do unrelated operations,
components, curated pages and navigation. Exact input, operation, component and
output digests are recorded in `deployment-api-coverage.json` under
`candidate_app_release_list_refresh`.
The five tunnel operation digests and `openapi/tunnels-api.json` remain unchanged;
`tunnels-api-source.json` now binds them to this actual new export. Historical
receipts and their runtime limits below remain retained.

### Historical API source binding — da939265

The locked native Rust 1.93.1 gateway was compiled and executed on clean server
`da93926581bbb146071e9a25e42faa3176a688fd` with the actual command
`/Users/jonathanjames/.rustup/toolchains/1.93.1-aarch64-apple-darwin/bin/cargo run --locked --offline -p rig-gateway -- --print-openapi`.
Its stdout contains 151 paths and 446,741 bytes, SHA-256
`30f6f3a8fe8449b38cfbdcfa429b6d17c934a81075480618bef4c2b5b386d728`.
All 899 recorded source hashes, HEAD and clean status were unchanged across the
export. The frozen receipt is `/tmp/rigbox-pinned-da939265-openapi-export.json`,
SHA-256 `528d2078e857b23679c8f1a3dd4208ba29f78e63a8c5730282147ed06eeb757c`.
This is an actual compiled export, not a hosted, database-timing or runtime proof.

Its bytes equal the historical clean `9085b55a` export, whose unchanged receipt
remains at `/tmp/rigbox-pinned-9085-openapi-export.json`, SHA-256
`5c768c1b33a83ace8d716aeef51455b8400a1e0802359575747c8a681463580d`.
They also equal the historical clean `0122c06a` export. That earlier receipt
remains at `/tmp/rigbox-pinned-0122-openapi-export.json`, SHA-256
`48e6843d5da99e0b259b832d4067a534a31a4d590a890929321db8ef4ab249d7`.
Equal schema bytes do not transfer the earlier revision's runtime results.

The maintained generator extracted the same five tunnel operations and component
closure: `openapi/tunnels-api.json` and every operation digest are unchanged.
The earlier native `be1859b5` export receipt remains at
`/tmp/rigbox-pinned-be185-openapi-export.json`, SHA-256
`a9034e5aaefc8deb0059a9baf10ee2afffb3ed2edc4d020df423158c65de59ad`.
Its bytes and the historical `52c2c1d4` export equal this export; equal schema bytes
do not transfer runtime validation to a later revision. Historical failures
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

### Provider-subject deletion extension — native verified; hosted pending

The correction is committed and privately pushed as
`9085b55aa75cf5c1121586415343166b57c41797`. Its 35-path source freeze is
`/tmp/rigbox-clerk-subject-deletion-renewal-fixture-static-source.json`, SHA-256
`3ee8ba09a200d5889c6668356111789f54ec6a46977eb09d22692534b5e240ab`.
The commit proof is `/tmp/rigbox-clerk-subject-fix-commit-result.json`, which binds
`/tmp/rigbox-clerk-subject-fix-commit-t_x6_2b9/receipt.json`, SHA-256
`17bd0bc776f28c4b5ad2be23c67e65507591e73c24bf6efe65c321d96ea1446b`.

The signed, fixed-issuer Clerk `user.deleted` handler records a durable
issuer-and-subject deletion marker, revokes browser grants from that exact
subject, and conservatively revokes existing unknown-subject grants within the
mapped Rigbox UID and issuer. A deleted binding no longer establishes owner
eligibility; another undeleted, verified binding can keep that same UID eligible.
Native credentials and unrelated identities remain intact; this event does not
purge the Rigbox account.

The boundary is successful durable event COMMIT before the webhook returns 204,
not event arrival or provider deletion time. Primary lookup and final fresh
post-lock admission consume the marker even with cached provider-liveness
evidence. Renewal locks the parent account before checking eligibility in a
separate fresh READ COMMITTED command. Existing short-lived relay authority
retains its expiry/polling bound. Missed or delayed delivery, the missed-event
owner fallback and signed real-provider acceptance remain unverified.

Owned native PostgreSQL 17.7 passed all six subject-deletion regressions and all
seven identity tests at the frozen source above. The subject tests cover
sole-owner Public/state/renewal denial, exact-subject and pending-exchange
revocation with a surviving binding, persistent cross-issuer markers,
conservative historical grants, committed deletion during a renewal lock wait,
and the account-lock helper's READ COMMITTED requirement. The qualified results
are `/tmp/rigbox-clerk-subject-fix-corrected-owned-result.json` (SHA-256
`a57ba35dc76e684870946480d9f3a959f71fb1274cbf841dc2175030ab407a28`)
and `/tmp/rigbox-clerk-identity-after-fix-owned-result.json` (SHA-256
`81f5d60b8ec87493996a548c279511c89fab2c3c1425b20cf0f276d89f0d7fda`).
Both owned clusters were stopped and removed. These are native PostgreSQL 17.7
results, not hosted PostgreSQL 15.19, provider-delivery or capacity evidence.

The renewal race was first reproduced as an intended denial-assertion failure
before the fresh-query correction: `/tmp/rigbox-clerk-renewal-before-fix-owned-result.json`
binds receipt SHA-256
`d457189be321330b036176c5c697fdfd7fae2b4d12dca5d97e10d2a793bb6349`
and failed test-log SHA-256
`ceabe01e6025e3ed5ef8ea2d3a0a801776ee4987ff37fd1632131d07a420d203`.
The first post-fix compile then failed on the test helper's borrowed BEGIN
statement lifetime; `/tmp/rigbox-clerk-subject-fix-after-owned-result.json`
retains that failure at the earlier `7be5fea6` source manifest. The one-line
`&'static str` fixture repair precedes the successful six-test run; the compile
failure was not a PostgreSQL test result.

Native Rust 1.93.1 all-target checks and strict all-target Clippy passed for
`rig-data-store`, `rig-auth-core`, `rig-gateway` and `rig-vm-manager`. Their ordinary
test run passed 704 tests with 209 ignored. The qualified result is
`/tmp/rigbox-clerk-subject-fix-final-native-qualified-result.json`, SHA-256
`001070a5a6a5c69eb3a84bd4b0ca316bfb4390ed3494ea5124870bc8a3e91ab4`.
A summary-reporter error after the receipt write was reconciled from unchanged
source hashes, raw logs and successful stage exits; no test stage failed and no
rerun was inferred.

[Hosted CI 37145892807](https://github.com/jona62/rig-mvp/actions/runs/37145892807)
completed with failure at `9085b55a`, including failed capacity gates. The result
is retained; it does not establish release readiness. Earlier native results do
not establish hosted PostgreSQL execution of the new gateway and admission races.
The fixture catalog/ACL checks use the isolated service role; actual production
`rig_user` ownership, grants and trusted function-resolution namespace remain a
deployment gate.

### Historical qualified candidate — 99a80361; hosted capacity failed

The clean local candidate is `99a803615fd1911de40ab84dd14dafda28c4fa3a`.
It includes the deployment-env compatibility fix from `085c17a4`, the owner/viewer
lookup change committed as `5c46e3ca`, and the latest main integration. Existing
admission limits, healthy primary checkout, fresh final database authority and
acknowledged COMMIT remain in place. The latest API also rejects inactive release
and GitHub retry actions with a clear prerequisite response; an explicitly
accepted release deletion reports artifact cleanup as pending.

At exact `99a80361`, locked, offline Rust 1.93.1 all-target checks, strict
all-target Clippy and ordinary tests passed for six packages. The nine actual
successful test summaries contain 971 passed, zero failed and 258 ignored.
Receipt `/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-profile-integration-52-8bsq4v54/native-merged-owner-case-99-qct_1mz_/receipt.json`
has SHA-256 `c419e2187eabc3c98b156e8f93cc2e729ac09958b1286de2c717df24506b6a19`.
Its 918 recorded server-source hashes stayed unchanged. The ignored PostgreSQL
and capacity selectors are excluded from those ordinary-test counts.

The exact `99a80361` UI passed 11 deployment-behavior tests and an actual npm
production build with all 1,283 recorded UI source hashes unchanged. Qualification
`/tmp/rigbox-ui-main-99a80361-zhymmudr/qualification.json` has SHA-256
`18035a9ae28eaea3754d37723c2b2422ffb5f78cbb8c748c801c5604f2fb4010`.
These checks do not replace the retained native Safari evidence or verify a new
deployment.

The owner/viewer lookup change separately passed eight actual owned PostgreSQL
17.7 tests: three differential cases against the frozen `085c17a4` SQL oracle
and five existing lookup tests. Receipt
`/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-profile-integration-52-8bsq4v54/native-retained-owner-case-v2-zfazks_g/receipt.json`
has SHA-256 `e5fcc05caecaa52e5f46d1baed4333d521ca2ff333be3b2284466fbb36a7a16b`.
The durable owned database was stopped and removed. That run used the `085c17a4`
parent plus four candidate postimages, which remained identical at `5c46e3ca`
and `99a80361`; its 909 source hashes stayed unchanged during the run. It is
separate from an exact `99a80361` PostgreSQL CI or capacity qualification.

[Full hosted CI 37155989562](https://github.com/jona62/rig-mvp/actions/runs/37155989562)
completed with failure at exact checkout `99a803615fd1911de40ab84dd14dafda28c4fa3a`.
Eleven jobs passed, the database job failed, and the private process soak was
skipped. Duplicate run 37155974786 was confirmed cancelled. The hosted ordinary
Rust job passed the locked workspace check, strict all-target Clippy and 1,753
ordinary tests, with zero failures and 266 ignored. The manual-dispatch
all-target cargo-check push gate was skipped; it is separate from the actual
successful check and Clippy commands. The database job passed 251 actual
ignored functional PostgreSQL cases, including all eight lookup cases. Its
optional debug load report remains diagnostic only and is excluded from the
three mandatory release gate results.

All three mandatory release capacity gates failed. The synthetic test sustained
all 5,440 scheduled calls, with 5,390 valid HTTP `200` responses and 50 HTTP `503`
capacity refusals. It failed the all-control-success assertion. All sampled ordinary shared
queries succeeded; their maximum latency was 6.572 ms against
the unchanged 1,000 ms bound.

The raw watcher test kept all 512 streams alive for 60 seconds with zero
measurement errors or early carrier/local closes. All 54,273 measured control
responses were valid HTTP `200`, about 904.54/s. Its 51,064 admission polls and
3,209 state polls missed the unchanged floors of 60,928 and 3,808. The
preconnected test also kept all 512 streams alive with zero measurement errors
or early closes. All 55,677 measured control responses were valid HTTP `200`,
about 927.94/s; 52,386 admission polls and 3,291 state polls missed the same
floors. These response and polling counts are separate from stream survival.
Both tests passed renewal, startup and clean-shutdown checks. All sampled ordinary shared
queries succeeded; maximum latency was 39.642 ms in the raw
watcher test and 33.545 ms in the preconnected test, each below 1,000 ms.

These are actual Linux release results with PostgreSQL 15.19 and `fsync`,
`full_page_writes` and `synchronous_commit` all on. The
[terminal qualification](/tmp/rigbox-ci-99a80361-vlncbze3/terminal-qualification.json)
has SHA-256 `f8c05dbabd3b568f9560c26d25b047139565b22f65984dc79b371cb0839ac07c`.
The [database qualification](/tmp/rigbox-ci-99a80361-vlncbze3/database-qualification.json)
has SHA-256 `6ee0a1a294c1107bbf9386af0b09c0bffaedaf96878f8fc7c0b0f5202e62e9bc`.
It binds the [database job](https://github.com/jona62/rig-mvp/actions/runs/37155989562/job/111299351872)
raw log at `/tmp/rigbox-ci-99a80361-vlncbze3/job-111299351872.log`, 462,056 bytes,
SHA-256 `2fc769d2a97f4a9195f361e00543455ebcb30c6edd53ab60b541cebf4906a00b`.
The test gates, workloads, thresholds and source were not changed during this
qualification. These results establish neither a passing capacity gate nor an
isolated performance benefit from the lookup change. The earlier `085c17a4`
failures and their complete counts remain below. No production deployment or
public release is established by these results.

Private `ca4c6ca3` preparation and `69c75086` transaction observers remain excluded
from shipping and merge scope. Their feature-on, explicitly CPU-constrained
Linux PostgreSQL 15.19 measurements guide diagnosis only. In the transaction
run, all 12 observer tests passed and observer drain/phase validity passed, while
the unchanged original capacity assertion failed. Its matched transaction
cohorts describe inner acknowledged-COMMIT completion, not an eventual HTTP
result; preparation and transaction populations are not linked by request.
Qualified receipt
`/var/folders/j9/s32l889s16b4hz_8cwxhbgmc0000gn/T/rigbox-transaction-profile-69c75086-3nd10uxu/qualified-receipt.json`
has SHA-256 `c001b33100970eb4f486188e27ffb31f6771edbf38b1581de30f73d333528a87`.
These diagnostic results establish no capacity gain for the shipping lookup
change. At that qualification snapshot there had been no production deployment, signed public CLI release,
documentation publication or example publication for this candidate. Existing
release prerequisites and outstanding runtime/provider checks remain in force.

### Historical local candidate — 085c17a4; hosted capacity failed

The clean local candidate is `085c17a40993285c9fa404e8db09c51e5974fea3`.
Merge `a3f61c5256bd40eb2c76181ad23c3b334903ec9d` integrates `da939265`
with main `3c9c0237`; the following four-file commit supplies only absent,
verified non-secret tunnel socket/mode defaults before unchanged gateway env
validation. Existing values, feature-on credential/domain gates and all capacity
limits remain unchanged. Both deployment and config-sync workflows use this
rendering path. Feature-off deployment still requires a blank or absent content
domain and does not establish customer tunnel availability.

Native locked, offline Rust 1.93.1 all-target checks, strict all-target Clippy and
956 ordinary tests with 244 ignored passed for `rig-data-store`, `rig-auth-core`,
`rig-auth`, `rig-gateway`, `rig-vm-manager` and `rig-proxy-service`. The nine raw
successful test summaries contain zero failures. Qualified result
`/tmp/rigbox-clerk-main-merge-3c9-native-result.json` has SHA-256
`c2b6e1e3af8268fe5f1abe403e091c852c1658c00ffd827431b480a34ee302c4`,
binding execution receipt SHA-256
`3f4d17f11eb2ffe64e6e023ad93e7acbd4f22a2c936e4ccda160c0b8483c407b`.
Its 907 server-source hashes equal the final export's source record. These
ordinary tests did not execute the ignored PostgreSQL or capacity cases.

The actual npm production UI build passed on the main-integrated UI with source
hashes unchanged. Result `/tmp/rigbox-main-merge-3c9-ui-npm-build-result.json`
has SHA-256 `bdf4690fb51b584e797e70f48d3838307be02ef1624ef121d9824b25faf2d71c`,
binding build receipt SHA-256
`2f30e7ff4aa28c53ac6b9de87419a9e1d8d921a3d98bd44838e4273726f6b09c`.
The deployment-defaults change passed 29 targeted Python tests, including the
real old-env validator failure/pass, preservation, idempotence, template drift,
feature-on refusals and both workflow ordering checks. Normal commit result
`/tmp/rigbox-gateway-defaults-normal-commit-result.json` has SHA-256
`b5d4c5ab843b14c40bb0a78fcc45d41dece19d57421dcdaea7ac23641276aefb`.
Historical failed attempts and native Safari/incident evidence below are preserved.

[Hosted CI 37147932741](https://github.com/jona62/rig-mvp/actions/runs/37147932741)
completed with failure at exact checkout
`da93926581bbb146071e9a25e42faa3176a688fd`. Its completed Rust job passed
the workspace check, locked strict all-target Clippy and 1,732 tests with 243
ignored. The separate PostgreSQL 15.19 job passed all 25 noncapacity selectors,
including 49 lifecycle/revocation, five retained-connection, six guarded-BEGIN,
four COMMIT/drop, one typed cancellation-classifier, seven immutable-identity
and 23 functional gateway tests. Across its 29 command groups and 30 emitted
summaries, that database job recorded 228 passed and four failed: the report-only
debug synthetic test and all three mandatory release capacity tests.

The completed mandatory release measurements retain the original offers,
deadlines, caps and assertions:

- Synthetic 32-session/16-flow load completed 4,352 controls: 4,221 valid HTTP
  200s and 131 HTTP 503s, with no transport errors. It failed the minimum 4,800
  completion assertion before the later all-success assertion. The nominal
  schedule was 5,440 calls over five seconds; actual elapsed time, including
  startup delay and completion tail, was 5.902 seconds. The report's 870.4
  completions per declared measurement second is distinct from roughly 737.4
  per actual elapsed second. All 249 ordinary queries succeeded, with p95
  4.548 ms and maximum 35.137 ms.
- The raw Unix connection/request burst started all 512 streams. During
  60.001 seconds it completed 42,189 controls: 42,169 HTTP 200s and 20 HTTP
  503s, roughly 703.14 controls/s against the nominal 1,088/s. Thirty-five
  streams closed early; relay counters recorded 19 flow control failures and
  one session control failure and 16 stopped flows. All 3,000
  ordinary queries succeeded, with p95 6.413 ms and maximum 38.813 ms.
- The preconnected HTTP-request barrier started all 512 streams and retained
  them through 60.000 seconds. All 43,527 measured controls returned valid
  HTTP 200s, with no early closures, at roughly 725.45 controls/s. It still
  failed the mandatory polling floors: 40,938 admission and 2,589 state
  completions were below 60,928 and 3,808. All 2,995 ordinary queries
  succeeded, with p95 6.145 ms and maximum 107.064 ms. Both watcher fixtures
  renewed their real leases without failure and shut down cleanly.

The synthetic and watcher ordinary-query limit is one second, so the listed
maxima are within that limit; those later assertions were not reached after
the preceding capacity failures. The separate blocked-admission functional
case retains its 100 ms bound. The report-only debug synthetic measurement
also failed its offer assertion and does not establish production capacity.

The database raw log is 457,474 bytes, SHA-256
`15876c23992521176d3e35acebc99607d8622aa0d9aa6254125ac6acfff0f353`.
Its qualification receipt is
`/tmp/rigbox-da939265-hosted-database-oxpdjyzt/receipt.json`, SHA-256
`93eaa83f59b4ff1c4734236c96ab37c50800e2d41f69c8229ec4cff1cbe30bcd`.
The separate Rust-job receipt is
`/tmp/rigbox-da939265-hosted-rust-s7cpp6u2/receipt.json`, SHA-256
`082fa70449083478e737790d6d890a48540a6e8304da79e80f55539a6c802c0f`.
These measurements use actual primary SQL, the Unix relay and canonical fixture
carriers with mocked provider proof and an extra observation hop. They do not
establish actual-process/Caddy, shipping CLI, real-provider or fleet capacity.

Nine reviewed relay/socket/admission pipeline files are byte-identical between
measured `da939265` and current `085c17a4`. That narrow source comparison does
not transfer the whole CI run to the newer candidate. The completed synthetic
measurement averaged 10.77 ms of held gateway execution time; its preliminary
viewer stage averaged 3.69 ms and its admission transaction stage 7.14 ms.
Those are client await wall times including scheduling and pool work, not
server-only SQL timings. The preconnected gateway's eight execution slots
were approximately 98% occupied while relay permit waits averaged about
697 ms. Relay phase completion populations can cross boundaries, and relay
maxima remain lifetime cumulative.

Current `085c17a4` was privately pushed at the 20:21:53 UTC status update.
Its separate [full hosted CI 37151272639](https://github.com/jona62/rig-mvp/actions/runs/37151272639)
completed with failure at the exact requested checkout
`085c17a40993285c9fa404e8db09c51e5974fea3`. The Rust job passed workspace
check, locked strict all-target Clippy and 1,738 tests with 252 ignored. The
PostgreSQL 15.19 job passed all 25 noncapacity selectors: 49 lifecycle/revocation,
five retained-connection, six guarded-BEGIN, four COMMIT/drop, one typed
classifier, seven identity and 23 functional gateway tests. The app-release
selector passed 26 tests, including the actual six new cleanup and three new
pagination case results. Across 29 command groups and 30 emitted summaries,
the database job recorded 237 passed and four failed: the report-only debug
synthetic test and all three mandatory release capacity tests.

The exact `085c17a4` mandatory release outcomes retain the original offers,
deadlines, caps, polling floors and assertions:

- Synthetic 32-session/16-flow load completed 4,896 controls: 4,646 valid HTTP
  200s and 250 HTTP 503s, with no transport errors. The minimum 4,800
  completion assertion passed; the following all-success assertion failed.
  The nominal schedule was 5,440 calls over five seconds. The report records
  979.2 completions per declared measurement second; actual elapsed time,
  including startup and the completion tail, was 6.171 seconds. All 250
  ordinary queries succeeded, with p95 4.703 ms and maximum 28.661 ms.
- The raw Unix connection/request burst started all 512 streams and retained
  them through 60.002 seconds. All 44,876 measured controls returned valid
  HTTP 200s, with no early closure or control error, at roughly 747.91
  controls/s. It still failed the polling floors: 42,210 admission and 2,666
  state completions were below 60,928 and 3,808. All 2,995 ordinary queries
  succeeded, with p95 6.292 ms and maximum 43.904 ms.
- The preconnected request barrier started all 512 streams, then lost three
  individual flows during 60.000 seconds. It completed 43,469 controls:
  43,466 valid HTTP 200s and three HTTP 503s, at roughly 724.48 controls/s.
  Its 40,882 admission and 2,587 state completions also missed both polling
  floors. Aggregate counters recorded three gateway execution-wait expiries,
  three refused admission responses and three relay flow control-error terminations;
  no session control-error termination was recorded during measurement.
  All 2,999 ordinary queries succeeded, with p95 5.873 ms and maximum
  25.922 ms. Both watcher fixtures recorded 416 successful real lease
  renewals, no renewal failure and clean shutdown.

The ordinary-query observations are within the unchanged one-second capacity
limit; the later ordinary assertions were not reached after the preceding
capacity failures. The separate blocked-admission functional case passed its
100 ms bound with maximum 4.730 ms. The slow-source functional case completed
20 ordinary queries in 15 ms and retained its fail-closed outcomes. The
report-only debug synthetic test completed 3,277 controls, including 938 HTTP
503s, and failed its minimum-offer assertion. Its green report wrapper does
not turn that measurement into a capacity pass.

The exact `085c17a4` database raw log is 458,552 bytes, SHA-256
`430ae07d81bc9d693495c42bc3c363fc6963fcbfdfa6eb2df7e49d2961cf9084`.
Qualification receipt
`/tmp/rigbox-085c17a4-hosted-ci-sl4yxwa4/database-receipt.json` has SHA-256
`507bbf15fe9313d94e3df546f3deb76a5470487d1b05e282c67125a4449f8fd3`.
The separate Rust receipt has SHA-256
`2b8cc0267d8956431effe9ea981305a91fa4d04fe910f39d84b832d16c2db943`
at `/tmp/rigbox-085c17a4-hosted-ci-sl4yxwa4/rust-receipt.json`.
The offline CI API export succeeded with the same digest as the actual local
`085c17a4` export above and a clean-status assertion; no downloaded artifact
is substituted for that retained local byte proof.

All other required jobs passed. The actual relay ELF startup/idle and strict
journald round-trip gates passed within their narrow scope; they do not measure
mixed-traffic throughput. Private process soak was intentionally skipped with
`process_soak=off`. The capacity fixtures still use mocked provider proof,
canonical carriers and the extra observation hop. The completed historical
`da939265` evidence above remains bound to its own revision.

Separate isolated acquisition/health-check versus preliminary lookup
diagnostics are excluded from this hosted qualification. No established
optimization or capacity pass is claimed. Additional cybersecurity review
remains deferred until after deployment per the user's priority. Earlier
`9085b55a` capacity failures remain retained, and all original capacity
assertions remain required. There has been no production deployment or public
CLI, docs or examples publication.

### Historical merged candidate — da939265; hosted pending at that snapshot

The privately pushed server candidate is
`da93926581bbb146071e9a25e42faa3176a688fd`. Native locked, offline Rust 1.93.1
all-target checks, 840 ordinary tests with 235 ignored, and strict all-target
Clippy passed for `rig-data-store`, `rig-auth-core`, `rig-auth`, `rig-gateway` and
`rig-vm-manager` on the merged source. The qualified receipt is
`/tmp/rigbox-main-merge-native-qualified.json`, SHA-256
`0bdae24e4f06a2630fe95a647536cf875d851ed3321a551bd194e261d7bf575f`.
All server bytes remained unchanged through the final commit; the sole
post-validation delta was one deployment-workflow line. Ignored PostgreSQL,
provider and capacity tests were not executed by this ordinary native run.

A separate owned PostgreSQL 17.7 run passed all five retained-connection and
fallback regressions. Its 14 server-source hashes match the final API export's
source record; the owned cluster was stopped and removed. The qualified result
is `/tmp/rigbox-retained-five-retained-owned-result.json`, SHA-256
`287b414b1f8b18c69c616c9d4b2f633b2ded9a440a4de2db8a8b2fa28985b2a1`,
binding actual execution receipt SHA-256
`1a8b1012cd58e311d46243cce2267bfda10e4d7fa01db12aa3c23c158c543d0e`.
This is native PostgreSQL 17.7 evidence, not hosted PostgreSQL 15.19 or capacity
qualification.

The local UI suites passed 18 CLI-consent and 11 tunnel/touch tests, recorded in
`/tmp/rigbox-main-merge-ui-mkvfln6t/receipt.json`, SHA-256
`8b1026e98dea915e95cec64c73c014f7dc5832f4837875ccc17fda1833be9db8`.
The npm production web build passed with source hashes unchanged; its receipt is
`/tmp/rigbox-main-merge-ui-npm-build-yjy19m1_/receipt.json`, SHA-256
`73fd63317bdc8d85edb0fe189c2e202f45239584be18257503669eb828a1ab32`.
An earlier fallback-pnpm build attempt failed and remains recorded in
`/tmp/rigbox-main-merge-ui-build-result.json`; the npm result does not rewrite it.
The five existing deployment-workflow checks also passed. These are local
validation results; they do not replace the native Safari evidence and limits
below or establish deployed behavior.

[Hosted CI 37147932741](https://github.com/jona62/rig-mvp/actions/runs/37147932741)
was in progress at exact `da939265` at this snapshot. The mandatory
`Verify retained primary admission connections and fallback` step selects the
five ignored `tunnels::retained::tests` in the release profile; its hosted result
and the 23 functional gateway cases remain pending. No app CI pass is claimed.
The separate automatic duplicate run 37147915971 was cancelled. The new
performance change has no measured hosted improvement here; all three mandatory
capacity gates and their original assertions remain required. No deployment,
release publication or customer-capacity pass is claimed.

The API provenance above now binds the actual clean `da939265` export;
the CLI provenance now binds the actual `2bc0c1cd` command-surface export.
Generated references are unchanged. This metadata refresh uses the new actual
server export and leaves historical receipts intact; it does not establish hosted
execution, deployed behavior or capacity.

### Historical implementation and profiling snapshot — 2026-10-03 UTC

At that earlier snapshot, private server `0122c06a` was pushed. Its [then-current hosted CI](https://github.com/jona62/rig-mvp/actions/runs/37119105479)
was running; PostgreSQL timing execution remained unverified. The earlier private server `380bc8a0`
retains the reviewed acquire-before-accept
socket fix, after integrating main `ed576371` with pinned SSH host checks and
unchanged tunnel deployment lanes. All 53 ordinary gateway tunnel tests and
strict all-target gateway/runtime Clippy passed locally for its `f85f8f52` parent.
The accepted-connection
64-slot cap, parser bounds and deadlines are unchanged; kernel queue waiting
precedes the eight-second accepted-connection timer. The relay caller budget
bounds waiting but does not establish immediate backend cancellation.
[The 380bc8a0 hosted CI](https://github.com/jona62/rig-mvp/actions/runs/37117258038)
completed with failure. All eleven other executed jobs passed; the private process
soak job was skipped. The PostgreSQL suites passed 41 lifecycle, six guarded-BEGIN,
four COMMIT/drop, one classifier, five identity and 19 gateway tests; the adapted
account-deletion fixtures passed 13 store and ten worker/route tests. This CI-only
change used the shipping release profile for the six mandatory tunnel/identity
suites without changing their selectors, assertions or timing limits.

All three mandatory release capacity gates failed. The synthetic gate issued
5,436 requests, with 5,229 successful responses and 207 control 503s, and no
transport errors. All 250 ordinary queries succeeded, with a 26.247 ms maximum.
Both watcher fixtures started 488 of 512 streams; each had 24 startup control
503s mapping to content 404s. Simultaneous-connect measurement had 15 control
503s, ending with 458 active streams and 30 early closes. Preconnected measurement
had eight control 503s, ending with 480 active streams and eight early closes.
Each completed all 416 lease renewals. Their 2,997 and 2,990 ordinary queries all
succeeded, with 49.189 and 117.248 ms maxima respectively; both shut down cleanly.
These failures do not establish throughput or customer-app latency. The API
receipt binds the actual compiled `0122c06a` export and does not transfer these
historical timing results to that source.

The qualified receipt is `/tmp/rigbox-ci-380-qualified-receipt.json`, SHA-256
`54b3c0df5e9375504a44cc45d159ddffd463c2b00145cf3d4db40a09320127bb`.
It binds the 441,972-byte completed database log, SHA-256
`579dc44435337f4f074b82c8aa69bba58b3cbfe3bfd3419a92d4e4fc997a5ab7`.
The selected capacity metrics are `/tmp/rigbox-ci-380-capacity-metrics.json`,
SHA-256 `4ce0d695003e8445dd495f38414118f54cf4cc37dde60aa985f0ea674a6ecb8c`.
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
completed with failure. On isolated PostgreSQL 15.19, the SQLx smoke and blocked
ordinary-query headroom gate passed; the latter's maximum was 1.010 ms. Synthetic
traffic issued 4,896 requests: 4,783 successful responses and 113 control 503s,
with zero transport errors or socket-capacity drops. The unchanged all-success
gate failed. Observer spans drained without structural faults; client span wall
times include scheduling and checkout, not only database execution. This remains
a diagnostic comparison outside app PR 501 and does not establish shipping
capacity. The validated artifact receipt is
`/tmp/rigbox-linux-profile-5db-artifact/receipt.json`, SHA-256
`fbe98d69e63f03bc3b74bb1e5f1b1dc8ab3f601969211199fd48cd42c9fe17f2`;
parsed reports have SHA-256
`65dbde495d92efb90a951ae45b06d8f8d5dcb31dc3907e540155ad34758236b0`.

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
historical full-capacity failures are recorded above. No `0122c06a` timing or
capacity execution is claimed by this export refresh.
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
size fails the requirement. These baseline runs did not cover 85% landscape or
iPad/split view; the guarded prototype's selected cases are recorded below.
Local search requires Mintlify login and was disabled;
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
results. A further cached-runtime run passed the same empty API input at 85%
iPhone landscape (19px), and at 75% iPad portrait, landscape and half-width
landscape SplitView (22px). The software keyboard was visible and scale remained
0.85 or 0.75 respectively. SplitView measured outer width 585 and layout width 780;
the floor followed the pane size. All 16 source hashes and 41 HTML-referenced
asset copies were bound to the receipt; owned devices and servers were removed.
Root review verified the four screenshots and source/screenshot hashes.
The receipt is `/tmp/rigbox-docs-native-resume-9o4y5o78/receipt.json`, SHA-256
`acf8e16b3a097147a585986449affc6772d7341a4a115b85348aab603b68c195`.
This covers the cached local API input only. A current full-docs build, hosted
delivery/cache behavior, search, other editable variants and physical devices
remain unverified. An early automation paste also opened an actual remote search
page containing unknown token-shaped clipboard text; no credential identity was
established, raw text is omitted, and deleting the owned device does not undo
the request. Browser network isolation is not claimed. Subsequent navigation
used an explicit field assignment and verified the local API page.
The parser checks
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
