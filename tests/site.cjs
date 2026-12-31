const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const on = process.argv[2] === "on";
const base = "http://127.0.0.1:3419";
async function run() {
 const browser = await chromium.launch();
 try {
 const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1360, height: 900 } });
 page.setDefaultTimeout(5000);
 const errors = [];
 await page.addInitScript(() => {
   window.localMetrics = { lcp: 0, cls: 0 };
   new PerformanceObserver(list => {
     for(const entry of list.getEntries()) window.localMetrics.lcp = entry.startTime;
   }).observe({type:'largest-contentful-paint', buffered:true});
   new PerformanceObserver(list => {
     for(const entry of list.getEntries()) if(!entry.hadRecentInput) window.localMetrics.cls += entry.value;
   }).observe({type:'layout-shift', buffered:true});
 });
 page.on('pageerror', e=>errors.push(String(e)));
 const go = async(path,status=200) => {
   const response = await page.goto(base+path);
   assert.equal(response.status(),status,path);
 };
 await go("/");
 if(process.env.CAPTURE)await page.screenshot({path:'/private/tmp/dp-desktop.png'});
 await page.waitForFunction(()=>window.localMetrics.lcp>0);
 console.log('Local Home diagnostics',await page.evaluate(()=>window.localMetrics));
 const routes = new Set(["/"]);
 const titles = new Set(), descriptions = new Set();
 const fragments = [];
 for (const path of routes) {
   await go(path);
   const info = await page.evaluate(()=>({
     title:document.title, desc:document.querySelector('meta[name=description]')?.content,
     robots:document.querySelector('meta[name=robots]')?.content,
     canonical:document.querySelector('link[rel=canonical]')?.href,
     links:[...document.links].filter(a=>a.origin===location.origin).map(a=>[a.pathname,a.hash]),
     text:document.body.innerText, h1:document.querySelectorAll('h1').length,
     schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)),
     ids:[...document.querySelectorAll('[id]')].map(e=>e.id)
   }));
   assert.equal(info.h1,1,path);
   assert.equal(info.text.includes('Private preview'),on,path);
   if(path==='/services/')assert.equal(info.schema.find(s=>s['@graph'])?.['@graph'].length??0,on?35:0);
   assert.equal(await page.locator('img:not([alt]), img:not([width]), img:not([height])').count(),0);
   assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'),info.title);
   assert.equal(await page.locator('meta[name="twitter:title"]').getAttribute('content'),info.title);
   assert.match(info.robots,/noindex/);
   assert.equal(info.canonical,'https://www.digitalpreneurship.com'+path);
   assert.equal(info.title.split('Digitalpreneurship').length,2,info.title);
   assert.ok(info.desc,path);
   titles.add(info.title); descriptions.add(info.desc);
   assert.doesNotMatch(info.text,/Clearpath|illustrative concept|\[NEEDED|free consultation/i);
   if (!on) assert.doesNotMatch(info.text,/GlitchX|WhatsApp Marketing|D Mall|88829|Proposed capabilities|contact@digitalpreneurship|Suggested plans|Private preview/i);
   if(path!='/')assert(info.schema.some(s=>s['@type']==='BreadcrumbList'),path);
   if(path==='/')assert.equal(info.schema.some(s=>s['@type']==='Organization'),on);
   for (const [url,hash] of info.links){routes.add(url); if(hash)fragments.push([url,hash.slice(1)]);}
   if(path.startsWith('/products/') && path!='/products/'){
     assert.equal(await page.locator('main select').inputValue(),path.split('/')[2]);
     assert.equal(await page.locator('.faq-list details').count(),on?4:0);
   }
   for (const width of [320,360,768,960]) {
     await page.setViewportSize({width,height:800});
     await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
     if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errors.push("overflow "+path+" "+width);
   }
   await page.setViewportSize({width:1360,height:900});
 }
 console.log({on,routes:routes.size,titles:titles.size,descriptions:descriptions.size,errors});
 assert.equal(routes.size,27);assert.equal(titles.size,27);assert.equal(descriptions.size,27);
 for (const key of new Set(fragments.map(x=>x.join('#')))){
   const [path,id]=key.split('#');await go(path);assert(await page.locator('#'+id).count(),key);
 }
 for(const path of ['/missing/','/products/unknown/','/missing/nested/','/digital-marketing-india/'])await go(path,404);
 await go('/projects/?project=clearpath');
 assert.equal(await page.locator('.client-link').count(),on?11:0);
 await go('/services/?project=clearpath');
 const links = await page.locator('.service-chapter article a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
 assert.equal(links.length,on?35:31);
 assert.equal(new Set(links).size,links.length);
 for(const href of [...links,...["growth","website","support","automation","commerce","app","other"].map(value=>"/services/?service="+value)]){
   if(href==='/ai-agents/')continue;
   await go(href);
   assert.equal(await page.locator('main select').inputValue(),new URL(href,base).searchParams.get('service'));
 }
 console.log('Verified cards',links.length,'distinct destinations',new Set(links).size);
 await go('/products/');
 await page.getByRole('button',{name:'Security',exact:true}).click();
 assert.equal(await page.locator('.catalog-card').count(),6);
 await go('/ai-agents/');
 await page.getByRole('button',{name:'Healthcare',exact:true}).click();
 assert.equal(await page.locator('.industry-detail h3').innerText(),'Healthcare');
 await go('/contact/');
 assert.equal(await page.locator('main a[href^="tel:"]').count(),Number(on));
 assert.equal(await page.locator('main a[href^="mailto:"]').count(),Number(on));
 assert.equal(await page.locator('main a[href^="https://wa.me"]').count(),Number(on));
 await go('/');
 await page.locator('.header-action').click();
 await page.keyboard.press('Escape');
 await page.locator('dialog').waitFor({state:'hidden'});
 await page.setViewportSize({width:360,height:820});
 if(process.env.CAPTURE)await page.screenshot({path:'/private/tmp/dp-mobile.png'});
 await page.locator('.menu-toggle').click();
 await page.keyboard.press('Escape');
 assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
 for(const [intent,path] of Object.entries({quote:'/',consultation:'/contact/',ai:'/ai-agents/',product:'/products/growth/',service:'/services/?service=search-visibility'})){
   await go(path);
   if(intent==='quote')await page.getByRole('button',{name:'Request a quote',exact:true}).click();
   const form=page.locator('main form');
   await form.locator('[name=name]').fill('Local Test');
   await form.locator('[name=email]').fill(intent+'@example.invalid');
   await form.locator('[name=phone]').fill('0000000000');
   if(intent==='consultation')await form.locator('select').selectOption('growth');
   await form.locator('textarea').fill('Sample');
   if(intent==='quote'){
     await form.locator('[name=phone]').fill('abc');
     await form.locator('button').click();
     await form.locator('[role=alert]').waitFor();
     assert.equal(await form.locator('textarea').inputValue(),'Sample');
     await form.locator('[name=phone]').fill('0000000000');
   }
   await form.locator('button').click();
   await page.locator('main .form-success').waitFor();
 }
 assert.deepEqual(errors,[]);
 assert.match(await (await page.request.get(base+'/robots.txt')).text(),/Disallow: \//);
 assert.doesNotMatch(await (await page.request.get(base+'/sitemap.xml')).text(),/<loc>/);
 console.log('Passed mode',on?'on':'off');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
