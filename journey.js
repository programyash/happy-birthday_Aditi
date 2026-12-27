export function init(env){
 const {$,fx,load,jump,picture,chapters,reduced,file}=env
 const school=$('#school'),quest=$('#quest'),game=$('#games'),key='aditi.finalLocker.1'
 const tokens=['Friendship','Laughter','Sharing','Time','Adventure','Memories','Support','Future']
 let s={}
 try{s=JSON.parse(localStorage.getItem(key))||{}}catch{}
 if(!Number.isInteger(s.stage)||s.stage<0||s.stage>8)s={stage:0}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
 const cta=(label,id='proceed')=>`<button class="cta" id="${id}">${label}</button>`
 const bar=()=>`<div class="coins" aria-label="${s.stage} of 8 tokens">${tokens.map((name,i)=>`<span class="${s.stage>i?'won':''}" aria-label="${name}" title="${name}">${s.stage>i?'✦':i+1}</span>`).join('')}</div>`
 function hints(el,arr,reset){
 let box=document.createElement('div');box.className='hints'
 box.innerHTML='<button>Hint · 1/2</button><button>Reset this puzzle</button><small role="status"></small>'
 el.append(box)
 let i=0,b=box.firstChild
 b.onclick=()=>{box.lastChild.textContent=arr[i++];b.textContent=i===2?'Hints used':'Hint · 2/2';b.disabled=i===2}
 b.nextSibling.onclick=reset
 }
 function earn(n){
 if(s.stage!==n)return false
 s.stage++;save();fx(true);room();return true
 }
 function prize(n,text,next,action){
 if(!earn(n))return
 let el=n<4?quest:game
 el.innerHTML=`<article class="reward"><span class="medal">✦</span><div class="eyeline">Token 0${n+1} of 08</div><h2>${tokens[n]}</h2><p>${text}</p>${bar()}${cta(next,n<4?'proceed':'advance')}</article>`
 el.querySelector('button.cta').onclick=action;jump(el)
 }
 const items=[
 ['Desk',26,83,'Class 7. Same section. Little did we know how many memories were waiting.'],
 ['Blackboard',57,29,'One day our teacher made all the boys stand up. I had to explain where we’d been.'],
 ['Lunchbox',84,72,'Warning! This lunchbox once fed an entire friendship.'],
 ['Clock',58,8,'Different chapters. Different routines. Still the same friendship.'],
 ['Basketball',92,45,'One ball, a swarm of bees and a very unfortunate stomach. The court opens after the memory test.'],
 ['School bag',8,64,'Look what I found tucked away in here.'],
 ['Locker',88,23,'Three numbers open this door. Remember where we started, when I left and how often we meet.']
 ]
 let clearRoom
 function room(){
 clearRoom?.()
 school.innerHTML=`<div class="eyeline">After the bell &nbsp; / &nbsp; A 10-year friendship mystery</div><h2>The Final Locker</h2>
 <p>${['Welcome back to Class 7. I left you a note where we wrote our lessons.','Our teacher has a question. Look at the board.','It’s lunch break. Find the tiffin.','Where did the years go? Turn back the clock.','The album and the memory test are waiting below.','Find the missing photograph.','Your clues are ready. Try the locker.','The last key is yours.','All eight tokens are yours.'][s.stage]}</p>
 <div class="room"><div class="scene"><img alt="A sunlit Class 7 classroom" src="${file('class.webp')}"><div class="nearDesk"></div>
 ${items.map(([name,x,y],i)=>`<button class="spot" aria-label="${name}" style="left:${x}%;top:${y}%"><span>${name}</span></button>`).join('')}
 ${reduced?'':Array.from({length:22},(_,i)=>`<i style="left:${i*31%86}%;top:${i*19%95}%;animation-delay:-${i*.69}s"></i>`).join('')}</div></div>
 <div id="find" aria-live="polite"></div>${bar()}`
 const scene=$('.scene'),find=$('#find'),spots=[...scene.querySelectorAll('button')]
 if(!reduced)scene.onpointermove=e=>{if(e.pointerType!=='mouse')return;let r=scene.getBoundingClientRect();scene.style.transform=`scale(1.036) rotateY(${(e.clientX-r.left-r.width/2)/r.width*4}deg) rotateX(${(r.height/2+r.top-e.clientY)/r.height*3}deg)`}
 function prompt(i){
 let correct=i===s.stage&&i<4||i===6&&s.stage===6||i===4&&s.stage===4&&s.quizDone
 spots.forEach((b,k)=>b.classList.toggle('selected',i===k))
 let [name,,,message]=items[i]||[]
 if(i===0&&correct)message+=' Lift the notebook to read my note.'
 if(i===6&&correct)message='Ten years later, and you still haven’t stopped being my favourite troublemaker.'
 find.innerHTML=`${i===5?'<div class="bag">'+[0,17,27].map(k=>picture(k,'A hidden group photograph')).join('')+'</div>':''}
 <p>${i!=null?'<b>'+name+' · </b>'+message:'Explore the seven objects. Each little light holds a memory.'}</p>
 ${correct?cta(['Lift the notebook','Face the teacher','Open the lunchbox','Turn the clock','Enter the court','','Try the locker'][i],'inspect'):s.stage>=4?cta(s.stage===4&&!s.quizDone?'Explore our album':'Continue the mystery','inspect'):''}`
 if($('#inspect'))$('#inspect').onclick=correct&&i<4?[desk,board,lunch,clock][i]:s.stage===4&&!s.quizDone?()=>jump($('#album')):resumeGame
 if(s.stage<4)hints(find,[['Think of a place to sit.','Check the notebook in the foreground.'],['Where would the teacher write?','Try the board under the clock.'],['Find something made of steel.','Look on the right of the front desk.'],['Look for hands that never clap.','Above the blackboard.']][s.stage],()=>prompt())
 }
 spots.forEach((b,i)=>b.onclick=()=>{fx();prompt(i);if(find.getBoundingClientRect().bottom>innerHeight)find.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'})})
 prompt()
 if(!reduced)clearRoom=depthRoom(scene,load)
 }
 function page(label,title,body){
 quest.innerHTML=`<div class="lesson"><div class="eyeline">${label}</div><h2>${title}</h2>${body}</div>`
 jump(quest);fx()
 }
 function back(){quest.hidden=true;quest.replaceChildren();jump(school)}
 function desk(){const panel=$('.room');panel.classList.add('lifting');panel.inert=true;$('#inspect').disabled=true;fx();setTimeout(()=>{if(panel.isConnected)prize(0,'My first clue is the number we both walked into. Class 7. Keep that 7 for the locker.','Back to the classroom',back)},reduced?0:1100)}
 function board(){
 page('All the boys, stand up!','The Great Washroom<br>Group Study Scandal',`<div class="board"><small>Our teacher</small><h3>“Where have you boys been for so long?”</h3></div><div class="answers">${['We stayed on the court to practise.','We went to the washroom to discuss group study.','We were looking for a missing tiffin.'].map((x,i)=>`<button><b>${'ABC'[i]}</b>${x}</button>`).join('')}</div><p id="reply" role="status">What did I actually say?</p>`)
 hints($('.lesson'),['The excuse was surprisingly academic.','Think of the least likely meeting room.'],board)
 quest.querySelectorAll('.answers button').forEach((b,i)=>b.onclick=()=>{
 if(i!==1){b.className='wrong';$('#reply').textContent='That would’ve been a much better excuse. Try again.';return}
 prize(1,'“We went to the washroom to discuss group study.”<br>Academic dedication was at its peak. Even the washroom became a conference room. 😂','The lunch bell rings',back)
 })
 }
 function lunch(){
 page('Lunch break','The legendary school lunchbox',`<p>Who made sure my tiffin never survived lunchtime?</p><div class="steel"><div class="box"><div class="lid"><i>Y & A</i></div>${['Photo','Memory','Letter','Mini quiz','Secret compartment'].map((k,i)=>`<button class="spot slot${i}" aria-label="${k}" disabled><span>${k}</span></button>`).join('')}</div></div><div id="inside" aria-live="polite">${cta('Lift the lid','lift')}</div>`)
 let inside=$('#inside'),slots=quest.querySelectorAll('.spot'),opened=new Set()
 $('#lift').onclick=()=>{fx();$('.box').classList.add('open');slots.forEach(b=>b.disabled=false);inside.textContent='Explore the four compartments, then find the hidden fifth one.'}
 slots.forEach((b,i)=>b.onclick=()=>{
 fx()
 if(i===4){
 if(opened.size<4){inside.textContent='Almost! Explore all four corners and answer the little quiz first.';return}
 prize(2,'A note under the tray! Our last class together was Class 10. Put 10 after the first clue.','Find the time machine',back);return}
 if(i===3){
 inside.innerHTML='Who got a say in what happened to my lunch?<div class="answers"><button>Just me, obviously.</button><button>Everyone who loved my tiffin!</button></div><small></small>'
 inside.querySelector('button').onclick=()=>inside.querySelector('small').textContent='I wish. Try again 😂'
 inside.querySelectorAll('button')[1].onclick=()=>{inside.textContent='Exactly! Apparently lunch was a group project too.';mark()}
 }else{inside.innerHTML=[picture(1,'A group selfie from our album'),'Some friendships are built on trust. Ours was also built on shared food. 😂','Aditididiididididi, I’d trade a whole year of online chats for a few more lunch breaks with you.'][i];mark()}
 function mark(){opened.add(i);b.classList.add('selected');if(opened.size===4)inside.insertAdjacentHTML('beforeend','<p>Now turn the little brass lock.</p>')}
 })
 hints($('.lesson'),['Open each corner. The notebook has a question.','Look for a tiny keyhole in the middle.'],lunch)
 }
 function clock(){
 page('The friendship time machine','Where did the years go?',`<div class="dial"><div id="wheel">${chapters.map(([era,,,,id],i)=>`<figure style="--angle:${i*90}deg">${picture(id,era)}<figcaption>${era}</figcaption></figure>`).join('')}</div></div>
 <div class="travel"><button aria-label="Earlier chapter">‹</button><strong></strong><button aria-label="Later chapter">›</button></div><p id="memory" aria-live="polite"></p><p>Which chapter turned every day into about once a year?</p>${cta('Choose this chapter','choose')}<p id="travelNote" role="status"></p>`)
 let turn=0,index=0,seen=new Set()
 function rotate(delta){
 turn+=delta;index=(turn%4+4)%4;seen.add(index);fx()
 $('#wheel').style.transform=`translateZ(calc(-1 * var(--depth))) rotateY(${-turn*90}deg)`
 $('.travel strong').textContent=chapters[index][0]+' · '+(index+1)+'/4'
 $('#memory').textContent=chapters[index][2];$('#travelNote').textContent=''
 }
 $('.travel button').onclick=()=>rotate(-1);$('.travel button:last-child').onclick=()=>rotate(1)
 let x;$('.dial').onpointerdown=e=>{x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}
 $('.dial').onpointerup=e=>{if(Math.abs(x-e.clientX)>25)rotate(Math.sign(x-e.clientX))}
 $('#choose').onclick=()=>{if(index!==2){$('#travelNote').textContent='That’s another part of our story. Try turning the clock.';return}
 prize(3,'Different chapters. Different routines. Still the same friendship. Keep 1 for our yearly reunion. Now let’s look at the photos.','Open our story',()=>{unlock();jump($('#story'))})}
 rotate(0);hints($('.lesson'),['We started talking online.','It was after Class 10 and before the MBBS chapter.'],clock)
 }
 function unlock(){quest.hidden=true;quest.replaceChildren();const pending=env.openAlbum();$('#story').hidden=$('#album').hidden=false;$('#play').textContent=s.quizDone?'Continue the mystery':'The friendship memory test';return pending}
 function photo(){
 game.innerHTML=`<article class="sheet contact"><span class="tape">The missing print</span><h3>Find the photo from our album.</h3><p>Above me, purple blooms. Below them, just me. Which print am I?</p><div class="proofs">${[19,25,22,3].map((id,i)=>`<button>${picture(id,['Beside a road sign','In gold at night','Under a canopy of flowers','The two of us'][i])}</button>`).join('')}</div><p role="status"></p></article>`
 game.querySelectorAll('.proofs button').forEach((b,i)=>b.onclick=()=>{if(i===2)prize(5,'There you are! The photo goes in my letter. The numbers go in the locker.','Return to the locker',resumeGame)
 else{b.className='miss';$('.contact [role]').textContent='Try another print. Look above my head.'}})
 hints($('.contact'),['Look for an outdoor portrait.','Look for purple above a gold outfit.'],photo);jump(game)
 }
 function chest(){
 game.innerHTML=`<article class="reward vault"><div class="eyeline">The treasure room · 08</div><h2>One last turn</h2><p>Fit all seven tokens into the brass lock. Follow the order of the places we visited.</p>
 <div class="trunk"><div class="cap"></div><div class="base">♥</div></div>
 <div class="keys">${[4,2,6,0,5,3,1].map(i=>`<button data-token="${i}">${tokens[i]}</button>`).join('')}</div><p id="trace" role="status">Desk → Board → Tiffin → Clock → Court → Album → Locker</p></article>`
 let i=0;game.querySelectorAll('[data-token]').forEach(b=>b.onclick=()=>{
 if(+b.dataset.token!==i){$('#trace').textContent='Try the token you earned at the '+['desk','board','tiffin','clock','court','album','locker'][i]+'.';return}
 b.disabled=true;fx(true);i++;$('#trace').textContent=tokens.slice(0,i).join(' → ')
 if(i===7){$('.trunk').classList.add('open');earn(7);$('.vault .hints').remove();setTimeout(()=>{if(b.isConnected)treasure()},reduced?0:1450)}
 })
 hints($('.vault'),['Start with our friendship, then the funny classroom moment.','Sharing came before time. Our adventure came before memories and support.'],chest);jump(game)
 }
 function treasure(){
 game.innerHTML=`<article class="reward"><div class="trunk open"><div class="cap"></div><div class="base">♥</div></div><div class="eyeline">08 · The future</div><h3>You found the treasure. But honestly, the best part was the journey.</h3>${bar()}${cta('Read my letter','read')}</article>`
 $('#read').onclick=async()=>{fx();(await load('studio')).letter(env);jump($('#letter'))};jump(game)
 }
 let stop
 async function resumeGame(){
 stop?.()
 const data={...env,s,save,hints,bar,game,cta,prize,resumeGame}
 if(s.stage===4){
 if(!s.quizDone)(await load('challenge')).quiz(data, (await load('quiz-config')).questions)
 else stop=(await load('court')).court(data,()=>prize(4,'Survived the bees. Survived the basketball. Somehow, we survived each other. 😂','Find the missing print',resumeGame))
 }else if(s.stage===5)photo()
 else if(s.stage===6)(await load('locker')).locker(data,()=>prize(6,'7101. From the class we met in to the one day a year we get together. You turned all those memories into a key.','Enter the treasure room',chest))
 else if(s.stage===7)chest()
 else if(s.stage===8)treasure()
 }
 async function resume(){
 room();school.hidden=false
 if(s.stage<4){jump(school);return}
 await unlock()
 if(s.stage===4&&!s.quizDone&&!s.quiz?.length)jump($('#story'))
 else resumeGame()
 }
 return {resume,resumeGame}
}

// Reproject the classroom art onto a depth mesh. Vary camera position within
// the original sightlines so the nearest desk moves more than the back wall.
function depthRoom(scene,load){
 const canvas=document.createElement('canvas'),image=scene.querySelector('img')
 let active=false,live=true,frame,renderer,geometry,mat,texture,observer
 function dispose(){
 live=false;cancelAnimationFrame(frame);observer.disconnect()
 geometry?.dispose();mat?.dispose();texture?.dispose();renderer?.dispose()
 canvas.remove();scene.classList.remove('enhanced')
 window.removeEventListener('pagehide',exit)
 }
 function exit(e){if(!e.persisted)dispose()}
 let started=false
 observer=new IntersectionObserver(([entry])=>{
 active=entry.isIntersecting;scene.classList.toggle('rest',!active)
 if(active&&!started){started=true;build().catch(dispose)}
 })
 observer.observe(scene);window.addEventListener('pagehide',exit)
 async function build(){
 if(navigator.deviceMemory<4||navigator.connection?.saveData||innerWidth<640)return
 const context=canvas.getContext('webgl2',{alpha:true})
 if(!context)return
 const [T]=await Promise.all([load('three'),image.decode()])
 if(!live)return
 renderer=new T.WebGLRenderer({canvas,context,alpha:true})
 renderer.setSize(1440,810,false)
 let world=new T.Scene(),cam=new T.PerspectiveCamera(48,16/9,.1,22)
 geometry=new T.PlaneGeometry(1,1,164,92)
 const {position,uv}=geometry.attributes
 for(let i=0;i<position.count;i++){
 let u=uv.getX(i),v=uv.getY(i)
 let z=9
 // Left windows and rows of benches converge at the chalkboard.
 if(u<.32)z=Math.min(z,1.95/(.53-u))
 if(v<.573)z=Math.min(z,1.65/(.75-v))
 if(v<.277&&u>.13||u<.13&&v<.5||u>.777&&u<.9&&v<.43)z=1.72+v*1.9
 const h=2*z*Math.tan(24*Math.PI/180)
 position.setXYZ(i,(u-.5)*h*16/9,(v-.5)*h,-z)
 }
 texture=new T.Texture(image);texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true
 mat=new T.MeshBasicMaterial({map:texture,side:T.DoubleSide})
 world.add(new T.Mesh(geometry,mat));cam.zoom=1.045;cam.updateProjectionMatrix()
 let dx=0,dy=0
 function paint(){
 frame=0;if(!active||!live)return
 cam.position.x+=(dx-cam.position.x)*.12;cam.position.y+=(dy-cam.position.y)*.12
 cam.lookAt(0,0,-5);renderer.render(world,cam)
 if(Math.abs(dx-cam.position.x)+Math.abs(dy-cam.position.y)>.0005)frame=requestAnimationFrame(paint)
 }
 function aim(x,y){dx=x*.10;dy=y*.065;if(!frame)frame=requestAnimationFrame(paint)}
 scene.onpointermove=e=>{let r=scene.getBoundingClientRect();aim((e.clientX-r.left)/r.width-.5,.5-(e.clientY-r.top)/r.height)}
 scene.onpointerleave=()=>aim(0,0)
 canvas.addEventListener('webglcontextlost',dispose,{once:true})
 scene.prepend(canvas);scene.classList.add('enhanced');paint()
 }
 return dispose
}
