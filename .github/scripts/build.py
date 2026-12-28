"""Indexe les PDF dans brochures/ et génère les aperçus de première page."""
import json, os, shutil, sys, hashlib
from pathlib import Path
import fitz
root=Path(__file__).resolve().parents[2]
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/'dist'
if out==root or out in root.parents or (root/'brochures')==out or (root/'brochures') in out.parents: raise SystemExit('Dossier de sortie invalide')
out.mkdir(parents=True,exist_ok=True)
for name in ['index.html','style.css','script.js']:
    shutil.copy2(root/name,out/name)
for name in ['brochures','covers']:
    if (out/name).exists(): shutil.rmtree(out/name)
    (out/name).mkdir()
items=[]
for p in sorted((root/'brochures').rglob('*')):
    if not p.is_file() or p.is_symlink() or p.suffix.lower()!='.pdf' or not p.resolve().is_relative_to(root/'brochures') or any(part.startswith('.') for part in p.relative_to(root/'brochures').parts): continue
    rel=p.relative_to(root); target=out/rel; target.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy2(p,target)
    item={'name':p.stem,'filename':p.name,'path':rel.as_posix(),'folder':p.parent.relative_to(root/'brochures').as_posix() if p.parent != root/'brochures' else 'Sans dossier','size':p.stat().st_size,'example':False}
    try:
        with fitz.open(p) as doc:
            item['pages']=len(doc)
            if len(doc):
                page=doc[0]; scale=min(640/page.rect.width,850/page.rect.height)
                cover='covers/'+hashlib.sha256(str(rel).encode()).hexdigest()[:20]+'.png'
                page.get_pixmap(matrix=fitz.Matrix(scale,scale),alpha=False).save(out/cover)
                item['cover']=cover
            item['example']='brochure fictive' in (doc.metadata.get('title') or '').lower()
    except Exception as exc:
        print(f'Aperçu indisponible : {rel}: {exc}')
    items.append(item)
(out/'brochures.json').write_text(json.dumps({'repository':os.getenv('GITHUB_REPOSITORY',''),'items':items},ensure_ascii=False,indent=2),encoding='utf-8')
(out/'.nojekyll').touch()
print(f'{len(items)} PDF indexés')
