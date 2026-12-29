"""Source inventory for the local specification; excludes scratch, outputs and secrets."""
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
GENERATED={'MASTER-SPECIFICATION.md','FILE-MANIFEST.json'}
EXCLUDED_DIRS={'.git','.codex-attachments','__pycache__','node_modules','.next','out','dist','test-results','playwright-report','.venv','venv','data','backups','work','outputs','.vercel','.supabase'}
BINARY_EXTENSIONS={'.pdf','.pptx','.zip','.ttf','.woff','.woff2','.png','.jpg','.webp','.ico'}

def package_files(include_generated=False):
    found=[]
    for p in ROOT.rglob('*'):
        if p.is_symlink() or not p.is_file(): continue
        rel=p.relative_to(ROOT)
        if any(x in EXCLUDED_DIRS for x in rel.parts):continue
        if p.name in {'.DS_Store'} or p.suffix in {'.pyc','.pem','.key','.tsbuildinfo'}:continue
        if p.name.startswith('.env') and p.name!='.env.example':continue
        if not include_generated and rel.as_posix() in GENERATED:continue
        found.append(p)
    return sorted(found)
