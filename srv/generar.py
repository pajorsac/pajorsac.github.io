# Genera los módulos del servidor (edge function "drive") a partir de src/app.jsx,
# para que el contrato y el checklist se armen con el MISMO código que la página.
import re, json, subprocess, base64, io
from PIL import Image
APP='/home/claude/pajorsac.github.io'; FN='/home/claude/drive/fn'
subprocess.run(['python3','/home/claude/srv/extraer.py','pdfContrato,pdfChecklist','sb,React,useState,useEffect,useMemo,useRef'],check=True,capture_output=True)
code=open('/home/claude/srv/extraido.js').read()
def quitar_decl(nombre):
    global code
    m=re.search(r'^(?:const|let)\s+'+nombre+r'\s*=.*$',code,re.M); assert m, nombre
    code=code[:m.start()]+code[m.end()+1:]
def quitar_func(nombre):
    global code
    m=re.search(r'^(?:async\s+)?function\s+'+nombre+r'\s*\(',code,re.M); assert m, nombre
    i=code.index('{',m.start()); d=0
    while True:
        ch=code[i]
        if ch=='{': d+=1
        elif ch=='}':
            d-=1
            if d==0: break
        i+=1
    end=code.index('\n',i)+1; code=code[:m.start()]+code[end:]
for n in ['cargarScriptUna','LOGO','logoPngP','logoPng','aDataUrl','medirImg','fCorta','fLarga','fmt','fuenteContratoP']: quitar_decl(n)
quitar_func('prepararPdf'); quitar_func('bajarDoc')
code=re.sub(r"^\s*await cargarScriptUna\([^)]*\);\s*\n",'',code,flags=re.M)
assert 'cargarScriptUna' not in code, 'quedó cargarScriptUna'
code=code.replace(".output('blob')",".output('arraybuffer')")
for bad in ['document.','FileReader','new Image','fetch(']:
    assert bad not in code, bad

# ---- salida: núcleo publicado en GitHub Pages + huellas SHA-256 fijadas en la edge function ----
import os, hashlib
os.makedirs(f'{APP}/srv', exist_ok=True)
im = Image.open(f'{APP}/logo.webp'); im.save(f'{APP}/srv/logo.png', 'PNG', optimize=True)
umd = open('/home/claude/ext/jspdf/dist/jspdf.umd.min.js').read().replace('//# sourceMappingURL=jspdf.umd.min.js.map', '')
open(f'{APP}/vendor/jspdf.umd.min.js', 'w').write(umd)
head = open('/home/claude/srv/core_head.js').read()
tail = '\nreturn { pdfContrato, pdfChecklist };\n})\n'
open(f'{APP}/srv/pdfs-core.js', 'w').write(head + code + tail)
H = {rel: hashlib.sha256(open(f'{APP}/{rel}', 'rb').read()).hexdigest() for rel in ['srv/pdfs-core.js', 'vendor/jspdf.umd.min.js', 'fonts/Carlito-Regular.ttf', 'fonts/Carlito-Bold.ttf', 'srv/logo.png']}
json.dump(H, open('/home/claude/srv/hashes.json', 'w'), indent=1)
idx = open(f'{FN}/index.ts').read()
idx, n = re.subn(r'const HASHES_PDF: Record<string, string> = \{[^}]*\};', 'const HASHES_PDF: Record<string, string> = ' + json.dumps(H) + ';', idx)
open(f'{FN}/index.ts', 'w').write(idx)
print('ok', len(head + code + tail) // 1024, 'KB · hashes en index.ts:', n)
