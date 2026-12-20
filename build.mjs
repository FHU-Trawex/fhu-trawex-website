import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
const dir='content/products';
const files=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>/\.(yml|yaml|json)$/i.test(f)):[];
const products=[];
for(const file of files){
  const raw=fs.readFileSync(path.join(dir,file),'utf8');
  const p=file.endsWith('.json')?JSON.parse(raw):YAML.parse(raw);
  if(!p || typeof p!=='object')continue;
  const images=Array.isArray(p.images)?p.images.map(v=>typeof v==='string'?v:v?.image).filter(Boolean):[];
  products.push({brand:String(p.brand||''),model:String(p.model||''),year:p.year||null,hours:p.hours||null,category:p.category||'',price:Number(p.price)||0,status:p.status==='sold'?'sold':'available',visible:p.visible!==false,order:Number(p.order)||100,images,...Object.fromEntries(['pl','de','en','uk'].map(l=>['description_'+l,String(p['description_'+l]||'')]))});
}
products.sort((a,b)=>a.order-b.order);
fs.writeFileSync('products.json',JSON.stringify(products,null,2)+'\n');
console.log(`Prepared ${products.length} product(s).`);
