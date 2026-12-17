export function computeTotals(items=[],vatRate=0.075){if(!Array.isArray(items)||items.length>100)throw new Error('items must be an array of at most 100');if(!(vatRate>=0&&vatRate<=1))throw new Error('vatRate must be between 0 and 1');
  const clean=items.map(i=>({description:String(i.description||'Item').slice(0,200),quantity:Number(i.quantity??1),unitPrice:Number(i.unitPrice??0)}));
  for(const i of clean){if(!(i.quantity>0)||!(i.unitPrice>=0))throw new Error('quantity must be >0 and unitPrice >=0');}
  const subtotal=round(clean.reduce((s,i)=>s+i.quantity*i.unitPrice,0));
  const vat=round(subtotal*vatRate); return {items:clean,subtotal,vatRate,vat,total:round(subtotal+vat)};
}
export const round=n=>Math.round((n+Number.EPSILON)*100)/100;
export function mockAiParse(prompt=''){
  // Deterministic local parser: "2 logo designs at 50000, hosting 30000"
  const parts=String(prompt).split(/,|\band\b/i).map(s=>s.trim()).filter(Boolean);
  const items=parts.map(p=>{
    const m=p.match(/^(\d+(?:\.\d+)?)?\s*(.+?)\s+(?:at|@|for)\s*[₦$]?(\d[\d,]*\.?\d*)$/i)
      ||p.match(/^(.+?)\s*[₦$](\d[\d,]*\.?\d*)$/i);
    if(!m) return {description:p,quantity:1,unitPrice:0};
    if(m.length===4) return {description:m[2].trim(),quantity:Number(m[1]||1),unitPrice:Number(m[3].replace(/,/g,''))};
    return {description:m[1].trim(),quantity:1,unitPrice:Number(m[2].replace(/,/g,''))};
  });
  return {mode:'mock',items:items.length?items:[{description:'Service',quantity:1,unitPrice:0}]};
}
