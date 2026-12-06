import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve('dist');
async function walk(p){return (await Promise.all((await readdir(p,{withFileTypes:true})).map(d=>d.isDirectory()?walk(path.join(p,d.name)):path.join(p,d.name)))).flat();}
const files = (await walk(dir)).filter(f=>f.endsWith('.html')&&!f.endsWith('/404.html'));
let checks=0;const failures=[];
for(const file of files){
 const html=await readFile(file,'utf8');
 if((html.match(/<h1[ >]/g)||[]).length!==1) failures.push(`${file}: expected one H1`);
 if(!html.includes('name="description"')) failures.push(`${file}: missing description`);
 for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(https?:|mailto:|data:)/.test(href))continue;
  for(const base of ['/', '/aischool/']) { const current = new URL(path.relative(dir,file), `https://example.github.io${base}`); const resolved = new URL(href,current); if(!resolved.pathname.startsWith(base)) failures.push(`${file}: link escapes hosting base ${href}`); }
  const [link,hash]=href.split('#');const target=path.resolve(path.dirname(file),link.split('?')[0]||'.');
  let actual=target;
  try{if((await stat(target)).isDirectory())actual=path.join(target,'index.html');await stat(actual);checks++;
   if(hash&&actual.endsWith('.html')&&!(await readFile(actual,'utf8')).includes(`id="${hash}"`))failures.push(`${file}: missing anchor ${href}`);
  }catch{failures.push(`${file}: broken link ${href}`);}
 }
}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
console.log(`Checked ${files.length} pages, ${checks} local links and assets, heading structure and descriptions.`);
