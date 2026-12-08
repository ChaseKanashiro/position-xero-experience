import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/archivo/latin-700.css';
import '@fontsource/archivo/latin-900.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './style.css';


const projects=[
 {name:'Cognexa',result:'AI systems',kind:'AUTOMATION + CUSTOM BUILDS',description:'Our own AI company: the automation and custom AI builds behind the AI-search work that ships with every engagement here.',tags:['automation','ai-search','custom-ai'],image:'cognexa',href:'https://www.cognexa.co.za'},
 {name:'Tiny Homes SA',result:'Online quotes',kind:'CONFIGURATOR + PAID SEARCH',description:'Prefab homes specced, priced and enquired for without a showroom visit.',tags:['lead-gen','e-commerce','paid-ads'],image:'tiny-homes',href:'https://www.positionxero.com/work#tiny-homes-sa'},
 {name:'Otaku Kulture',result:'Online orders',kind:'STORE + SOCIAL DEMAND',description:'Anime and car-culture merch sold to a fandom that scrolls first and checks out fast.',tags:['e-commerce','paid-ads','seo'],image:'otaku',href:'https://www.positionxero.com/work#otaku-kulture'},
 {name:'Cajee Botes',result:'WhatsApp bookings',kind:'LOCAL SEO + BOOKING',description:'Orthotics, prosthetics and compression care: assessments booked on WhatsApp, found locally.',tags:['healthcare','local-seo','booking'],image:'cajee',href:'https://www.positionxero.com/work#cajee-botes'},
 {name:'Vital Socks',result:'Online store',kind:'CUSTOM SHOPIFY + SEO',description:'Compression socks for nurses, runners and long office days, with a fit finder that sizes every pair by the ankle.',tags:['e-commerce','web-design','seo'],image:'vital',href:'https://www.positionxero.com/work#vital-socks'},
 {name:'Austek Engineering',result:'Quote requests',kind:'INDUSTRIAL SITE + LOCAL SEO',description:'Coded welding and stainless steel fabrication for Gauteng’s production plants, with every service set out and a quote request one click away.',tags:['industrial','web-design','local-seo'],image:'austek',href:'https://www.positionxero.com/work#austek-engineering'},
 {name:'Peak Leads',result:'Booked calls',kind:'3D SITE + SEO',description:'Lead generation for South African trades: a scroll-driven 3D site, a page for every service and a call booking flow.',tags:['lead-gen','web-design','seo'],image:'peak',href:'https://www.positionxero.com/work#peak-leads'}
];
document.querySelector('#project-copy').innerHTML=projects.map(p=>`<article class="project-copy" inert><div class="project-kicker"><strong>${p.result}</strong><span>${p.kind}</span></div><h2><a href="${p.href}">${p.name}</a></h2><p>${p.description}</p><ul class="tags">${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul></article>`).join('');
document.querySelector('#project-stage').innerHTML=projects.map((p,i)=>`<div class="project-panel"><img src="/${p.image}.jpg" alt="" ${i?'loading="lazy"':''} width="1440" height="900"></div>`).join('');

