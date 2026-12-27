export function locker(env,done){
const {s,save,hints}=env;let level=s.lock||4
 const {$,fx,picture,jump,load,reduced}=env,root=$('#games')
 const stop=['Roll call','Classified','The school grapevine','Lunch break','Under the desk','The missing timetable','Lost and found','The last locker','School’s out']
 const cta=t=>`<button class="cta go">${t}</button>`
 function draw(){
 let n=level,card='',seq=[],pairs=[],found=[],moves=0,locked=false,deck=[]
 const answers=arr=>`<div class="answers">${arr.map((s,i)=>`<button><b>${String.fromCharCode(65+i)}</b>${s}</button>`).join('')}</div>`
 if(n===4)card=`<div class="envelope">♡</div><p lang="hi">हर दिन मिलते थे, अब साल में एक बार,<br>दूरी बढ़ी, पर कम न हुआ प्यार।<br>सातवीं में शुरू हुई अपनी कहानी,<br>क्या कहते हैं उस रिश्ते को, जिसका नाम है यारी?</p>`+field('A Hindi word in English letters','It starts with D and rhymes with masti.')
 if(n===5)card=`<h3>Put the day in order</h3><p>Lunch is third. Biology comes right after English. Games is after lunch.</p>${answers(['Games','Biology','Lunch','English'])}<button class="undo">Undo last choice</button>`
 if(n===6){deck=Array.from('🩺🍱📘🏏🌸💌⭐🎒').flatMap(a=>[a,a]);for(let i=15;i;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 card=`<h3>Find the pairs</h3><p>Eight pairs. Take as many turns as you need. No peeking.</p><div class="tiles">${deck.map((v,i)=>`<button aria-label="Card ${i+1}"><span>?</span><span>${v}</span></button>`).join('')}</div>`}
 if(n===7)card=`<h3>Crack the code</h3><p>Start with the class we met in. Then write the class after which I left school. Finish with how many times we usually meet in a year.</p>`+field('Four digits','Write the three numbers side by side. The middle one takes two digits.')
 root.innerHTML=`<div class="campus"><div class="side"><h2>The Final Locker</h2><p>${n===8?'One last envelope.':"A 10-year friendship mystery. Solve the four locks."}</p><div class="lockers" aria-label="${n-4} of 4 complete">${stop.slice(4,8).map((_,k)=>`<div class="${k+4<n?'done':k+4===n?'now':''}"><span>${k+4<n?'✓':k+1}</span></div>`).join('')}</div></div><article class="sheet q${n}"><span class="tape">${stop[n]}</span>${card}<div id="feedback" role="status"></div></article></div>`
 const note=$('#feedback'),buttons=[...root.querySelectorAll('.answers button,.tiles button')]
 function pass(text){
root.querySelectorAll('button,input').forEach(b=>b.disabled=true);level=n+1;if(level<8){s.lock=level;save()}
 root.querySelector('.now').className='done';note.innerHTML=`<p>${text}</p>${cta(level===8?'Turn the key':'Continue')}`;fx(true)
 root.querySelector('.go').onclick=()=>{if(level===8)done();else draw()};root.querySelector('.go').focus({preventScroll:true});if(note.getBoundingClientRect().bottom>innerHeight)note.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})
 }
 if(n===4||n===7)root.querySelector('form').onsubmit=e=>{e.preventDefault();let a=e.target.querySelector('input').value.trim().toLowerCase();if(n===4?['dosti','दोस्ती','dostii','dostee'].includes(a):a==='7101')pass(n===4?'Dosti. Now help me fix our timetable.':'That’s us in four digits.');else note.textContent='Still locked. Try another answer or use a hint.'}
 if(n===5){let undo=$('.undo');undo.disabled=true;undo.onclick=()=>{let i=seq.pop();buttons[i].disabled=false;buttons[i].className='';buttons[i].firstChild.textContent=String.fromCharCode(65+i);note.textContent='';undo.disabled=!seq.length}
 buttons.forEach((b,i)=>b.onclick=()=>{seq.push(i);b.disabled=true;b.className='picked';b.firstChild.textContent=seq.length;undo.disabled=false;if(seq.length===4){if(seq.join('')==='3120')pass('Perfect. Time to find what everyone left behind.');else note.textContent='Check the clues and undo your last choices.'}})}
 if(n===6)buttons.forEach((b,i)=>b.onclick=()=>{
 if(locked||pairs.includes(i)||found.includes(i))return
 b.classList.add('up');b.setAttribute('aria-label',deck[i]);pairs.push(i);fx()
 if(pairs.length===2){locked=true;moves++;let match=deck[i]===deck[pairs[0]];if(match)found.push(...pairs)
 note.textContent=found.length/2+' pairs · '+moves+' moves'
 setTimeout(()=>{if(!b.isConnected)return;if(!match)pairs.forEach(k=>{buttons[k].classList.remove('up');buttons[k].setAttribute('aria-label','Card '+(k+1))});pairs=[];locked=false;if(found.length===16)pass('All accounted for. Only the locker remains.')},match?400:810)}
 })
 function field(label,hint){return `<form><input type="text" ${n===7?'inputmode="numeric" maxlength="4"':''} placeholder="${label}" aria-label="${label}" required autocomplete="off">${cta('Unlock').replace(' go','')}</form>`}
hints(root.querySelector('.sheet'),[
['Think of a Hindi word for friendship.','It starts with D and rhymes with masti.'],
['Save the third slot for lunch.','English and Biology must fit before lunch.'],
['Work across the rows in order.','Match the school objects you have seen. Matched cards stay face up.'],
['Remember your desk, lunchbox and clock.','Place the three numbers side by side. The middle one has two digits.']][n-4],draw)
jump(root)
 }
 draw()
}