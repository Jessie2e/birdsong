import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import questionsData from '../src/avian/questions.json' with {type:'json'};
import species from '../src/avian/birds.json' with {type:'json'};
import ecology from '../src/avian/ecology.json' with {type:'json'};
import {rankAssessment,LAYERS,KEYS} from '../src/avian/scoring.mjs';
import {buildReport} from '../src/avian/report-v3.mjs';
import {normalizeQuiz,quizComplete,QUIZ_KEY} from '../src/avian/state.js';
const {questions}=questionsData;
const answers=n=>Object.fromEntries(questions.map(q=>[q.id,q.options[n%q.options.length].id]));
const run=(a,p={})=>rankAssessment({questions,...species,answers:a,profile:p});

test('complete original quiz bank has 46 prompts, unique options and four profiles for all 35 birds',()=>{
 assert.equal(questions.length,46);assert.equal(new Set(questions.map(q=>q.id)).size,46);assert.equal(species.birds.length,35);
 for(const q of questions){assert.ok(q.prompt);assert.ok(q.options.length>=2);assert.equal(new Set(q.options.map(o=>o.id)).size,q.options.length);}
 for(const bird of species.birds)for(const dimensions of Object.keys(species.dimensions))assert.deepEqual(Object.keys(bird.profiles[dimensions]).sort(),[...species.dimensions[dimensions]].sort());
});
test('contrasting answers yield different four-bird reports without missing text or invalid scores',()=>{
 const patterns=[0,1,3].map(n=>run(answers(n)));
 assert.notDeepEqual(LAYERS.map(l=>patterns[0][KEYS[l]].top.bird.name),LAYERS.map(l=>patterns[2][KEYS[l]].top.bird.name));
 for(const result of patterns){const report=buildReport({result,questions,ecology,dimensions:species.dimensions});assert.doesNotMatch(report,/undefined|NaN/);for(const l of LAYERS){assert.ok(report.includes(l));assert.ok(Number.isFinite(result[KEYS[l]].margin));assert.equal(result[KEYS[l]].ranked.length,35);}}
});
test('daily rhythm is context only and optional birth time/place do not change ranking',()=>{
 const a=answers(0),withProfile=run({...a,29:'D'},{birthTime:'04:00',birthPlace:'Anywhere'}),original=run({...a,29:'A'});
 for(const layer of LAYERS)assert.deepEqual(withProfile[KEYS[layer]].ranked.map(b=>b.score),original[KEYS[layer]].ranked.map(b=>b.score));
});
test('optional symbolic inputs have their original bounded weights and escaped report text',()=>{
 const result=run(answers(1),{birthDate:'1990-07-20',birthPlace:'<script>alert(1)</script>',mbti:'INFP',enneagram:'4',humanDesign:'Projector'});
 assert.deepEqual(Object.values(KEYS).map(k=>result[k].weight),[.12,.08,.08,.05]);assert.equal(result.symbolic.details.mbti,'INFP');assert.equal(result.symbolic.details.humanDesign,'Projector');
 assert.doesNotMatch(buildReport({result,questions,ecology,dimensions:species.dimensions}),/<script>/);
});
test('save validation rejects corrupt answers, clamps index and keeps only quiz fields',()=>{
 assert.equal(quizComplete(answers(0)),true);assert.equal(quizComplete({}),false);
 const state=normalizeQuiz({answers:{...answers(0),[questions[0].id]:'invalid',999:'A'},profile:{birthPlace:'Valid',injected:'no'},index:999,flock:['unrelated']});
 assert.equal(Object.keys(state.answers).length,45);assert.equal(state.index,45);assert.deepEqual(state.profile,{birthPlace:'Valid'});assert.equal(state.flock,undefined);assert.ok(QUIZ_KEY!=='birdsong-guess-history-v1');assert.deepEqual(normalizeQuiz(null),{answers:{},profile:{},index:0});
});
