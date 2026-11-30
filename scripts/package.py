"""Empaqueta el proyecto local conservando .github y el lanzador ejecutable."""
from pathlib import Path
import hashlib
import json
import unicodedata
import zipfile

root = Path(__file__).resolve().parents[1]
target = root.parent / (root.name + '.zip')
excluded = {'review', '__pycache__', 'node_modules', '.git'}
files = [file for file in root.rglob('*') if file.is_file()
         and not any(part in excluded for part in file.relative_to(root).parts)
         and file.name != '.DS_Store' and file.suffix != '.zip']
required = ['index.html', 'prototipo.html', 'notas.html', 'README.md',
            'Presentacion-Sodimac.pdf', '.github/workflows/pages.yml',
            'scripts/serve.py', 'Abrir presentación.command', '.nojekyll']
normalized_files = {unicodedata.normalize('NFC', str(file.relative_to(root))) for file in files}
for name in required:
    if name not in normalized_files:
        raise SystemExit('Falta un archivo requerido: ' + name)
with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    for file in sorted(files):
        archive.write(file, Path(root.name) / unicodedata.normalize('NFC', str(file.relative_to(root))))
with zipfile.ZipFile(target) as archive:
    if archive.testzip() is not None:
        raise SystemExit('No se pudo verificar la integridad del ZIP')
    included = set(archive.namelist())
    for name in required:
        if root.name + '/' + name not in included:
            raise SystemExit('No se incluyó un archivo requerido: ' + name)
print(json.dumps({'path': str(target), 'files': len(files), 'bytes': target.stat().st_size,
                  'sha256': hashlib.sha256(target.read_bytes()).hexdigest()}, ensure_ascii=False))
