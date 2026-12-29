#!/usr/bin/env python3
"""Write the CLI's command pages from its offline export.

  python3 scripts/generate-cli-reference.py                    write the pages again
  python3 scripts/generate-cli-reference.py --source new.json  adopt a new export
  python3 scripts/generate-cli-reference.py --check            fail when a page differs

What the export doesn't say stands in cli-reference/command-notes.json, by command:
  examples  {"command", "description"?} each; every command that does something needs one
  note      a line or two about what the command's own help leaves out
  warning   what it deletes, ends or opens to others
  inside    what differs inside a workspace, in place of the line made from the export
  long      false leaves out the help's paragraphs after the first
  about     the command's help line and paragraphs, in place of the export's
  omit      true gives the command no page: it is not for everyone yet
"""
import argparse
import html
import json
import pathlib
import re
import shlex
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
PAGES = ROOT / 'cli-reference/commands'
SURFACE = ROOT / 'cli-reference/command-surface.json'
REFUSED = '(on your computer or in the console)'
GLOBAL = 'It also takes the [flags every command takes](/cli-reference/cli#flags-every-command-takes).'


def own(command):
    """The command's own arguments by id, without the global ones and --help."""
    return {a['id']: a for a in command['arguments'] if not a['global'] and a['id'] != 'help'}


def text(value):
    """Help text as MDX: flags are `code`, and angle brackets and braces outside code are escaped."""
    value = re.sub(r'\brigbox (?=[a-z])', 'rig ', value.strip())
    parts = re.split(r'(`[^`]*`)', value)
    value = ''.join(p if p.startswith('`') else re.sub(r"(?<![\w`'-])(--?[a-z][a-z-]*)(?!\w)", r'`\1`', p) for p in parts)
    parts = re.split(r'(`[^`]*`)', value)
    return ''.join(p if p.startswith('`') else html.escape(p, quote=False).replace('{', '&#123;').replace('}', '&#125;') for p in parts)


def flag(argument):
    if argument['long']:
        return '--' + argument['long']
    return '-' + argument['short'] if argument['short'] else argument['value_names'][0]


def row(argument, arguments):
    label = flag(argument)
    if argument['long'] and argument['short']:
        label = f"-{argument['short']}, {label}"
    if (argument['long'] or argument['short']) and argument['num_args']['max']:
        label += ' ' + ' '.join(argument['value_names']).replace('>:<', ':')
    # An indented list in the help is one sentence in a table's cell.
    listed = re.sub(r'\n +', '; ', re.sub(r':\n+ +', ': ', argument['help'] or ''))
    says = [text(listed.replace('\n', ' ')).rstrip('.')]
    if argument['required']:
        says.append('Required')
    defaults = [d for d in argument['defaults'] if d != 'false']
    if defaults and 'default' not in says[0].lower():
        says.append('Default: ' + ', '.join(f'`{d}`' for d in defaults))
    if argument['values'] and not all(v in says[0] for v in argument['values']):
        says.append('One of ' + ', '.join(f'`{v}`' for v in argument['values']))
    others = [f'`{flag(arguments[i])}`' for i in argument['conflicts'] if i in arguments]
    if others:
        says.append('Not with ' + ', '.join(others))
    return f'| `{label}` | ' + '. '.join(says).replace('|', '&#124;') + '. |'


def inside(modes, note):
    """The line about where the command runs, when that isn't the same everywhere."""
    if 'inside' in note:
        return note['inside']
    if 'workspace' not in modes:
        return 'Run it on your machine: a workspace refuses it.'
    if 'local' not in modes:
        return 'It runs only inside a workspace.'
    local, workspace = own(modes['local']), own(modes['workspace'])
    gone = [f'`{flag(a)}`' for i, a in local.items() if i not in workspace]
    optional = [f'`{flag(a)}`' for i, a in local.items() if a['required'] and i in workspace and not workspace[i]['required']]
    if gone:
        listed = ' or '.join([', '.join(gone[:-1]), gone[-1]] if len(gone) > 1 else gone)
        return f'Inside a workspace it acts on that workspace and takes no {listed}.'
    if optional:
        return f'Inside a workspace, leave out {", ".join(optional)} for that workspace.'
    return ''