const base='https://www.positionxero.com';
const cards=(items)=>`<div class="cards">${items.map((c,i)=>`${c.href?`<a class="card" href="${base+c.href}">`:'<article class="card">'}${c.image?`<img src="/${c.image}.jpg" alt="${c.alt||''}" loading="lazy">`:''}${c.number?`<span>${String(i+1).padStart(2,'0')}</span>`:''}<h3>${c.title}</h3><p>${c.text}</p>${c.label?`<span class="card-link">${c.label} →</span>`:''}${c.tag?`<span class="tagline">${c.tag}</span>`:''}${c.href?'</a>':'</article>'}`).join('')}</div>`;
document.querySelector('#editorial').innerHTML=`
<section id="founders"><p class="eyebrow">Who you’re working with</p><h2>Founder-led, with open-book reporting</h2><div class="stats"><div><strong>100%</strong><p>Open-book reporting on every rand</p></div><div><strong>24h</strong><p>To reply to every enquiry</p></div><div><strong>0</strong><p>Long-term contracts required</p></div><div><strong>7 days</strong><p>To a live package site, once we have your details</p></div></div><ul class="tags"><li>MONTH-TO-MONTH</li><li>NO LOCK-IN CONTRACTS</li><li>FOUNDER-LED</li></ul><div class="founder-columns" style="margin-top:35px"><figure style="margin:0"><img class="founder-art" src="/founders.jpg" alt="Ronnie James Botes and Keegan Shane Haumann, co-founders of Position Xero" loading="lazy"><figcaption class="founder-caption">Ronnie James Botes & Keegan Shane Haumann, Co-Founders</figcaption></figure><div class="founder-text"><p>Position Xero is founder-led: Ronnie James Botes and Keegan Shane Haumann started it and still run it. Before this, we worked inside an international company whose whole business was what we do now: lead generation, web development and SEO. Keegan came from full-stack development, Ronnie from web builds and SEO.</p><p>We set this agency up so you see everything: every rand, every lead, every report. Day to day you work with the person who runs your service, and a founder stays close to the account.</p><p>Our AI edge comes from our second company, <a href="https://www.cognexa.co.za">Cognexa</a>, where we build AI solutions for businesses. That’s why optimising for AI search comes as standard here instead of as an add-on.</p><p><strong>Don’t take our word for it. Audit us.</strong> The domain is young, and link authority is the one thing in SEO you can’t buy or rush: it compounds with age, content and real citations. We publish that anyway, because an agency that hides its weak spots would be the real red flag. Watch it climb.</p><div class="inline-links"><a href="${base}/about">Our Full Story →</a><a href="${base}/contact">Work With Us →</a></div></div></div></section>
<section><p class="eyebrow">The problem</p><h2>Where the leads go missing</h2>${cards([
{number:true,title:'“Website looks great but doesn’t convert”',text:'A site can look beautiful, cost a lot and still bring in no leads. We build pages engineered to turn visitors into booked calls.'},
{number:true,title:'“Invisible on Google and AI search”',text:'If you’re not on page 1, or in ChatGPT and Perplexity answers, your competitors are. We change that with SEO built for how people search in 2026 and beyond, on Google and in AI tools.'},
{number:true,title:'“Running ads but not getting leads”',text:'Clicks without conversions mean bad targeting, bad copy or a broken funnel. We fix each one, from the ad to the landing page to the follow-up.'}])}</section>
<section><p class="eyebrow">What we do</p><h2>The website and the search<br>come first</h2><p class="intro-p">Your leads land on your website and find it through search, so that’s where we start. Lead generation runs on both, and Google and Meta Ads add speed when you want leads sooner.</p>${cards([
{title:'Web development & landing pages',text:'Websites built in code and landing pages that load fast, say what you do in the first screen, and turn visitors into calls and form fills.',href:'/web-design-south-africa',label:'Explore Web Development'},
{title:'AI & traditional SEO',text:'Search work for Google results and the answers ChatGPT, Perplexity and Gemini give, so the people searching for what you do can find you.',href:'/seo',label:'Explore SEO'},
{title:'LLM SEO',text:'Optimise your brand to appear in AI-generated answers, so it’s the one the assistant recommends.',href:'/seo',label:'Explore LLM SEO'},
{title:'Something bigger',text:'Online stores, bigger or multi-location websites and immersive builds, priced on your brief.',href:'/packages#more',label:'Tell us what you need'},
{title:'Google Ads',text:'Search, Display, Shopping and YouTube for when you need leads sooner than SEO can bring them, sent to a page built to convert.',href:'/packages#more',label:'Priced on your brief'},
{title:'Meta Ads',text:'Facebook & Instagram campaigns that target your exact buyer persona and turn scrollers into qualified leads. Priced on your brief.',href:'/packages#more',label:'Priced on your brief'}])}<div class="inline-links"><a href="${base}/packages">See the packages →</a><a href="https://wa.me/27662412155">WhatsApp us →</a></div></section>
<section><p class="eyebrow">Why Position Xero</p><h2>Why businesses work with us</h2>${cards([
{title:'Measured in leads and revenue',text:'We measure cost per lead, return on ad spend and revenue rather than impressions and reach, so every conversation starts with the numbers that affect your bottom line.',tag:'No vanity metrics'},
{title:'No lock-in contracts',text:'Month-to-month agreements only. We earn your business every single month with results, and we never trap you in a 12-month retainer.',tag:'No lock-in'},
{title:'Full transparency',text:'You see every rand spent and every decision we make, in plain-English reports.',tag:'Open-book reporting'}])}</section>
<section><p class="eyebrow">Our process</p><h2>Up and running in 3 steps</h2><p class="intro-p">There’s no long onboarding. This is what happens between your first message and your site going live.</p>${cards([
{number:true,title:'Say hello on WhatsApp',text:'Tell us about your business and what you need. We point you to the package that fits, or price your brief if it’s bigger.',tag:'No forms or calls needed. We reply within 24 hours.'},
{number:true,title:'Your plan, in writing',text:'Pick a package, or for bigger work we write down what we’ll build, the price and the timeline before you sign.',tag:'Nothing starts until you’ve said yes.'},
{number:true,title:'Live, then looked after',text:'We build it, put it live and keep looking after it, with the changes, posts and reports your package includes.',tag:'Package sites go live within 7 days of getting your details.'}])}</section>
<section><p class="eyebrow">Industries</p><h2>Industries we serve</h2><p class="intro-p">The kinds of businesses we already build for, from the sites on our work page.</p><div class="industry-grid"><h3>Service businesses & trades</h3><h3>Healthcare practices</h3><h3>Online stores</h3><h3>Industrial & engineering</h3></div></section>
<section><p class="eyebrow">Markets</p><h2>Where we work</h2><p class="intro-p">We work with businesses across South Africa, and we’re based in Centurion. Everything happens online, over WhatsApp and video, so where you are in the country makes no difference.</p>${cards([
{title:'SEO, South Africa',text:'Local SEO for South African service businesses, how to read an SEO quote, and how AI answers pick which businesses to name.',href:'/seo-south-africa',label:'See SA SEO'},
{title:'Web developers, South Africa',text:'Every package site coded by hand from our own designs, built free, then from R499 a month, live in 7 days.',href:'/web-design-south-africa',label:'See the South Africa page'},
{title:'Click-to-WhatsApp ads',text:'WhatsApp is how South Africa does business. Meta campaigns that open a chat instead of asking for a form fill.',href:'/packages#more',label:'Priced on your brief'},
{title:'Pretoria & Centurion',text:'Websites built in code for Pretoria and Centurion businesses, built free, then from R499 a month.',href:'/web-design-pretoria',label:'See the Pretoria page'},
{title:'Johannesburg & East Rand',text:'Websites for Johannesburg, Sandton and East Rand businesses, built free, then from R499 a month.',href:'/web-design-johannesburg',label:'See the Johannesburg page'},
{title:'AI SEO, South Africa',text:'Getting your facts into ChatGPT, Google AI Overviews and Perplexity answers, in the packages from R999 a month.',href:'/ai-seo-south-africa',label:'See AI SEO'}])}</section>
<section><p class="eyebrow">From the blog</p><h2>Latest posts</h2><p class="intro-p">Plain answers to the questions businesses ask before they spend on a website or SEO.</p>${cards([
{title:'Visitors but No Enquiries? Where to Look',text:'Your site gets visits and the phone stays quiet. How to check who is arriving, whether they can reach you on a phone, and whether enquiries are counted.',href:'/blog/website-visitors-no-enquiries',label:'Read the guide'},
{title:'What a Website Costs in South Africa',text:'Once-off quotes and monthly packages side by side, with sourced rand prices and the three-year totals.',href:'/web-design-prices-south-africa',label:'Read the breakdown'},
{title:'What Is AI SEO? A Plain Guide',text:'What Google, OpenAI and Perplexity say they need, how to measure it, and what a South African business can do now.',href:'/blog/what-is-ai-seo',label:'Read the analysis'}])}<div class="inline-links"><a href="${base}/blog/">Read the blog →</a></div></section>`;

