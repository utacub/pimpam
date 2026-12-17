// Encercament auditiu (0.79): opens activities in the app with the voice on (dist/ served over http, SwiftShader), lets the focus run
// a few options with one switch, and lists which voice files and ticks were requested and how many sounds were started.
// Usage: node tools/veus-app.mjs [lang] [ids…]
import {createRequire} from 'node:module';
import {serve} from './vestidor-frames.mjs';
const require=createRequire(import.meta.url);
let playwright;try{playwright=require('playwright');}catch{playwright=require('/opt/node-tools/node_modules/playwright');}
const FOLDER={destinations:'triar',sounds:'relacionar',vehicles:'triar',pinta:'triar','mj-robot':'triar','mj-conte':'triar','mj-escolta':'relacionar',sources:'relacionar',masia:'triar',vestidor:'triar',pot:'triar',inventions:'triar'};
const [lang='ca',...only]=process.argv.slice(2);
const srv=await serve(),port=srv.address().port;
const browser=await playwright.chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const {defaults}=await import('../dist/input.js');
const errors=[];
for(const id of only.length?only:['destinations','sounds','mj-robot']){
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 page.on('pageerror',e=>errors.push(id+': '+e));page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errors.push(id+': '+m.text());});
 const got=[];page.on('response',r=>{const u=r.url();if(/\/veus\/|\/sons\/tic\//.test(u))got.push(r.status()+' '+u.replace(/^.*?\/(veus|sons)\//,'$1/'));else if(r.status()>=400)errors.push(id+': '+r.status()+' '+u);});
 await page.addInitScript(([p,l])=>{localStorage.setItem('pimpam-profile',p);localStorage.setItem('pimpam-lang',l);
  window.__starts=0;const o=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){window.__starts++;return o.apply(this,a);};},[JSON.stringify({...defaults,speakOptions:true,scanTime:1500}),lang]);
 await page.goto(`http://127.0.0.1:${port}/index.html`);await page.waitForTimeout(1500);
 await page.locator(`[data-folder="${FOLDER[id]}"]`).first().click();await page.waitForTimeout(600);
 await page.locator(`[data-start="${id}"]`).first().click();
 await page.waitForTimeout(id.startsWith('mj-')||id==='vehicles'||id==='vestidor'?40000:15000);
 const starts=await page.evaluate(()=>window.__starts);
 console.log(id,lang,'sources started',starts);console.log('  '+got.join('\n  '));await page.close();}
console.log(errors.length?[...new Set(errors)].join('\n'):'no errors');await browser.close();srv.close();
