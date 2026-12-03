const TRAITS=['SOC','IND','DEL','ACT','FLEX','EXP','CRE','SYS','EXPRE','OBS','ASSERT','SENS','CARE','ACH','SEC','INT','VIG','REST'];
const blank=()=>Object.fromEntries(TRAITS.map(k=>[k,0]));
const add=(vector,keys,weight)=>keys.forEach(k=>vector[k]+=weight);
function sunSign(date){
 const m=date.getMonth()+1,d=date.getDate();
 return (m===3&&d>=21||m===4&&d<=19)?'aries':(m===4&&d>=20||m===5&&d<=20)?'taurus':(m===5&&d>=21||m===6&&d<=20)?'gemini':(m===6&&d>=21||m===7&&d<=22)?'cancer':(m===7&&d>=23||m===8&&d<=22)?'leo':(m===8&&d>=23||m===9&&d<=22)?'virgo':(m===9&&d>=23||m===10&&d<=22)?'libra':(m===10&&d>=23||m===11&&d<=21)?'scorpio':(m===11&&d>=22||m===12&&d<=21)?'sagittarius':(m===12&&d>=22||m===1&&d<=19)?'capricorn':(m===1&&d>=20||m===2&&d<=18)?'aquarius':'pisces';
}
export function symbolicProfile(answers,profile,questions){
 const p=profile||{},parts={prompts:blank(),mbti:blank(),enneagram:blank(),astrology:blank(),numerology:blank(),humanDesign:blank()};
 const details={};
 for(const q of questions.filter(q=>q.id>=41&&q.id<=43)){
  const option=q.options.find(o=>o.id===answers[q.id]);if(option)add(parts.prompts,option.signals||option.traits,.4);
 }
 if(p.mbti?.length===4){
  add(parts.mbti,p.mbti[0]==='E'?['SOC','EXPRE']:['INT','IND'],.5);
  add(parts.mbti,p.mbti[1]==='N'?['CRE','EXP']:['OBS','SYS'],.5);
  add(parts.mbti,p.mbti[2]==='F'?['CARE','SENS']:['DEL','OBS'],.5);
  add(parts.mbti,p.mbti[3]==='J'?['SYS','ACH']:['FLEX','EXP'],.5);
  details.mbti=p.mbti;
 }
 const enn={1:['SYS','DEL'],2:['CARE','SOC'],3:['ACH','EXPRE'],4:['CRE','SENS'],5:['INT','OBS'],6:['SEC','VIG'],7:['EXP','FLEX'],8:['ASSERT','ACT'],9:['REST','CARE']};
 if(enn[p.enneagram]){add(parts.enneagram,enn[p.enneagram],.8);details.enneagram=String(p.enneagram)}
 if(p.birthDate&&/^\d{4}-\d{2}-\d{2}$/.test(p.birthDate)){
  const date=new Date(p.birthDate+'T12:00:00');
  if(!isNaN(date)&&date.toISOString().slice(0,10)===p.birthDate){
   const sign=sunSign(date),signs={aries:['ACT','ASSERT'],taurus:['SEC','REST'],gemini:['FLEX','SOC'],cancer:['CARE','SENS'],leo:['EXPRE','CRE'],virgo:['DEL','SYS'],libra:['SOC','CARE'],scorpio:['INT','VIG'],sagittarius:['EXP','IND'],capricorn:['ACH','SYS'],aquarius:['IND','CRE'],pisces:['SENS','INT']};
   add(parts.astrology,signs[sign],.3);details.sign=sign;
   let n=p.birthDate.replace(/\D/g,'').split('').reduce((a,b)=>a+Number(b),0);
   while(n>9&&![11,22,33].includes(n))n=String(n).split('').reduce((a,b)=>a+Number(b),0);
   const nums={1:['IND','ACT'],2:['CARE','SOC'],3:['CRE','EXPRE'],4:['SYS','SEC'],5:['EXP','FLEX'],6:['CARE','SEC'],7:['INT','OBS'],8:['ACH','ASSERT'],9:['SENS','CARE'],11:['INT','SENS'],22:['SYS','ACH'],33:['CARE','EXPRE']};
   add(parts.numerology,nums[n],.3);details.lifePath=n;
  }
 }
 const hd={Generator:['ACH','REST'],'Manifesting Generator':['FLEX','ACT'],Projector:['OBS','DEL'],Manifestor:['IND','ASSERT'],Reflector:['SENS','OBS']};
 if(hd[p.humanDesign]){add(parts.humanDesign,hd[p.humanDesign],.5);details.humanDesign=p.humanDesign}
 const vector=blank();for(const part of Object.values(parts))for(const k of TRAITS)vector[k]+=part[k];
 return {vector,parts,details};
}
