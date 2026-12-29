const cities=[['Skopje','Europe/Skopje'],['San Francisco','America/Los_Angeles'],['Tokyo','Asia/Tokyo']]
function clocks(){
 const now=new Date()
 const list=cities.map(([name,timeZone])=>[name,now.toLocaleTimeString('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'})])
 $('#times').innerHTML=list.map(([n,t])=>'<span><b>'+n+'</b> '+t+'</span>').join('')
 $('#bigclock').textContent=list[document.body.classList.contains('tokyo')?2:1][1]
}
setInterval(clocks,10000)
const modal=win,article=page,sheets=archive.sheets.map(src=>{const img=new Image();img.src=src;return img})

const captions=['Window seat','A little early','Spring break','One last bowl','Easter at home','Found my street','Early train','Twenty!','Bowling night','Table for one','Walking Beijing','Back on skis']

function birthday(back){
 birthdayBack=back
 festival(`<small>Tokyo after dark　 ·　 August 29, 2027</small><h2>Chapter <i>20</i></h2><p>Apparently I’m twenty. This seems like an administrative error someone should look into.</p>
 <svg viewBox="0 0 360 220" aria-label="Birthday cake with twenty flickering candles"><defs><linearGradient id="cream"><stop stop-color="#cf8b76"/><stop offset=".4" stop-color="#fff2d2"/><stop offset="1" stop-color="#e4a68b"/></linearGradient></defs>
 <ellipse cx="180" cy="184" rx="157" ry="24" fill="#b99274"/><ellipse cx="180" cy="180" rx="157" ry="23" fill="#fce1c1"/><path d="M55 102V165A125 27 0 0 0 305 165V102Z" fill="url(#cream)"/><path d="M55 148Q180 201 305 148" fill="none" stroke="#b44837" stroke-width="5"/><ellipse cx="180" cy="102" rx="125" ry="29" fill="#fff2d7"/>
 ${Array.from({length:20},(_,i)=>{const a=(i%10)*Math.PI/9,x=77+(i%10)*21+(i>=10?12:0),y=i<10?90-9*Math.sin(a):111+10*Math.sin(a);return `<g transform="translate(${x} ${y})"><rect x="-2.6" y="-47" width="5.2" height="48" rx="2" fill="${i%2?'#ef9381':'#e9c083'}"/><path class="fire" style="animation-delay:-${i*.19}s" d="M0 -48Q-9 -51 1 -65Q9 -48 0 -48" fill="#ffdf8c"/></g>`}).join('')}</svg>
 <button class="pill" onclick="wish(this)">Blow out the candles　✧</button><button class="action" onclick="listen(this)">Use microphone</button><div id="status" role="status"></div>`,'party')
}
let stream,ctx,timeout
function stopMic(){clearTimeout(timeout);stream?.getTracks().forEach(t=>t.stop());stream=null;if(ctx)ctx.close();ctx=null}
modal.addEventListener("close",stopMic)
async function listen(b){
 b.disabled=true
 const status=$('#status')
 let audio
 try{
 // Unlock audio during the tap, before the browser's permission prompt.
 audio=ctx=new (window.AudioContext||window.webkitAudioContext)()
 audio.resume().catch(()=>{})
 const s=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,echoCancellation:false,autoGainControl:false}})
 if(!modal.open||!b.isConnected||ctx!==audio){s.getTracks().forEach(t=>t.stop());if(ctx===audio)stopMic();return}
 stream=s
 const meter=audio.createAnalyser(),source=audio.createMediaStreamSource(s)
 source.connect(meter)
 const arr=new Uint8Array(1024)
 let since=0
 status.textContent='Blow gently near the microphone · sound stays on this device'
 timeout=setTimeout(()=>{stopMic();if(b.isConnected){b.disabled=false;status.textContent='Try again or tap to blow out the candles.'}},10000)
 if(audio.state!=='running')audio.resume().catch(()=>{})
 function check(now){
 if(stream!==s)return
 meter.getByteTimeDomainData(arr)
 const power=arr.reduce((n,v)=>n+(v-128)**2,0)/arr.length
 if(power>36)since=since||now
 else since=0
 if(since&&now-since>=150)wish(b)
 else requestAnimationFrame(check)
 }
 requestAnimationFrame(check)
 }catch{
 if(ctx===audio)stopMic()
 if(b.isConnected){b.disabled=false;status.textContent='Microphone unavailable. Tap to make your wish.'}
 }
}
function wish(b){
 stopMic();article.querySelectorAll('button').forEach(t=>t.disabled=true);modal.classList.add('out')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let i=0;i<72;i++){
 const s=document.createElement('span');s.className='spark';s.style.cssText='--x:'+(Math.random()*800-400)+'px;--y:'+(Math.random()*640-360)+'px';article.append(s)
 }
 setTimeout(()=>{if(b.isConnected&&modal.open)festival(`<small>August 29　 /　 Tokyo</small><h2>20 things I’ve learned</h2><p id="lesson">${lessons[0]}</p><div style="max-width:540px;margin:30px auto">${lessons.map((_,i)=>`<button class="lesson ${i?'':'active'}" onclick="document.querySelector('.lesson.active').classList.remove('active');this.classList.add('active');document.querySelector('#lesson').textContent=lessons[${i}]">${i+1}</button>`).join('')}</div><button class="pill" onclick="readEntry('08-29',birthdayBack,true)">Read my birthday entry →</button>`,'party')},1500)
}
let drafts=['','',''],cover=0,customPhoto=null,sceneText=""
function make(){
 visit('create')
 festival(`<form class="copy"><small>Imagine your own　 /　 Offline collage</small><h2>My 2027</h2>${['Where do you want to wake up?','What do you want to accomplish?','What everyday moment do you want more of?'].map((q,i)=>`<label>${q}<input required maxlength="54" placeholder="${['Tokyo','Ship my first app','Coffee with friends'][i]}"></label>`).join('')}<label>Cover image<select id="coverChoice"><option value="-1">My own photo or AI image</option>${captions.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')}</select></label>
 <details id="customArt"><summary>Use a photo or describe your own scene</summary>
 <label>Upload a photo from your device<input type="file" accept="image/png,image/jpeg,image/webp"></label>
 <img hidden alt="Custom cover preview">
 <label>Picture your 2027<textarea maxlength="700" placeholder="Cycling through Munich just after my last exam, in warm afternoon light…"></textarea></label>
 <div id="artHint"></div><button type="button" id="paint"></button>
 <div role="status" id="artStatus"></div></details>
 <button class="action">Create my board ↗</button></form>`)
 const form=$('form'),fields=[...form.querySelectorAll('input[required]')],pick=$('#coverChoice'),panel=$('#customArt'),preview=panel.querySelector('img'),scene=panel.querySelector('textarea'),paint=$('#paint'),status=$('#artStatus')
 fields.forEach((n,i)=>n.value=drafts[i]);pick.value=cover
 scene.value=sceneText;scene.oninput=()=>sceneText=scene.value
 pick.onchange=()=>panel.open=pick.value==='-1'
 if(customPhoto)preview.src=customPhoto.src
 preview.hidden=!customPhoto;pick.onchange()
 const live=location.protocol==='https:'&&document.documentElement.dataset.imageApi==='enabled'
 $('#artHint').textContent=live?'Only the scene description goes to the image service.':'Offline mode. Copy your prompt into ChatGPT, then upload the picture here. Photos stay on this device.'
 paint.textContent=live?'Generate cover':'Copy image prompt'
 async function loadPhoto(blob){
 if(!['image/png','image/jpeg','image/webp'].includes(blob.type)||blob.size>15000000)throw Error()
 const img=new Image();img.src=URL.createObjectURL(blob)
 try{await img.decode()}catch(e){URL.revokeObjectURL(img.src);throw e}
 if(!form.isConnected){URL.revokeObjectURL(img.src);return}
 if(customPhoto)URL.revokeObjectURL(customPhoto.src)
 customPhoto=img;preview.src=img.src;preview.hidden=false;pick.value=-1;status.textContent='Cover ready.'
 }
 panel.querySelector('input').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 try{await loadPhoto(f)}catch{status.textContent='Choose a PNG, JPEG or WebP up to 15 MB.'}
 }
 paint.onclick=async()=>{
 if(!scene.value.trim()){scene.focus();status.textContent='Describe a scene first.';return}
 const prompt='Create a square editorial photograph with no text. '+scene.value.trim()
 if(!live){
 try{await navigator.clipboard.writeText(prompt);status.textContent='Prompt copied. Paste it into ChatGPT.'}
 catch{scene.select();status.textContent='Copy the selected description and paste it into ChatGPT.'}
 return
 }
 paint.disabled=true;status.textContent='Creating your cover…'
 try{
 const res=await fetch('/api/cover',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})})
 if(!res.ok)throw Error()
 await loadPhoto(await res.blob())
 }catch{status.textContent='Generation unavailable. Try uploading a photo.'}finally{paint.disabled=false}
 }
  form.onsubmit=async e=>{
 e.preventDefault()
 drafts=fields.map(n=>n.value.trim());cover=+pick.value
 if(cover===-1&&!customPhoto){panel.open=true;status.textContent='Upload an image or choose a preset first.';panel.scrollIntoView();return}
 if(drafts.some(t=>!t))return
 await Promise.all(sheets.map(s=>s.decode()))
 festival('<div class="copy"><canvas width="1080" height="1350"></canvas><button onclick="make()">Edit</button><button id="save">Save PNG ↓</button></div>')
 const c=$('canvas'),g=c.getContext('2d')
 g.fillStyle='#fffaeb';g.fillRect(0,0,1080,1350)
 function photo(i,x,y,w){const image=sheets[Math.floor(i/4)],a=image.width/2,b=image.height/2;g.drawImage(image,i%2*a+4,Math.floor(i%4/2)*b+4,a-8,b-8,x,y,w,w)}
 const other=[9,0,6,8].filter(n=>n!==cover)
 if(cover===-1){
 const {naturalWidth:w,naturalHeight:h}=customPhoto,d=Math.min(w,h)
 g.drawImage(customPhoto,(w-d)/2,(h-d)/2,d,d,54,54,640,640)
 }else photo(cover,54,54,640)
 photo(other[0],714,54,312);photo(other[1],714,382,312)
 g.fillStyle='#91382a';g.font='italic 152px Georgia';g.fillText('My 2027',52,866)
 drafts.forEach((t,i)=>{g.fillStyle='#7d412c';g.font='24px monospace';g.fillText(['PLACE','GOAL','MORE OF'][i],60,950+i*130);g.fillStyle='#2c211b';g.font='52px Georgia';g.fillText(t,60,1010+i*130,955)})
 $('#save').onclick=()=>{const a=document.createElement('a');a.href=c.toDataURL();a.download='My-2027.png';a.click()}
 }
}
let current,birthdayBack,short=false,savedShort=false
const highlights='01-06 02-26 03-08 04-07 05-02 06-07 07-14 08-29 09-13 10-03 11-26 12-31'.split(' ').map(byId)
function begin(quick,id){
 short=quick
 readEntry(id||entries[0][0])
}
win.addEventListener('close',()=>{short=false})
const progressKey='reader:'+heading
function remember(id){
 savedShort=short;current=id;$('#resume').hidden=false;$('#resume').textContent='Continue · '+date(id)+' ↗'
 try{localStorage.setItem(progressKey,id);localStorage.setItem(progressKey+"-mode",short?"quick":"full")}catch{}
}
try{const saved=localStorage.getItem(progressKey);if(byId(saved)){short=localStorage.getItem(progressKey+"-mode")==="quick";remember(saved);short=false}}catch{}
function home(){
 if(win.open)win.close()
 document.body.classList.add('cover')
 document.body.classList.remove('tokyo')
 window.scrollTo(0,0)
}
function festival(markup,theme='builder'){
 show(theme==='party'?'Tokyo  /  August 29':'Imagine your own')
 modal.className=theme
 article.innerHTML=markup
}
function frame(i){
 const item=document.createElement('span')
 item.className='frame';item.setAttribute('role','img');item.setAttribute('aria-label',captions[i])
 item.style.backgroundImage='url('+sheets[Math.floor(i/4)].src+')'
 item.style.backgroundPosition=(i%2?'99.5%':'0.5%')+' '+(i%4>=2?'99.5%':'0.5%')
 return item
}
const firstOf=m=>entries.find(e=>+e[0].slice(0,2)===m+1)[0]
// Resolve app links by chapter unless the entry has its own override.
const appMap=[1,1,2,4,0,6,3,5,2,6,5,7]
function addSpread(entry,back){
 const [id,city,title]=entry,n=Number(id.slice(0,2))-1
 const copy=el('div','');copy.className='writing'
 while(page.firstChild!==copy)copy.append(page.firstChild)
 const side=el('div','');side.className='keepsake'
 const print=el('div','',side);print.className='print'
 const pick=({'01-07':1,'01-14':1,'03-17':1,'03-29':9,'04-07':9,'04-17':1,'04-26':0,'05-13':9,'05-25':0,'05-31':0,'06-23':9,'07-06':5,'07-11':3,'07-14':9,'07-21':3,'07-31':5,'08-12':9,'08-24':5,'08-27':5,'09-05':5,'09-13':9,'09-22':5,'09-28':9,'10-10':6,'10-17':6,'10-31':5,'11-04':9,'11-13':5,'11-18':9,'12-27':11})[id]??n
 if(id==='02-04'||(archive.personal&&id==='09-05')){
 const im=el('img','',print);im.src=id==='02-04'?archive.first:archive.photos[0];im.alt=title
 }else print.append(frame(pick))
 el('em',city+'　·　'+date(id),print)
 const stamp=action(side,'',()=>passport(()=>readEntry(id,back,true)));stamp.className='seal';stamp.setAttribute('aria-label','Passport 2027');stamp.innerHTML='<svg aria-hidden="true" viewBox="0 0 80 80"><path d="M40 11v14M33 18h14M35 13l10 10M35 23l10-10" fill="none" stroke="currentColor" stroke-width="1.8"/><g text-anchor="middle" fill="currentColor" stroke="none" font-family="Georgia,serif" font-style="italic" font-size="15"><text x="40" y="44">Passport</text><text x="40" y="62">2027</text></g></svg>'
 const ticket=action(side,'',()=>{monthIndex=n;win.close();view(true)})
 ticket.className='stub';ticket.innerHTML='<small>YEAR RECAP　 /　 '+id.slice(0,2)+'</small><br>'+names[n]+' ↗'
 const app=({'02-04':5,'02-19':2,'03-17':0,'04-22':6,'07-14':2,'08-29':0,'12-23':6,'12-27':6})[id]??appMap[n]
 if(id!=='12-31'){
 const tool=action(side,'Try '+apps[app][0]+' ↗',()=>{
 openApp(app,false,n>=5)
 const returnBtn=action($('#bar'),'← Diary',()=>{returnBtn.remove();readEntry(id,back,true)})
 returnBtn.id='fromTool';$('#bar').insertBefore(returnBtn,$('#closeBtn'))
 })
 tool.className='try'
 }
}
win.addEventListener('close',()=>$('#fromTool')?.remove())
$('#home').onclick=home
$('#travel').onclick=passport
$('#desk').onclick=()=>{view(false);wallpaper(true);clocks()}
const quickLabel='12 highlights', fullLabel='Full diary · '+entries.length+' entries'
$('#start').textContent=archive.personal?'Start with the full diary →':'▶  Experience my 2027 · 60 sec'
$('#other').textContent=archive.personal?quickLabel:fullLabel
$('#start').onclick=()=>archive.personal?begin(false):tour()
$('#other').onclick=()=>begin(archive.personal)
$('#resume').onclick=()=>{if(guide.open)guide.close();if(win.open){win.addEventListener('close',()=>begin(savedShort,current),{once:true});win.close()}else begin(savedShort,current)}
$('#identity').textContent='Leona OS　 /　 '+heading+' edition'
const goals=['Faith & beginnings','The internship offer','Saying yes','SQL certified','Back home','Tokyo, finally','Building Nourish','Turning twenty','Business & CS','Going solo','Beijing','Back on skis']
$('.legend small').replaceWith(action($('.legend'),'12 highlights →',()=>begin(true)))
names.forEach((name,i)=>{
 const b=action($('#reel'),'',()=>begin(true,highlights[i][0]));b.append(frame(i));el('small',name.slice(0,3),b);el('span',goals[i],b).className='goalCaption'
})
$('#cardbody').append(frame(5))
el('small','JUNE 2　 /　 TOKYO',$('#cardbody'))
el('h2','First proper day.',$('#cardbody'))
el('p','We got mildly lost and started a list of places to take my friends in September.',$('#cardbody'))
action($('#cardbody'),'Read the postcard ↗',()=>readEntry('06-02'))
wallpaper(false)
$('#polaroid').append(frame(8));el('em','Birthday trio, Sept.',$('#polaroid'))
$('#polaroid').onclick=()=>readEntry('09-07')
clocks()
for(const handle of document.querySelectorAll('#grip,#postit,#polaroid')){
 const obj=handle.id==='grip'?handle.parentElement:handle
 let moved=false
 handle.onpointerdown=e=>{
 moved=false
 if(innerWidth<=900)return
 const r=obj.getBoundingClientRect(),ox=+obj.dataset.x||0,oy=+obj.dataset.y||0
 handle.setPointerCapture(e.pointerId)
 handle.onpointermove=v=>{
 const dx=Math.max(-r.left,Math.min(innerWidth-r.right,v.clientX-e.clientX)),dy=Math.max(-r.top,Math.min(innerHeight-r.bottom,v.clientY-e.clientY))
 if(Math.abs(dx)+Math.abs(dy)<5)return
 moved=true;obj.dataset.x=ox+dx;obj.dataset.y=oy+dy;obj.style.translate=(ox+dx)+'px '+(oy+dy)+'px'
 }
 handle.onlostpointercapture=()=>handle.onpointermove=null
 }
 handle.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();moved=false}},true)
}

