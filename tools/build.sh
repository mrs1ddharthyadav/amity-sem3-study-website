#!/bin/bash
# Rebuild the study website. Usage: tools/build.sh   (run from anywhere)
# Topic names come from docs/study-tree.md (tools/mktree.py turns it into src/js/tree.js).
# Lessons live in src/js/lessons/*.js, one L({...}) call per lesson. Output: index.html (single self-contained file).
set -e
W="$(cd "$(dirname "$0")/.." && pwd)"; S="$W/src"
TREE_MD="${TREE_MD:-$W/docs/study-tree.md}"
[ -f "$TREE_MD" ] && python3 "$W/tools/mktree.py" "$TREE_MD" "$S/js/tree.js"
{ echo 'window.LESSONS=window.LESSONS||{};function L(o){window.LESSONS[o.id]=o;}'; for f in "$S"/js/lessons/*.js; do cat "$f"; echo; done; } > "$S/js/lessons.js"
python3 - "$S" "${OUT:-$W/index.html}" <<'PY'
import re,sys
S,out=sys.argv[1],sys.argv[2]
html=open(S+'/index.html').read()
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>\n'+open(S+'/'+m.group(1)).read()+'\n</style>',html)
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+open(S+'/'+m.group(1)).read().replace('</script','<\\/script')+'\n</script>',html)
open(out,'w').write(html);print('built',out,len(html),'bytes')
PY
for f in "$S"/js/*.js; do node --check "$f"; done
