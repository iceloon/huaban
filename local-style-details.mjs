import {createHash,randomUUID} from 'node:crypto';
import {mkdir,readFile,writeFile,rename,rm} from 'node:fs/promises';
import path from 'node:path';
const pending=new Map();
export async function styleDetail(root,item,fetcher=fetch) {
  const dir=path.join(root,'_api','style-details');
  const file=path.join(dir,createHash('sha256').update(item.id+'\0'+(item.promptFingerprint||'')).digest('hex')+'.json');
  const valid=d=>d?.id===item.id && typeof d.prompt==='string' && !!d.prompt.trim();
  if(pending.has(file))return pending.get(file);
  const job=(async()=>{
    try{const d=JSON.parse(await readFile(file,'utf8'));if(valid(d))return d;}catch{}
    const r=await fetcher('https://asaicv.com/api/style-library/'+encodeURIComponent(item.id),{redirect:'error',signal:AbortSignal.timeout(12000)});
    if(!r.ok)throw Error('detail unavailable');
    const d=await r.json();if(!valid(d))throw Error('missing full prompt');
    const result={...item,prompt:d.prompt,sourceUrl:d.sourceUrl,samples:Array.isArray(d.samples)?d.samples:item.samplePreviews};
    await mkdir(dir,{recursive:true});const tmp=file+'.'+randomUUID()+'.tmp';
    try{await writeFile(tmp,JSON.stringify(result));await rename(tmp,file);}finally{await rm(tmp,{force:true});}
    return result;
  })();pending.set(file,job);try{return await job;}finally{pending.delete(file);}
}
