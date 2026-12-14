#!/usr/bin/env python3
"""Build/verify the local handoff ZIP and standalone downloads. No network or Git publication."""
from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
import zipfile
from build_master import build
from package_files import ROOT, package_files

def release():
    build()
    subprocess.run([sys.executable,str(ROOT/'scripts/verify_package.py')],check=True)
    spec=json.loads((ROOT/'SPECIFICATION.json').read_text())
    version='.'.join(spec['version'].split('.')[:2])
    output=ROOT/'outputs';output.mkdir(exist_ok=True)
    archive=output/f'sirat-al-mustaqim-codex-starter-v{version}.zip'
    paths=package_files(include_generated=True)
    with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for p in paths:
            name='sirat-al-mustaqim/'+p.relative_to(ROOT).as_posix()
            info=zipfile.ZipInfo(name,date_time=(2026,12,13,12,0,0))
            info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16
            z.writestr(info,p.read_bytes())
    work=ROOT/'work';work.mkdir(exist_ok=True)
    with zipfile.ZipFile(archive) as z:
        if z.testzip() is not None:raise RuntimeError('Archive CRC check failed')
        if len(z.namelist())!=len(paths):raise RuntimeError('Archive inventory mismatch')
        for name in z.namelist():
            if not name.startswith('sirat-al-mustaqim/') or '..' in Path(name).parts:raise RuntimeError('Unsafe archive member')
        with tempfile.TemporaryDirectory(prefix='extraction-check-',dir=work) as temp:
            z.extractall(temp)
            extracted=Path(temp)/'sirat-al-mustaqim'
            subprocess.run([sys.executable,str(extracted/'scripts/verify_package.py')],check=True)
            if (extracted/'MASTER-SPECIFICATION.md').read_bytes()!=(ROOT/'MASTER-SPECIFICATION.md').read_bytes():raise RuntimeError('Extracted master mismatch')
    targets=[archive]
    for source,name in [(ROOT/'MASTER-SPECIFICATION.md',f'SIRAT-AL-MUSTAQIM-MASTER-v{version}.md'),
                        (ROOT/'KICKOFF.md',f'START-HERE-v{version}.md'),
                        (ROOT/'design/brand/examples/standalone-preview.html',f'BRAND-PREVIEW-v{version}.html')]:
        target=output/name;shutil.copyfile(source,target);targets.append(target)
    (output/'SHA256SUMS.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n' for p in targets))
    print(f'RELEASE PASS: {len(paths)} files; ZIP CRC and fresh extraction verified; no services or repository published.')
    for p in targets:print(p.name+': '+str(p.stat().st_size)+' bytes')

if __name__=='__main__':release()
