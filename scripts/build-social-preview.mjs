// Reproduce the OG card with existing Birdsong illustration markup and CSS. Run against local Vite.
import fs from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
 const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});await page.goto(process.env.BIRDSONG_PREVIEW_URL||'http://127.0.0.1:5173');
 const art=await page.locator('.hub-bird .bird-illustration').evaluateAll(birds=>[birds[0],birds[2],birds[3]].map(b=>`<div class="social-bird">${b.outerHTML}</div>`).join(''));
 const css=await fs.readFile('src/index.css','utf8'),template=await fs.readFile('scripts/social-preview.html','utf8');await page.setContent(template.replace('<!-- BIRDSONG_STYLES -->',`<style>${css}</style>`).replace('<!-- BIRD_ART -->',art));await page.evaluate(()=>document.fonts.ready);
 await fs.mkdir('public/social',{recursive:true});await page.screenshot({path:'public/social/birdsong-og-v1.png'});
 await fs.mkdir('artifacts/social-preview',{recursive:true});await page.screenshot({path:'artifacts/social-preview/thumbnail.png',scale:'css'});await page.locator('.social-card').screenshot({path:'artifacts/social-preview/card.png'});
 // A modest 40px crop on every edge leaves the wordmark and message readable.
 await page.screenshot({path:'artifacts/social-preview/crop.png',clip:{x:40,y:40,width:1120,height:550}});const png=await fs.readFile('public/social/birdsong-og-v1.png');await page.setViewportSize({width:600,height:315});await page.setContent(`<html><body style="margin:0"><img alt="Birdsong social card thumbnail" style="width:600px;height:315px;display:block" src="data:image/png;base64,${png.toString('base64')}"></body></html>`);await page.locator('img').evaluate(image=>image.decode());await page.screenshot({path:'artifacts/social-preview/thumbnail.png'});console.log('Generated 1200×630 Birdsong OG card, crop and 600×315 thumbnail from approved artwork.');
}finally{await browser.close();}
