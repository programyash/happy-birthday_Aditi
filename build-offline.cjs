const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8')
const types={mp4:'video/mp4',mp3:'audio/mpeg',webp:'image/webp',js:'text/javascript',woff:'font/woff',woff2:'font/woff2'}
function data(p){return 'data:'+types[p.split('.').pop()]+';base64,'+fs.readFileSync(p).toString('base64')}
const map={}
for(const dir of ['media','thumb'])for(const f of fs.readdirSync(dir))map[dir+'/'+f]=data(dir+'/'+f)
for(const p of ['film.mp4','song.mp3','poster.webp','class.webp'])map[p]=data(p)
for(const p of fs.readdirSync('.').filter(f=>f.endsWith('.js')&&f!=='main.js'))map['./'+p]=data(p)
let css=(read('style.css')+read('journey.css')).replace(/url\(([^)]+)\)/g,(_,p)=>'url('+data(p)+')')
let html=read('index.html').replace(/<link rel="stylesheet"[^>]+>/g,'').replace('</head>',()=>'<style>'+css+'</style></head>').replace(/src="(thumb\/[^"]+)"/g,(_,p)=>'src="'+data(p)+'"')
let main='window.embedded='+JSON.stringify(map)+';\n'+read('main.js')
new Function(main)
html=html.replace('<script src="main.js" defer></script>',()=>'<script>'+main+'</script>')
fs.writeFileSync('Aditi-Adventure.html',html)
console.log(html.length)
