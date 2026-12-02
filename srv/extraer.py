import re,sys,json
src=open('/home/claude/pajorsac.github.io/src/app.jsx').read()
lines=src.split('\n')
# map top-level declarations -> (start,end) line ranges
decl={}; starts=[]
pat=re.compile(r'^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=')
for i,l in enumerate(lines):
    m=pat.match(l)
    if m: starts.append((i,m.group(1) or m.group(2)))
    elif re.match(r'^(?:const|let)\s*\{',l) or re.match(r'^/\*|^//',l) is None and re.match(r'^[A-Za-z]',l) and not m:
        starts.append((i,None))
for k,(i,n) in enumerate(starts):
    if n is None: continue
    j=starts[k+1][0] if k+1<len(starts) else len(lines)
    # trim trailing comment lines
    while j>i+1 and (lines[j-1].startswith('//') or lines[j-1].startswith('/*') or lines[j-1].strip()==''): j-=1
    decl[n]=(i,j)
raiz=sys.argv[1].split(',')
excl=set(sys.argv[2].split(',')) if len(sys.argv)>2 else set()
sel=[]; cola=list(raiz)
while cola:
    n=cola.pop()
    if n in sel or n in excl or n not in decl: continue
    sel.append(n); i,j=decl[n]; body='\n'.join(lines[i:j])
    for ident in set(re.findall(r'[A-Za-z_$][\w$]*',body)):
        if ident in decl and ident not in sel and ident!=n: cola.append(ident)
sel.sort(key=lambda n:decl[n][0])
print(json.dumps([(n,decl[n][0]+1,decl[n][1]-decl[n][0]) for n in sel]))
open('/home/claude/srv/extraido.js','w').write('\n'.join('\n'.join(lines[decl[n][0]:decl[n][1]]) for n in sel))
