import bank from './questions.json' with {type:'json'};
export const QUIZ_KEY='birdsong-avian-big-three-v3';
export const emptyQuiz=()=>({answers:{},profile:{},index:0});
export function normalizeQuiz(value){
 const next=emptyQuiz();if(!value||typeof value!=='object')return next;
 for(const q of bank.questions)if(q.options.some(o=>o.id===value.answers?.[q.id]))next.answers[q.id]=value.answers[q.id];
 const p=value.profile||{};
 for(const field of ['birthDate','birthTime','birthPlace','mbti','enneagram','humanDesign'])if(typeof p[field]==='string')next.profile[field]=p[field].slice(0,120);
 next.index=Number.isInteger(value.index)?Math.max(0,Math.min(bank.questions.length-1,value.index)):0;
 return next;
}
export function quizComplete(answers){return bank.questions.every(q=>q.options.some(o=>o.id===answers[q.id]));}