// Each timestamp is a stop on a single 60-second timeline.
const stops=[
 [0,'01-06',0,'Eight days to go.', 'I’m flying back to San Francisco on Christmas Eve. Eight more days until I hear back from Recruit. Yes, I’m counting.'],
 [10,'02-26',1,'I got the internship!', 'Three months in Tokyo on the finance track. I’ve prayed for this so many times that now all I can think to say is thank you, God.'],
 [20,'07-14',9,'Nourish, over lunch.', 'I showed the interns how my app rearranges dinner around Pilates. Someone asked, “Wait, does it fix the grocery list too?” Guess what we’re doing tonight.'],
 [32,'08-29',7,'Chapter 20.', 'Apparently I’m twenty. This seems like an administrative error someone should look into.'],
 [45,'12-31',11,'Dear Leona,', 'We did it, girl. I called home to show everyone the snow and talked to my brother until it was too dark to see it.'],
 [55,null,0,'What does yours look like?', 'Pick a place, a goal and an everyday moment. Make a board you can take with you.']
]
function tour(start=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches){
 visit('tour');show('2027 in 60 seconds')
 win.className='tour'
 page.innerHTML='<div class="film"><div class="still"></div><div class="words" aria-live="polite"></div></div><div class="track"><div></div></div><div class="playback"><button>← Back</button><button></button><span></span><button>Next →</button></div>'
 const root=$('.film'),still=$('.still'),words=$('.words'),fill=$('.track div'),clock=$('.playback span')
 const [prev,toggle,next]=page.querySelectorAll('.playback button')
 let time=start,last=performance.now(),index=-1
 function render(){
 const i=stops.findLastIndex(row=>row[0]<=time)
 if(index!==i){
 for(const node of [still,words])for(const a of node.getAnimations())a.cancel()
 const previous=index
 root.querySelector('.binding')?.remove()
 const old=previous>=0&&previous<5?copySpread(root):null
 index=i
 const [,id,image,title,text]=stops[i]
 const back=()=>tour(stops[i][0],true)
 root.classList.toggle('winterEnd',!id)
 still.replaceChildren(frame(image));words.replaceChildren()
 el('small',id?date(id)+'  /  '+byId(id)[1]:'Your turn  /  2027',words)
 el('h2',title,words);el('p',text,words)
 if(id){
 if(id==='08-29')action(words,'Blow out the candles ✧',()=>{short=false;readEntry(id,back)})
 action(words,'Read full entry ↗',()=>{short=false;readEntry(id,back,true)}).className='readMore'
 }else{
 winterScene(root,words,()=>{short=false;readEntry('12-31',()=>tour(55,true))})
 action(words,'All 12 highlights ↗',()=>begin(true)).className='readMore'
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 turnLeaf(root,old,i===5?'close':!old?'open':i>previous?'next':'back')
 }
 prev.disabled=!i
 next.textContent=i===5?'Replay ↻':i===4?'Your turn →':'Next →'
 }
 fill.style.width=time/60*100+'%'
 clock.textContent='0:'+String(Math.floor(Math.min(59,time))).padStart(2,'0')+' / 1:00'
 if(time>=60)clock.textContent='1:00 / 1:00'
 toggle.textContent=time>=60?'Done':paused?'Play':'Pause'
 toggle.disabled=time>=60
 }
 prev.onclick=()=>{time=stops[index-1][0];render()}
 next.onclick=()=>{if(index===5){time=0;paused=false}else time=stops[index+1][0];render()}
 toggle.onclick=()=>{paused=!paused;render()}
 function tick(now){
 if(!win.open||!root.isConnected)return
 if(!paused&&!guide.open&&!document.hidden&&time<60){
 time=Math.min(60,time+Math.min(250,now-last)/1000);render()
 }
 last=now
 requestAnimationFrame(tick)
 }
 render();requestAnimationFrame(tick)
}

