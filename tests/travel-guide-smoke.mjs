import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
const root=path.resolve('docs');
const server=http.createServer(async(req,res)=>{try{
 let p=path.join(root,new URL(req.url,'http://localhost').pathname);if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');
 const ext=path.extname(p);res.setHeader('content-type',ext==='.js'?'application/javascript':ext==='.css'?'text/css':'text/html; charset=utf-8');res.end(await fs.readFile(p));
}catch{res.statusCode=404;res.end('not found');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH,headless:true,args:['--no-sandbox','--disable-gpu','--renderer-process-limit=2','--disable-dev-shm-usage','--no-zygote']});
try {
 const errors=[];
 for(const width of [320,390,1440]) for(const ru of [true,false]){
  const page=await browser.newPage();page.on('pageerror',e=>errors.push(String(e)));
  await page.setViewportSize({width,height:900});
  const prefix=ru?'/ru/':'/'; await page.goto(base+prefix+'#pt3-overland'); await page.locator('#pt3-overland').waitFor();
  const overland=page.locator('#pt3-overland');
  const links=await overland.locator('a[href^="#"]').evaluateAll(els=>els.map(e=>({href:e.getAttribute('href'),count:document.querySelectorAll(e.getAttribute('href')).length})));
  assert(links.every(x=>x.count===1),JSON.stringify(links));
  const table=overland.locator('table').last();assert.equal(await table.locator('tbody tr').count(),12);
  assert.match(await page.locator('#travel-example + p').innerText(),ru?/4 гекса за день/:/4 hexes today/);
  assert.match(await page.locator('#travel-en + p').innerText(),/40%/);
  assert.equal(await page.locator('#travel-assist').count(),1);
  await overland.locator('nav a[href="#travel-en"]').click();assert.equal(new URL(page.url()).hash,'#travel-en');
  await page.waitForFunction(()=>{const r=document.getElementById('travel-en').getBoundingClientRect();return r.top>=(document.querySelector('.jump')?.getBoundingClientRect().bottom??0)-1&&r.top<innerHeight;},{},{timeout:4000});
  await table.locator('thead a[href="#checks"]').first().click();assert.equal(new URL(page.url()).hash,'#checks');
  let text=await page.locator('#checks tbody').innerText();assert(text.includes('I')&&text.includes('II')&&text.includes('III')&&text.includes('12–16'));
  await page.goBack();assert.equal(new URL(page.url()).hash,'#travel-en');
  await page.locator('#travel-pace').scrollIntoViewIfNeeded();
  const layout=await page.evaluate(()=>({w:document.documentElement.scrollWidth,viewport:innerWidth,wide:[...document.querySelectorAll('#pt3-overland .wide-table')].map(e=>({w:e.clientWidth,scroll:e.scrollWidth}))}));
  assert(layout.w<=width+2,JSON.stringify(layout));assert(layout.wide.slice(0,2).every(t=>t.scroll<=t.w+2),JSON.stringify(layout));
  await page.screenshot({path:'/tmp/crows-travel-'+(ru?'ru':'en')+'-'+width+'.png'});
  console.log('PASS',width,ru?'RU':'EN','intro, daily pace, EN, example, roles preserved, links/navigation, no page overflow');await page.close();
 }
 assert.deepEqual(errors,[]);
} finally {await browser.close();server.close();}
