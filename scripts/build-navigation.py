#!/usr/bin/env python3
"""Build the curated native Mintlify navigation with the generated CLI tree."""
import argparse
import json
import re
from pathlib import Path

def group(label,pages,root=None):
 result={'group':label,'pages':pages}
 if root:result.update(root=root,expanded=False)
 return result

j=json.loads(Path('docs.json').read_text())
old=j['navigation']['tabs'][1]
if Path('scripts/api-navigation-base.json').exists():original=json.loads(Path('scripts/api-navigation-base.json').read_text())
else:
 original=old['groups'];Path('scripts/api-navigation-base.json').write_text(json.dumps(original,indent=2)+'\n')
api={g['group']:g for g in original}
areas=[
group('Start',['introduction','quickstart','guides/install-cli','concepts/core']),
group('Deploy',['guides/deploying','deploy/environments','configure/environment','configure/secrets','guides/persistent-volumes','deploy/multi-app','configure/commands','guides/custom-domains','guides/visibility','guides/expose-and-route','guides/network-access','guides/github','guides/github-actions','guides/deploy-button']),
group('Sandboxes',['guides/sandboxes']),
group('Workspaces',['guides/workspaces','workspaces/overview','guides/images-and-templates','guides/workspace-services','guides/ssh-access','workspaces/ssh-keys','workspaces/file-transfer','deploy/app-releases','deploy/workspace-images','guides/bluegreen','guides/snapshots','workspaces/snapshot-restore','workspaces/recovery-limits','ai/overview','guides/ai-coding-tools','guides/managed-proxy','ai/spawn']),
group('Operate',['operate/overview','operate/app-logs','operate/build-logs','operate/telemetry','operate/deployment','operate/health','operate/ssh','operate/resources','operate/storage']),
group('Your organization',['concepts/teams','cli-reference/authentication','concepts/limits','concepts/pricing-and-billing','ai/managed-wallet','operate/audit','concepts/security','concepts/architecture','concepts/optional-features']),
group('rig.yaml',['reference/rig-yaml','reference/rig-yaml/application','reference/rig-yaml/configuration','reference/rig-yaml/workspace','reference/rig-yaml/environments','reference/rig-yaml/source','reference/rig-yaml/deployment','reference/rig-yaml/validate']),
group('CLI',['cli-reference/cli','guides/using-cli','cli-reference/configuration','cli-reference/execution-modes']),
group('Build on Rigbox',['build/overview','build/quickstart','build/api-conventions','build/workspace-lifecycle','build/deploy-monitor','guides/build-hosting-platform','sandbox-api-surface','clawd-api-surface','clawd-runtime-services']),
group('Examples',['examples/overview','examples/persistent-notes','examples/ai-chat','examples/frontend-api','examples/parameters','examples/staging-and-production','examples/workspace-to-production'])]
api_groups=[group('Start',['api-reference/overview']),group('Access',[api[x] for x in ['API Keys','Account','Organizations','Members','Invitations']]),group('Workspaces',[api[x] for x in ['Workspaces','Workspace Services','SSH Keys']]),group('Sandboxes',[api['Sandboxes'],api['Network access']]),group('Applications and releases',[api['Apps'],api['Environments'],api['App Logs'],group('App releases',[f'api-reference/app-releases/{x}' for x in ['list','create','get','activate','logs','missing-blobs','upload-blob','delete']]),api['GitHub'],api['Local tunnels']]),group('Storage',[api['Snapshots']]),group('AI and tools',[api['AI'],api['Managed Proxy'],api['Tools']]),group('Registry',[api[x] for x in ['App Catalog','App Recipes','Workspace Definitions','Templates','Setup Scripts','Service Specs']]),group('Account and platform',[api[x] for x in ['Operations','Audit log','Limits','User Settings','Roadmap','System']])]
api_groups[-1]['pages'].insert(0,group('Billing',[f'api-reference/billing/{name}' for name in ['catalog','subscription-status','create-checkout','change','cancel-scheduled','credit-pack-checkout','wallet-history','operation-status','create-portal']]))
api_groups.append(group('Catalogs',['reference/errors','reference/permissions','reference/events']))
extra=Path('scripts/deployment-api-navigation.json')
if extra.exists():
 for name,pages in json.loads(extra.read_text())['groups'].items():
  if not pages:continue
  entry=group(name.title(),pages)
  storage=next(g for g in api_groups if g['group']=='Storage')
  if name=='volumes':storage['pages'].append(entry)
  else:api_groups.insert(api_groups.index(storage),entry)
j['navigation']['tabs']=[{'tab':'Docs','groups':areas},{'tab':'API Reference','groups':api_groups}]
j['styling']={'eyebrows':'breadcrumbs'};j['interaction']={'drilldown':False}
# Mintlify group roots navigate when expanded. Put the overview inside each
# group so expanding a branch is distinct from opening a page.
def separate_overviews(node):
 if isinstance(node,dict):
  if 'root' in node:
   node['pages'].insert(0,node.pop('root'))
   node['expanded']=False
  for value in node.values():separate_overviews(value)
 elif isinstance(node,list):
  for value in node:separate_overviews(value)
separate_overviews(j['navigation'])
# A problem's `type` is https://docs.rigbox.dev/errors/{CODE}. Mintlify fills no
# parameter into a destination's anchor, so each code has a row; the last one
# opens the page at its top for a code the page doesn't have yet.
codes=re.findall(r'^<a id="([A-Z_]+)"></a>|^\| <a id="([A-Z_]+)"></a>',Path('reference/errors.mdx').read_text(),re.M)
others=[r for r in j['redirects'] if not r['source'].startswith('/errors/')]
j['redirects']=others+[{'source':f'/errors/{a or b}','destination':f'/reference/errors#{a or b}'} for a,b in codes]+[{'source':'/errors/:slug*','destination':'/reference/errors'}]
parser=argparse.ArgumentParser()
parser.add_argument('--check',action='store_true')
args=parser.parse_args()
rendered=json.dumps(j,indent=2)+'\n'
if args.check:
 if Path('docs.json').read_text()!=rendered:
  raise SystemExit('Navigation drift: run python3 scripts/build-navigation.py')
 print('PASS: navigation matches curated and generated trees')
else:Path('docs.json').write_text(rendered)
