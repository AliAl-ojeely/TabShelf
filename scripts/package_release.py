"""Package runtime files only, with reproducible ZIP and SHA-256."""
from pathlib import Path
import hashlib, json, zipfile
root=Path(__file__).resolve().parents[1]
m=json.loads((root/'manifest.json').read_text(encoding='utf-8'))
files=[root/'manifest.json',root/'worker.js']
for d in ('core','popup','icons'):
    files.extend(p for p in (root/d).rglob('*') if p.is_file() and p.suffix in ('.js','.html','.css','.svg','.png'))
dest=root/'dist'/f"{m['name']}-v{m['version']}.zip"
dest.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(dest,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for p in sorted(files):
        if p.is_symlink() or not p.resolve().is_relative_to(root): raise ValueError(p)
        i=zipfile.ZipInfo(p.relative_to(root).as_posix(),(2020,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;i.external_attr=0o644<<16
        z.writestr(i,p.read_bytes())
with zipfile.ZipFile(dest) as z:
    assert z.testzip() is None and 'manifest.json' in z.namelist()
dest.with_suffix('.zip.sha256').write_text(hashlib.sha256(dest.read_bytes()).hexdigest()+'  '+dest.name+'\n',encoding='ascii')
print(dest)
