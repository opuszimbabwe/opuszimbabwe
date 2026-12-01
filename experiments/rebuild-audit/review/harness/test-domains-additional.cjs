// Isolated SQLite and encrypted fake-gateway tests. Never contacts a payment provider.
// This file uses only isolated SQLite and fake Pesepay/Cloudflare transports.
const assert=require('node:assert/strict');const fs=require('node:fs');const {DatabaseSync}=require('node:sqlite');const {createCipheriv,createDecipheriv}=require('node:crypto');
const root=process.env.OPUS_DOMAIN_COMPILED;const create=require(root+'/api/payments/create.js').onRequestPost;const status=require(root+'/api/payments/status.js').onRequestGet;const webhook=require(root+'/api/payments/webhook.js').onRequestPost;const config=require(root+'/api/payments/config.js').onRequestGet;
const sql=new DatabaseSync(':memory:');sql.exec('CREATE TABLE settings (key TEXT PRIMARY KEY,value TEXT);');sql.exec(fs.readFileSync('migrations/0017_payments_and_contact_details.sql','utf8'));for(const migration of ['0018_domain_store_and_payment_diagnostics.sql','0019_domain_order_guard.sql','0020_domain_resolution_guard.sql','0021_admin_receipt_delivery.sql','0022_maintenance_pilot.sql','0023_care_report_editions.sql','0024_client_care_automation.sql','0025_project_repository_events.sql','0026_release_issue_history.sql','0028_direct_wallet_checkout.sql'])sql.exec(fs.readFileSync('migrations/'+migration,'utf8'));
class Statement{constructor(query){this.query=query;this.values=[]}bind(...v){this.values=v;return this}async first(column){const row=sql.prepare(this.query).get(...this.values);return row?(column?row[column]:row):null}async all(){return{results:sql.prepare(this.query).all(...this.values)}}async run(){return sql.prepare(this.query).run(...this.values)}}
const DB={prepare:q=>new Statement(q),batch:async stmts=>Promise.all(stmts.map(s=>s.run()))};
const key='0123456789abcdef0123456789abcdef',integration='test-merchant-integration-key';const env={DB,PESEPAY_INTEGRATION_KEY:integration,PESEPAY_ENCRYPTION_KEY:key};
function encrypt(body){const cipher=createCipheriv('aes-256-cbc',Buffer.from(key),Buffer.from(key.slice(0,16)));return{payload:Buffer.concat([cipher.update(JSON.stringify(body)),cipher.final()]).toString('base64')}}
function decrypt(body){const cipher=createDecipheriv('aes-256-cbc',Buffer.from(key),Buffer.from(key.slice(0,16)));return JSON.parse(Buffer.concat([cipher.update(Buffer.from(JSON.parse(body).payload,'base64')),cipher.final()]).toString())}
const transactions=new Map();let initiations=0,failInitiation=false,badRedirect=false,lastPayload,timeoutAfterAcceptance=false,immediateMobileSuccess=false;
const methods=[{name:'Ecocash USD',code:'PZW211',active:true,minimumAmount:0.01,maximumAmount:500},{name:'InnBucks',code:'PZW212',active:true,minimumAmount:1,maximumAmount:1000},{name:'OneMoney USD',code:'PZW299',active:true,minimumAmount:0.01,maximumAmount:1000},{name:'Zimswitch USD',code:'PZW215',active:true},{name:'Omari USD',code:'PZW216',active:true},{name:'Visa',code:'PZW204',active:true},{name:'PayPal',code:'PAYPAL',active:true}];
global.fetch=async(url,options={})=>{assert.equal(options.redirect,'manual');url=new URL(url);assert.equal(url.hostname,'api.pesepay.com');if(url.pathname.endsWith('/currencies/active'))return Response.json([{code:'USD',name:'US Dollar',active:true},{code:'ZiG',name:'Zimbabwe Gold',active:true}]);if(url.pathname.includes('/payment-methods/'))return Response.json(methods);if(url.pathname.endsWith('/initiate')||url.pathname.endsWith('/make-payment')){assert.equal(options.headers.key,integration);lastPayload=decrypt(options.body);initiations++;if(failInitiation)throw new Error('Ambiguous test timeout');const referenceNumber='TEST-'+initiations;transactions.set(referenceNumber,{referenceNumber,transactionStatus:immediateMobileSuccess&&url.pathname.endsWith('/make-payment')?'SUCCESS':'PENDING',transactionMetadata:lastPayload.paymentMetadata,amountDetails:lastPayload.amountDetails,dateOfTransaction:'2026-10-25T10:00:00Z'});if(timeoutAfterAcceptance&&url.pathname.endsWith('/make-payment'))throw new Error('Simulated timeout after provider acceptance');if(url.pathname.endsWith('/make-payment'))return Response.json(encrypt(transactions.get(referenceNumber)));return Response.json(encrypt({referenceNumber,pollUrl:'https://api.pesepay.com/api/payments-engine/v1/payments/check-payment?referenceNumber='+referenceNumber,redirectUrl:badRedirect?'https://evil.example/pay':'https://payments.pesepay.com/pay/'+referenceNumber}));}if(url.pathname.endsWith('/check-payment'))return Response.json(encrypt(transactions.get(url.searchParams.get('referenceNumber'))));throw new Error('Unexpected gateway request')};
const details={name:'Test Payer',email:'payer@example.test',phone:'0710123456',invoice:'TEST-INVOICE',amount:'25.10',currency:'USD',method:'PZW212',token:'a'.repeat(64)};
const ctx=(path,body,headers={},environment=env)=>({env:environment,request:new Request('https://opuszim.co.zw'+path,{method:body?'POST':'GET',headers:{...(body?{'content-type':'application/json',origin:'https://opuszim.co.zw'}:{}),'cf-connecting-ip':body?.token||'test-ip',...headers},...(body?{body:JSON.stringify(body)}:{})}),params:{},data:null});
const stale=id=>sql.prepare('UPDATE customer_payments SET checked_at=0 WHERE id=?').run(id);

