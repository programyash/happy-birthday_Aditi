// Phones and tablets receive the laptop invitation without initializing the adventure.
if (!document.documentElement.classList.contains('laptop-only')) {
const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const file=p=>window.embedded?.[p]||p,load=p=>import(file('./'+p+'.js'))
const photos=[3,21,5,25,1,31,0,4,17,15,20,22,23,24,19,14,13,6,7,8,9,10,11,12,26,27,28,29,30,32,2,16]
function picture(i,alt,large=false){
 const src=file('media/'+i+'.webp'),thumb=file('thumb/'+i+'.webp')
 return `<img alt="${alt}" loading="${large?'eager':'lazy'}" decoding="async" src="${large?src:thumb}" ${large?'':`srcset="${thumb} 450w, ${src} 1100w" sizes="(max-width:700px) 64vw, 30vw"`}>`
}
const song=$('#song'),music=$('#music'),video=$('video'),vol=$('#volume'),msg=$('#message')
// Play the soundtrack directly on the media element, so an AudioContext
// suspended by autoplay policy cannot silently swallow otherwise allowed music.
let ctx,bus,pausedForFilm=false,wantsMusic=true,playing=false,pending=false,retryOnGesture=false,attempt=0
function adjust(){
 let v=Number(vol.value)/100
 song.volume=v
 if(bus)bus.gain.value=song.muted?0:v
 $('#mute').textContent=song.muted?'Unmute':'Mute'
}
function enableEffects(){
 try{
  if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();bus=ctx.createGain();bus.connect(ctx.destination);adjust()}
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }catch{}
}
function sync(){
 music.classList.toggle('running',playing&&!song.paused&&!song.muted&&+vol.value>0)
 let t=song.paused?'Play music':'Pause music'
 music.title=t;music.setAttribute('aria-label',t)
}
function cancelPlay(){attempt++;pending=false;retryOnGesture=false;song.pause();sync()}
async function start(gesture=false){
 if(!wantsMusic||!video.paused)return
 if(gesture)enableEffects()
 const id=++attempt
 pending=true;retryOnGesture=false;msg.textContent=''
 // Assign the source only on the desktop site; the mobile gate never runs this.
 if(!song.src)song.src=file('song.mp3')
 adjust()
 try{
  await song.play()
  if(id!==attempt)return
  retryOnGesture=false
 }catch(e){
  if(id!==attempt)return
  retryOnGesture=e.name==='NotAllowedError'
  if(retryOnGesture)msg.textContent='Your browser needs one interaction. Music will start as soon as you explore the gift.'
  else if(e.name!=='AbortError')msg.textContent='Music could not start. Tap play to try again.'
 }finally{
  if(id===attempt){pending=false;sync()}
 }
}
function settings(on){$('#mix').hidden=!on;$('#options').setAttribute('aria-expanded',String(on))}
$('#options').onclick=()=>settings($('#mix').hidden)
document.addEventListener('click',e=>{if(!e.target.closest('aside'))settings(false)})
function firstInteraction(e){
 if(!e.isTrusted||e.repeat)return
 enableEffects()
 // These controls manage playback themselves. In particular, don't start
 // music during capture and then immediately pause it in the icon handler.
 if(e.target.closest?.('#music,#open,video'))return
 if(wantsMusic&&(retryOnGesture||pending)&&video.paused)start(true)
}
document.addEventListener('click',firstInteraction,true)
document.addEventListener('keydown',firstInteraction,true)
music.onclick=()=>{
 enableEffects()
 pausedForFilm=false
 if(!song.paused){wantsMusic=false;cancelPlay()}
 else{wantsMusic=true;if(!video.paused)video.pause();start(true)}
}
for(let type of ['playing','pause','waiting','error','ended'])song.addEventListener(type,()=>{playing=type==='playing';sync()})
vol.oninput=()=>{song.muted=false;adjust();sync()}
$('#mute').onclick=()=>{song.muted=!song.muted;adjust();sync()}
video.onplay=()=>{if(wantsMusic&&(!song.paused||pending||retryOnGesture)){pausedForFilm=true;cancelPlay()}}
video.onpause=()=>{if(pausedForFilm){pausedForFilm=false;if(wantsMusic)start()}}
function fx(high=false){
 if(!ctx||ctx.state!=='running'||!bus||!$('#effects').checked||song.muted||song.paused)return
 let t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=high?1150:430;o.frequency.exponentialRampToValueAtTime(high?1460:100,t+.11);g.gain.value=.058;g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(bus);o.start();o.stop(t+.25)
}
// Attempt audible playback immediately on arrival. If a browser refuses the
// request, the first click or key interaction retries it without a music click.
start()
let scrollFrame;function jump(el){el.hidden=false;cancelAnimationFrame(scrollFrame);let from=scrollY,delta=el.getBoundingClientRect().top;if(reduced||Math.abs(delta)<50){el.scrollIntoView({behavior:'instant'});return}let start=performance.now(),duration=Math.min(1550,720+Math.abs(delta)*.55);function glide(t){let p=Math.max(0,Math.min(1,(t-start)/duration));let target=scrollY+el.getBoundingClientRect().top;scrollTo(0,from+(target-from)*p*p*(3-2*p));if(p<1)scrollFrame=requestAnimationFrame(glide)}scrollFrame=requestAnimationFrame(glide)};for(let type of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(type,()=>cancelAnimationFrame(scrollFrame),{passive:true})
function onceNear(el,fn,margin='450px'){let observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();fn()}},{rootMargin:margin});observer.observe(el)}
const chapters=[
['Class 7','Same section,<br>same chaos','Aditi, you and I ended up in the same section in Class 7. We ate together, played together and somehow still found time to fight over the silliest things.','Who knew we’d still be here ten years later?',1,2],
['Class 7–10','What was mine<br>was lunch','Remember how everyone had a favourite thing in my tiffin? I’m still trying to work out how one person’s lunch became a group activity.','Hold that thought. There’s a test later.',17,4],
['After school','Once a year,<br>still us','After Class 10, I left school. We went from seeing each other almost every day to staying in touch online and meeting about once a year.','I miss the everyday part. I’m glad we kept the rest.',5,31],
['Today','My future<br>doctor','You’ve always helped me study, even when you had your own work to do. Now you’re studying for your MBBS, and it’s my turn to cheer you on.','Dr. Aditi Rathore. I like the sound of that.',25,14]]
$('#story').innerHTML=chapters.map(([era,title,body,line,a,b],i)=>`<article class="chapter"><div class="spread"><div class="stack"><figure>${picture(b,'A photograph from our album')}</figure><figure>${picture(a,'Aditi and friends')}<figcaption>${['Since Class 7','Better together','Same old gang','So proud of you ♡'][i]}</figcaption></figure></div><div class="words"><span class="tape">${era}</span><h2>${title}</h2><p>${body}</p><div class="hand">${line}</div></div></div></article>`).join('')
for(let el of document.querySelectorAll('.spread'))onceNear(el,()=>el.classList.add('shown'),'0px 0px -12%')
$('#open').onclick=()=>{enableEffects();if(wantsMusic&&video.paused&&(song.paused||pending||retryOnGesture))start(true);fx();$('#welcome').classList.add('opened');setTimeout(()=>{enter();setTimeout(()=>$('#welcome').classList.remove('opened'),900)},reduced?0:620)}
if(!reduced){
 let cover=$('#welcome')
 cover.onpointermove=e=>{if(e.pointerType!=='mouse')return;cover.style.setProperty('--x',e.clientX/innerWidth-.5);cover.style.setProperty('--y',e.clientY/innerHeight-.5)}
 for(let i=0;i<14;i++){let p=document.createElement('i');p.setAttribute('aria-hidden','true');p.className='mote';p.textContent=i%4?'✦':'♡';p.style.cssText=`left:${[24,73,27,80,38,55,8,92,21,68,33,64,6,94][i]}%;top:${[17,19,74,84,7,10,80,69,87,84,59,55,35,32][i]}%;animation-delay:-${i*1.7}s`;cover.append(p)}
}
let albumReady
function openAlbum(){return albumReady??=load('album').then(m=>m.init({$,photos,picture,file,load,reduced,fx}))}
// Only request the clip on approach. The small local blob also works on
// static hosts whose preview proxy does not serve byte ranges consistently.
let clipURL
onceNear(video,async()=>{
 video.poster=file('poster.webp')
 video.preload='metadata'
 if(window.embedded){video.src=file('film.mp4');return}
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
 try{
 const response=await fetch(file('film.mp4'),{signal:controller.signal})
 if(!response.ok)throw Error()
 clipURL=URL.createObjectURL(await response.blob());video.src=clipURL
 }catch{video.src=file('film.mp4')}finally{clearTimeout(timer)}
},'900px')
window.addEventListener('pagehide',e=>{if(!e.persisted&&clipURL)URL.revokeObjectURL(clipURL)})
video.onerror=()=>{if(clipURL&&video.src===clipURL)video.src=file('film.mp4')}


const env={$,picture,jump,load,reduced,file,fx,chapters,photos,openAlbum}
let adventure
async function enter(){
 try{adventure??=load("journey").then(m=>m.init(env));(await adventure).resume()}
 catch(e){adventure=null;$('#open').lastChild.textContent='Try opening again';console.error(e)}
}
$('#play').onclick=async()=>{video.pause();(await adventure).resumeGame()}
history.scrollRestoration='manual'
new IntersectionObserver(([e])=>e.target.classList.toggle('rest',!e.isIntersecting)).observe($('#welcome'))

}
