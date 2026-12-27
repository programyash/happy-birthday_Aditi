// Court coordinates use metres along the track, projected through a moving pinhole camera.
export function court({game,s,save,fx,jump,cta,hints,reduced},done){
 game.innerHTML=`<div class="court"><div class="eyeline">The basketball court</div><h3></h3><div class="arena"><canvas width="960" height="520" aria-label="Three lanes across the basketball court"></canvas><output></output></div><div id="mission"></div></div>`
 let canvas=game.querySelector('canvas'),g=canvas.getContext('2d'),status=game.querySelector('output'),mission=game.querySelector('#mission'),title=game.querySelector('h3')
 let frame,elapsed,previous,phase,lane,pos,distance,hits,next,paused,startX
 const cones=[[9,0],[17,-1],[24,1],[31,0],[31,-1],[39,1],[46,0],[46,1],[54,-1],[62,0],[62,-1],[71,1]]
 const ink='#122641',sun='#ffdf68'
 function disk(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 function line(x,y,x2,y2,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
 function ball(x,y,r,a){
 g.save();g.translate(x,y);g.rotate(a);disk(0,0,r,'#472611');disk(0,0,r*.92,'#fa7927')
 for(let i=0;i<2;i++){g.rotate(Math.PI/2);line(0,-r,0,r,'#492416',r/11);g.beginPath();g.moveTo(-r*.69,-r*.7);g.quadraticCurveTo(-r*.12,0,-r*.69,r*.7);g.stroke()}
 g.restore()
 }
 function person(x,y,k,stride,bend,pink){
 g.save();g.translate(x,y);g.scale(k,k)
 g.fillStyle='#21152d55';g.beginPath();g.ellipse(15,0,43,6,0,0,7);g.fill()
 for(let d of [-1,1]){
 let t=d*stride;line(d*7,-71,t*23+d*11,-36,ink,15);line(t*23+d*11,-36,d*13-t*23,-7-Math.max(0,t*29),ink,12);line(d*13-t*23,-6-Math.max(0,t*29),d*13-t*23+9,-5-Math.max(0,t*29),'white',7)
 }
 g.translate(0,-70);g.rotate(bend)
 let color=pink?'#f893ae':'#aedafa'
 line(0,-8,0,-51,ink,43);line(0,-9,0,-51,color,38)
 for(let d of [-1,1]){let t=d*stride;line(d*19,-49,d*27+t*20,-25,ink,12);line(d*27+t*20,-25,d*36+t*22,-17-t*25,ink,10)}
 disk(0,-83,19,ink);if(pink)disk(-15,-96,9,ink)
 g.fillStyle=ink;g.font='bold 24px Sans';g.textAlign='center';g.fillText(pink?'7':'10',0,-20);g.restore()
 }
 function swarm(x,y,t){for(let i=0;i<17;i++){
 let a=x+Math.cos(i*11+t*5)*(36+i*5),b=y+Math.sin(i*17+t*7)*(23+i*2)
 disk(a,b-6,5,'white');disk(a,b,7,ink);disk(a+2,b,4,sun)
 }}
 function renderRun(t){
 let camera=pos*.44
 function project(l,z){
 let scale=6/(6+z)
 return [480+(l-camera)*301*scale,278+157*scale,scale]
 }
 for(let i of [-1.5,-.5,.5,1.5]){
 let [x,y]=project(i,-2.2),[a,b]=project(i,40);line(x,y,a,b,'#fffacbd9',5)
 }
 for(let z=6-distance%6;z<38;z+=6){
 let [x,y,k]=project(-1.5,z),[a]=project(1.5,z);line(x,y,a,y,'#fffde090',3*k)
 }
 if(distance>52){let [x,y,k]=project(-1.5,80-distance),[a]=project(1.5,80-distance);line(x,y,a,y,sun,k*34)}
 for(let i=cones.length-1;i>=0;i--){
 let [z,l]=cones[i];if(z<distance-1||z>distance+36)continue
 let [x,y,k]=project(l,z-distance)
 g.save();g.translate(x,y);g.scale(k,k)
 line(-45,0,45,0,ink,17)
 g.fillStyle='#ff662d';g.beginPath();g.moveTo(-39,0);g.lineTo(0,-108);g.lineTo(39,0);g.fill();line(-17,-43,17,-43,'white',15);g.restore()
 }
 let [x,y]=project(pos,0)
 person(x,y,.94,reduced?0:Math.sin(t*16),0,true);swarm(x-70,511-hits*32,t)
 }
 function move(d){
 if(phase!=='run'||paused)return
 lane=Math.max(-1,Math.min(1,lane+d));fx()
 }
 function info(t){if(status.value!==t)status.value=t}
 function pause(){
 if(phase!=='run')return
 paused=!paused;mission.querySelector('#rest').textContent=paused?'Resume':'Pause'
 if(paused){cancel();info('Paused')}else{previous=performance.now();schedule()}
 }
 // Some embedded browsers throttle frame callbacks even with the scene in view.
 let timer
 function cancel(){cancelAnimationFrame(frame);clearTimeout(timer)}
 function schedule(){
 const update=()=>{cancel();step(performance.now())}
 frame=requestAnimationFrame(update);timer=setTimeout(update,100)
 }
 function step(now){
 if(!canvas.isConnected)return
 let dt=Math.min(.45,Math.max(0,(now-previous)/1000));elapsed+=dt;previous=now
 let t=elapsed;g.clearRect(0,0,960,520)
 if(phase==='run'){
 if(t<4){
 let f=Math.min(1,t*1.45)
 person(490,440,1,0,0,true)
 for(let j=0;j<5;j++)line(205+j*j,90+j*10,257-j*j,90+j*10,'#e99f39',13)
 ball(515-281*f,339-218*f-Math.sin(f*Math.PI)*135,27-11*f,7*f)
 if(t>.7)swarm(238,110,t)
 info(t<1?'Find the basketball…':'Forget the basketball. RUN! '+Math.ceil(4-t))
 }else{
 distance=Math.min(80,(t-4)*5)
 pos+=(lane-pos)*Math.min(1,dt*12)
 while(next<cones.length&&distance>=cones[next][0]){
 if(lane===cones[next][1]){hits++;fx()}
 next++
 }
 renderRun(t)
 let z=cones[next]?.[0],blocked=cones.filter(([d])=>d===z).map(([,l])=>['left','centre','right'][l+1]).join(' + ')
 info(`${Math.ceil(80-distance)} m to go · ${3-hits} ♥ · ${blocked?'Avoid '+blocked:'Home stretch!'}`)
 if(hits>=3){phase='retry';info('Caught up!');mission.innerHTML='<p>The bees win this round. Switch lanes before the cones.</p>'+cta('Try the run again','retry');mission.querySelector('button').onclick=run;return}
 if(distance>=80){s.escaped=true;save();fx(true);victory();return}
 }
 }else{
 let f=phase==='pass'?Math.min(1,t/(reduced?.15:1.16)):0
 person(195,430,1.55,f*.7,0,true)
 person(755+Math.sin(Math.min(1,Math.max(0,t-1.16)*2)*Math.PI)*40,430,1.55,0,-Math.sin(Math.max(0,t-1.16)*6)*Math.exp(-Math.max(0,t-1.16)*2),false)
 ball(250+476*f,283-Math.sin(f*Math.PI)*92+Math.min(116,Math.max(0,t-1.16)*160),36,9*f)
 if(phase==='ready')return
 if(f===1&&!s.shot){s.shot=true;fx()}
 if(t>(reduced?.25:2.25)){
 info('Aditi  1   —   Yash’s stomach  0');phase='score';fx(true)
 mission.innerHTML=`<p>10+ years of friendship. Countless memories. One unforgettable stomach attack.</p><div class="hand">Doctor Aditi, was that an accident or a medical experiment? 😂</div>${cta('Collect the adventure token','collect')}`
 mission.querySelector('button').onclick=()=>{stop();done()};return}
 }
 schedule()
 }
 function begin(p){cancel();phase=p;elapsed=0;previous=performance.now();step(previous)}
 function run(){
 paused=false;lane=pos=hits=distance=next=0
 mission.innerHTML='<div class="steer"><button aria-label="Move left">←</button><button id="rest">Pause</button><button aria-label="Move right">→</button></div><small>Swipe or use ← → to avoid the cones. Three chances!</small>'
 let controls=mission.querySelectorAll('button')
 controls[0].onclick=()=>move(-1);controls[2].onclick=()=>move(1);controls[1].onclick=pause
 controls[1].focus({preventScroll:true})
 begin('run');jump(game)
 }
 function victory(){
 phase='won';info('Safe! 80 m · You outran the bees')
 mission.innerHTML=`<div class="hand">Some people create memories. We created an entire bee emergency.</div>${cta('Back on court','shot')}`
 mission.querySelector('button').onclick=shot
 }
 function shot(){
 title.textContent='The legendary stomach shot';info('Aditi vs. Yash')
 mission.innerHTML=`<p>Just a friendly pass. Right, Aditi?</p>${cta('Pass the ball','pass')}`
 mission.querySelector('button').onclick=()=>{mission.innerHTML='';s.shot=false;begin('pass')};begin('ready')
 }
 function intro(){
 title.textContent='The Great Honeybee Escape';info('Three lanes · 80 metres')
 mission.innerHTML=`<p>Just one normal basketball game. What could possibly go wrong?</p>${cta('Throw the basketball','throw')}`
 mission.querySelector('button').onclick=run
 hints(mission,['The ball hits a nest. Avoid the orange cones as you run.','Start in the left lane, then move to the middle. The display tells you which lanes to avoid.'],intro)
 }
 canvas.onpointerdown=e=>{startX=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointerup=e=>{let d=e.clientX-startX;if(Math.abs(d)>18)move(Math.sign(d))}
 const key=e=>{if(phase==='run'&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.target.closest?.('aside')){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}
 const hide=()=>{if(document.hidden&&phase==='run'&&!paused)pause()}
 const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&phase==='run'&&!paused)pause()});observer.observe(canvas)
 window.addEventListener('keydown',key);document.addEventListener('visibilitychange',hide)
 function stop(){cancel();observer.disconnect();window.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',hide)}
 if(s.escaped)shot();else intro()
 jump(game);return stop
}