const orderCreate=require(root+'/api/domains/orders.js').onRequestPost;
const orderGet=require(root+'/api/domains/orders.js').onRequestGet;
const catalogue=require(root+'/api/domains/catalogue.js').onRequestGet;
const check=require(root+'/api/domains/check.js').onRequestPost;
const domainLib=require(root+'/_lib/domains.js');
env.CLOUDFLARE_REGISTRAR_TOKEN='fake-registrar-token';env.CLOUDFLARE_REGISTRAR_ACCOUNT_ID='fake-account';
sql.prepare("INSERT INTO domain_catalogue VALUES('com',1046,1046,'standard','standard',?)").run(new Date().toISOString());
const schema={type:'object',required:['domain_name'],additionalProperties:false,properties:{domain_name:{type:'string',pattern:'^[a-z0-9-]+\\.com$'},years:{type:'integer',minimum:1,maximum:10},auto_renew:{type:'boolean'},privacy_mode:{type:'string',enum:['off','redaction']},contacts:{type:'object',required:['registrant'],properties:{registrant:{type:'object',required:['email','phone','postal_info'],properties:{email:{type:'string'},phone:{type:'string'},postal_info:{type:'object',required:['name','address'],properties:{name:{type:'string'},organization:{type:'string'},address:{type:'object',required:['street','city','state','postal_code','country_code'],properties:Object.fromEntries(['street','city','state','postal_code','country_code'].map(k=>[k,{type:'string'}]))}}}}}}}}};
let supplierCost='10.46',purchases=0,unconfirmed=false,purchaseBodies=[],available=true;
const realFake=global.fetch;
global.fetch=async(url,options={})=>{const u=new URL(url);if(u.hostname!=='api.cloudflare.com')return realFake(url,options);assert.equal(options.headers.authorization,'Bearer fake-registrar-token');assert.equal(options.redirect,'manual');let result;
 if(u.pathname.endsWith('/domain-check'))result={domains:JSON.parse(options.body).domains.map(name=>({name,registrable:available,tier:'standard',pricing:{registration_cost:supplierCost,renewal_cost:'10.46',currency:'USD'}}))};
 else if(u.pathname.endsWith('/extensions/com'))result={registration_schema:schema};
 else if(u.pathname.endsWith('/registrations')&&options.method==='POST'){purchases++;purchaseBodies.push(JSON.parse(options.body));if(unconfirmed)throw Error('Fake timeout after registrar acceptance');result={workflow_status:{state:'pending'}};}
 else if(u.pathname.endsWith('/registration-status')){if(unconfirmed)throw Error('Fake status unavailable');result={state:'completed'};}
 else if(u.pathname.includes('/registrations/')){if(unconfirmed)return Response.json({success:false},{status:404});result={domain_name:decodeURIComponent(u.pathname.split('/').pop()),status:'active',created_at:new Date().toISOString()};}
 else throw Error('Unexpected registrar operation');return Response.json({success:true,result});};
