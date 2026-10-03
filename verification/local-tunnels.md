# Local tunnel documentation readiness

This is a private development review. The earlier v0.13 documentation publication
authorization in `preview-review.md` does not establish tunnel availability or
approve publication of these new pages.

## Reviewed sources

- Server: `98ee087c6012427b69147b8c5fceb25111890287`, private draft PR 501.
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

## Service and release gates

The stronger local debug capacity tests failed, including a preconnected run in
which all 512 streams started and later closed under control-plane overload.
Release-build Linux capacity evidence is pending; failed debug results are not
reclassified as passes. The first actual relay ELF/systemd CI runtime fixture
failed with a teardown exception that obscured the original result, so it does
not establish startup or resource-limit success. The earlier substituted namespace
probe and pinned Caddy fixtures are narrower evidence.

Customer availability also requires real identity-provider checks, owned content
domain and trusted public HTTPS, supported operating-system/browser checks,
shared-edge load and recovery verification, and authenticated CLI publication.
The operational signing root is unenrolled. No release tag, operational private
key, unsigned customer release or public documentation push is prepared by this
review. The local service retains its existing permissions; encryption and access
policy do not sandbox the application or laptop.
