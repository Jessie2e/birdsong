import assert from 'node:assert/strict';import fs from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.BIRDSONG_PREVIEW_URL||'http://127.0.0.1:5173',out='artifacts/avian-quiz';await fs.mkdir(out,{recursive:true});
const bank=JSON.parse(await fs.readFile('src/avian/questions.json','utf8'));
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}),report=[];
const pass=s=>{report.push('PASS '+s);console.log(report.at(-1));};
try{
 for(const viewport of [{width:360,height:640},{width:390,height:844},{width:768,height:1024},{width:1440,height:1000}]){
  const context=await browser.newContext({viewport});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);assert.equal(await page.locator('.hub-door').count(),4);
  const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k!=='birdsong-last-place-v1')));
  await page.getByRole('button',{name:'Find my birds',exact:true}).click();await page.getByRole('heading',{name:/Your Avian/}).waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.screenshot({path:`${out}/intro-${viewport.width}.png`,fullPage:true});
  await page.getByRole('button',{name:'Find my birds',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Next question',exact:true}).isDisabled(),true);
  await page.locator('.avian-options>button').first().focus();await page.keyboard.press('Space');assert.equal(await page.locator('.avian-options>button').first().getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'Next question',exact:true}).click();await page.getByRole('button',{name:'Back',exact:true}).click();assert.equal(await page.locator('.avian-options>button').first().getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'Pause & save my place',exact:true}).click();await page.reload();await page.getByRole('button',{name:'Find my birds',exact:true}).click();await page.getByRole('button',{name:'Continue my quiz',exact:true}).click();assert.equal(await page.locator('.avian-question h1').innerText(),bank.questions[1].prompt);await page.getByRole('button',{name:'Back',exact:true}).click();
  for(let i=0;i<bank.questions.length;i++){
   assert.equal(await page.locator('.avian-question h1').innerText(),bank.questions[i].prompt);
   assert.deepEqual(await page.locator('.avian-options>button>span:nth-child(2)').allTextContents(),bank.questions[i].options.map(o=>o.text));
   await page.locator('.avian-options>button').first().click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   if(i===0)await page.screenshot({path:`${out}/question-${viewport.width}.png`,fullPage:true});
   await page.getByRole('button',{name:i===45?'Optional profile':'Next question',exact:true}).click();
  }
  await page.getByRole('heading',{name:'A little more context?',exact:true}).waitFor();
  if(viewport.width===390){await page.getByLabel('Known MBTI type',{exact:true}).selectOption('INFP');await page.getByLabel('Birth date',{exact:true}).fill('1990-07-20');}
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.getByRole('button',{name:'Reveal my birds',exact:true}).click();await page.locator('.avian-portrait-slot svg,.avian-portrait-slot .bird-illustration').first().waitFor();
  assert.equal(await page.locator('.v3-card').count(),4);assert.equal(await page.locator('.avian-portrait-slot>*').count(),4);assert.ok(await page.locator('.avian-report details').count()>=10);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.screenshot({path:`${out}/results-${viewport.width}.png`,fullPage:true});
  await page.locator('.report-nav a[href="#essential"]').click();assert.equal(await page.locator('#essential').getAttribute('open'),'');assert.ok(await page.locator('#essential').getByText('What in your answers supports this',{exact:true}).isVisible());
  await page.locator('.report-nav a[href="#wild"]').click();assert.equal(await page.locator('#wild').getAttribute('open'),'');assert.ok(await page.locator('#wild a').count());
  if(viewport.width<901){await page.getByRole('button',{name:'Next bird',exact:true}).click();await page.waitForTimeout(350);assert.ok(await page.locator('#resultCards').evaluate(el=>el.scrollLeft)>0);}
  await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.equal(await page.locator('.avian-report details:not([open])').count(),0);await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));assert.ok(await page.locator('.avian-report details:not([open])').count()>0);
  // Revealed ranking exactly matches the imported scorer.
  const expected=await page.evaluate(async()=>{const {rankAssessment,LAYERS,KEYS}=await import('/src/avian/scoring.mjs'),q=await(await fetch('/src/avian/questions.json')).json(),s=await(await fetch('/src/avian/birds.json')).json(),saved=JSON.parse(localStorage.getItem('birdsong-avian-big-three-v3'));const result=rankAssessment({questions:q.questions,...s,...saved});return LAYERS.map(l=>result[KEYS[l]].top.bird.name);});
  assert.deepEqual(await page.locator('.v3-card h3').allTextContents(),expected);
  await page.getByRole('button',{name:'Review my answers',exact:true}).click();assert.equal(await page.locator('.avian-options>button').first().getAttribute('aria-pressed'),'true');await page.getByRole('button',{name:'Pause & save my place',exact:true}).click();await page.getByRole('button',{name:'View my birds',exact:true}).click();
  await page.getByRole('button',{name:'Retake quiz',exact:true}).click();await page.getByRole('button',{name:'Keep my reading',exact:true}).click();assert.equal(await page.locator('.v3-card').count(),4);
  await page.getByRole('button',{name:'Retake quiz',exact:true}).click();await page.getByRole('button',{name:'Start fresh quiz',exact:true}).click();assert.equal(await page.locator('.avian-question h1').innerText(),bank.questions[0].prompt);assert.equal(await page.getByRole('button',{name:'Next question',exact:true}).isDisabled(),true);
  const after=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>!['birdsong-last-place-v1','birdsong-avian-big-three-v3'].includes(k))));assert.deepEqual(after,before);
  await page.getByRole('button',{name:'← Your Nest',exact:true}).click();await page.getByRole('button',{name:'Find my birds',exact:true}).click();await page.getByRole('button',{name:'← Your Nest',exact:true}).click();await page.getByRole('button',{name:'← Birdsong',exact:true}).click();assert.equal(await page.locator('.hub-door').count(),4);
  assert.deepEqual(errors,[]);pass(`${viewport.width}×${viewport.height}: 46 exact prompts/choices, keyboard, required answer, back/edit, pause/reload/resume, optional profile, four correct results and portraits, report links/details, swipe/manual cards, retake cancel/confirm, Nest/home routes, progress untouched, no overflow/runtime errors.`);await context.close();
 }
 // Corrupt saves and blocked storage degrade without breaking the quiz.
 for(const mode of ['corrupt','blocked']){
  const context=await browser.newContext({viewport:{width:390,height:844}});await context.addInitScript(mode=>{if(mode==='corrupt')localStorage.setItem('birdsong-avian-big-three-v3','{broken');else{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='birdsong-avian-big-three-v3')throw new DOMException('Blocked','QuotaExceededError');return set.call(this,key,value);};}},mode);const p=await context.newPage();await p.goto(base);await p.getByRole('button',{name:'Find my birds',exact:true}).click();await p.getByRole('button',{name:'Find my birds',exact:true}).click();await p.locator('.avian-options>button').first().click();if(mode==='blocked')await p.getByText('Your browser couldn’t save these answers.',{exact:false}).waitFor();assert.equal(await p.getByRole('button',{name:'Next question',exact:true}).isEnabled(),true);await context.close();pass(`${mode} quiz storage handled without losing current answer or blocking play.`);
 }
 await fs.writeFile(out+'/results.txt',report.join('\n')+'\n');
}finally{await browser.close();}
