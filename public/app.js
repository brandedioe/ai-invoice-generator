// API base is relative by default — no hardcoded localhost. Override via window.API_BASE if split-hosted.
const API=window.API_BASE||'';
let items=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN'}).format(n);
function render(){document.querySelector('#items').innerHTML=items.map((i,x)=>
 `<div class="row"><input data-x="${x}" data-k="description" value="${esc(i.description)}">
 <input type="number" data-x="${x}" data-k="quantity" value="${i.quantity}">
 <input type="number" data-x="${x}" data-k="unitPrice" value="${i.unitPrice}"></div>`).join('');
 const sub=items.reduce((s,i)=>s+i.quantity*i.unitPrice,0);
 document.querySelector('#totals').textContent=`Subtotal ${money(sub)} · VAT 7.5% ${money(sub*.075)} · Total ${money(sub*1.075)}`;
 document.querySelectorAll('#items input').forEach(el=>el.oninput=e=>{items[e.target.dataset.x][e.target.dataset.k]=e.target.dataset.k==='description'?e.target.value:Number(e.target.value);render()});}
async function load(){const r=await fetch(API+'/api/invoices');const list=await r.json();
 document.querySelector('#saved').innerHTML=list.map(v=>`<li>${esc(v.client)} — ${money(v.total)} (${esc(v.status)})</li>`).join('');}
document.querySelector('#parse').onclick=async()=>{const r=await fetch(API+'/api/ai/parse',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:document.querySelector('#prompt').value})});
 items=(await r.json()).items;render();};
document.querySelector('#save').onclick=async()=>{await fetch(API+'/api/invoices',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({client:document.querySelector('#client').value,items})});load();};
render();load();
