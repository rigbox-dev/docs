# Rigbox documentation

Rigbox documentation uses Mintlify. The documentation redesign was approved for publication on 2026-09-08. v0.13 commands currently require the release candidate; installation guides state this explicitly. See `verification/sources.json` for reviewed revisions and `verification/live-tests.md` for outstanding runtime verification.

## Preview

```bash
npx mintlify@4.2.375 dev --port 3000
```

Open http://localhost:3000/introduction. Publishing to `main` triggers the connected Mintlify deployment. Run validation and review changes before publishing.

## Structure

`docs.json` retains Mintlify's `mint` theme, Docs/API Reference tabs, a single visible sidebar, search, mobile navigation, breadcrumbs, and API playground. Nine always-visible sidebar sections separate app deployment, configuration, workspaces, AI, operations, examples, CLI lookup, and API integrations. Group overviews are explicit first links: Mintlify's `root` setting navigates on expansion, so it is deliberately normalized into a page by the navigation builder.

`style.css` keeps the sidebar at the edge and centers content in the remaining space. Homepage styles are scoped under `.rigbox-home`. Articles use a 720px column and a 208px outline on wide screens; API prose and samples share a wider centered container. Geist Sans/Mono, neutral surfaces, and restrained green work in light and dark appearance.

Existing routes and heading anchors are inventoried in `scripts/legacy-routes.json`. Keep extracted sections as short signposts at their original anchors. Guide pages have one canonical navigation location. Individual CLI command pages are reached through the CLI reference article directory and subcommand links, rather than appearing in the sidebar. The integrity check verifies those pages remain reachable.

## Maintenance and verification

```bash
python3 scripts/generate-cli-reference.py --check
python3 scripts/build-navigation.py --check
python3 scripts/check-docs.py
npx mintlify@4.2.375 validate
npx mintlify@4.2.375 broken-links
```

Edit `scripts/build-navigation.py` for curated navigation, then run it without `--check`. CLI syntax comes from an offline Clap exporter in the CLI repository. Curated explanations/examples live separately in `cli-reference/command-notes.json`; see `scripts/generate-cli-reference.md` for export, regeneration, and offline command parsing. Never edit generated command pages directly.

Example tutorials use the examples repository as their runnable source. Its v0.13 corrections are published on `codex/examples-docs-v013`; tutorials link to the recorded source commit and clone that branch. The CLI's `documentation_example_manifests_normalize` test validates that checkout against the real manifest parser. This does not establish deployment success. Runtime, GitHub console, and GitHub Actions checks are separate release gates. Run `scripts/check-related-repositories.sh` with `RIGBOX_DOCS_CLI_DIR` and `RIGBOX_DOCS_EXAMPLES_DIR` exported to verify the related checkouts offline; use the CLI’s required Rust toolchain (tested with `RUSTUP_TOOLCHAIN=1.95.0`).

## API definitions

API pages name their specification explicitly:

```mdx
---
title: List Workspaces
openapi: /openapi/rigbox-api.json GET /api/v1/workspaces
---
```

Do not add top-level `openapi` to `docs.json`: Mintlify 4.2.375's file categorizer misidentifies that configuration as an API specification. Explicit page references resolve the strict validation warning.

`openapi/rigbox-api.json` is the API's published specification; `openapi/managed-proxy-api.json` is the proxy inside a workspace, which the published one doesn't have. Bring the first up to date with:

```bash
python3 scripts/sync-openapi.py              # from https://api.rigbox.dev/api-docs/openapi.json, or a file
python3 scripts/check-docs.py
```

The script keeps the summaries and descriptions written here where the specification has none, takes references to Rigbox's own plans out of the texts, and drops what production doesn't do yet (`NOT_YET`). `check-docs.py` fails on an operation without a page: write one and add it to `scripts/api-navigation-base.json`, or put the operation and the reason in `scripts/api-without-page.json`. The `sync-openapi.yml` workflow runs the same script. Contract changes belong in the server source, not hand edits to the specification here.

## Catalogs

`reference/errors.mdx`, `permissions.mdx` and `events.mdx` are written by the server's repository. Copy them again with each release and never edit them here. `scripts/build-navigation.py` writes one redirect for each error code, because Mintlify fills no parameter into a destination's anchor.

## Paid pricing pages

The pricing, limits, managed wallet and billing reference pages describe paid plans
in the present tense. Whether paid pricing is live is decided in one place:
`snippets/paid-pricing.mdx`, which every one of those pages imports and shows as
`<PaidPricingStatus />`. It holds a comment and one `<Warning>` line, the rollout
banner. **Going live is a one-line change: delete that `<Warning>` line.** No other
page text needs to change. Keep the banner on one line, and don't wrap it in a
condition: Mintlify 4.2.375 doesn't render an expression that contains a component
inside an imported snippet, so `{live && <Warning>…}` silently shows nothing.

The billing calls the console alone makes (checkout, the portal, plan changes and credit packs) aren't in the published specification, so their pages have no schema.

Several billing responses are generic JSON objects in the server source; don't
invent typed shapes for them.
