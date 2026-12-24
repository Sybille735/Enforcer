from pathlib import Path
import subprocess,json
root=Path(__file__).resolve().parents[1]
p=json.loads((root/'执法官_rolepack_v5.json').read_text(encoding='utf8'))
subprocess.run(['node',str(Path(__file__).with_name('pair.cjs'))],cwd=root,check=True)
