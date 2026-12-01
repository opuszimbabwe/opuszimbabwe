const assert=require('node:assert/strict'),fs=require('fs');
const root=process.env.OPUS_DOMAIN_AUDIT_DIR;
const scheduler=require(root+'/compiled/care-scheduler.js').default;
const tick=require(root+'/compiled/api/maintenance/tick.js').onRequestPost;
(async()=>{
 let calls=[],pending=[];global.fetch=async(url,opts)=>{calls.push({url,method:opts.method,redirect:opts.redirect,authorizationMatches:opts.headers.authorization==='Bearer fake-scheduler-key'});return new Response('ok',{status:200})};
 scheduler.scheduled({}, {MAINTENANCE_CRON_SECRET:'fake-scheduler-key'},{waitUntil:p=>pending.push(p)});await Promise.all(pending);assert.equal(calls.length,1);assert.equal(calls[0].url,'https://opuszim.co.zw/api/maintenance/tick');assert.equal(calls[0].method,'POST');assert.equal(calls[0].redirect,'manual');assert.equal(calls[0].authorizationMatches,true);
 // A missing care-project configuration is unrelated to a pending domain order,
 // but causes the single tick to stop before domain reconciliation is attempted.
 const queries=[];
 const DB={
  prepare(q){
   queries.push(q);
   return {
    bind(){return this},
    async first(){if(q.includes('care_projects'))return null;throw Error('unexpected SQL '+q)},
    async all(){return {results:[]}},
    async run(){return {}}
   };
  }
 };

 let r=await tick({env:{DB,MAINTENANCE_CRON_SECRET:'fake-scheduler-key'},request:new Request('https://opuszim.co.zw/api/maintenance/tick',{method:'POST',headers:{authorization:'Bearer fake-scheduler-key'}})});assert.equal(r.status,503);assert.equal(queries.some(q=>q.includes('SELECT p.* FROM customer_payments')),false);
 const result={schedulerDispatchMock:{...calls[0],authorizationMatches:undefined},configuredCron:'* * * * *',tickPriorStageFailure:{fixture:'missing care project',httpStatus:r.status,domainReconciliationReached:false},liveTriggerActivationVerified:false,notes:'A mock schedule dispatch proves code wiring, not deployed execution, matching secrets or production tick success. Conditional coupling reproduced; it is not a claim that the live care project is missing.'};
 fs.writeFileSync(root+'/scheduler-results.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
})().catch(e=>{console.error(e);process.exit(1)});