const contact={email:'customer@example.test',phone:'+263.710740387',postal_info:{name:'Customer Legal Owner',address:{street:'1 Example Street',city:'Harare',state:'Harare',postal_code:'00000',country_code:'ZW'}}};
const orderBody=(domain,t)=>({domain,contact,token:t,quoted_minor:1546,accept_terms:true,registry_fields:{}});
(async()=>{
 let r=await catalogue(ctx('/api/domains/catalogue'));let b=await r.json();assert.equal(b.extensions[0].registration_minor,1546);assert.equal(b.extensions[0].renewal_minor,1546);assert.ok(!JSON.stringify(b).includes('1046'),'Wholesale prices remain private');
 assert.equal(domainLib.validPricing({markup_percent:25,minimum_markup_minor:500,rounding_minor:1}),true);
 assert.equal(domainLib.validPricing({markup_percent:-1,minimum_markup_minor:500,rounding_minor:1}),false);
 r=await check(ctx('/api/domains/check',{domain:'example.com'}));b=await r.json();assert.equal(b.registration_minor,1546);assert.ok(!('schema' in b));assert.ok(!('supplier_minor' in b));
 for(const invalid of [{receipt_email:'invalid'},{receipt_whatsapp:'invalid'},{accept_terms:false},{quoted_minor:100},{contact:{...contact,phone:'0776396530'}},{contact:{...contact,postal_info:{...contact.postal_info,address:{city:'Harare'}}}}]){r=await orderCreate(ctx('/api/domains/orders',{...orderBody('test.com','1'.repeat(64)),...invalid}));assert.ok([400,409].includes(r.status));}
 r=await orderCreate(ctx('/api/domains/orders',{...orderBody('customer.com','2'.repeat(64)),receipt_email:'billing@example.test',receipt_whatsapp:'0771234567'}));assert.equal(r.status,201);const order=await r.json();assert.equal(purchases,0,'An unpaid quote never purchases a domain');const savedContact=sql.prepare('SELECT receipt_email,receipt_whatsapp,contact_json FROM domain_orders WHERE id=?').get(order.id);assert.equal(savedContact.receipt_email,'billing@example.test');assert.equal(savedContact.receipt_whatsapp,'+263771234567');assert.equal(JSON.parse(savedContact.contact_json).email,contact.email,'Receipt delivery must not change legal ownership');
 r=await orderGet(ctx('/api/domains/orders?id='+order.id,undefined,{authorization:'Bearer '+'f'.repeat(64)}));assert.equal(r.status,404);
 r=await orderCreate(ctx('/api/domains/orders',orderBody('other.com','2'.repeat(64))));assert.equal(r.status,409,'Token cannot be repurposed for a different domain');
 const payDetails={...details,name:'ATTACKER',email:'attacker@example.test',phone:'0771234567',currency:'USD',method:'PZW211',amount:'15.46',domain_order_id:order.id,domain_order_token:'2'.repeat(64),token:'2'.repeat(64)};
 r=await create(ctx('/api/payments/create',{...payDetails,amount:'0.10'}));assert.equal(r.status,400);assert.equal(initiations,0,'Tampered amount never initiates a charge');
 r=await create(ctx('/api/payments/create',{...payDetails,currency:'ZiG'}));assert.equal(r.status,400);
 r=await create(ctx('/api/payments/create',payDetails));assert.equal(r.status,202);b=await r.json();const payment=b;assert.equal(b.receipt.name,contact.postal_info.name);assert.equal(b.receipt.invoice,'DOMAIN customer.com');assert.equal(purchases,0,'Pending payment does not register');
 const tx=transactions.get(b.receipt.reference);tx.transactionStatus='SUCCESS';stale(b.id);
 r=await status(ctx('/api/payments/status?id='+b.id,undefined,{authorization:'Bearer '+payDetails.token}));b=await r.json();assert.equal(b.receipt.paid,true);assert.equal(b.domainOrder.state,'REGISTERED');assert.equal(purchases,1);assert.equal(purchaseBodies[0].domain_name,'customer.com');assert.deepEqual(purchaseBodies[0].contacts.registrant,contact);assert.equal(purchaseBodies[0].years,1);assert.equal(purchaseBodies[0].auto_renew,false);
 await Promise.all([status(ctx('/api/payments/status?id='+payment.id,undefined,{authorization:'Bearer '+payDetails.token})),status(ctx('/api/payments/status?id='+payment.id,undefined,{authorization:'Bearer '+payDetails.token}))]);assert.equal(purchases,1,'Repeated status checks never buy again');
 async function newPaid(domain,t){let r=await orderCreate(ctx('/api/domains/orders',orderBody(domain,t)));assert.equal(r.status,201);const o=await r.json();const input={...payDetails,domain_order_id:o.id,domain_order_token:t,token:t};r=await create(ctx('/api/payments/create',input));assert.equal(r.status,202);const p=await r.json();transactions.get(p.receipt.reference).transactionStatus='SUCCESS';stale(p.id);return{o,p,input};}
 unconfirmed=true;let next=await newPaid('uncertain.com','3'.repeat(64));r=await status(ctx('/api/payments/status?id='+next.p.id,undefined,{authorization:'Bearer '+next.input.token}));b=await r.json();assert.equal(b.domainOrder.state,'UNCONFIRMED');assert.equal(purchases,2);sql.prepare("UPDATE domain_orders SET updated_at='2026-01-01T00:00:00Z' WHERE id=?").run(next.o.id);await status(ctx('/api/payments/status?id='+next.p.id,undefined,{authorization:'Bearer '+next.input.token}));assert.equal(purchases,2,'A registrar timeout NEVER resubmits the purchase');unconfirmed=false;
 next=await newPaid('changed.com','4'.repeat(64));supplierCost='20.00';r=await status(ctx('/api/payments/status?id='+next.p.id,undefined,{authorization:'Bearer '+next.input.token}));b=await r.json();assert.equal(b.domainOrder.state,'PRICE_CHANGED');assert.equal(purchases,2,'Supplier price increase requires resolution instead of an underpriced purchase');supplierCost='10.46';
 // Two customers may hold quotes, but only one can enter payment for a domain.
 r=await orderCreate(ctx('/api/domains/orders',orderBody('concurrent.com','5'.repeat(64))));const first=await r.json();r=await orderCreate(ctx('/api/domains/orders',orderBody('concurrent.com','6'.repeat(64))));const second=await r.json();const before=initiations;
 r=await create(ctx('/api/payments/create',{...payDetails,domain_order_id:first.id,domain_order_token:'5'.repeat(64),token:'5'.repeat(64)}));assert.equal(r.status,202);
 r=await create(ctx('/api/payments/create',{...payDetails,domain_order_id:second.id,domain_order_token:'6'.repeat(64),token:'6'.repeat(64)}));assert.equal(r.status,409);assert.equal(initiations,before+1,'Concurrent orders cannot charge twice for the same name');
 // Cron recovery must complete a paid order without a browser, and reject a changed gateway amount.
 const recovery=await newPaid('recovery.com','8'.repeat(64));const recoveryTx=transactions.get(recovery.p.receipt.reference);sql.prepare("UPDATE customer_payments SET status='SUCCESS' WHERE id=?").run(recovery.p.id);sql.prepare("UPDATE domain_orders SET state='PAID',updated_at='2026-01-01T00:00:00Z' WHERE id=?").run(recovery.o.id);const originalRecoveryAmount={...recoveryTx.amountDetails};recoveryTx.amountDetails={amount:1,currencyCode:'USD'};const beforeRecovery=purchases;const operations=require(root+'/_lib/operations.js');for(let i=0;i<4;i++)await operations.reconcileOrders(env);assert.equal(purchases,beforeRecovery,'A stale SUCCESS cannot override a fresh amount mismatch');const mismatchStatus=await status(ctx('/api/payments/status?id='+recovery.p.id,undefined,{authorization:'Bearer '+recovery.input.token}));assert.equal((await mismatchStatus.json()).receipt.paid,false,'A recent stored success does not bypass fresh gateway verification');assert.equal(purchases,beforeRecovery);recoveryTx.amountDetails=originalRecoveryAmount;for(let i=0;i<6&&sql.prepare('SELECT state FROM domain_orders WHERE id=?').get(recovery.o.id).state!=='REGISTERED';i++)await operations.reconcileOrders(env);assert.equal(sql.prepare('SELECT state FROM domain_orders WHERE id=?').get(recovery.o.id).state,'REGISTERED');assert.equal(purchases,beforeRecovery+1,'Background reconciliation submits one supplier purchase');
 // Additional audit probes: these extend fake transports only, never live providers.
 const probes=[];
 let probe=await newPaid('currency-mismatch.com','9'.repeat(64));let beforeProbe=purchases;
 transactions.get(probe.p.receipt.reference).amountDetails.currencyCode='ZiG';
 r=await status(ctx('/api/payments/status?id='+probe.p.id,undefined,{authorization:'Bearer '+probe.input.token}));b=await r.json();
 assert.equal(b.receipt.paid,false);assert.equal(purchases,beforeProbe);
 probes.push({name:'fresh-success-currency-mismatch',result:'pass',paymentStatus:b.receipt.status,purchasesAdded:0});
 probe=await newPaid('unavailable-after-payment.com','b'.repeat(64));beforeProbe=purchases;available=false;
 r=await status(ctx('/api/payments/status?id='+probe.p.id,undefined,{authorization:'Bearer '+probe.input.token}));b=await r.json();available=true;
 assert.equal(b.receipt.paid,true);assert.equal(b.domainOrder.state,'PRICE_CHANGED');assert.equal(purchases,beforeProbe);
 probes.push({name:'domain-unavailable-after-successful-customer-payment',result:'pass',orderState:b.domainOrder.state,purchasesAdded:0});
 // Authenticated callback is only a trigger; provider check remains authoritative.
 probe=await newPaid('forged-callback.com','c'.repeat(64));beforeProbe=purchases;
 const cb=transactions.get(probe.p.receipt.reference);cb.transactionStatus='PENDING';
 const forgedCb={...cb,transactionStatus:'SUCCESS'};
 r=await webhook(ctx('/api/payments/webhook',forgedCb,{authorization:'wrong-key'}));assert.equal(r.status,401);assert.equal(purchases,beforeProbe);
 r=await webhook(ctx('/api/payments/webhook',forgedCb,{authorization:integration}));assert.equal(r.status,200);assert.equal(purchases,beforeProbe);assert.equal(sql.prepare('SELECT status FROM customer_payments WHERE id=?').get(probe.p.id).status,'PENDING');
 probes.push({name:'forged-or-unverified-success-callback',result:'pass',unauthenticatedStatus:401,authenticatedForgedState:'PENDING',purchasesAdded:0});
 // Definite registrar billing refusal followed by no registration record.
 // This demonstrates a recovery boundary, not an assertion that live Cloudflare
 // returns this exact status/body for the owner's Omari card.
 probe=await newPaid('billing-refusal.com','d'.repeat(64));beforeProbe=purchases;
 const regularFake=global.fetch;let refusedSubmissions=0,notFoundChecks=0;
 global.fetch=async(url,options={})=>{
  const u=new URL(url);
  if(u.hostname==='api.cloudflare.com'&&u.pathname.endsWith('/registrations')&&options.method==='POST'){
   const request=JSON.parse(options.body||'{}');
   if(request.domain_name==='billing-refusal.com'){refusedSubmissions++;return Response.json({success:false,errors:[{code:1000,message:'Synthetic supplier billing declined'}]},{status:402});}
  }
  if(u.hostname==='api.cloudflare.com'&&u.pathname.includes('/registrations/billing-refusal.com')){notFoundChecks++;return Response.json({success:false,errors:[{code:1001,message:'Synthetic registration not found'}]},{status:404});}
  return regularFake(url,options);
 };
 r=await status(ctx('/api/payments/status?id='+probe.p.id,undefined,{authorization:'Bearer '+probe.input.token}));b=await r.json();assert.equal(b.receipt.paid,true);assert.equal(b.domainOrder.state,'UNCONFIRMED');assert.equal(refusedSubmissions,1);
 for(let n=0;n<3;n++){
  sql.prepare("UPDATE domain_orders SET updated_at='2026-01-01T00:00:00Z' WHERE id=?").run(probe.o.id);
  stale(probe.p.id);
  r=await status(ctx('/api/payments/status?id='+probe.p.id,undefined,{authorization:'Bearer '+probe.input.token}));b=await r.json();
 }
 assert.equal(refusedSubmissions,1);assert.equal(b.domainOrder.state,'UNCONFIRMED');assert.equal(purchases,beforeProbe);
 probes.push({name:'supplier-billing-refusal-no-registration-record',result:'recovery-gap-reproduced',paymentPaid:true,orderState:b.domainOrder.state,refusedSubmissions,notFoundChecks,retries:3,purchasesAdded:0,note:'Safe no-blind-repurchase behavior, but no automatic confirmed-failure classification, replenishment/retry path or financial resolution.'});
 global.fetch=regularFake;
 // Reversal after an actual fake registration must not trigger a new purchase
 // or pretend the existing registered domain was automatically undone.
 const originalTx=transactions.get(payment.receipt.reference);originalTx.transactionStatus='REVERSED';stale(payment.id);beforeProbe=purchases;
 r=await status(ctx('/api/payments/status?id='+payment.id,undefined,{authorization:'Bearer '+payDetails.token}));b=await r.json();assert.equal(b.receipt.paid,false);assert.equal(b.domainOrder.state,'REVERSED');assert.equal(purchases,beforeProbe);
 probes.push({name:'customer-reversal-after-registration',result:'pass-with-operational-follow-up-required',paymentStatus:b.receipt.status,orderState:b.domainOrder.state,purchasesAdded:0,note:'Only local state changes; supplier cancellation/refund/ownership recovery are not implemented here.'});
 fs.writeFileSync(require('node:path').join(process.env.OPUS_DOMAIN_AUDIT_DIR,'probe-results.json'),JSON.stringify(probes,null,2));
 console.log('AUDIT PROBES: '+JSON.stringify(probes));

 console.log('PASS: retail pricing, private wholesale costs, legal ownership, terms, capabilities, fixed USD quote, payment verification before purchase, exact registration payload, once-only supplier purchase, timeout recovery, price-change handling and duplicate-domain charge guard. No real charges or domain purchases.');
})().catch(e=>{console.error(e);process.exit(1)});
