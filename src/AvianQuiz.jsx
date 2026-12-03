import {useEffect,useMemo,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import bank from './avian/questions.json';
import species from './avian/birds.json';
import ecology from './avian/ecology.json';
import {rankAssessment} from './avian/scoring.mjs';
import {buildReport} from './avian/report-v3.mjs';
import {portrait} from './avian/portraits.mjs';
import {QUIZ_KEY,emptyQuiz,normalizeQuiz,quizComplete} from './avian/state';
import {birds} from './data/birds';
import './AvianQuiz.css';
const {questions,sections}=bank;
const roles=[['Your nature','Essential Self','The values and motivations you return to.','cardinal'],['Your inner world','Emotional Self','What helps you feel understood and supported.','mourning-dove'],['Your expression','Outward Self','How you meet people and the unfamiliar.','bluejay'],['Your current chapter','Seasonal Bird','What this season of your life might need.','robin']];
function read(){try{return normalizeQuiz(JSON.parse(localStorage.getItem(QUIZ_KEY)));}catch{return emptyQuiz();}}
function QuizPortrait({name,BirdArt}){
 const existing=birds.find(b=>b.commonName===name);
 if(existing)return <div className="avian-existing-art" aria-label={`Illustration of ${name}`} role="img"><BirdArt bird={existing} small/></div>;
 // Other archetypes retain the source quiz's explicitly stylized portraits; they do not add game species.
 return <div className="avian-symbolic-art" dangerouslySetInnerHTML={{__html:portrait({name}).replaceAll('#284c5a','#dfe8d3').replaceAll('#183747','#244f46').replaceAll('#e4b47a','#a77943').replaceAll('#d5a780','#996a47').replaceAll('#a6c2c1','#577e7a').replaceAll('#c9d4c7','#697f60').replaceAll('#e9c691','#a07c43').replaceAll('#b7c9d6','#537c92')}}/>;
}
function Report({state,BirdArt,onReview,onRestart}){
 const root=useRef(null),[slots,setSlots]=useState([]);
 const html=useMemo(()=>{
  const result=rankAssessment({questions,...species,answers:state.answers,profile:state.profile});
  return buildReport({result,questions,ecology,dimensions:species.dimensions}).replace(/<section class="report-section"([^>]*)>([\s\S]*?)<\/section>/g,(whole,attrs,body)=>{
   if(attrs.includes('id="overview"'))return whole;
   const heading=body.match(/<h2>([\s\S]*?)<\/h2>/);if(!heading)return whole;
   return `<details class="report-section"${attrs}><summary>${heading[1]}</summary>${body.replace(heading[0],'')}</details>`;
  });
 },[state.answers,state.profile]);
 useEffect(()=>{setSlots([...root.current.querySelectorAll('.avian-portrait-slot')]);},[html]);
 useEffect(()=>{
  let closed=[];
  const before=()=>{closed=[...root.current.querySelectorAll('details:not([open])')];closed.forEach(section=>{section.open=true;});};
  const after=()=>{closed.forEach(section=>{section.open=false;});closed=[];};
  window.addEventListener('beforeprint',before);window.addEventListener('afterprint',after);
  return()=>{window.removeEventListener('beforeprint',before);window.removeEventListener('afterprint',after);};
 },[]);
 function action(event){
  const button=event.target.closest('[data-action]');const name=button?.dataset.action;
  if(name==='review')onReview();if(name==='restart')onRestart();
  if(name==='prevCard'||name==='nextCard')root.current.querySelector('#resultCards')?.scrollBy({left:(name==='nextCard'?1:-1)*root.current.querySelector('#resultCards').clientWidth*.85,behavior:'smooth'});
  const link=event.target.closest('a[href^="#"]');if(link){const target=root.current.querySelector(link.getAttribute('href'));if(target?.tagName==='DETAILS')target.open=true;}
 }
 return <><div className="avian-result-actions"><button onClick={onReview}>Review my answers</button><button onClick={onRestart}>Retake quiz</button><button onClick={()=>window.print()}>Print / save field report</button></div><div ref={root} onClick={action} className="avian-report"><div dangerouslySetInnerHTML={{__html:html}}/>{slots.map((slot,i)=>createPortal(<QuizPortrait name={slot.dataset.bird} BirdArt={BirdArt}/>,slot,String(i)))}</div></>;
}
export default function AvianQuiz({onHome,onNest,BirdArt}){
 const [state,setState]=useState(read),[view,setView]=useState('intro'),[notice,setNotice]=useState(''),[resetting,setResetting]=useState(false);
 useEffect(()=>{if(resetting){const region=document.querySelector('.avian-reset');region?.scrollIntoView({block:'center'});region?.querySelector('button')?.focus();}},[resetting]);
 const title=useRef(null),cardRow=useRef(null),firstRender=useRef(true);
 const count=Object.keys(state.answers).length,complete=quizComplete(state.answers),q=questions[state.index];
 useEffect(()=>{if(firstRender.current){firstRender.current=false;return;}title.current?.focus();window.scrollTo({top:0,behavior:'instant'});},[view,state.index]);
 function update(next){setState(next);try{localStorage.setItem(QUIZ_KEY,JSON.stringify(next));setNotice('');}catch{setNotice('Your browser couldn’t save these answers. You can still finish this visit; keep the page open.');}}
 function begin(){const first=questions.findIndex(q=>!state.answers[q.id]);update({...state,index:first<0?state.index:first});setView('questions');}
 function next(){if(!state.answers[q.id])return;if(state.index===questions.length-1)setView('profile');else update({...state,index:state.index+1});}
 function reset(){update(emptyQuiz());setResetting(false);setView('questions');}
 return <main className={`screen world-screen avian-screen avian-${view}`}>
  <button className="back-button" onClick={onNest}>← Your Nest</button>
  <p className="eyebrow">A LITTLE BIRD, A LITTLE SELF-DISCOVERY</p>
  {view==='intro'?<>
   <header className="avian-intro-header"><div><h1 ref={title} tabIndex="-1">Your Avian<br/>Big Three.</h1><p className="avian-lead">Four birds. One unfolding story.</p><p>Meet three sides of yourself, plus a Seasonal Bird for the chapter you’re in now. No right answers. Just a little room to notice who you are.</p><p className="world-small-note">46 prompts · about 15–20 minutes · pause whenever you like</p><div className="avian-start"><button className="primary-button" onClick={begin}>{count?'Continue my quiz':'Find my birds'}</button>{complete&&<button onClick={()=>setView('results')}>View my birds</button>}</div>{count>0&&<p className="avian-saved">{count} of 46 answers saved in this browser.</p>}</div><div className="avian-hero-art" aria-hidden="true"><BirdArt bird={birds.find(b=>b.id==='cardinal')}/><div className="avian-hero-companion"><BirdArt bird={birds.find(b=>b.id==='mourning-dove')} small/></div></div></header>
   <div className="avian-role-row" ref={cardRow} aria-label="Your four readings">{roles.map(([label,role,description,id])=><article key={role}><div aria-hidden="true"><BirdArt bird={birds.find(b=>b.id===id)} small/></div><p className="eyebrow">{role}</p><h2>{label}</h2><p>{description}</p></article>)}</div><div className="avian-row-controls"><button onClick={()=>cardRow.current?.scrollBy({left:-260,behavior:'smooth'})} aria-label="Previous reading">← Previous</button><button onClick={()=>cardRow.current?.scrollBy({left:260,behavior:'smooth'})} aria-label="Next reading">Next →</button></div>
   <p className="avian-disclosure">A playful reflection, not a personality test validated by science or a diagnosis. Bird matches are symbolic; bird facts are labeled separately. This quiz doesn’t change your Flock, flight scores, or Bird Bestie.</p><p className="world-small-note">Answers and optional profile details stay in this browser. Answers from the separate quiz site don’t transfer automatically.</p>
  </>:view==='questions'?<>
   <div className="avian-progress-heading"><p>{sections[q.section]}</p><span>{state.index+1} / {questions.length}</span></div><progress aria-label="Quiz progress" max={questions.length} value={count}/>
   <section className="avian-question"><p className="eyebrow">{q.context?'ECOLOGICAL CONTEXT':q.layer==='Symbolic Reflection'?'SYMBOLIC REFLECTION':'A MOMENT TO REFLECT'}</p><h1 ref={title} tabIndex="-1">{q.prompt}</h1><div className="avian-options" role="group" aria-label="Choose one answer">{q.options.map(o=><button key={o.id} aria-pressed={state.answers[q.id]===o.id} onClick={()=>update({...state,answers:{...state.answers,[q.id]:o.id}})}><span className="avian-answer-letter" aria-hidden="true">{o.id}</span><span>{o.text}</span><span className="avian-answer-check" aria-hidden="true">{state.answers[q.id]===o.id?'✓':''}</span></button>)}</div><div className="avian-question-nav"><button onClick={()=>state.index?update({...state,index:state.index-1}):setView('intro')}>Back</button><button className="primary-button" disabled={!state.answers[q.id]} onClick={next}>{state.index===questions.length-1?'Optional profile':'Next question'}</button></div><p className="world-small-note">Choose what fits best. You can go back and change an answer.{q.context?' This daily-rhythm answer adds ecological context; it does not change your bird ranking.':''}</p><button className="avian-pause" onClick={()=>setView('intro')}>Pause & save my place</button></section>
  </>:view==='profile'?<section className="avian-profile">
   <h1 ref={title} tabIndex="-1">A little more context?</h1><p>These details are optional. Your answers lead the reading; these add a small, labeled symbolic influence. Skip anything you don’t know or don’t want to share.</p><p className="avian-disclosure">Birth date gives an approximate Sun sign and a life path number. No natal chart or Human Design chart is calculated. Birth time and place are saved only for your reference and do not affect scores.</p><div className="avian-profile-grid">{[['birthDate','Birth date','date'],['birthTime','Birth time','time'],['birthPlace','Birth location','text']].map(([key,label,type])=><label key={key}>{label}<input aria-label={label} type={type} maxLength={120} value={state.profile[key]||''} onChange={e=>update({...state,profile:{...state.profile,[key]:e.target.value}})}/></label>)}{[['mbti','Known MBTI type',['INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP']],['enneagram','Known Enneagram type',Array.from({length:9},(_,i)=>String(i+1))],['humanDesign','Known Human Design type',['Generator','Manifesting Generator','Projector','Manifestor','Reflector']]].map(([key,label,options])=><label key={key}>{label}<select aria-label={label} value={state.profile[key]||''} onChange={e=>update({...state,profile:{...state.profile,[key]:e.target.value}})}><option value="">I don’t know / skip</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select></label>)}</div><div className="avian-question-nav"><button onClick={()=>setView('questions')}>Back to questions</button><button className="primary-button" disabled={!complete} onClick={()=>setView('results')}>Reveal my birds</button></div>
  </section>:<><h1 className="avian-sr-only" ref={title} tabIndex="-1">Your Avian Big Three results</h1><Report state={state} BirdArt={BirdArt} onReview={()=>{update({...state,index:0});setView('questions');}} onRestart={()=>setResetting(true)}/><div className="avian-result-actions"><button className="primary-button" onClick={onNest}>Return to Your Nest</button><button onClick={onHome}>Return to Birdsong</button></div></>}
  {resetting&&<section className="avian-reset" role="region" aria-label="Confirm quiz reset"><h2>Start a fresh reading?</h2><p>This replaces only these quiz answers and optional profile details. Your Flock and game progress stay safe.</p><button onClick={()=>setResetting(false)}>Keep my reading</button><button onClick={reset}>Start fresh quiz</button></section>}
  {notice&&<p role="status">{notice}</p>}
 </main>;
}
