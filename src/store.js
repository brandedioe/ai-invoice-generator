import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
export class Store{constructor(file){this.file=file;this.items=[];try{this.items=JSON.parse(fs.readFileSync(file,'utf8'))}catch{}}
 save(){fs.mkdirSync(path.dirname(this.file),{recursive:true});fs.writeFileSync(this.file,JSON.stringify(this.items,null,2))}
 list(){return this.items} get(id){return this.items.find(x=>x.id===id)}
 create(data){const inv={id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:'draft',...data};this.items.unshift(inv);this.save();return inv}
 update(id,data){const i=this.items.findIndex(x=>x.id===id);if(i<0)return null;this.items[i]={...this.items[i],...data,id};this.save();return this.items[i]}
 remove(id){const n=this.items.length;this.items=this.items.filter(x=>x.id!==id);this.save();return this.items.length<n}}
