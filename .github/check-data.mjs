import {createHash,createPublicKey,verify} from 'node:crypto';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const hash = b=>createHash('sha256').update(b).digest('hex');
const key = createPublicKey({format:'jwk',key:{kty:'OKP',crv:'Ed25519',
  x:Buffer.from('s9vDDmh1I5Gl4et+ALBreJtUAS9ngMuooON6B/1w6ls=','base64').toString('base64url')}});
function signed(bytes) {
  const {signature,payload}=JSON.parse(bytes), raw=Buffer.from(payload,'base64');
  assert(verify(null,raw,key,Buffer.from(signature,'base64')));
  return JSON.parse(raw);
}
const load = process.env.LOCAL_DATA;
const checked = new Set();
for (const file of ['channel.json','channel-previous.json','channel-v3.json']) {
  const header=signed(readFileSync(file));
  assert.match(header.tag,/^data-[0-9]{8}-[0-9]+$/);
  const raw=readFileSync('catalog/'+header.tag+'.json');
  assert.equal(hash(raw),header.catalogSha256);
  const feed=JSON.parse(raw);
  assert.equal(feed.sequence,header.sequence);
  assert.equal(feed.tag,header.tag);
  const ids=['cs','medicine','journals'];
  if(file==='channel-v3.json') ids.push('arxiv','chemistry','books','notices');
  assert.deepEqual(feed.packs.map(p=>p.id).sort(),ids.sort());
  for(const p of feed.packs) {
    assert.match(p.id,/^(cs|medicine|journals|arxiv|chemistry|books|notices)$/);
    assert.match(p.version,/^[0-9a-f]{16}$/);
    assert.match(p.tag,/^data-[0-9]{8}-[0-9]+$/);
    const name=p.tag+'/'+p.id+'-'+p.version+'.spp';
    if(checked.has(name)) continue;
    checked.add(name);
    let b;
    if(load) b=readFileSync(load+'/'+name);
    else {
      const url='https://github.com/Frosty-Exploration-Lab/scholar-plus-plus-data/releases/download/'+name;
      const test=await fetch(url,{headers:{Range:'bytes=0-15'}});
      assert.equal(test.status,206);
      assert.equal(test.headers.get('content-range'),'bytes 0-15/'+(p.bytes+p.headerBytes));
      await test.arrayBuffer();
      const resp=await fetch(url);
      assert.equal(resp.status,200);
      b=Buffer.from(await resp.arrayBuffer());
    }
    assert.equal(b.length,p.bytes+p.headerBytes);
    assert.equal(b.toString('ascii',0,8),'SPGITHUB');
    assert.equal(Number(b.toString('ascii',8,16))+16,p.headerBytes);
    const {headerBytes,...meta}=p;
    assert.deepEqual(signed(b.subarray(16,headerBytes)),meta);
    let pos=0;
    for(const part of p.files){
      assert.equal(part.offset,pos);
      const at=headerBytes+pos;
      assert.equal(hash(b.subarray(at,at+part.bytes)),part.hash);
      pos+=part.bytes;
    }
    assert.equal(pos,p.bytes);
    console.log(name, p.bytes, p.count);
  }
}
