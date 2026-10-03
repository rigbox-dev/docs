#!/usr/bin/env bash
# Offline validation only. Run from the documentation checkout.
set -euo pipefail
: "${RIGBOX_DOCS_CLI_DIR:?Set RIGBOX_DOCS_CLI_DIR to the reviewed CLI checkout}"
: "${RIGBOX_DOCS_EXAMPLES_DIR:?Set RIGBOX_DOCS_EXAMPLES_DIR to the reviewed examples checkout}"
docs_dir="$(pwd)"
cd "$RIGBOX_DOCS_CLI_DIR"
cargo run --locked --example export_docs -- --validate-examples "$docs_dir/scripts/cli-examples.json"
example_test='commands::deploy::incremental::example_validation::advertised_examples_match_the_deployment_planner'
if ! example_test_output=$(RIGBOX_EXAMPLES_DIR="$RIGBOX_DOCS_EXAMPLES_DIR" \
  cargo test --locked --color never --lib "$example_test" -- --ignored --exact 2>&1); then
  printf '%s\n' "$example_test_output"
  exit 1
fi
printf '%s\n' "$example_test_output"
case "$example_test_output" in
  *"running 1 test"*"test result: ok. 1 passed; 0 failed; 0 ignored;"*) ;;
  *) printf '%s\n' 'Example check must run exactly one passing test' >&2; exit 1 ;;
esac
