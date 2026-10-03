# Local tunnel documentation readiness

This is a private development review. The earlier v0.13 documentation publication
authorization in `preview-review.md` does not establish tunnel availability or
approve publication of these new pages.

## Reviewed sources

- Server API export: `7b85dda32cc919b313e522a11145777a1d147caa`, private draft PR 501.
- CLI: `c17456f5ca0bd285faf193959c9c8f7ad25072f0`, private draft PR 206,
  prepared version 0.13.0. Linux manual CI run 37085587564 passed at that revision.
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

The stronger local debug capacity tests failed, including a preconnected run in
which all 512 streams started and later closed under control-plane overload.
Linux release tests at `98ee087c` failed the synthetic offer and raw 512-stream
gates: 42 capacity rejections plus 167 transport failures in the former, and 217
early stream closures plus 99 control rejections in the latter. A separate
preconnected run kept all 512 streams alive for sixty seconds with all 64,795
control calls successful, but little timing margin. That scoped pass does not
close the failed gates. New bounded test-only queue/handler measurements at
`7b85dda3` retain the same limits, deadlines and acceptance criteria; their Linux
results are pending.

The first actual relay ELF/systemd fixture failed without sufficient phase evidence.
Its repaired gate passed in CI run 37088466372: both disabled and enabled phases
completed ten samples over about five seconds, with no restarts or memory-limit
events and clean shutdown. Maximum sampled RSS was 5,337,088 and 6,868,992 bytes;
each phase peaked at ten descriptors and two tasks. The report records PR merge
`84059cac4da10bf33cfdcace5bd9ffef1d8671b5`; its Git tree is identical to head
`7b85dda3` (`eed4e08a6401809e1d71d997b78b6389a8008db0`). This establishes narrow
actual startup/idle behavior under the unchanged unit, with fixture control
refusing grants. It does not establish throughput, provider, DNS or fleet behavior.

Hosted process smoke run 37088495106 is pending at exact head `7b85dda3`. Live job
routing confirms every ordinary/self-hosted CI job is skipped. Its isolated
release relay/Caddy/primary fixture tests ten accounts, 160 prepared carrier slots,
mixed HTTP/WebSocket/SSE and Stop. Its ordinary health/list probes do not establish
customer-app p95. A full thirty-minute process result remains required.

Customer availability also requires real identity-provider checks, owned content
domain and trusted public HTTPS, supported operating-system/browser checks,
shared-edge load and recovery verification, and authenticated CLI publication.
The operational signing root is unenrolled. No release tag, operational private
key, unsigned customer release or public documentation push is prepared by this
review. The local service retains its existing permissions; encryption and access
policy do not sandbox the application or laptop.
