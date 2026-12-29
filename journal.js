const entries=archive.entries, names='January February March April May June July August September October November December'.split(' ')
const byId=id=>entries.find(e=>e[0]===id)
const date=id=>names[+id.slice(0,2)-1]+' '+Number(id.slice(3))
const heading=archive.personal?'Personal':'Showcase'
$('#edition').textContent=heading+'  /  An imagined 2027'
document.title='Leona OS · '+heading
$('#city').parentElement.append(document.createElement('br'))
const edition=document.createElement('span')
edition.textContent=heading.toUpperCase()+'  ·  AN IMAGINED YEAR'
$('#city').parentElement.append(edition)
let reviewing=false,monthIndex=0,homeTokyo=false
function wallpaper(tokyo){
 document.body.classList.toggle('tokyo',tokyo)
 if(!reviewing)homeTokyo=tokyo;clocks()
 $('#postit').textContent=tokyo?'September in Tokyo: take my friends for ramen ♡':'One last ramen run before we leave SF ♡'
 $('#postit').onclick=()=>readEntry(tokyo?'09-07':'04-22')
 $('#city').textContent=(tokyo?'TOKYO':'SAN FRANCISCO')+' ⇄'
}
$('#city').onclick=()=>wallpaper(!homeTokyo)
function el(tag,text,parent=page){
 const node=document.createElement(tag);node.textContent=text;parent.append(node);return node
}
function action(parent,label,fn){
 const b=el('button',label,parent);b.onclick=fn;return b
}
function drawMonth(n){
 monthIndex=n
 const list=entries.filter(e=>Number(e[0].slice(0,2))===n+1)
 wallpaper(n>=5)
 $('#place').textContent=[...new Set(list.map(e=>e[1]))].join(' · ').toUpperCase()+' / 2027'
 $('#month').textContent=names[n]
 $('#scene').textContent=list[0][3].split('¶')[0]
 $('#dates').replaceChildren()
 for(const [id,,name] of list)action($('#dates'),id.slice(3)+'  ·  '+name,()=>readEntry(id))
 const app=[2,1,0,4,6,6,3,5,2,6,5,7][n]
 $('#related').textContent=(app===7?'Read my letter':'Open '+apps[app][0])+' ↗'
 $('#related').onclick=()=>openApp(app)
 $('#position').textContent=String(n+1).padStart(2,'0')+' / 12'
 $('#prev').disabled=!n
 $('#next').textContent=n===11?'Resolutions →':'Next →'
 Array.from($('#months').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
}
names.forEach((name,i)=>action($('#months'),name.slice(0,3),()=>drawMonth(i)).setAttribute('aria-label',name))
function view(recap){
 visit(recap?'index':'desktop')
 document.body.classList.remove('cover');reviewing=recap
 $('main').hidden=$('nav').hidden=recap
 $('#story').hidden=$('#timeline').hidden=!recap
 $('#goals').setAttribute('aria-pressed',!recap)
 $('#recap').setAttribute('aria-pressed',recap)
 if(recap)drawMonth(monthIndex)
 else wallpaper(homeTokyo)
}
$('#prev').onclick=()=>drawMonth(monthIndex-1)
$('#next').onclick=()=>monthIndex===11?view(false):drawMonth(monthIndex+1)
$('#goals').onclick=()=>view(false)
$('#recap').onclick=()=>view(true)
function passport(returnTo){
 visit('passport')
 if(typeof returnTo!=="function")returnTo=null
 show('Passport   /   2027')
 if(returnTo)button('← Return to diary',returnTo)
 el('small','TRAVEL DIARY   ·   SELECT A STAMP')
 el('h2','Places I’ll remember')
 const grid=el('div','');grid.className='stamps'
 for(const city of new Set(entries.map(e=>e[1]))){
 const visits=entries.filter(e=>e[1]===city)
 const b=action(grid,city,()=>{
 show('Passport   /   '+city)
 button('← All stamps',()=>passport(returnTo))
 if(returnTo)button('← Return to diary',returnTo)
 el('h2',city)
 for(const [id,,title] of visits)button(date(id)+'   ·   '+title,()=>readEntry(id,()=>b.click())).className='row'
 })
 el('small',date(visits[0][0]).toUpperCase()+'  ·  27',b)
 }
}
$('#passport').onclick=passport
function notebook(key,label,hint,draft=''){
 const box=el('textarea','');box.rows=5;box.placeholder=hint;box.setAttribute('aria-label',label)
 const status=el('small','Only in this browser · '+heading)
 const k='leona:'+heading+':'+key
 try{box.value=localStorage.getItem(k)??draft}catch{box.value=draft;status.textContent='Saving unavailable'}
 box.oninput=()=>{try{localStorage.setItem(k,box.value);status.textContent='Saved on this device'}catch{status.textContent='Could not save. Copy your writing before closing.'}}
}
function notes(){
 visit('notes');show('Notes')
 el('h2','In my Notes app')
 const drafts=[
 ['Things that annoy me','06-23','Why does changing dinner mean rewriting my entire grocery list?\nWhy do all the recipes I save assume I own a food processor?\nAsk the interns what they’d change about cooking in a dorm.'],
 ['Tokyo bucket list','09-07','Find the best ramen before September. Take both of them there and let them judge.\nTry a reformer studio near the dorms.\nGo back to the café with the window seat, just me.'],
 ['Things I want to learn','04-07','Write a SQL query without opening another tab.\nExplain a bug before asking Codex to fix it.\nOrder breakfast in Japanese and understand the follow-up question.'],
 ['Things I’ve prayed for','03-17','For the courage to go on my own. For more time at home with my family. For the patience to trust God while I wait.\nRemember to say thank you on ordinary Tuesdays, too.'],
 ['Things I thought I couldn’t do','11-13','Walk into a hackathon alone and find a team.\nPresent an idea I built myself.\nGo to Pilates even when my roommate can’t make it.'],
 ['Nourish · next experiment','07-21','Move Pilates from Tuesday to Thursday. Lock the dinner I love. Swap the other meal.\nCheck that lunch leftovers stay put and the grocery list only counts the lemon once.']
 ]
 for(const [title,id,draft] of drafts){
 button(title,()=>{show('Notes');button('← All notes',notes);el('h2',title)
 notebook(title.startsWith('Nourish')?'Somewhere · next experiment':title,title,'Start writing…',draft)
 $('textarea').rows=9
 button(date(id)+' · '+byId(id)[2]+' ↗',()=>readEntry(id,notes)).className='echo'
 }).className='row'
 }
}
$('#notes').onclick=notes
function photo(src,caption){
 const wrap=el('details','');el('summary','▧  '+caption,wrap)
 const img=el('img','',wrap);img.alt=caption;img.src=src
}
function readEntry(id,back,opened=false){
 $("#fromTool")?.remove()
 visit(({'12-31':'app7','08-29':'birthday','07-14':'nourish'})[id] || (short?'highlights':'diary'))
 current=id;remember(id)
 const entry=byId(id),[,city,title,body,link]=entry
 show('Diary   /   '+date(id))
 if(id==='08-29'&&!opened)return birthday(back)
 win.className='book'
 const month=Number(id.slice(0,2))-1
 const route=short?highlights:entries
 const pos=short?month:entries.indexOf(entry)
 $('#title').textContent=date(id)+'　 /　 '+(short?'Highlight ':'Entry ')+(pos+1)+' of '+route.length
 win.style.setProperty('--read',((pos+1)/route.length*100)+'%')
 if(back)button('← Back',back)
 el('small',city.toUpperCase()+'   /   IMAGINED 2027').className='dateline'
 el('h2',title)
 for(const paragraph of body.split('¶'))el('p',paragraph)
 if(id==='08-29'){
 const d=el('details','');el('summary','20 things I’ve learned by 20',d)
 const ol=el('ol','',d)
 lessons.forEach(t=>el('li',t,ol))
 }
 if(id==='02-04')photo(archive.first,'Before Leona OS · my original collage')
 if(id==='09-05')archive.photos.forEach((src,i)=>photo(src,['Our first week · the room','The desk by the window','Kitchen & laundry','The downstairs lounge'][i]))
 if(link)button('↶  '+date(link)+'  ·  '+byId(link)[2],()=>readEntry(link,()=>readEntry(id,back,true))).className='echo'
 const d=el('details','');el('summary','What actually happened?',d)
 d.ontoggle=()=>{if(d.open&&!d.querySelector('textarea')){const holder=el('div','',d);notebook(id,'My memory','Add a real memory…');holder.append(page.querySelector('textarea'),page.lastElementChild)}}
 addSpread(entry,back)
 const next=route[pos+1]
 const foot=el('div','');foot.className='turns'
 action(foot,pos?'← Previous':'← Home',()=>pos?readEntry(route[pos-1][0]):home())
 action(foot,short?'Full diary':'Highlights',()=>{short=!short;readEntry(id,back,true)}).className='swap'
 action(foot,next?'Next · '+(short?names[month+1]:date(next[0]))+' →':'Close diary →',()=>next?readEntry(next[0]):closeDiary(back)).className='forward'
}
win.addEventListener('close',()=>win.classList.remove('night'))
const lessons=['Pray when things are going well, too.','Send the application.','A call home is worth checking the time difference.','Cook enough for tomorrow.','Ask what the code does.','A first draft can be ugly.','Take the train with your roommate.','Leave room for a Wednesday plan.','You can go to Pilates alone.','Check the grocery list for six lemons.','Ask the intern at lunch.','Watch someone use what you built.','Take a picture of the station exit.','Being a beginner is allowed.','You can miss home and still love where you are.','A shared birthday still deserves three wishes.','Go to the café you saved.','Changing cities doesn’t erase you.','Let good memories be good memories.','Keep that delusional hope.']
