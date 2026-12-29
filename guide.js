// A separate dialog lets readers dismiss the guide without losing their page.
const guide=$('#guide'),visitKey='visited:'+heading
const destinations=[
 ['Start here',[
 ['tour','2027 in 60 seconds',()=>tour()],
 ['behind','Behind the project',behind]]],
 ['Try it yourself',[
 ['birthday','Turn twenty',()=>begin(true,'08-29')],
 ['desktop','Desktop',()=>$('#desk').click()],
 ['passport','Passport',()=>passport()],
 ['create','Make a board',make]]],
 ['The year',[
 ['scrapbook','One-page board',openScrapbook],
 ['highlights','12 highlights',()=>begin(true)],
 ['nourish','Nourish · July 14',()=>begin(true,'07-14')],
 ['diary','Full diary · '+entries.length,()=>begin(false)],
 ['index','Month by month',()=>view(true)],
 ['app7','Final letter',()=>begin(false,'12-31')]]],
 ['Apps & tools',[
 ['notes','Notes',notes],
 ['steps','Goal checklist',()=>$('#progress').click()],
 ...apps.slice(0,7).map(([label],i)=>['app'+i,label,()=>openApp(i)])]]
]
const all=destinations.flatMap(group=>group[1])
let visited=new Set()
try{visited=new Set(JSON.parse(localStorage.getItem(visitKey)||'[]'))}catch{}
function refreshCount(){
 const count=all.filter(([key])=>visited.has(key)).length
 for(const b of document.querySelectorAll('.guideKey')){
 b.textContent='Explore all　'+count+'/'+all.length
 b.title=count+' of '+all.length+' features visited'
 }
}
function visit(key){
 visited.add(key);refreshCount()
 try{localStorage.setItem(visitKey,JSON.stringify([...visited]))}catch{}
}
function guideOpen(){
 const resume=$('#resume')
 guide.replaceChildren()
 const top=el('div','',guide);top.className='guideTop'
 el('h2','Explore Leona OS',top).id='guideTitle'
 action(top,'×',()=>guide.close()).setAttribute('aria-label','Close guide')
 el('div',visited.size+' of '+all.length+' visited',guide).className='guideIntro'
 guide.append(resume)
 for(const [name,items] of destinations){
 el('small',name,guide)
 const grid=el('div','',guide);grid.className='guideGrid';grid.dataset.section=items[0][0]
 for(const [key,label,go] of items){
 const b=action(grid,label,()=>{
 guide.close()
 const jump=()=>{short=false;go()}
 if(win.open){win.addEventListener('close',jump,{once:true});win.close()}else jump()
 })
 b.dataset.place=key
 b.setAttribute('aria-label',label+(visited.has(key)?', visited':', unvisited'))
 const preview={birthday:['birthday-preview','Blow out the candles'],desktop:['desktop','Open my apps'],passport:['passport','Travel by stamp'],create:['board','Design & save a PNG']}[key]
 if(preview){
 const img=el('img','',b);img.alt='';img.src=archive.previews[preview[0]]
 b.prepend(img);el('em',preview[1],b)
 }
 el('span',visited.has(key)?'✓':'↗',b)
 if(visited.has(key))b.className='seen'
 }
 }
 action(guide,'Reset visited marks',()=>{visited.clear();try{localStorage.removeItem(visitKey)}catch{}refreshCount();guideOpen()}).className='resetMarks'
 guide.showModal()
 guide.scrollTop=0
}
for(const b of document.querySelectorAll('.guideKey'))b.onclick=guideOpen
refreshCount()

function behind(){
 visit('behind')
 show('Behind the project')
 win.className='making'
 const stages=[
 [archive.first,'The first draft','I asked ChatGPT for a vision board and got this. I hated it. Which was inconvenient, because “build my AI skills” was right there on the board. So I asked it to slow down and walk me through building a website.'],
 [archive.previews.desktop,'My future laptop','What would I find if I opened my laptop in December 2027? An internship offer in Mail, dinner plans in Notes, maybe even a SQL query I could actually explain. I called it Leona OS.'],
 [archive.previews['journal-preview'],'A year in letters','I knew I wanted an internship. What I really wanted to picture was getting the email and trying to work out whether it was too late to call home. I started writing those moments down, one date at a time.'],
 [archive.previews['showcase-preview'],'A minute to look around','Then I realized I was asking a stranger to read 51 diary entries. So I chose five moments for a one-minute tour and gave each month a caption. Now you can see the whole year before you open a single letter.']
 ]
 page.innerHTML='<small>PROCESS　 /　 LEONA OS</small><h2>It started with a PNG.</h2><div class="proofs"></div><div class="processTabs"></div><div class="storyText" aria-live="polite"></div><details><summary>What I built with ChatGPT and Codex</summary><p>I used HTML for the pages, CSS for the scrapbook layout and JavaScript to connect the diary, passport and apps. Each entry has a date that works like an address. A stamp and a photograph can both open the same letter.</p><p>I practiced SQL by turning my goals into a small database that runs in the browser. I also used Canvas to turn three answers and a photo into a downloadable board. Both features work offline.</p></details>'
 const proofs=$('.proofs'),tabs=$('.processTabs'),story=$('.storyText')
 function select(i){
 const [src,title,text]=stages[i]
 proofs.replaceChildren();story.replaceChildren()
 for(const j of (i===0||i===3?[0,3]:[i])){
 const fig=el('figure','',proofs),img=el('img','',fig)
 img.src=stages[j][0];img.alt=stages[j][1]
 el('figcaption',['01 · Original board','02 · Desktop','03 · Diary','04 · Showcase'][j],fig)
 }
 for(const [j,b] of [...tabs.children].entries())b.setAttribute('aria-pressed',j===i)
 el('h3',title,story);el('p',text,story)
 action(story,i===3?'Play the tour →':'Next · '+stages[i+1][1]+' →',()=>i===3?tour():select(i+1))
 }
 ;['Collage','Desktop','Letters','Today'].forEach((t,i)=>action(tabs,t,()=>select(i)))
 select(0)
}
const processLink=document.createElement('button')
processLink.id='processLink';processLink.textContent='Behind the project ↗';processLink.onclick=behind
$('#identity').after(processLink)

function openScrapbook(){
 visit('scrapbook')
 show('My 2027 scrapbook')
 win.className='scrapbook'
 const image=el('img','')
 image.src=archive.scrapbook
 image.alt='An open scrapbook with twelve monthly photos, from the flight to San Francisco through Easter at home, a Tokyo internship, turning twenty and skiing in Hokkaido.'
 const save=el('a','Download PNG ↓')
 save.href=image.src
 save.download='Leona-OS-2027.png'
 el('small','2700 × 1770  ·  3.9 MB')
}
const boardLink=action($('.legend'),'One-page board ↓',openScrapbook)
boardLink.className='boardLink'
boardLink.setAttribute('aria-haspopup','dialog')
$('.legend small').remove()
