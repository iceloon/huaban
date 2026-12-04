import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {styleDetail} from '../local-style-details.mjs';
const item={id:'中文 / 100%',name:'fixture',promptPreview:'预览…',promptFingerprint:'one'};
test('coalesces public detail reads and keeps full text available offline',async t=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'style-test-'));t.after(()=>rm(root,{recursive:true,force:true}));let n=0;
 const text='第一行\n第二行。';const get=(url,init)=>{n++;assert.equal(url,'https://asaicv.com/api/style-library/'+encodeURIComponent(item.id));assert.equal(init.headers,undefined);return Response.json({id:item.id,prompt:text,samples:[]});};
 const results=await Promise.all([styleDetail(root,item,get),styleDetail(root,item,get)]);assert.equal(n,1);for(const r of results)assert.equal(r.prompt,text);
 const cached=await styleDetail(root,item,()=>{throw Error('offline')});assert.equal(cached.prompt,text);
});
test('invalid receipt never poisons later application or becomes a false success',async t=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'style-test-'));t.after(()=>rm(root,{recursive:true,force:true}));
 for(const j of [{ok:true,offline:true},{id:item.id,prompt:' '},{id:'other',prompt:'wrong'}])await assert.rejects(styleDetail(root,item,()=>Response.json(j)));
 const corrected=await styleDetail(root,item,()=>Response.json({id:item.id,prompt:'full'}));assert.equal(corrected.prompt,'full');
});
