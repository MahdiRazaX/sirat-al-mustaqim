#!/usr/bin/env python3
"""Rebuild standalone Markdown and integrity manifest; no network or dependencies."""
from pathlib import Path
import hashlib
import json
import re
from package_files import package_files, BINARY_EXTENSIONS
from sync_design import sync

ROOT = Path(__file__).resolve().parent.parent

def anchor(rel):
    return 'file-' + re.sub(r'[^a-z0-9]+', '-', rel.lower()).strip('-')

def build():
    sync()
    paths = package_files()
    preferred = ['README.md', 'KICKOFF.md', 'MASTER-CODEX-PROMPT.md', 'AGENTS.md',
                 'CONSTITUTION.md', 'docs/DECISION-REGISTER.md', 'docs/DEVELOPMENT-ROADMAP.md']
    rank = {name:i for i,name in enumerate(preferred)}
    paths.sort(key=lambda p:(rank.get(p.relative_to(ROOT).as_posix(), len(rank)), p.relative_to(ROOT).as_posix()))
    included = {p.relative_to(ROOT).as_posix() for p in paths}
    chunks = ['# Ṣirāṭ al-Mustaqīm — complete Codex master specification\n',
              '**Standalone edition · Version 1.1 · December 13, 2026 · Target January 1, 2027**\n',
              'This assembled reference includes the supplied v1.1 specification and the v0.1.0 interface implementation. '
              'See APP-README.md and docs/DELIVERY.md for the runnable release, actual verification and current deployment state. '
              'It embeds textual project files below, including prompts, architecture, engine plans, '
              'schema, tokens, research/license registers and kickoff instructions. '
              'Approved decisions and remaining evidence gaps are separated in the decision register. '
              'No approved scholarly corpus is included. Original PDF/PPTX/source-ZIP references and licensed Arabic font binaries are represented below by hashes. The original uploaded standalone master is preserved separately unchanged.\n',
              'Start with the kickoff and master prompt. When using the ZIP, edit individual files and rebuild '
              'this generated reference with `python3 scripts/build_master.py`. '
              'When using this file alone, the original file path is printed above each embedded section.\n',
              '## Contents\n']
    for p in paths:
        rel=p.relative_to(ROOT).as_posix()
        chunks.append(f'- [{rel}](#{anchor(rel)})')
    chunks.append('\n---\n')
    for p in paths:
        rel=p.relative_to(ROOT).as_posix()
        chunks.extend([f'<a id="{anchor(rel)}"></a>\n', f'## File: {rel}\n'])
        if p.suffix.lower() in BINARY_EXTENSIONS:
            chunks.append('Binary visual/source reference included in the ZIP; not embedded in this Markdown. SHA-256: `'+hashlib.sha256(p.read_bytes()).hexdigest()+'`; bytes: '+str(p.stat().st_size)+'.\n')
            chunks.append('\n---\n')
            continue
        s=p.read_text(encoding='utf-8')
        if p.suffix=='.md':
            def convert(m):
                label,target=m.group(1),m.group(2)
                if re.match(r'^[a-zA-Z][a-zA-Z0-9+.-]*:',target) or target.startswith('#'):
                    return m.group(0)
                plain=target.split('#',1)[0]
                dest=(p.parent/plain).resolve()
                try: targetrel=dest.relative_to(ROOT.resolve()).as_posix()
                except ValueError: return m.group(0)
                if targetrel in included:
                    return f'[{label}](#{anchor(targetrel)})'
                return m.group(0)
            s=re.sub(r'(?<!!)\[([^\]]+)\]\(([^)]+)\)',convert,s)
            chunks.append(s)
        else:
            language={'.json':'json','.csv':'csv','.sql':'sql','.css':'css','.svg':'xml','.py':'python','.html':'html'}.get(p.suffix,'text')
            chunks.append('``````'+language+'\n'+s.rstrip()+'\n``````\n')
        chunks.append('\n---\n')
    master='\n'.join(chunks).rstrip()+'\n'
    (ROOT/'MASTER-SPECIFICATION.md').write_text(master,encoding='utf-8')
    allpaths=sorted(paths+[ROOT/'MASTER-SPECIFICATION.md'])
    entries=[{'path':p.relative_to(ROOT).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in allpaths]
    manifest={'package':'sirat-al-mustaqim-codex-starter','version':'1.1.0','planningDate':'2026-12-13',
              'launchTarget':'2027-01-01','scope':'specification and interface implementation; scholarly publication disabled',
              'hashAlgorithm':'SHA-256','note':'Manifest excludes itself to avoid a circular hash.', 'files':entries}
    (ROOT/'FILE-MANIFEST.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Built standalone master and manifest for {len(entries)} files (manifest itself excluded).')

if __name__=='__main__':
    build()
