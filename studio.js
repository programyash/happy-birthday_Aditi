export function letter({$,picture,jump,reduced,file,fx}){
 let el=$('#letter'),end=$('#finale')
 if(el.childElementCount)return
 el.innerHTML=`<div class="letterwrap"><figure>${picture(27,'A group photo')}<figcaption>Our little gang ♡</figcaption></figure>
 <article class="paper"><h2>Dear Aditi,</h2>
 <p>It’s a little unfair that we used to get a lunch break together every day and now we get about one meeting a year. I’d like to file a complaint.</p>
 <p>I miss eating together and fighting over silly things. I still can’t believe we managed to turn a basketball game into a bee emergency. And my stomach would like a word about your aim.</p>
 <p>Thank you for sticking around after I left school. And for all the times you helped me study. You’ve always made things a little easier for me.</p>
 <p>Now you’re doing your MBBS, and I get to say that the friend who used to help me with my studies is going to be a doctor. I’m so proud of you.</p>
 <p>Happy birthday, Aditi. I’m really glad we ended up in the same section.</p><span class="hand">With love, Yash ♡</span></article></div><div class="future"><figure>${picture(22,'Aditi under the flowers')}</figure><div><span class="tape">For your MBBS days</span><h3>My turn to cheer for you.</h3><p>You helped me study for so long. Now I get to watch you work towards that white coat. And when you get there, I already have a question for you.</p><div class="hand">Future Dr. Aditi, what do you prescribe for a basketball to the stomach? 😂</div><button class="cta" id="unwrap">One last surprise</button></div></div>`
 $('#unwrap').onclick=async()=>{
 if(end.childElementCount){jump(end);return}
 end.innerHTML=`<canvas width="1440" height="1680" aria-label="A portrait of Aditi drawn with monochrome symbols"></canvas><div id="dedication"><span>Happy Birthday, Future Doctor</span><h2>Dr. Aditi Rathore</h2><div class="hand">Every little mark, for you.</div></div><button id="again">Reveal now</button>`
 jump(end)
 const canvas=end.querySelector('canvas'),g=canvas.getContext('2d'),photo=new Image(),again=$('#again')
 photo.src=file('media/face.webp');await photo.decode()
 const a=document.createElement('canvas');a.width=180;a.height=210
 const b=a.getContext('2d');b.fillStyle='white';b.fillRect(0,0,180,210);b.scale(.6,.6)
 b.clip(new Path2D('M15 301Q-2 272 38 219Q-4 163 45 98Q74 6 146 31Q226 23 264 135Q296 194 285 214Q318 265 262 315L187 314L127 280L98 285L76 321L65 311L80 291L55 300L35 289Z'))
 b.drawImage(photo,0,0,300,350)
 const pixels=b.getImageData(0,0,180,210).data,marks=[],chars=' .·:;=+*xX%#@'
 let luma=(x,y)=>{let i=4*(Math.max(0,Math.min(y,209))*180+Math.max(0,Math.min(x,179)));return (pixels[i]*.28+pixels[i+1]*.56+pixels[i+2]*.16)/255}
 for(let y=0;y<210;y++)for(let x=0;x<180;x++){
 let v=luma(x,y),local=(luma(x-2,y)+luma(x+2,y)+luma(x,y-2)+luma(x,y+2))/4
 let dark=Math.max(0,Math.min(1,(.94-v+.89*(local-v))*1.10))
 if(!dark)continue
 let chr=chars[Math.min(chars.length-1,Math.floor(dark*(chars.length-1)+Math.random()))]
 if(chr===' ')continue
 let edge=Math.hypot((x-83)/50,(y-102)/68)
 let t=.47*y/210+.18*(1-dark)+.18*Math.max(0,1.25-edge)+.095*Math.random()+.03*Math.sin(x/14+y/18)
 marks.push([x*8+Math.random()*2-1,y*8+Math.random()*2-1,chr,t])
 }
 marks.sort((a,b)=>a[3]-b[3]);g.fillStyle='#17202e';g.font='bold 13px monospace';g.textBaseline='top'
 let frame,idx=0,start=0,done=false
 function paint(now){if(!start)start=now;let p=done||reduced?1:Math.min(1,(now-start)/28000)
 let until=Math.round(marks.length*p)
 for(;idx<until;idx++){let [x,y,char]=marks[idx];g.fillText(char,x,y)}
 if(p<1)frame=requestAnimationFrame(paint)
 else{done=true;end.classList.add('finished');again.textContent='Replay portrait';fx(true)}}
 again.onclick=()=>{cancelAnimationFrame(frame);if(done){idx=start=0;g.clearRect(0,0,1440,1680);done=false;again.textContent='Reveal now';end.classList.remove('finished')}else done=true;frame=requestAnimationFrame(paint)}
 if(reduced)again.hidden=true
 frame=requestAnimationFrame(paint)
 }
}
