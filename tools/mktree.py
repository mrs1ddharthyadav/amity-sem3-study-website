import re,json,sys
src=open(sys.argv[1]).read()
keys={'Green Computing':'gc','Object Oriented':'java','Network Basics':'net','Introduction to Database':'dbms','Computational Statistics':'stats'}
subs=[];cur=None;mod=None;top=None;seen=set();flat=[]
def warn(s):
    m=re.search(r'⚠️\s*(.*)$',s); 
    return (re.sub(r'\s*⚠️.*$','',s).strip(), (m.group(1).strip(' ()') or 'Check with the book') if m else None)
for line in src.split('\n'):
    if line.startswith('## '):
        t=line[3:].strip(); m=re.match(r'\d+\.\s*(.*?)\s*\((\w+)\)$',t)
        name,code=m.group(1),m.group(2)
        k=[v for kk,v in keys.items() if name.startswith(kk)][0]
        cur={'key':k,'name':name,'code':code,'modules':[],'notes':[]};subs.append(cur);mod=None
    elif line.startswith('### '):
        t,n=warn(line[4:].strip())
        mod={'name':t,'note':n,'topics':[]};cur['modules'].append(mod)
    elif line.startswith('- '):
        t,n=warn(line[2:].strip()); m=re.match(r'([\d.]+)\s+(.*)',t)
        num,name=(m.group(1),m.group(2)) if m else ('',t)
        if num.count('.')==1 or not m and False:
            top={'num':num,'name':name,'note':n,'subs':[]};mod['topics'].append(top)
        else:
            top={'num':num,'name':name,'note':n,'subs':[]};mod['topics'].append(top)
    elif line.startswith('  - '):
        t,n=warn(line[4:].strip()); m=re.match(r'([\d.]+)\s+(.*)',t)
        num,name=(m.group(1),m.group(2)) if m else ('',t)
        i=cur['key']+':'+(num or top['num']+'-cs')
        if i in seen: i=cur['key']+':'+top['num']+'/'+num
        seen.add(i)
        top['subs'].append({'id':i,'num':num,'name':name,'note':n})
    elif line.startswith('⚠️') and cur:
        cur['notes'].append(line.replace('⚠️','').strip())
# topics with no subtopics? keep
total=sum(len(t['subs']) for s in subs for m in s['modules'] for t in m['topics'])
print('total',total,file=sys.stderr)
open(sys.argv[2],'w').write('window.TREE='+json.dumps(subs,ensure_ascii=False)+';\n')
