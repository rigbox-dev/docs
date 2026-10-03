# Tunnel API reference maintenance

The tunnel API specification is a subset of the gateway's actual public OpenAPI
export. It preserves the exported operation objects and copies only their
transitively required components and authentication schemes. Existing production
specifications are separate and remain unchanged.

Build the gateway from the intended server revision, then export its public schema
offline. The export option exits before loading runtime configuration, connecting
to a database, or opening listeners:

```bash
rig-gateway --print-openapi > /tmp/rigbox-gateway-public-openapi.json
```

From this documentation checkout, record the actual source revision. Add
`--server-dirty` if the gateway was built from a modified checkout:

```bash
python3 scripts/generate-tunnels-api.py \
  --source /tmp/rigbox-gateway-public-openapi.json \
  --server-revision SERVER_REVISION
python3 scripts/generate-tunnels-api.py --check
python3 scripts/build-navigation.py --check
python3 scripts/check-docs.py
```

`SERVER_REVISION` is the full 40-character server commit. The generator records
the full export's SHA-256, source revision, checkout state, selected operation
hashes, and split specification hash in
`verification/tunnels-api-source.json`. To compare against another actual export,
repeat the generation command with `--check` and matching source metadata.

The default check verifies the checked-in split and receipt without contacting a
running gateway. It detects local drift; the receipt records provenance rather
than establishing that the source was signed or that a feature is deployed.
Review newly exported operations before adding their endpoint pages and curated
navigation. Connector, lease, and browser authentication protocols without public
OpenAPI annotations do not acquire invented reference contracts.
