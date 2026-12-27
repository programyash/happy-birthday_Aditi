export async function init({$,photos,picture,file,load,reduced,fx}){
 const stage=$('#stage'),flat=$('#flat'),dialog=$('dialog'),viewer=$('#viewer'),N=photos.length,at=k=>(k%N+N)%N
 let i=0,j=0,scene
 const wings=[-1,1].map(()=>{let div=document.createElement('div');div.className='flank';div.setAttribute('aria-hidden','true');stage.append(div);return div})
 function show(n){let delta=Math.sign(n-i);i=n;
 if(!scene)wings.forEach((wing,k)=>{
 wing.innerHTML=picture(photos[at(n+(k?1:-1))],'')
 if(!reduced)wing.animate([{translate:(delta*20)+'%',opacity:.35},{translate:'0%',opacity:.8}],{duration:690})
 })
 flat.innerHTML=picture(photos[at(i)],'Enlarge memory '+(at(i)+1),true);let front=flat.firstChild;front.onload=()=>{if(front.isConnected)flat.style.setProperty('--ratio',front.naturalWidth/front.naturalHeight)};$('#position').textContent=(at(i)+1)+' / '+N;if(!scene&&delta)flat.animate([{transform:"translateX(8%) rotateY(30deg)",opacity:.35},{transform:"rotate(-3deg)",opacity:1}],{duration:reduced?0:630});scene?.move(i)}
 function view(n){j=at(n);viewer.innerHTML=picture(photos[j],'Memory '+(j+1),true);$('#count').textContent=(j+1)+' / '+N;if(!dialog.open)dialog.showModal()}
 $('#prev').onclick=()=>show(i-1);$('#next').onclick=()=>show(i+1)
 $('#before').onclick=()=>view(j-1);$('#after').onclick=()=>view(j+1);$('#close').onclick=()=>dialog.close()
 dialog.onclose=()=>viewer.replaceChildren()
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')view(j-1);if(e.key==='ArrowRight')view(j+1)}
 function swipe(el,fn,tap){let x,y
 el.onpointerdown=e=>{x=e.clientX;y=e.clientY;if(e.isTrusted)el.setPointerCapture(e.pointerId)}
 el.onpointercancel=()=>x=null
 el.onpointerup=e=>{if(x==null)return;let dx=e.clientX-x;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(e.clientY-y))fn(Math.sign(-dx));else if(Math.abs(dx)<10)tap?.(e);x=null}
 }
 swipe(stage,d=>show(i+d),e=>{let rect=stage.getBoundingClientRect(),portion=(e.clientX-rect.x)/rect.width;let n=scene?scene.hit(e):i+(portion<.24?-1:portion>.76?1:0);if(n===i)view(i);else if(n!=null)show(n)})
 swipe(viewer,d=>view(j+d))
 flat.onclick=e=>{if(!e.detail)view(i)}
 show(0)
 let picks=[[0,2,4],[11,7,8],[24,23,22],[27,26,28],[29,30,32],[13,10,6],[15,19,20]]
 let observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}))
 for(let list of picks){
 let spread=document.createElement('div');spread.className='collection'
 for(let id of list){let b=document.createElement('button');b.innerHTML=picture(id,'Enlarge memory '+(photos.indexOf(id)+1));b.onclick=()=>view(photos.indexOf(id));spread.append(b)}
 $('#prints').append(spread);observer.observe(spread)
 }
 if(reduced||navigator.connection?.saveData||navigator.deviceMemory<3)return
 let canvas=document.createElement('canvas'),context=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!context)return
 try{
 let T=await load('three')
 let renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true}),world=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.1,40)
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));cam.position.z=6
 let sun=new T.DirectionalLight(0xfff6ec,1.55);sun.position.set(-3,5,6);world.add(sun,new T.HemisphereLight(0xfffaff,0xbbd6ff,1.85))
 let sheets=new Map(),target=i,current=i,raf=0,live=true,active=true,loader=new T.TextureLoader()
 function discard(group){world.remove(group);group.children.forEach(m=>{m.geometry.dispose();m.material.map?.dispose();m.material.dispose()})}
 function add(n){
 let group=new T.Group(),board=new T.Mesh(new T.BoxGeometry(2.61,3.29,.055),new T.MeshStandardMaterial({color:0xfffaf0,roughness:.81}));group.add(board);world.add(group);sheets.set(n,group)
 loader.load(file('media/'+photos[at(n)]+'.webp'),map=>{
 if(!live||!sheets.has(n)||sheets.get(n)!==group){map.dispose();return}
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 let r=map.image.width/map.image.height,w=Math.min(2.39,2.89*r),h=w/r
 let photo=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));photo.position.set(0,.061,.031);group.add(photo);request()
 })
 }
 function request(){if(active&&live&&!raf)raf=requestAnimationFrame(draw)}
 function draw(){
 raf=0;current+=(target-current)*.105;if(Math.abs(target-current)<.001)current=target
 for(let [n,g] of sheets){let gap=n-current,angle=gap*.59
 g.position.set(Math.sin(angle)*4.82,-.15*Math.abs(gap),4.82*(Math.cos(angle)-1));g.rotation.set(.045,-angle*.78,Math.sin(n*18)*.055-.035);g.visible=Math.abs(gap)<2.48}
 renderer.render(world,cam);if(current!==target)request()
 }
 function move(n){target=n;if(Math.abs(current-n)>3)current=n-Math.sign(n-current)*2
 for(let [k,g] of sheets)if(Math.abs(k-n)>3){discard(g);sheets.delete(k)}
 for(let k=n-2;k<=n+2;k++)if(!sheets.has(k))add(k);request()}
 function resize(){let w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(5.6,4.85/cam.aspect);cam.updateProjectionMatrix();request()}
 let ro=new ResizeObserver(resize),io=new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)request()})
 function clear(){live=false;ro.disconnect();io.disconnect();cancelAnimationFrame(raf);sheets.forEach(discard);sheets.clear();renderer.dispose();canvas.remove();scene=null;flat.classList.remove('sr')}
 canvas.addEventListener('webglcontextlost',clear,{once:true});window.addEventListener('pagehide',e=>{if(!e.persisted&&live)clear()})
 scene={move,hit(e){let rect=stage.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera({x:(e.clientX-rect.left)/rect.width*2-1,y:1-(e.clientY-rect.top)/rect.height*2},cam);let hit=ray.intersectObjects([...sheets.values()].filter(g=>g.visible),true)[0];return [...sheets].find(([,g])=>g===hit?.object.parent)?.[0]}}
 stage.append(canvas);flat.classList.add('sr');resize();ro.observe(stage);io.observe(stage);move(i)
 }catch{canvas.remove();flat.classList.remove('sr');scene=null}
}