function winterScene(root,words,returnToLetter){
 root.style.setProperty('--snow','url('+archive.previews.winter+')')
 words.replaceChildren()
 el('small','Hokkaido  /  December 31, 2027',words)
 const title=el('h2','',words)
 const lines=['That was my 2027.','What does yours look like?']
 title.setAttribute('aria-label',lines.join(' '))
 let delay=root.classList.contains('film')?1500:200
 lines.forEach((line,i)=>{
 const row=el(i?'i':'span','',title)
 row.setAttribute('aria-hidden','true')
 for(const char of line){
 const glyph=el('span',char,row)
 glyph.className='ink'
 glyph.style.animationDelay=delay+'ms'
 delay+=39
 }
 delay+=i?100:280
 })
 words.style.setProperty('--after-ink',delay+'ms')
 action(words,'Create my board →',make).className='createBoard'
 action(words,'Read the letter',returnToLetter).className='readMore'
}
async function closeDiary(back){
 const oldPage=page.querySelector('.writing')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const fold=win.animate([{transform:'perspective(1600px) rotateY(0deg)'},{transform:'perspective(1600px) rotateY(-85deg) scale(.83)',opacity:0}],{duration:580,easing:'ease-in'})
 await fold.finished
 }
 if(!win.open||!oldPage.isConnected)return
 show('The last page')
 win.className='epilogue'
 const root=el('div','');root.className='winterEnd'
 const words=el('div','',root);words.className='words'
 winterScene(root,words,()=>readEntry('12-31',back))
}

