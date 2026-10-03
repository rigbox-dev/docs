#!/usr/bin/env python3
"""Extract the tunnel public API from an actual offline gateway OpenAPI export."""
import argparse
import copy
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = ROOT / 'openapi/tunnels-api.json'
RECEIPT = ROOT / 'verification/tunnels-api-source.json'
PREFIX = '/api/v1/tunnels'
METHODS = {'get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'trace'}


def render(value):
    return (json.dumps(value, indent=2, ensure_ascii=False) + '\n').encode()


def digest(value):
    return hashlib.sha256(value).hexdigest()


def nodes(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from nodes(child)
    elif isinstance(value, list):
        for child in value:
            yield from nodes(child)


def required_components(value):
    for node in nodes(value):
        if '$ref' in node:
            ref = node['$ref']
            parts = ref.split('/')
            if len(parts) < 4 or parts[:2] != ['#', 'components']:
                raise ValueError(f'Unsupported component reference: {ref}')
            yield tuple(part.replace('~1', '/').replace('~0', '~') for part in parts[2:4])
        for requirement in node.get('security', []) if isinstance(node.get('security'), list) else []:
            yield from (('securitySchemes', name) for name in requirement)


def copy_components(source, result):
    pending = list(required_components(result))
    components = {}
    while pending:
        section, name = pending.pop()
        if name in components.get(section, {}):
            continue
        try:
            value = source['components'][section][name]
        except KeyError as error:
            raise ValueError(f'Missing component: {section}/{name}') from error
        components.setdefault(section, {})[name] = copy.deepcopy(value)
        pending.extend(required_components(value))
    if components:
        result['components'] = {section: dict(sorted(values.items()))
                                for section, values in sorted(components.items())}


def split(source):
    paths = {path: copy.deepcopy(value) for path, value in source['paths'].items()
             if path == PREFIX or path.startswith(PREFIX + '/')}
    if not paths:
        raise ValueError('Actual public export contains no tunnel operations')
    result = {key: copy.deepcopy(value) for key, value in source.items()
              if key not in {'paths', 'components', 'tags'}}
    result['paths'] = dict(sorted(paths.items()))
    tags = {tag for node in nodes(paths) for tag in node.get('tags', [])}
    if 'tags' in source:
        result['tags'] = [copy.deepcopy(tag) for tag in source['tags'] if tag['name'] in tags]
    copy_components(source, result)
    return result


def operations(spec):
    return [{'method': method.upper(), 'path': path,
             'sha256': digest(render(operation))}
            for path, item in sorted(spec['paths'].items())
            for method, operation in sorted(item.items()) if method in METHODS]


def receipt(source_bytes, spec, args):
    if not args.server_revision or not re.fullmatch('[0-9a-f]{40}', args.server_revision):
        raise ValueError('Generation requires the actual 40-character server revision')
    return {
        'source': {'kind': 'offline_gateway_public_openapi',
                   'repository': 'https://github.com/jona62/rig-mvp',
                   'server_revision': args.server_revision,
                   'server_working_tree_dirty': args.server_dirty,
                   'export_command': args.export_command,
                   'sha256': digest(source_bytes)},
        'selection': {'path_prefix': PREFIX, 'operations': operations(spec)},
        'output': {'path': 'openapi/tunnels-api.json', 'sha256': digest(render(spec))},
        'scope': 'Exact exported tunnel operations and transitively required components; no invented contracts.'
    }


def check_committed():
    data = SPEC.read_bytes()
    spec = json.loads(data)
    proof = json.loads(RECEIPT.read_bytes())
    if digest(data) != proof['output']['sha256']:
        raise ValueError('Tunnel specification differs from its recorded source receipt')
    if operations(spec) != proof['selection']['operations']:
        raise ValueError('Tunnel operations differ from their recorded source receipt')
    if render(split(spec)) != data:
        raise ValueError('Tunnel specification has unused components or noncanonical formatting')
    print('PASS: tunnel specification, component closure, and source receipt match')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path)
    parser.add_argument('--server-revision')
    parser.add_argument('--server-dirty', action='store_true')
    parser.add_argument('--export-command', default='rig-gateway --print-openapi')
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    if not args.source:
        if not args.check:
            parser.error('Generation requires --source from the actual gateway export')
        check_committed()
        return
    source_bytes = args.source.read_bytes()
    spec = split(json.loads(source_bytes))
    proof = receipt(source_bytes, spec, args)
    for path, value in ((SPEC, spec), (RECEIPT, proof)):
        if args.check:
            if path.read_bytes() != render(value):
                raise ValueError(f'Source export drift: regenerate {path.relative_to(ROOT)}')
        else:
            path.write_bytes(render(value))
    check_committed()


if __name__ == '__main__':
    try:
        main()
    except (KeyError, ValueError, OSError) as error:
        raise SystemExit(str(error)) from error
