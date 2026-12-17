// Encercament auditiu (0.79): every option of the twelve activities with recorded voices has its file in the six languages, and the
// ticks exist.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createScanState,scanChoices,chooseScan,finishScan,scanTarget} from '../dist/scan-catalog.js';
import {defaults,validateProfile} from '../dist/input.js';
import {VEU_LANGS,veuPath,veuMira} from '../dist/veus.js';

const DIR=new URL('../dist/veus/',import.meta.url);
const list=lang=>{const out=new Set();(function walk(d,p){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(e.isDirectory())walk(new URL(e.name+'/',d),p+e.name+'/');else if(e.name.endsWith('.mp3'))out.add(p+e.name.slice(0,-4));}})(new URL(lang+'/',DIR),'');return out;};

test('the six languages have the same 229 voice files',()=>{
 const ca=list('ca');assert.equal(ca.size,229);
 for(const l of VEU_LANGS){const s=list(l);assert.deepEqual([...s].sort(),[...ca].sort(),l);}
});

test('every option of the boards with recorded voices has its file',()=>{
 const files=list('ca'),missing=new Set();let seed=7;const rnd=n=>{seed=(seed*16807)%2147483647;return seed%n;};
 const variants=[];for(const scanOptions of [2,3,4])for(const potPick of ['choose','one'])for(const vhSteps of ['2','4'])for(const vhCorner of ['habitacio','sala','pati','passadis','bany'])for(const vsSteps of ['3','4'])
  variants.push({...defaults,scanOptions,potPick,vhSteps,vhCells:'4',vhCorner,vsSteps,scanStart:'manual'});
 for(const id of ['destinations','vestidor','vehicles','sounds','sources','pot','inventions','pinta','masia'])for(const [k,s] of variants.entries()){
  if(id!=='vehicles'&&k%5)continue;const st=createScanState(id,s);
  for(let step=0;step<120;step++){const opts=scanChoices(st,s);
   for(const o of opts){const p=veuPath(id,o,st,s);if(p===null){if(!o.action)missing.add(id+':'+o.id);continue;}if(!files.has(p))missing.add(p);}
   let i=rnd(opts.length);if(['sounds','sources'].includes(id)&&st.armed&&rnd(2))i=Math.max(0,opts.findIndex(x=>x.id===scanTarget(st,s)?.id));
   const r=chooseScan(st,s,i);if(r.accepted&&st.pending)finishScan(st,s);}}
 assert.deepEqual([...missing],[]);
});

test('the Mira i Juga 2 targets map to their files',()=>{
 const files=list('ca');
 for(const g of ['l','b','a','h'])for(const n of {l:['rodes','molles','erugues','helix'],b:['bido','rellotge','caixa','gerra'],a:['pinca','molles','pinzells','ventalls'],h:['tetera','peixera','radio','bombeta']}[g])
  assert.ok(files.has(veuMira('mj-robot',g+'-'+n)),g+'-'+n);
 assert.ok(files.has(veuMira('mj-robot','palanca')));
 for(const c of ['zebra','drac','balena','nuvols','fruites','mitjons','barret','clau','ou','ball','cabana','desfilada'])for(const id of ['mj-conte','mj-escolta'])assert.ok(files.has(veuMira(id,c)),c);
 assert.equal(veuMira('mj-ou','x'),null);
});

test('the tick is on by default with Tic 1, and the four ticks exist',()=>{
 assert.equal(defaults.scanTick,1);assert.equal(defaults.speakOptions,false);assert.equal(defaults.speakVoice,'gravada');
 for(let n=1;n<=4;n++)assert.ok(fs.statSync(new URL(`../dist/sons/tic/tic-${n}.mp3`,import.meta.url)).size>1000);
 assert.equal(validateProfile({...defaults,scanTick:0}).scanTick,0);
 assert.throws(()=>validateProfile({...defaults,scanTick:5}));
});