const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=()=>innerWidth<=760;
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const smooth=(a,b,n)=>{const t=clamp((n-a)/(b-a));return t*t*(3-2*t)};
const chapters=[...document.querySelectorAll('.chapter')].map(el=>({el,sticky:el.querySelector('.sticky'),start:+el.dataset.start,end:+el.dataset.end}));
chapters.forEach(c=>{c.el.style.height=`${(c.end-c.start)*100}svh`;c.sticky.style.position='fixed';c.sticky.style.inset='0';c.sticky.style.visibility='hidden';});
document.querySelectorAll('.light .sticky').forEach(el=>{const grid=document.createElement('div');grid.className='cross-grid';grid.ariaHidden='true';grid.innerHTML='<span>+</span>'.repeat(25);el.prepend(grid)});
const dom={hero:document.querySelector('.hero'),heroCard:document.querySelector('.hero-card'),intro:document.querySelector('.intro'),news:document.querySelector('.news'),cue:document.querySelector('.scroll-cue'),demand:document.querySelector('.demand-copy'),copies:[...document.querySelectorAll('.project-copy')],panels:[...document.querySelectorAll('.project-panel')],nav:document.querySelector('.chapter-nav'),navLinks:[...document.querySelectorAll('.chapter-nav a')],web:document.querySelector('.web-service'),seo:document.querySelector('.seo-service'),cognexa:document.querySelector('.cognexa-service'),browser:document.querySelector('.browser-object'),search:document.querySelector('.search-object'),header:document.querySelector('.header')};
let scene;
import('./scene.js').then(({createScene})=>{scene=createScene(document.querySelector('#world'),reducedMotion)}).catch(e=>{console.warn('3D rendering is unavailable; using a static fallback.',e);document.body.classList.add('scene-failed');const fallback=document.createElement('div');fallback.className='webgl-fallback';fallback.textContent='XERO';fallback.ariaHidden='true';document.body.prepend(fallback)});
const values={worth:document.querySelector('#worth'),leads:document.querySelector('#leads'),close:document.querySelector('#close')};
const money=n=>'R'+Math.round(n).toLocaleString('en-ZA').replace(/\s/g,',');
function calculate(){
 const w=+values.worth.value,l=+values.leads.value,c=+values.close.value,n=l*c/100;
 document.querySelector('#worth-value').value=money(w);document.querySelector('#leads-value').value=String(l);document.querySelector('#close-value').value=c+'%';
 document.querySelector('#annual').textContent=money(w*n*12);document.querySelector('#monthly').textContent=money(w*n);document.querySelector('#customers').textContent=Number(n.toFixed(1)).toString();
 Object.values(values).forEach(input=>{input.style.setProperty('--fill',((input.value-input.min)/(input.max-input.min)*100)+'%');input.setAttribute('aria-valuetext',input.id==='worth'?money(+input.value):input.value+(input.id==='close'?'%':''));});
}
Object.values(values).forEach(el=>el.addEventListener('input',calculate));calculate();

