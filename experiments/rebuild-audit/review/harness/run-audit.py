"""Reproduce the baseline source audit with isolated fake providers; never deploys."""
from pathlib import Path
import hashlib,json,os,subprocess,tempfile,sys
here=Path(__file__).resolve().parent
repo=here.parents[3]
# Fail rather than relabel results from changed financial/runtime source.
for name,expected in json.loads((here/'baseline-source-hashes.json').read_text()).items():
 if hashlib.sha256((repo/name).read_bytes()).hexdigest()!=expected:
  raise SystemExit('Baseline source changed; review and update the audit before running: '+name)
deps=Path(os.environ.get('OPUS_DEPENDENCY_ROOT',str(repo/'node_modules')))
if not (deps/'.bin/esbuild').exists():deps=Path('/workspace/opuszimbabwe/node_modules')
if not (deps/'.bin/esbuild').exists():raise SystemExit('Existing dependencies needed. Set OPUS_DEPENDENCY_ROOT to node_modules; this script does not install packages.')
out=Path(tempfile.mkdtemp(prefix='opus-domain-audit-'))
env={**os.environ,'NODE_PATH':str(deps),'OPUS_DOMAIN_COMPILED':str(out/'compiled'),'OPUS_DOMAIN_AUDIT_DIR':str(out)}
files=['functions/api/payments/create.ts','functions/api/payments/status.ts','functions/api/payments/webhook.ts','functions/api/payments/config.ts','functions/api/domains/orders.ts','functions/api/domains/catalogue.ts','functions/api/domains/check.ts','functions/_lib/domains.ts','functions/_lib/operations.ts','functions/api/maintenance/tick.ts']
subprocess.run([str(deps/'.bin/esbuild'),*files,'--outbase=functions','--outdir='+str(out/'compiled'),'--bundle','--platform=node','--format=cjs','--log-level=error'],cwd=repo,env=env,check=True)
subprocess.run([str(deps/'.bin/esbuild'),'workers/care-scheduler.ts','--outfile='+str(out/'compiled/care-scheduler.js'),'--bundle','--platform=node','--format=cjs','--log-level=error'],cwd=repo,env=env,check=True)
for name in ['test-domains-isolated.cjs','test-domains-additional.cjs','test-scheduler-isolated.cjs']:
 p=subprocess.run(['node',str(here/name)],cwd=repo,env=env,capture_output=True,text=True)
 (out/(name+'.log')).write_text(p.stdout+p.stderr)
 print(name,'PASS' if p.returncode==0 else 'FAIL')
 if p.returncode:raise SystemExit('Audit failed; inspect '+str(out/(name+'.log')))
print('All provider transports fake. Source baseline verified. Evidence:',out)
