import {useState} from 'react';
import {birds} from './data/birds';
import './SkyQuizInvitation.css';

export default function SkyQuizInvitation({BirdArt,onQuiz}){
 const [paused,setPaused]=useState(false);
 return <section className={`world-panel sky-quiz-card ${paused?'sky-is-paused':''}`} aria-labelledby="sky-quiz-title">
  <div className="sky-quiz-copy"><p className="eyebrow">A LITTLE COSMIC CURIOSITY</p><h2 id="sky-quiz-title">Your Avian Big Three</h2><p className="sky-quiz-description">Three sides of you, plus a bird for your current chapter. A playful reflection with 46 thoughtful prompts.</p><div className="sky-quiz-actions"><button className="primary-button" onClick={onQuiz}>Find my birds</button><button className="sky-quiz-motion" aria-label={paused?'Play sky animation':'Pause sky animation'} aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?'Play sky':'Pause sky'}</button></div></div>
  <div className="sky-quiz-sky" aria-hidden="true">
   <svg className="sky-quiz-constellation" viewBox="0 0 360 230" fill="none"><path className="sky-quiz-stardust" d="M30 162 Q94 198 139 129 T287 61" stroke="#6c8b9d" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round"/><path className="sky-quiz-moon" d="M293 22C268 12 246 29 246 54C246 79 269 96 293 88C279 82 273 70 273 55C273 40 280 28 293 22Z" fill="#fbefd1" stroke="#bd9b5a" strokeWidth="1.5"/><g className="sky-quiz-moon-face" stroke="#6b654b" strokeWidth="2.2" strokeLinecap="round"><path d="M254 49q2-3 4 0m5 0q2-3 4 0"/><path d="M255 59q5 7 11 0"/></g><path className="sky-quiz-star star-one" d="m65 32 3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#b98d3e"/><path className="sky-quiz-star star-two" d="m202 42 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fbf7ed" stroke="#b99d60"/><path className="sky-quiz-star star-three" d="m302 157 3 11 11 3-11 3-3 11-3-11-11-3 11-3Z" fill="#b98d3e"/><path className="sky-quiz-star star-four" d="m122 188 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fbf7ed" stroke="#b99d60"/><circle cx="35" cy="93" r="2" fill="#708e9f"/><circle cx="165" cy="22" r="2" fill="#708e9f"/><circle cx="333" cy="108" r="2" fill="#708e9f"/></svg>
   {['bluejay','cardinal','mourning-dove'].map((id,i)=><div className={`sky-quiz-flyer flyer-${i+1}`} key={id}><div className="sky-quiz-bird"><BirdArt bird={birds.find(b=>b.id===id)} small/></div></div>)}
  </div>
 </section>;
}
