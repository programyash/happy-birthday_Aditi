export function quiz({game,s,save,fx,jump,resumeGame,cta},questions){
 const answers=s.quiz??=[]
 function draw(){
 const n=answers.length,q=questions[n]
 let score=questions.filter((v,i)=>v.answer&&v.answer===answers[i]).length
 let total=questions.filter(v=>v.options.includes(v.answer)).length
 game.innerHTML=`<div class="campus"><div class="side"><div class="eyeline">After the bell</div><h2>The friendship memory test</h2><p>How well do you remember your partner in crime? 😂</p></div><article class="sheet q${n}"><span class="tape">${q?'Question '+(n+1)+' / 4':'Report card'}</span>${q?`<h3>${q.q}</h3><div class="answers">${q.options.map((name,i)=>`<button><b>${'ABCD'[i]}</b>${name}</button>`).join('')}</div><div class="response" role="status"></div>`:`<h2>${score} / ${total}</h2><p>Right on the first try. ${total===3?'The tiffin vote was just for fun.':''}</p><div class="hand">Best Friend of the Year, obviously.</div>${cta('To the basketball court','toCourt')}`}</article></div>`
 jump(game)
 if(!q){game.querySelector('button').onclick=()=>{s.quizDone=true;save();document.querySelector('#play').textContent='Continue the mystery';resumeGame()};return}
 const note=game.querySelector('.response'),buttons=game.querySelectorAll('.answers button')
 buttons.forEach((b,i)=>b.onclick=()=>{
 let choice=q.options[i],graded=q.options.includes(q.answer)
 s.first??=choice;save()
 if(graded&&q.answer!==choice){fx();b.className='wrong';b.disabled=true;note.textContent='Seriously, Aditididiididididi? We need to revise our friendship syllabus. 😭 Try again.';return}
 fx(true);buttons.forEach(x=>x.disabled=true);b.className=graded?'picked':'vote'
 answers.push(s.first);delete s.first;save()
 note.innerHTML=`<p>${graded?'Correct! '+q.note:'You voted for '+choice+'. No marks for this one. We’ll settle it over lunch.'}</p>${cta(n===3?'See my marks':'Next question','nextQ')}`
 note.lastChild.onclick=draw;note.lastChild.focus({preventScroll:true});note.scrollIntoView({block:'nearest',behavior:'instant'})
 })
 }
 draw()
}
