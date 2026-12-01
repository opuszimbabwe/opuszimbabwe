"""Export the read-only review desk as one local HTML file. No hosting/deployment."""
from pathlib import Path
import json,base64,re,mimetypes,sys
root=Path(__file__).parent
out=Path(sys.argv[1]) if len(sys.argv)>1 else root/'standalone.html'
html=(root/'index.html').read_text();css=(root/'style.css').read_text();js=(root/'app.js').read_text()
def uri(path):
 p=root/path
 return 'data:'+(mimetypes.guess_type(p.name)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
for name in ['regular.woff2','semibold.woff2','bold.woff2']:
 css=css.replace('assets/'+name,uri('assets/'+name))
html=html.replace('assets/opus-logo.png',uri('assets/opus-logo.png'))
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
def data(name):return json.dumps(json.loads((root/name).read_text()),ensure_ascii=False).replace('<','\\u003c')
files={str(p.relative_to(root)):dict(name=p.name,data=uri(str(p.relative_to(root)))) for p in (root/'review').iterdir() if p.is_file()}
init='window.OPUS_REVIEW_DATA='+data('data.json')+';window.OPUS_DOMAIN_EVIDENCE='+data('domain-evidence.json')+';window.OPUS_REVIEW_FILES='+json.dumps(files).replace('<','\\u003c')+';'
handler="""document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const f=window.OPUS_REVIEW_FILES[a.getAttribute('href')];if(!f)return;e.preventDefault();const dl=document.createElement('a');dl.href=f.data;dl.download=f.name;dl.click()});"""
html=html.replace('<script src="app.js"></script>','<script>'+init+js.replace('</script','<\\/script')+handler+'</script>')
out.parent.mkdir(parents=True,exist_ok=True);out.write_text(html)
print(str(out),out.stat().st_size,'bytes')