// Clip a frozen spread into halves so the underside lands on the next photograph.
function copySpread(root){
 const copy=root.cloneNode(true)
 copy.removeAttribute('aria-live')
 copy.style.width=root.offsetWidth+'px'
 copy.style.height=root.offsetHeight+'px'
 return copy
}
function turnLeaf(root,old,mode){
 const opening=mode==='open',closing=mode==='close'
 if(closing&&!old)return
 const reverse=closing||mode==='back'
 const fresh=closing?null:copySpread(root)
 const layer=document.createElement('div')
 layer.className='binding '+mode
 layer.inert=true;layer.setAttribute('aria-hidden','true')
 const half=(parent,spread,side,face)=>{
 const part=el('div','',parent)
 part.className='leafPart '+side+' '+face
 if(spread)part.append(spread)
 else{
 part.classList.add('diaryCover')
 el('small','LEONA OS',part);el('strong','2027',part);el('i','Letters to myself',part)
 }
 return part
 }
 const from=reverse?'left':'right',to=reverse?'right':'left'
 if(!opening)half(layer,old.cloneNode(true),to,'base')
 if(!closing)half(layer,fresh.cloneNode(true),from,'base')
 const leaf=el('div','',layer);leaf.className='leaf '+from
 half(leaf,old,from,'front')
 half(leaf,fresh,to,'verso')
 root.append(layer)
 const duration=opening?1450:closing?1400:885
 const angle=reverse?180:-180
 leaf.animate([{transform:'rotateY(0deg)',offset:0},{transform:'rotateY(0deg)',offset:opening?.28:0.01},{transform:'rotateY('+angle+'deg)',offset:closing?.64:1}],{duration,easing:'ease-in-out',fill:'forwards'})
 if(opening||closing){
 const closed={transform:'translateX(-25%) scale(.86)'},open={transform:'none'}
 layer.animate(opening?[closed,{...closed,offset:.28},open]:[open,{...closed,offset:.64},{...closed,offset:.78,opacity:1},{transform:'translateX(-25%) scale(.7)',opacity:0}],{duration,fill:'both',easing:'ease-in-out'})
 }
 const reveal=closing?1550:opening?duration:0
 if(reveal)for(const node of root.querySelectorAll(':scope > .still,:scope > .words')){
 node.animate([{opacity:0},{opacity:0,offset:closing?.85:.98},{opacity:1}],{duration:reveal})
 }
 setTimeout(()=>layer.remove(),duration)
}
