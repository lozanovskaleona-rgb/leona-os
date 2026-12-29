// Each record supplies a dock icon, a future memory and its first steps.
const apps=[
['Prayer','M12 2v20M5 9h14','God first','Before I checked my inbox, I prayed. Even on the mornings when all I had was a minute.',['Put a reminder by my bed','Pray before opening my phone each morning']],
['Mail','M2 5h20v14H2zM2 6l10 8L22 6','A summer offer','I reread the first line three times before I called home. I had a summer internship.',['Prepare a finance interview demo','Practice an interview with a friend']],
['Planner','M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 15l3 3 5-5','Room in my week','I handed in my assignment early. On Friday I had time for a Handshake AI project, and my mat was already by the door.',['Map school deadlines every Sunday','Schedule two reformer Pilates classes each week','Reserve Friday for AI skills']],
['Wallet','M21 8H3V5l15-3v6M3 8v13h18V8M21 12h-7v5h7','Dinner at home','I made enough for lunch tomorrow. Takeout became a way to celebrate, and my monthly spending went down.',['Plan three dinners before shopping','Limit takeout to once every week or two','Save takeout for special occasions']],
['SQL Lab','M3 4h18v16H3zM6 9l4 3-4 3m7 0h5','My SQL certificate','The best part was answering a question with a query I wrote myself.',['Run my first SELECT','Practice joins and grouping','Complete a SQL certification']],
['AI Studio','M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q10 12 10 3M19 2v6m-3-3h6','My first public demo','Someone opened Leona OS and asked how it worked. I could explain every choice, including where I pushed back on AI.',['Choose a real problem for a Handshake AI project','Compare two prompts on the same examples','Document the failures and publish a demo']],
['Explore','M12 22C-13 -4 37 -4 12 22M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0','Past my usual stop','I asked someone at Minerva I barely knew to join me. By the time the fog rolled in, we were planning our next walk.',['Invite a new classmate to coffee in North Beach','Walk Lands End with someone from Minerva','Explore the Mission murals']],
['Letter','M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4','Dear Leona,','',[]]
]
const $=s=>document.querySelector(s), win=$('dialog'), page=$('article')
let done={}
try{done=JSON.parse(localStorage[archive.personal?'leona27':'showcase27']||'{}')}catch{}
if(done['Schedule two Pilates or yoga sessions each week']){done[apps[2][4][1]]??=true;delete done['Schedule two Pilates or yoga sessions each week']}
const sfSteps=apps[6][4]
const tokyoSteps=['Find a favorite secondhand shop in Shimokitazawa','Invite a Minerva friend for a picnic in Ueno Park','Send a postcard home from Asakusa']
apps[6][4]=[...sfSteps,...tokyoSteps]
const steps=apps.flatMap(a=>a[4])
function count(){$('#progress').textContent=steps.filter(s=>done[s]).length+' / '+steps.length+' steps'}
count()
function checklist(list){
 for(const step of list){
  const row=document.createElement('label'), box=document.createElement('input')
  box.type='checkbox'; box.checked=!!done[step]
  box.onchange=()=>{done[step]=box.checked;count();try{localStorage[archive.personal?'leona27':'showcase27']=JSON.stringify(done)}catch{$('#progress').textContent='Session only'}}
  row.append(box,step);page.append(row)
 }
}
function show(name){win.className='';win.onclose=null;page.className='';
 $('#title').textContent=name;page.replaceChildren();win.style.translate='';win.showModal();win.scrollTop=0
}
function button(name,fn){
 const b=document.createElement('button');b.textContent=name;b.onclick=fn;page.append(b);return b
}
function openApp(i,plan=false,tokyo=document.body.classList.contains("tokyo")){
 if(i===7)return readEntry("12-31")
 visit('app'+i)
 const [name,,heading,memory,list]=apps[i]
 show(name)
 if(list.length){
 button('Looking back',()=>openApp(i,false,tokyo)).classList.toggle('active',!plan)
 button('My plan',()=>openApp(i,true,tokyo)).classList.toggle('active',plan)
 }else page.innerHTML='<small>AN IMAGINED LETTER　 /　 31 DEC 2027</small>'
 if(i===6){
  if(!reviewing)wallpaper(tokyo)
  const cities=document.createElement('div')
  cities.className='cities'
  ;['San Francisco','Tokyo'].forEach((city,index)=>{
   const tab=button(city,()=>openApp(i,plan,!!index))
   tab.setAttribute('aria-pressed',String(tokyo===!!index))
   cities.append(tab)
  })
  page.append(cities)
  if(tokyo){
   page.insertAdjacentHTML('beforeend','<h2>Tokyo · July–December</h2>')
   if(plan){checklist(tokyoSteps);return}
   page.insertAdjacentHTML('beforeend','<p>On my first Saturday in Tokyo, I took a photo of the station exit so I could find my way back. By December, I was texting friends, “Meet me at our usual spot.”</p>')
   choices(['Shimokitazawa','Ueno','Asakusa'],['Try on vintage jackets with a friend and take a photo of the funniest one.','Pick up snacks for a picnic in Ueno Park. Ask everyone to bring a favorite from home.','Walk by the Sumida River and write a postcard home about my first week in Tokyo.'])
   return
  }
 }
 page.insertAdjacentHTML('beforeend','<h2>'+heading+'</h2>')
 if(plan){checklist(i===6?sfSteps:list);return}
 page.insertAdjacentHTML('beforeend','<p>'+memory.replaceAll('\n','<br>')+'</p>')
 if(i===7)button('Begin with prayer →',()=>openApp(0))
 if(i===0)button('A morning prayer',()=>{$('article p').textContent='God, thank you for this morning. Help me notice who needs a friend today, and give me the courage to say hello. Amen.'})
 if(i===1)button('February 26 · Open my Recruit entry',()=>readEntry('02-26'))
 if(i===2)choices(['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],['Review deadlines and shop for dinners','Outline the next assignment','Reformer Pilates after class','SQL practice and meal prep','Reformer Pilates and submit coursework','Handshake AI project time','A walk with a new friend'])
 if(i===3)wallet()
 if(i===4)lab()
 if(i===5)choices(['First prompt','Revision','How to test'],['Help me organize my week.','Using my deadlines, schedule two workouts and one AI block. Leave Sunday evening free. Flag conflicts before moving anything.','Give both prompts the same busy week. Count missed deadlines, overlapping blocks and protected evenings.'])
 if(i===6)choices(['North Beach','Lands End','Mission'],['Ask after class, “Want to grab coffee and browse City Lights?”','Walk from the Sutro Baths overlook toward the bridge. Ask a classmate about home.','Visit Balmy Alley. Each pick a mural and tell the other why.'])
}
function choices(labels,notes){
 const out=document.createElement('output')
 labels.forEach((n,i)=>button(n,()=>out.textContent=notes[i]));page.append(out);out.textContent=notes[0]
}
function wallet(){
 page.insertAdjacentHTML('beforeend','<small>EDIT THESE EXAMPLE COSTS</small>'+['Takeout ($)','Home meal ($)','Meals replaced per month'].map((n,i)=>'<label><input type=number min=0 value='+[22,7,8][i]+'>'+n+'</label>').join('')+'<output></output>')
 const fields=[...page.querySelectorAll('input')]
 function update(){const [a,b,c]=fields.map(x=>Math.max(0,x.valueAsNumber||0));$('output').textContent='Estimated monthly savings · $'+((a-b)*c).toFixed(2)}
 fields.forEach(f=>f.oninput=update);update()
}
// Give every run a fresh SQLite database in a disposable worker.
let sqlReady
function loadSQL(){
 if(typeof initSqlJs==='function')return Promise.resolve()
 return sqlReady??=new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src='sql.js';script.onload=()=>resolve()
 script.onerror=()=>{sqlReady=null;reject()}
 document.head.append(script)
 })
}
function lab(){
 page.insertAdjacentHTML('beforeend','<small>GOALS (APP, STEP) · PRACTICE DATABASE</small><textarea aria-label="SQL query" rows=4>SELECT app, COUNT(*) AS steps\nFROM goals GROUP BY app\nORDER BY steps DESC;</textarea>')
 const out=document.createElement('pre')
 let latest=0
 const run=async()=>{
 const ticket=++latest
 out.textContent='Loading SQL Lab…'
 try{await loadSQL()}catch{out.textContent='SQL Lab could not load. Select Run SQL to retry.';return}
 if(!out.isConnected||ticket!==latest)return
 const source=initSqlJs.toString()
 const code='let initSqlJsPromise;const initSqlJs = '+source+';onmessage=async ({data})=>{try{const SQL=await initSqlJs(),db=new SQL.Database();db.run("CREATE TABLE goals(app, step); CREATE TABLE apps(id INTEGER PRIMARY KEY, name TEXT)");for(const name of new Set(data.rows.map(r=>r[0])))db.run("INSERT INTO apps(name) VALUES (?)",[name]);for(const row of data.rows)db.run("INSERT INTO goals VALUES (?,?)",row);postMessage(db.exec(data.sql))}catch(e){postMessage(e.message)}}'
 const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'})),w=new Worker(url)
 function finish(msg){clearTimeout(timer);w.terminate();URL.revokeObjectURL(url);if(ticket===latest)out.textContent=msg}
 const timer=setTimeout(()=>finish('Timed out. Try a smaller query.'),4000)
 w.onerror=e=>finish(e.message)
 w.onmessage=({data})=>finish(typeof data==='string'?data:data.map(r=>[r.columns,...r.values].map(row=>row.join('  |  ')).join('\n')).join('\n')||'No rows')
 w.postMessage({sql:$('textarea').value,rows:apps.flatMap(a=>a[4].map(s=>[a[0],s]))})
 }
 const examples=[
 ['SELECT','Choose the columns you want to read. This lists the steps in Planner.',"SELECT step FROM goals WHERE app = 'Planner';"],
 ['JOIN','Match rows from two tables using a shared value. Here each goal gets its app number.',"SELECT apps.id, goals.app, goals.step FROM goals JOIN apps ON apps.name = goals.app;"],
 ['GROUP BY','Put rows with the same app together, then count the steps in each group.',$('textarea').value]]
 const help=el('p',examples[2][1]);help.style.fontSize='16px'
 for(const [label,hint,query] of examples)button(label,()=>{help.textContent=hint;$('textarea').value=query;run()})
 button('Run SQL ▷',run);page.append(out);run()
}
apps.forEach(([name,path],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#202a40" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'+name
 b.onclick=()=>openApp(i);$('nav').append(b)
})
$('#letter').onclick=()=>openApp(7)
$('#progress').onclick=()=>{visit('steps');show('My first steps · saved in this browser');checklist(steps)}
$('#closeBtn').onclick=()=>win.close()
const intro=$('#intro')
intro.onclick=intro.onanimationend=()=>intro.hidden=true
if(matchMedia('(prefers-reduced-motion: reduce)').matches)intro.hidden=true
$('#replay').onclick=()=>{home();intro.hidden=false}
$('#bar').onpointerdown=e=>{
 if(e.target.closest('button'))return
 const r=win.getBoundingClientRect(),bar=$('#bar')
 bar.setPointerCapture(e.pointerId)
 bar.onpointermove=m=>{
 const x=Math.max(0,Math.min(innerWidth-r.width,r.left+m.clientX-e.clientX))
 const y=Math.max(0,Math.min(innerHeight-r.height,r.top+m.clientY-e.clientY))
 win.style.translate=(x-(innerWidth-r.width)/2)+'px '+(y-(innerHeight-r.height)/2)+'px'
 }
 bar.onlostpointercapture=()=>bar.onpointermove=null
}

