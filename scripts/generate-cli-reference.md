# The CLI's command pages

`scripts/generate-cli-reference.py` writes a page for each command from `cli-reference/command-surface.json`, an export of the CLI made by a Cargo example in the CLI's checkout:

```bash
cargo run --example export_docs > /tmp/rigbox-command-surface.json
```

Here:

```bash
python3 scripts/generate-cli-reference.py --source /tmp/rigbox-command-surface.json
python3 scripts/generate-cli-reference.py --check
```

A page has what the command does, one or two examples and the command's own arguments. The flags every command takes are on `cli-reference/cli.mdx` alone. A page says where the command runs only when that isn't the same on a machine and inside a workspace.

`cli-reference/command-notes.json` has what the help doesn't say: the examples, a note, and a warning for what deletes data, ends something or opens it to others. The script describes its keys. It fails when a command has no example, and when an example uses a flag the command doesn't have or leaves out one it needs.

To run every example through the CLI's own parser, offline and without running any:

```bash
cargo run --example export_docs -- --validate-examples /path/to/rigbox-docs/scripts/cli-examples.json
```
