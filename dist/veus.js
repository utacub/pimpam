// Encercament auditiu (0.79, Marc, 17 December 2026): a recorded voice says each option when the scanning focus reaches it, and a soft
// clock tick sounds at every jump of the focus. Only words, never sounds, as the cue of an option; no article («Piano», not «El piano»).
// The voices are ElevenLabs eleven_v4, one male voice per language (Catalan: Jordi, from 0.79.1) (dist/veus/<lang>/<activity>/<id>.mp3, 229 per language, -18 LUFS):
// they exist for the twelve activities of high suitability (EN04, EN06, EN07, EN11, EN21, EN23, EN24, EN25, EN26, EN27, EN28, EN31) and
// for the two commands of every scanning activity («Comencem?» and «Torna a escoltar.»). Any other option keeps the voice of the browser.
// The ticks are four of the ten candidates (propostes/tic_encercament 3, 7, 9 and 10), renumbered Tic 1 to Tic 4 (dist/sons/tic/).
import {vhStageKind} from './vehicles.js';

export const VEU_LANGS=Object.freeze(['ca','es','eu','gl','fr','en']);
// the activities with recorded option voices (the folder of each one under dist/veus/<lang>/)
export const VEU_ACTIVITATS=Object.freeze(['destinations','vestidor','vehicles','sounds','sources','pot','inventions','pinta','masia','mj-robot','mj-conte','mj-escolta']);
const VEU_PLAIN=new Set(['destinations','sounds','sources','pot','inventions','masia','vestidor']);
// Pinta el món: the zones (fons, aigua, arbres…) take the word of each landscape (Muntanyes, Riu, Fageda…), and the file is that word
const veuSlug=w=>String(w||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// Taller de vehicles: some ids repeat between corners (tacs, fusta, escala…), so the files carry the family of the stage
const VEU_VH_FAMILY={body:'carrosseria',wheels:'rodes',top:'accessori',color:'color'};
// Munta el teu robot: the part groups of Mira i Juga 2 (pont.js gives «l-rodes», «h-tetera»… and «palanca»)
const VEU_MJ_PART={l:'potes',b:'cos',a:'bracos',h:'cap'};

// The file (without language and extension) of an option of a scanning board, or null when it has no recording.
export function veuPath(id,option,state,s){
 if(!option)return null;
 if(option.id==='cmd:start')return 'comu/comenca';
 if(option.id==='cmd:cue')return 'comu/escolta';
 if(option.kind==='command'||option.action)return null;
 if(id==='vehicles'){const fam=VEU_VH_FAMILY[vhStageKind(state,s)];return fam?`vehicles/${fam}-${option.id}`:null;}
 if(id==='pinta')return option.label?'pinta/'+veuSlug(option.label):null;
 return VEU_PLAIN.has(id)?`${id}/${option.id}`:null;}
// The file of a target of a Mira i Juga 2 scene (EN31 «Escolta i tria» has the same flaps as EN28 «Tria el teu conte»).
export function veuMira(id,cue){
 if(!cue)return null;
 if(id==='mj-robot'){if(cue==='palanca')return 'mj-robot/palanca';const [g,n]=cue.split('-');return VEU_MJ_PART[g]&&n?`mj-robot/${VEU_MJ_PART[g]}-${n}`:null;}
 if(id==='mj-conte'||id==='mj-escolta')return 'mj-conte/'+cue;
 return null;}

// Loading: each file is fetched and decoded once (a few KB each); the map keeps the buffer, the promise while loading, or null when
// the file is missing (then the browser voice is used).
const veuBufs=new Map();
function veuFetch(ctx,url){if(veuBufs.has(url))return veuBufs.get(url);
 const p=fetch(url).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b))
  .then(b=>{veuBufs.set(url,b);return b;}).catch(()=>{veuBufs.set(url,null);return null;});
 veuBufs.set(url,p);return p;}
const veuUrl=(lang,path)=>`./veus/${VEU_LANGS.includes(lang)?lang:'ca'}/${path}.mp3`;
// the buffer if it is ready, null if it is missing, undefined while it is not loaded
export function veuBuffer(lang,path){const v=veuBufs.get(veuUrl(lang,path));return v instanceof Promise?undefined:v;}
export const veuLoad=(ctx,lang,path)=>veuFetch(ctx,veuUrl(lang,path));
export const ticLoad=(ctx,n)=>n>=1&&n<=4?veuFetch(ctx,`./sons/tic/tic-${n}.mp3`):Promise.resolve(null);

// Playing: one voice at a time; a new focus cuts the voice before with a fade of 80 ms.
let veuNow=null;
export function veuStop(ctx,fade=.08){const v=veuNow;veuNow=null;if(!v||!ctx)return;
 try{const t=ctx.currentTime;v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(v.g.gain.value,t);v.g.gain.linearRampToValueAtTime(0,t+fade);v.s.stop(t+fade+.02);}catch{}}
export function veuPlay(ctx,buf,gain,delay,onend){veuStop(ctx);const g=ctx.createGain(),s=ctx.createBufferSource();g.gain.value=gain;s.buffer=buf;
 s.connect(g);g.connect(ctx.destination);const v={s,g};s.onended=()=>{try{g.disconnect();}catch{}if(veuNow===v)veuNow=null;onend?.();};s.start(ctx.currentTime+Math.max(0,delay));veuNow=v;return buf.duration+delay;}
export function ticPlay(ctx,n,gain){const b=veuBufs.get(`./sons/tic/tic-${n}.mp3`);
 if(!(b instanceof AudioBuffer)){ticLoad(ctx,n);return false;}
 const g=ctx.createGain(),s=ctx.createBufferSource();g.gain.value=gain;s.buffer=b;s.connect(g);g.connect(ctx.destination);s.onended=()=>{try{g.disconnect();}catch{}};s.start();return true;}