// Native scrolling is the only input. The same timeline works with wheels,
// touch, keyboard and anchor links; no intercepted wheel or touch events.
let p=scrollY/innerHeight,lastTime=0,lastChapter=null,lastProject=-1;
let cachedUnit=innerHeight;
function measure(){cachedUnit=chapters[0].el.getBoundingClientRect().height/1.6;const calc=document.querySelector('.calc-inner');const available=innerHeight*.86-66;const natural=mobile()?656:706;calc.style.transform=`translate(-50%,0) scale(${Math.min(1,available/natural)})`;calc.style.transformOrigin='top center';}
measure();addEventListener('resize',measure);
function reveal(el,alpha,y=0){el.style.opacity=String(alpha);el.style.transform=`translateY(${y}px)`;el.inert=alpha<.1;}
function frame(t){
 requestAnimationFrame(frame);
 const dt=Math.min((t-lastTime)||16,80);lastTime=t;
 const target=scrollY/cachedUnit;
 p=reducedMotion?target:p+(target-p)*(1-Math.pow(.0005,dt/1000));
 if(Math.abs(p-target)<.0001)p=target;
 let active=chapters.find(c=>p>=c.start&&p<c.end);
 if(active!==lastChapter){chapters.forEach(c=>{const on=c===active;c.sticky.style.visibility=on?'visible':'hidden';c.sticky.inert=!on;c.el.setAttribute('aria-hidden',on?'false':'true');});lastChapter=active;}
 const introAlpha=smooth(.13,.57,p)*(1-smooth(1.35,1.6,p));
 reveal(dom.heroCard,1-smooth(.04,.24,p),smooth(.04,.24,p)*20);
 reveal(dom.intro,introAlpha,(1-smooth(.13,.57,p))*25);
 reveal(dom.news,1-smooth(1.08,1.55,p));reveal(dom.cue,1-smooth(.04,.3,p));
 const demandAlpha=smooth(1.6,1.95,p)*(1-smooth(3.4,3.7,p));reveal(dom.demand,demandAlpha,(1-smooth(1.6,1.95,p))*24);
 const proofProgress=(p-3.7)/7.7*7;
 const index=Math.min(6,Math.max(0,Math.floor(proofProgress)));
 if(index!==lastProject){dom.copies.forEach((el,i)=>el.classList.toggle('active',i===index));lastProject=index;}
 dom.copies.forEach((el,i)=>{const show=i===index&&p>=3.7&&p<11.4;el.inert=!show;el.setAttribute('aria-hidden',show?'false':'true');if(show){const phase=proofProgress-i;el.style.opacity=String(smooth(0,.12,phase)*(1-smooth(.86,1,phase)));}else{el.style.opacity='0';}});
 dom.panels.forEach((el,i)=>{
 const distance=i-proofProgress+.4,alpha=clamp(1-Math.abs(distance)*.75);el.style.opacity=p>=3.7&&p<11.4?String(alpha):'0';
 const x=distance*(mobile()?110:90)-50;
 el.style.transform=`translateX(${x}%) perspective(1400px) rotateY(${-distance*24}deg) rotateZ(${distance*1.8}deg) scale(${1-Math.min(Math.abs(distance)*.14,.4)})`;
 });
 const isLight=p>=11.4&&p<17.6;document.body.classList.toggle('is-light',isLight);
 const navAlpha=smooth(1.45,1.8,p)*(1-smooth(23.2,23.5,p));dom.nav.style.opacity=String(navAlpha);dom.nav.style.pointerEvents=navAlpha>.1?'auto':'none';dom.nav.inert=navAlpha<.1||document.body.classList.contains('menu-open');
 const selected=p<3.7?'demand':p<11.4?'proof':p<13.4?'position-zero':p<15.4?'calculator':p<17.6?'method':'services';
 dom.navLinks.forEach(el=>{const on=el.dataset.chapter===selected;el.classList.toggle('active',on);if(on)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');});
 const service=p-17.6;
 const webAlpha=smooth(0,.2,service)*(1-smooth(1.65,1.95,service));
 const seoAlpha=smooth(1.95,2.2,service)*(1-smooth(3.65,3.95,service));
 const cognexaAlpha=smooth(3.95,4.2,service)*(1-smooth(5.6,5.9,service));
 reveal(dom.web,webAlpha,20*(1-webAlpha));reveal(dom.seo,seoAlpha,20*(1-seoAlpha));reveal(dom.cognexa,cognexaAlpha,20*(1-cognexaAlpha));
 dom.browser.style.opacity=String(webAlpha);dom.browser.style.transform=`perspective(1200px) rotateY(${-24+service*8}deg) rotateZ(${4-service*2}deg) translateX(${(1-webAlpha)*100}px)`;
 dom.search.style.opacity=String(seoAlpha);dom.search.style.transform=`perspective(1000px) rotateY(${-18+(service-2)*8}deg) rotateZ(-3deg) translateX(${(1-seoAlpha)*100}px)`;
 dom.header.style.opacity=p>23.5?String(1-smooth(23.5,24.15,p)):'1';dom.header.inert=p>24.15;
 if(scene)scene.render(t,p);
}
requestAnimationFrame(frame);
const menuButton=document.querySelector('.menu-toggle'),menu=document.querySelector('.mobile-menu');
function toggleMenu(open){document.body.classList.toggle('menu-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');menu.inert=!open;document.querySelector('main').inert=open;if(open)menu.querySelector('a').focus();else menuButton.focus();}
menuButton.addEventListener('click',()=>toggleMenu(!document.body.classList.contains('menu-open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open'))toggleMenu(false);if(e.key==='Tab'&&document.body.classList.contains('menu-open')){const items=[menuButton,...menu.querySelectorAll('a')];const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
menu.querySelectorAll('a').forEach(el=>el.addEventListener('click',()=>toggleMenu(false)));
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const id=link.getAttribute('href');if(id==='#main'){return;}const section=document.querySelector(id);if(!section)return;e.preventDefault();const chapter=chapters.find(c=>c.el===section);const y=chapter?(chapter.start+.16)*cachedUnit:section.offsetTop;scrollTo({top:id==='#top'?0:y,behavior:reducedMotion?'instant':'smooth'});history.replaceState(null,'',id);}));
dom.cue.addEventListener('click',()=>scrollTo({top:cachedUnit*.55,behavior:reducedMotion?'instant':'smooth'}));
// Make deep links useful without depending on the browser scrolling fixed children.
if(location.hash&&location.hash!=='#top'){const deep=chapters.find(c=>'#'+c.el.id===location.hash);if(deep)requestAnimationFrame(()=>scrollTo(0,(deep.start+.16)*cachedUnit));}
