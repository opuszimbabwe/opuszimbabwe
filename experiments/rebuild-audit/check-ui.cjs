const fs=require('fs'),path=require('path');
const {chromium}=require(process.env.PLAYWRIGHT_CORE_PATH||'/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core');
const base=process.env.AUDIT_BASE_URL||'http://127.0.0.1:3310',out=process.env.AUDIT_OUTPUT||'/workspace/scratch/opus-admin-review';
fs.mkdirSync(out,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:1100}}),errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
await page.goto(base);await page.getByRole('heading',{name:'A calmer place to run Opus.'}).waitFor();
await page.locator('.brand img').evaluate(i=>i.decode());
for(const width of [320,390,768,1440]){
 await page.setViewportSize({width,height:1100});
 for(const tab of ['summary','map','domains','notes']){
  await page.locator(`[data-view="${tab}"]`).click();
  await page.waitForFunction(()=>document.fonts.status==='loaded');
  const d=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
  if(d.scroll>width)throw Error(`Horizontal overflow at ${width} ${tab}: ${d.scroll}`);
 }
}
await page.setViewportSize({width:1440,height:1100});await page.locator('[data-view="map"]').click();
if(await page.locator('.map-option').count()!==15)throw Error('Wrong current section count');
await page.getByRole('searchbox',{name:'Find a section or area'}).fill('domains');
if(await page.locator('.map-option').count()!==1)throw Error('Search failed');
await page.locator('.map-option').click();await page.locator('#map-detail').getByRole('heading',{name:'Domains & Pricing'}).waitFor();
await page.getByRole('button',{name:'Proposed · 5 areas'}).click();
if(await page.locator('.map-option').count()!==5)throw Error('Wrong proposed area count');
await page.locator('[data-select="Finance"]').click();
await page.locator('[data-jump="domains"]').click();
if(await page.locator('.map-option').count()!==15)throw Error('Jump back to source map failed');
await page.getByRole('searchbox',{name:'Find a section or area'}).fill('no matching thing');
await page.getByText('No matching sections.').waitFor();
await page.getByRole('searchbox',{name:'Find a section or area'}).fill('');
await page.locator('[data-select="hero"]').click();await page.getByText('Inspect 64 declared controls',{exact:true}).click();
if(await page.locator('.control-row').count()!==64)throw Error('Control inventory missing');
await page.locator('[data-view="notes"]').click();
const marker='<img src=x onerror="window.__bad=true"> Review note';
await page.locator('[data-note="hero-tuning"]').fill(marker);await page.locator('[data-decision="hero-tuning"]').selectOption('discuss');
await page.reload();await page.locator('[data-note="hero-tuning"]').waitFor();
if(await page.locator('[data-note="hero-tuning"]').inputValue()!==marker)throw Error('Note did not persist');
if(await page.evaluate(()=>window.__bad||false))throw Error('Note executed markup');
if(await page.locator('[data-decision="hero-tuning"]').inputValue()!=='discuss')throw Error('Decision did not persist');
await page.getByRole('searchbox',{name:'Search findings'}).fill('64 hero controls');
if(await page.locator('.finding:visible').count()!==1)throw Error('Finding filter failed');
const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise;
const content=JSON.parse(fs.readFileSync(await download.path(),'utf8'));
if(content.productionChangesApplied!==false||content.implementationAuthority!==false||content.notes.find(n=>n.id==='hero-tuning').note!==marker)throw Error('Export invalid');
await page.locator('[data-note="hero-tuning"]').fill('');await page.locator('[data-decision="hero-tuning"]').selectOption('unreviewed');
await page.locator('[data-view="domains"]').click();await page.getByRole('heading',{name:'One task failure should not stop the others.'}).waitFor();
const patch=await page.request.get(base+'/review/maintenance-stage-isolation.patch');if(!patch.ok()||!(await patch.text()).includes('failedStages'))throw Error('Patch artifact unavailable');
await page.screenshot({path:path.join(out,'domain-checks-desktop.png'),fullPage:true});
await page.locator('[data-view="summary"]').click();await page.screenshot({path:path.join(out,'overview-desktop.png'),fullPage:true});
await page.locator('[data-view="map"]').click();await page.getByRole('button',{name:'Proposed · 5 areas'}).click();await page.locator('[data-select="Finance"]').click();await page.screenshot({path:path.join(out,'admin-map-desktop.png'),fullPage:true});
await page.setViewportSize({width:390,height:900});await page.locator('[data-view="summary"]').click();await page.screenshot({path:path.join(out,'overview-mobile.png'),fullPage:true});
const unauthorized=requests.filter(u=>!u.startsWith(base)&&!u.startsWith('data:'));
if(unauthorized.length)throw Error('Unexpected external request '+unauthorized.join(','));
if(errors.length)throw Error(errors.join('\n'));
const result={viewports:[320,390,768,1440],viewsChecked:['summary','map','domains','notes'],search:true,currentNavigationCount:15,proposedNavigationCount:5,declaredHeroControls:64,notesPersist:true,notesEscapeMarkup:true,exportSafe:true,patchDownload:true,externalRequests:0,productionChanges:0};
fs.writeFileSync(path.join(out,'ui-checks.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