def page(key, modes, note, commands, notes):
    command = modes.get('local') or modes['workspace']
    name = 'rig ' + ' '.join(command['path'])
    first, _, rest = (note.get('about') or command['about'] or name).partition('\n\n')
    children = sorted(k for k in commands if k.startswith(key + '/') and k.count('/') == key.count('/') + 1 and not notes.get(k, {}).get('omit'))
    out = ['---', 'title: ' + json.dumps(name), 'sidebarTitle: ' + json.dumps(command['path'][-1]),
           'description: ' + json.dumps(re.sub(r'\s+', ' ', first), ensure_ascii=False), '---', '']
    if rest and note.get('long', True):
        out += [text(rest), '']
    says = ' '.join(s for s in (note.get('note', ''), inside(modes, note)) if s)
    if says:
        out += [says, '']
    if note.get('warning'):
        out += ['<Warning>', note['warning'], '</Warning>', '']
    if note.get('examples'):
        out += ['```bash']
        for example in note['examples']:
            if example.get('description'):
                out += ['# ' + example['description']]
            out += [example['command']]
        out += ['```', '']
    arguments = own(command)
    if not children or arguments:
        if arguments:
            usage = re.sub(r'^Usage: rigbox', 'rig', command['usage'].strip().splitlines()[0]).replace(' [OPTIONS]', '')
            out += ['## Arguments', '']
            if usage != name:
                out += ['```text', usage, '```', '']
            out += ['| Argument | What it is |', '| --- | --- |']
            out += [row(a, arguments) for a in sorted(arguments.values(), key=lambda a: bool(a['long'] or a['short']))]
            out += ['']
        out += [GLOBAL, '']
    if command['aliases']:
        out += ['Also ' + ', '.join('`' + ' '.join(name.split()[:-1] + [a]) + '`' for a in command['aliases']) + '.', '']
    if children:
        out += ['## Commands', '']
        for child in children:
            about = notes.get(child, {}).get('about') or next(iter(commands[child].values()))['about'] or ''
            out += [f"- [`rig {child.replace('/', ' ')}`](/cli-reference/commands/{child}): {text(' '.join(about.partition(chr(10) * 2)[0].split()))}"]
        out += ['']
    return '\n'.join(out)


def argv(example):
    """The example's words, up to a redirection."""
    words = shlex.split(example)
    return words[:words.index('<')] if '<' in words else words


def misuse(key, command, words):
    """What an example gives that the command doesn't take, or leaves out."""
    words = words[1 + len(command['path']):]
    words = words[:words.index('--')] if '--' in words else words
    known = {f: a for a in command['arguments'] for f in (['--' + a['long']] if a['long'] else []) + (['-' + a['short']] if a['short'] else [])}
    given = [w.split('=')[0] for w in words if re.match(r'--?[a-z]', w)]
    wrong = [f'{key}: no {w}' for w in given if w not in known]
    used = {known[w]['id'] for w in given if w in known}
    wrong += [f'{key}: needs {flag(a)}' for a in command['arguments'] if a['required'] and (a['long'] or a['short']) and a['id'] not in used]
    return wrong


def tree(commands, prefix=''):
    result = []
    for key in sorted(commands):
        if key.rpartition('/')[0] == prefix:
            children, route = tree(commands, key), 'cli-reference/commands/' + key
            result.append({'group': key.split('/')[-1], 'root': route, 'pages': children} if children else route)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--source', type=pathlib.Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    surface = json.loads((args.source or SURFACE).read_text())
    notes = json.loads((ROOT / 'cli-reference/command-notes.json').read_text())
    commands = {}
    for mode in ('local', 'workspace'):
        for command in surface[mode]:
            if command['path'] and not (mode == 'workspace' and command['about'].endswith(REFUSED)):
                commands.setdefault('/'.join(command['path']), {})[mode] = command
    wrong = [f'{k}: no command' for k in notes if k not in commands]
    outputs, samples = {}, []
    if args.source:
        outputs[SURFACE] = json.dumps(surface, indent=2) + '\n'
    for key, modes in sorted(commands.items()):
        note = notes.get(key, {})
        if note.get('omit'):
            continue
        if not note.get('examples') and not any(k.startswith(key + '/') for k in commands):
            wrong += [f'{key}: no example in command-notes.json']
        for index, example in enumerate(note.get('examples', [])):
            mode = 'local' if 'local' in modes else 'workspace'
            samples.append({'key': f'{key}:{index}', 'mode': mode, 'argv': argv(example['command'])})
            wrong += misuse(key, modes[mode], samples[-1]['argv'])
        outputs[PAGES / f'{key}.mdx'] = page(key, modes, note, commands, notes)
    if wrong:
        sys.exit('\n'.join(wrong))
    shown = {k: v for k, v in commands.items() if not notes.get(k, {}).get('omit')}
    outputs[ROOT / 'scripts/cli-navigation.json'] = json.dumps(tree(shown), indent=2) + '\n'
    outputs[ROOT / 'scripts/cli-examples.json'] = json.dumps(samples, indent=2) + '\n'
    stale = set(PAGES.rglob('*.mdx')) - set(outputs)
    if args.check:
        drift = [p for p, content in outputs.items() if not p.exists() or p.read_text() != content]
        if drift or stale:
            sys.exit('Generated CLI drift: ' + ', '.join(str(p.relative_to(ROOT)) for p in [*drift, *stale]))
        print(f'{len(commands)} command pages verified')
        return
    for path, content in outputs.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)
    for path in stale:
        path.unlink()
    print(f'Generated {len(commands)} command pages')


main()
