import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {loadConfig} from './config.js';import {computeTotals,mockAiParse} from './invoice.js';import {Store} from './store.js';
const cfg=loadConfig();const store=new Store(cfg.dataFile);
const pub=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','public');
const send=(res,code,obj,origin)=>{res.writeHead(code,{'Content-Type':'application/json','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer',...(origin?{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET,POST,PUT,DELETE,OPTIONS','Access-Control-Allow-Headers':'Content-Type'}:{})});res.end(JSON.stringify(obj))};
async function body(req){let s='';for await(const c of req){s+=c;if(s.length>65536)throw new Error('body too large')}return s?JSON.parse(s):{}}
export const server=http.createServer(async(req,res)=>{
 const origin=cfg.corsOrigins.includes(req.headers.origin)?req.headers.origin:null;
 if(req.method==='OPTIONS')return send(res,204,{},origin);
 const url=new URL(req.url,'http://x');
 try{
  if(url.pathname==='/api/health')return send(res,200,{ok:true,aiMode:cfg.geminiApiKey?'gemini-configured':'mock'},origin);
  if(url.pathname==='/api/ai/parse'&&req.method==='POST'){const {prompt}=await body(req);
    // Gemini key is server-side only; mock mode keeps demo runnable offline.
    return send(res,200,mockAiParse(prompt),origin);}
  if(url.pathname==='/api/invoices'&&req.method==='GET')return send(res,200,store.list(),origin);
  if(url.pathname==='/api/invoices'&&req.method==='POST'){const b=await body(req);
    return send(res,201,store.create({client:String(b.client||'Client').slice(0,120),currency:b.currency||'NGN',...computeTotals(b.items,b.vatRate)}),origin);}
  const m=url.pathname.match(/^\/api\/invoices\/(.+)$/);
  if(m){const id=decodeURIComponent(m[1]);
    if(req.method==='GET'){const v=store.get(id);return v?send(res,200,v,origin):send(res,404,{error:'not found'},origin)}
    if(req.method==='PUT'){const b=await body(req);const v=store.update(id,{client:b.client,currency:b.currency,status:['draft','sent','paid'].includes(b.status)?b.status:'draft',...computeTotals(b.items,b.vatRate)});return v?send(res,200,v,origin):send(res,404,{error:'not found'},origin)}
    if(req.method==='DELETE')return send(res,store.remove(id)?200:404,{deleted:true},origin);}
  const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
  const fp=path.join(pub,file);
  if((fp===pub||fp.startsWith(pub+path.sep))&&fs.existsSync(fp)&&fs.statSync(fp).isFile()){
    res.writeHead(200,{'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'",'Content-Type':fp.endsWith('.js')?'text/javascript':fp.endsWith('.css')?'text/css':'text/html'});return res.end(fs.readFileSync(fp));}
  send(res,404,{error:'not found'},origin);
 }catch(e){send(res,400,{error:e.message},origin)}
});
if(import.meta.url===`file://${process.argv[1]}`)server.listen(cfg.port,()=>console.log(`AI Invoice Generator on http://localhost:${cfg.port} (AI: ${cfg.geminiApiKey?'configured':'mock'})`));
