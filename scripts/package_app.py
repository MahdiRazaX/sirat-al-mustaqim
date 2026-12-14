#!/usr/bin/env python3
"""Package the app, specifications and ready-built static preview. No external writes."""
from pathlib import Path
import hashlib
import json
import subprocess
import sys
import tempfile
import zipfile
from build_master import build
from package_files import ROOT, package_files

def main():
    output = ROOT / 'outputs'
    output.mkdir(exist_ok=True)
    version = json.loads((ROOT / 'package.json').read_text())['version']
    if not (ROOT / 'apps/web/.next/BUILD_ID').is_file():
        raise RuntimeError('Run npm run build before packaging the release.')
    build()
    subprocess.run([sys.executable, str(ROOT / 'scripts/verify_package.py')], check=True)
    source = package_files(include_generated=True)
    # Next's server build is rebuilt after npm ci; do not bundle stale static exports.
    built = []
    paths = sorted(set(source + built))
    archive = output / f'sirat-al-mustaqim-app-v{version}.zip'
    entries = []
    with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path in paths:
            rel = path.relative_to(ROOT).as_posix()
            if '..' in Path(rel).parts:
                raise RuntimeError('Unsafe package path')
            data = path.read_bytes()
            z.writestr('sirat-al-mustaqim/' + rel, data)
            entries.append({'path': rel, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()})
    with zipfile.ZipFile(archive) as z:
        if z.testzip() is not None or len(z.namelist()) != len(entries):
            raise RuntimeError('ZIP integrity failed')
        with tempfile.TemporaryDirectory(prefix='sirat-release-', dir=output) as temp:
            z.extractall(temp)
            extracted = Path(temp) / 'sirat-al-mustaqim'
            for entry in entries:
                if hashlib.sha256((extracted / entry['path']).read_bytes()).hexdigest() != entry['sha256']:
                    raise RuntimeError('Extracted file hash differs: ' + entry['path'])
            subprocess.run([sys.executable, str(extracted / 'scripts/verify_package.py')], check=True)
    report = {'version': version, 'archive': archive.name, 'sha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'files': entries, 'buildRequired': True}
    (output / 'APP-RELEASE-MANIFEST.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    (output / 'APP-SHA256SUMS.txt').write_text(report['sha256'] + '  ' + archive.name + '\n')
    print(f'APP RELEASE PASS: {len(source)} source files; fresh extraction and hashes verified. Run npm ci and npm run build after extraction.')
    print(f'{archive.name}: {archive.stat().st_size} bytes; SHA-256 {report["sha256"]}')

if __name__ == '__main__':
    main()
