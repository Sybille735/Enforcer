from pathlib import Path
import subprocess,json
root=Path(__file__).resolve().parents[1]
p=json.loads((root/'执法官_rolepack_v5.json').read_text(encoding='utf8'))
import struct
assert len(p['actions'])==13
assert [h for a,b,*_ in p['schedule'] for h in range(a,b)]==list(range(24))
for i,m in enumerate(p['actions']):
 assert i==m['id']
 assert struct.unpack('>II',(root/m['sheet']).read_bytes()[16:24])==(1024,380)
 assert (root/m['gif']).read_bytes()[:3]==b'GIF'
for page in root.rglob('*.html'):
 import re
 for code in re.findall('<script>(.*?)</script>',page.read_text(encoding='utf8'),re.S):
  subprocess.run(['node','--check'],input=code.encode(),check=True)
print('PASS: 13 sheets, 13 animations, 24 hours, HTML scripts')
