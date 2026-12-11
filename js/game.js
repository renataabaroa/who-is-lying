const IMG={
  olivia:'assets/olivia.png', daniel:'assets/daniel.png', margaret:'assets/margaret.png',
  ethan:'assets/ethan.png', victor:'assets/victor.png', sofia:'assets/sofia.png', study:'assets/study.jpg'
};

const IDS=['olivia','daniel','margaret','ethan','victor','sofia'];
const S={
 olivia:{name:'Olivia Reed',role:'The wife',open:`Alexander and I had disagreements. That does not mean I wanted him dead.`,nodes:[
  {id:'o1',q:`Why were you upstairs?`,a:`Packing. I had finally decided to leave.`},
  {id:'o2',q:`Can anyone confirm that?`,a:`Sofia. She asked me not to mention our meeting.`,req:{node:'o1'},time:`11:35–11:43 · Olivia and Sofia together upstairs (Olivia's account).`},
  {id:'o3',q:`Why protect a secret now?`,a:`Because even tonight, I was afraid of what he could take from me.`,req:{node:'o2'}}]},
 daniel:{name:'Daniel Cross',role:'The business partner',open:`I left before eleven-thirty. Ask the gate.`,nodes:[
  {id:'d1',q:`Did you argue about money?`,a:`We argued about money every week. Tonight was hardly special.`},
  {id:'d2',q:`Your car left at 11:52.`,a:`All right. I stayed. There were papers I needed back.`,req:{clue:'gatelog',full:true},ev:true},
  {id:'d3',q:`Where were you at 11:39?`,a:`At the gate, arguing with my driver over the intercom. Check the connection time.`,req:{node:'d2'},time:`11:38–11:41 · Daniel at the gate intercom with his driver.`}]},
 margaret:{name:'Margaret Ellis',role:'The housekeeper',open:`I was in the kitchen. Someone had to keep this evening together.`,nodes:[
  {id:'m1',q:`Did you enter the study tonight?`,a:`Before half past eleven. I took some letters. They belonged to my daughter.`},
  {id:'m2',q:`Was anyone with you later?`,a:`Ethan came in after his call. He stayed until about eleven-forty-two.`,time:`11:36–11:42 · Margaret and Ethan together in the kitchen.`},
  {id:'m3',q:`Why didn't you say that?`,a:`He asked me not to. He was ashamed.`,req:{node:'m2'}}]},
 ethan:{name:'Ethan Reed',role:'The son',open:`I was on the balcony. On the phone. Half an hour, maybe.`,nodes:[
  {id:'e1',q:`Who were you calling?`,a:`Someone who wanted money I didn't have.`},
  {id:'e2',q:`Four minutes is not half an hour.`,a:`I know. Afterward, I went to Margaret. I needed help.`,req:{clue:'phone'},ev:true,time:`11:36–11:42 · Ethan with Margaret in the kitchen (Ethan's account).`},
  {id:'e3',q:`Why lie about it?`,a:`Because "I owe money and my father refused to help" sounds terrible tonight.`,req:{node:'e2'}}]},
 victor:{name:'Victor Hale',role:'The family lawyer',open:`I was in the library. I would suggest you establish the time before inventing a theory.`,nodes:[
  {id:'v1',q:`When did you last see Alexander?`,a:`Shortly before eleven-thirty. He seemed perfectly well.`,time:`After 11:32 · Nobody can confirm where Victor was.`},
  {id:'v2',q:`The clock was deliberately stopped.`,a:`Then you should be cautious about what you infer from it.`,req:{clue:'clock'},ev:true},
  {id:'v3',q:`Alexander says your name at 11:39.`,a:`A conversation is not a murder.`,req:{clue:'drawer'},ev:true},
  {id:'v4',q:`He also asks you to put down the paperweight.`,a:`Think carefully before you make an accusation you cannot withdraw.`,req:{node:'v3'}}]},
 sofia:{name:'Sofia Marin',role:'The art curator',open:`I was working in the gallery. The catalogue was overdue.`,nodes:[
  {id:'s1',q:`What was wrong with the collection?`,a:`One painting was a forgery. I approved it before I knew.`},
  {id:'s2',q:`Olivia says you were upstairs together.`,a:`She's telling the truth. I was helping her arrange a sale so she could leave.`,req:{node:'o2'},time:`11:35–11:43 · Olivia and Sofia together upstairs (Sofia confirms).`},
  {id:'s3',q:`Why hide that?`,a:`Alexander had spent years making people afraid of helping each other.`,req:{node:'s2'}}]}
};

/* x,y are percentages of the scene (2D fallback). Five clues count toward the notebook; details add atmosphere. */
const ITEMS=[
 {id:'clock',room:'study',name:'Stopped clock',x:38,y:21,kind:'clue',n:1,
  text:`The clock reads 11:32. Its back cover is open, and the battery lies beside it. Someone deliberately stopped it. A small brass key is taped beneath the back cover.`,
  note:`Clock deliberately stopped at 11:32. Time of death remains uncertain.`},
 {id:'papers',room:'study',name:'Desk papers',x:13,y:68,kind:'detail',
  text:`Notes in Alexander's handwriting: "Bank, nine o'clock. Bring every original." Beside them, copies of his signature are laid in a row, with pencil rings around the tiny differences.`},
 {id:'drawer',room:'study',name:'Desk drawer',x:43,y:88,kind:'clue',n:5,
  text:`A recording begins at 11:38. Alexander is dictating notes about forged transfers. A door opens.`,
  note:`Recording places Victor in the study at 11:39. Alexander confronts him over forged signatures.`},
 {id:'panel',room:'hallway',name:'Security panel',x:30,y:48,kind:'clue',n:2,
  text:`Cameras disabled manually at 11:32. Automatic restart: 11:47. The command came from inside the house.`,
  note:`Cameras deliberately disabled, 11:32–11:47. No user identified.`},
 {id:'coat',room:'hallway',name:'Coat rack',x:72,y:58,kind:'detail',
  text:`Daniel's coat is still on the rack. A folded page of company accounts sticks out of the pocket, one corner torn away.`},
 {id:'service',room:'kitchen',name:'Service pad',x:28,y:62,kind:'detail',
  text:`Margaret's pad: "Mr Hale, library, brandy, 11:15. Mrs Reed, tea sent up, 11:20. Mr Reed asked not to be disturbed after 11:30."`},
 {id:'pantry',room:'kitchen',name:'Pantry tin',x:74,y:42,kind:'detail',
  text:`A biscuit tin behind the flour holds an empty ribbon and a note: "Clara, keep these safe." Whatever it held has been taken out.`},
 {id:'rail',room:'balcony',name:'Balcony ledge',x:34,y:52,kind:'detail',
  text:`Wet stone. Three cigarette ends are lined up on the ledge, and a phone charger trails from the outdoor socket.`},
 {id:'phone',room:'balcony',name:"Ethan's phone",x:72,y:68,kind:'clue',n:4,
  text:`Outgoing call: 11:30 PM. Duration: 4 minutes.`,
  note:`Ethan's call ended at 11:34. His movements afterward need checking.`},
 {id:'gatelog',room:'gate',name:'Gate terminal',x:36,y:40,kind:'clue',n:3},
 {id:'bench',room:'gate',name:'Garden bench',x:74,y:66,kind:'detail',
  text:`A folded umbrella and a flask have been left beside the bench. Someone waited out here for a while.`}
];
const ROOMS=[['study','The study'],['hallway','Hallway'],['kitchen','Kitchen'],['balcony','Balcony'],['gate','Garden gate']];
const REL={sup:'Supports an account',con:'Contradicts an account',unc:'Meaning still uncertain'};

const ENDINGS={
 win:{t:'The whole truth',p:[`You place the recording beside the security log.`,`"You wanted us to trust the clock," you say. "Because people saw you in the library at 11:32. But Alexander was still speaking to you at 11:39."`,`Victor looks toward the study.`,`For the first time tonight, he has no correction to offer.`],n:`The closing explanation confirms his fraud, the confrontation and the staged clock. Your name is cleared.`,f:`You solved the murder by asking what the lies were protecting.`},
 thin:{t:'The right name, an unfinished case',p:[`You name Victor. He asks you to explain.`,`You have part of the answer. He hears exactly where it ends.`],n:`The police record the accusation and continue investigating. Victor remains under suspicion, but you have not yet established the full case.`,f:`Being right is only the beginning of proving it.`},
 olivia:{t:'The packed suitcase',p:[`Olivia opens her suitcase. Clothes, travel documents, a photograph removed from its frame.`,`Sofia finally admits they were upstairs together during the recorded confrontation.`,`"I was planning a life after him," Olivia says.`],n:`Her secret was her escape. Victor's role remains unresolved in this ending.`},
 daniel:{t:'The missing money',p:[`Daniel admits taking the money and returning for the papers.`,`Then the driver confirms their intercom argument from 11:38 to 11:41.`,`Daniel lied about leaving. At the crucial moment, he was at the gate.`],f:`You uncovered his theft. The murder still needs an answer.`},
 margaret:{t:'The letters',p:[`Margaret places the letters on the table.`,`"He kept these to frighten my daughter."`,`Ethan confirms that he was with her in the kitchen during the confrontation recorded in the study.`],f:`She had been protecting someone. Your accusation made her fear that was a crime.`},
 ethan:{t:'The unanswered debt',p:[`Ethan stops defending the phone call.`,`"It lasted four minutes. Then I went to Margaret."`,`She confirms his account. His debts explain his fear, and his false alibi. They do not place him in the study.`],f:`You found the reason he lied. The killer remains unnamed.`},
 sofia:{t:'The false painting',p:[`Sofia admits concealing the forgery.`,`Then Olivia describes their meeting upstairs, including the papers they examined together while Victor was in the study.`,`Sofia risked her career. She did not take Alexander's life.`],f:`A convincing motive led you past the question of opportunity.`},
 time:{t:'Midnight',p:[`Headlights sweep across the windows.`,`Your notebook contains fragments: a stopped clock, a shortened call, people who were afraid to tell the truth.`,`When the police ask what happened, you cannot yet put those fragments together.`],n:`Everyone, including you, remains under investigation.`,f:`Midnight arrived before your answer.`}
};


/* ---------- verdict case box data ---------- */
const CASE_WHY={
 win:`You named the killer and proved it. The three key clues break Victor's alibi together.`,
 thin:`You named the right person, but your evidence did not include all three key clues, so Victor could explain the gaps away.`,
 olivia:`Olivia lied to hide her plan to leave and her relationship with Sofia. She was upstairs when the confrontation was recorded, so she could not be in the study.`,
 daniel:`Daniel lied about leaving because he stole money and came back for papers. From 11:38 to 11:41 he was at the gate arguing with his driver, so he was not in the study at 11:39.`,
 margaret:`Margaret hid letters that belonged to her daughter. She was in the kitchen with Ethan during the confrontation.`,
 ethan:`Ethan lied about the phone call because of his debts. The call lasted four minutes, then he went to Margaret in the kitchen.`,
 sofia:`Sofia hid a forged painting to protect her career. She was upstairs with Olivia while Victor was in the study.`,
 time:`The ten minutes ran out before you made an accusation.`
};
const CASE_KEY=[
 {id:'clock',name:'Stopped clock',means:'Stopped at 11:32 on purpose, to make the death look earlier than it was. It also hides the desk key.'},
 {id:'panel',name:'Security panel',means:'Cameras were switched off from inside the house from 11:32 to 11:47, so nothing was filmed.'},
 {id:'drawer',name:'Desk drawer recording',means:'Alexander was still alive at 11:39, confronting Victor about the forged transfers.'}
];
const CASE_TIME=[
 ['11:32','Victor is seen in the library. The clock is stopped and the cameras go dark.'],
 ['11:38','Alexander confronts Victor in the study. The recording starts.'],
 ['11:39','The recording ends. Victor is the only suspect nobody can place elsewhere.'],
 ['11:47','The cameras restart. Margaret finds Alexander dead.']
];
const CASE_STAMP={win:['Solved','good'],thin:['Right suspect, not proven','mid'],time:['Out of time','bad']};
function caseBox(){
  const r=G.endR||{},k=G.endKey,ev=r.ev||[];
  const st=CASE_STAMP[k]||['Wrong suspect','bad'];
  const acc=r.sid&&S[r.sid]?`<b class="nm">${esc(S[r.sid].name)}</b><span>${esc(S[r.sid].role)}</span>`:`<b>No one</b><span>No accusation made</span>`;
  const keys=CASE_KEY.map(c=>{
    const fnd=!!G.found[c.id],pres=ev.includes(c.id);
    const state=pres?['ok','Found and presented']:fnd?['half','Found, not presented']:['no','Not found'];
    return `<li class="ck ${state[0]}"><span class="ckm" aria-hidden="true">${state[0]==='ok'?'✓':state[0]==='half'?'!':'×'}</span><div><b>${c.name}</b><em>${state[1]}</em><p>${hl(c.means)}</p></div></li>`;
  }).join('');
  return `<section class="casebox" aria-label="Case summary">
   <header><span class="cb-no">Case file #0047</span><span class="cb-stamp ${st[1]}">${st[0]}</span></header>
   <div class="cb-who"><div><div class="label">You accused</div>${acc}</div><div><div class="label">The killer</div><b class="nm">Victor Hale</b><span>Family lawyer</span></div></div>
   <div class="cb-sec"><div class="label">Why this verdict</div><p>${hl(CASE_WHY[k]||'')}</p></div>
   <div class="cb-sec"><div class="label">The three clues that prove it</div><ul class="cb-keys">${keys}</ul></div>
   <div class="cb-sec"><div class="label">What really happened</div><p>${hl('Victor was forging Alexander\'s signatures on money transfers. Alexander found out and confronted him in the study. Victor killed him, then staged the clock and the cameras to look innocent.')}</p><ol class="cb-time">${CASE_TIME.map(t=>`<li><span class="ts">${t[0]}</span><span>${hl(t[1])}</span></li>`).join('')}</ol></div>
  </section>`;
}

/* ---------- state ---------- */
let G=null;
const app=document.getElementById('app');
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function silhouette(){return `<svg viewBox="0 0 220 300" role="img" aria-label="Portrait to come"><rect width="220" height="300" fill="#1c1a19"/><circle cx="110" cy="112" r="46" fill="#34302d"/><path d="M20 300C22 226 64 190 110 190S198 226 200 300Z" fill="#34302d"/></svg>`}
function portrait(id){return IMG[id]?`<img src="${IMG[id]}" alt="Portrait of ${esc(S[id].name)}">`:silhouette()}
const CREDITS=["Lilia Jdaa", "Renata Abaroa", "Anika Niemann", "Angie Levy", "Jimena Berecochea", "Julieta Vaca Diez", "Federica Yanes", "Valentina Cacho"];
const svg=d=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TAB_ICONS={
  rooms:svg(`<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M4 21h16"/><circle cx="15" cy="12.5" r=".9" fill="currentColor"/>`),
  suspects:svg(`<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17.5" cy="9" r="2.4"/><path d="M16.5 14.3c2.9.2 4.9 2.2 4.9 5.2"/>`),
  notebook:svg(`<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 3v18M12 8h4M12 12h4"/>`),
  accuse:svg(`<path d="M14 4l6 6-3 3-6-6z"/><path d="M11 9L4 16l3 3 7-7"/><path d="M3 21h8"/>`)
};
const ROOM_ICONS={
  study:svg(`<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7"/>`),
  hallway:svg(`<path d="M5 21V8l7-5 7 5v13"/><path d="M10 21v-6h4v6"/>`),
  kitchen:svg(`<path d="M5 10h14l-1.2 9a2 2 0 0 1-2 1.7H8.2a2 2 0 0 1-2-1.7z"/><path d="M9 6c0-1.2 1-1.5 1-3M14 6c0-1.2 1-1.5 1-3"/>`),
  balcony:svg(`<path d="M18 5a6 6 0 1 0 1 9 5 5 0 0 1-1-9z" transform="translate(-2 -1)"/><path d="M4 14h16M6 14v6M10 14v6M14 14v6M18 14v6M4 20h16"/>`),
  gate:svg(`<path d="M4 21V9m16 12V9M8 21V9m8 12V9M12 21V9"/><path d="M3 9a9 6 0 0 1 18 0"/>`)
};
/* highlight names and times inside already-trusted game text (escapes first) */
const NAMES=['Alexander Reed','Olivia Reed','Daniel Cross','Margaret Ellis','Ethan Reed','Victor Hale','Sofia Marin','D. Cross','Mrs Reed','Mr Reed','Mr Hale','Alexander','Olivia','Daniel','Margaret','Ethan','Victor','Sofia','Clara'];
const HL_RE=new RegExp(`\\b(${NAMES.join('|').replace(/\./g,'\\.')})\\b|((?:[Hh]alf past|[Qq]uarter (?:past|to)) (?:ten|eleven|twelve)|(?:[Nn]ine|[Tt]en|[Ee]leven|[Tt]welve)[- ](?:o'clock|(?:oh|ten|fifteen|twenty|thirty|forty|fifty)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)|\\d{1,2}:\\d{2}(?:\\s?[–-]\\s?\\d{1,2}:\\d{2})?(?:\\s?[AP]M)?)`,'g');
const hl=t=>esc(t).replace(HL_RE,(m,n)=>n?`<span class="nm">${m}</span>`:`<span class="ts">${m}</span>`);
function roomPips(k){
  const its=ITEMS.filter(i=>i.room===k),f=its.filter(i=>G.found[i.id]).length;
  return its.map(i=>`<i class="pip ${i.kind==='clue'?'clue':''} ${G.found[i.id]?'on':''}"></i>`).join('')+`<span class="sr">${f} of ${its.length} examined</span>`;
}
function roomTab(k,l,pressed,attrs,cls){
  return `<button class="room-tab ${cls}" aria-pressed="${pressed}" ${attrs}><span class="ri">${ROOM_ICONS[k]}</span><span class="rl">${l}</span><span class="pips" data-pips="${k}">${roomPips(k)}</span></button>`;
}
function updateBadges(){
  const n=$('#b-notebook'),u=$('#b-suspects');
  if(n)n.textContent=clueCount()||'';
  if(u)u.textContent=G.log.length||'';
  document.querySelectorAll('[data-pips]').forEach(el=>{el.innerHTML=roomPips(el.dataset.pips)});
}
/* notebook: always write spoken times as numbers */
const HOURS={nine:9,ten:10,eleven:11,twelve:12};
const MINS={oh:0,ten:10,fifteen:15,twenty:20,thirty:30,forty:40,fifty:50};
const UNITS={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9};
const pad2=n=>String(n).padStart(2,'0');
function numTimes(t){
  return String(t)
   .replace(/\b[Hh]alf past (nine|ten|eleven|twelve)\b/g,(m,h)=>`${HOURS[h.toLowerCase()]}:30`)
   .replace(/\b[Qq]uarter past (nine|ten|eleven|twelve)\b/g,(m,h)=>`${HOURS[h.toLowerCase()]}:15`)
   .replace(/\b[Qq]uarter to (nine|ten|eleven|twelve)\b/g,(m,h)=>`${HOURS[h.toLowerCase()]-1}:45`)
   .replace(/\b(nine|ten|eleven|twelve)[- ]o'clock\b/gi,(m,h)=>`${HOURS[h.toLowerCase()]}:00`)
   .replace(/\b(nine|ten|eleven|twelve)[- ](oh|ten|fifteen|twenty|thirty|forty|fifty)(?:[- ](one|two|three|four|five|six|seven|eight|nine))?\b/gi,
     (m,h,mm,u)=>`${HOURS[h.toLowerCase()]}:${pad2(MINS[mm.toLowerCase()]+(u?UNITS[u.toLowerCase()]:0))}`);
}
const hlN=t=>hl(numTimes(t));
let CREDITS_FROM='intro';
function showCredits(from){
  CREDITS_FROM=from;stop3();
  app.innerHTML=`<div class="wrap"><div class="credits-page">
    <div class="label">Reed Manor · Case file #0047</div>
    <h2>Credits</h2>
    <ul class="credits-names">${CREDITS.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>
    <p class="hint">Characters and events are fictional. Portraits and the study image are AI-generated.</p>
    <div class="row"><button class="btn" data-act="creditsback">${from==='end'?'Back to the verdict':'Back to the case file'}</button></div>
  </div></div>`;
  window.scrollTo(0,0);
  const b=app.querySelector('button');if(b)b.focus({preventScroll:true});
}
const TOTAL=600;
function newGame(opts){
  if(G&&G.timer)clearInterval(G.timer);
  G={found:{},asked:{},said:{},log:[],timeline:[],board:[],bsel:{},keyFound:false,
     view:'rooms',room:'study',sus:'olivia',remaining:TOTAL,practice:opts.practice,
     tester:opts.tester,cur:null,ended:false,timer:null,confirm:false};
  const cine=init3D()&&W3.ok&&!opts.noIntro;
  if(W3.ok)reset3();
  if(!G.practice&&!cine){G.timer=setInterval(tick,1000)}
  if(cine)return startCine();
  render();
}
function tick(){
  if(!G||G.ended)return;
  G.remaining--;
  const t=$('#timer');
  if(t){t.textContent=fmt(G.remaining);t.classList.toggle('low',G.remaining<=60)}
  if(G.remaining<=0)endGame({kind:'time'});
}
const fmt=s=>String(Math.floor(Math.max(0,s)/60)).padStart(2,'0')+':'+String(Math.max(0,s)%60).padStart(2,'0');
/* the departure line appears in the gate log at 11:52, two minutes after the countdown starts */
function gateFull(){return G.practice||(TOTAL-G.remaining)>=120}
function gateText(){return gateFull()
  ?`11:52 PM: Daniel Cross's car exits. Earlier entry: driver requests Daniel over the intercom at 11:38. Connection ends at 11:41.`
  :`Earlier entry: driver requests Daniel over the intercom at 11:38. Connection ends at 11:41. No departure has been logged yet.`}
function gateNote(){return gateFull()?`Daniel left at 11:52, not before 11:30. Gate conversation recorded at 11:38–11:41.`:`Gate conversation with Daniel's driver recorded at 11:38–11:41. No departure logged yet.`}
function itemText(it){return it.id==='gatelog'?gateText():it.text}
function noteText(it){return it.id==='gatelog'?gateNote():(it.note||it.text)}
function clueCount(){return ITEMS.filter(i=>i.kind==='clue'&&G.found[i.id]).length}
function detailCount(){return ITEMS.filter(i=>i.kind==='detail'&&G.found[i.id]).length}
function nodeAvail(n){
  const r=n.req;if(!r)return true;
  if(r.clue)return !!G.found[r.clue]&&(!r.full||gateFull());
  if(r.node)return !!G.asked[r.node];
  return true;
}

/* ---------- views ---------- */
function render(){
  if(!G){return intro()}
  if(G.ended)return;
  if(G.view!=='rooms')stop3();
  const tabs=[['rooms','Rooms'],['suspects','Suspects'],['notebook','Notebook'],['accuse','Accuse']];
  app.innerHTML=`
  <div class="bar"><div class="wrap">
    <div class="case">CASE FILE #0047</div>
    <div class="stats"><span id="clues">Clues ${clueCount()} / 5</span>
    ${G.practice?'<span class="muted">Practice, no timer</span>':`<span class="timer ${G.remaining<=60?'low':''}" id="timer" role="timer" aria-label="Time left">${fmt(G.remaining)}</span>`}</div>
  </div></div>
  <div class="wrap">
    <div class="tabs" role="tablist" aria-label="Sections">${tabs.map(([k,l])=>`<button class="tab" aria-pressed="${G.view===k}" data-act="view" data-v="${k}"><span class="ti">${TAB_ICONS[k]}</span><span class="tl">${l}</span>${k==='notebook'||k==='suspects'?`<span class="badge" id="b-${k}" aria-label="${k==='notebook'?'clues found':'statements heard'}">${(k==='notebook'?clueCount():G.log.length)||''}</span>`:''}</button>`).join('')}</div>
    <main id="main"></main>
    <div class="foot">Prototype. Characters and events are fictional. Portraits and the study image are AI-generated. The manor is a stylized 3D model.</div>
  </div>`;
  ({rooms:vRooms,suspects:vSuspects,notebook:vNotebook,accuse:vAccuse})[G.view]($('#main'));
}

function intro(){
  stop3();
  const sel=window.__sel||{practice:false,tester:false};
  window.__sel=sel;
  app.innerHTML=`<div class="wrap"><div class="hero">
    <div>
      <div class="label">Reed Manor · 11:47 PM</div>
      <h1>WHO IS<br>LYING?</h1>
      <p>You came for an apology. Years ago, Alexander Reed blamed you for an art deal that went wrong. Tonight he invited you back with one handwritten line: <em>"Come tonight. There is something I should have told you."</em></p>
      <p>At 11:47, Alexander is found dead in his study. Everyone remembers your argument at dinner. The police arrive at midnight. You have ten minutes to find an explanation they can believe.</p>
      <p class="muted">Walk through the manor in 3D. Drag to look around, click anything that glows to examine it up close.</p>
      <div class="opts">
        <label><input type="checkbox" id="practice" ${sel.practice?'checked':''}>Practice mode (no timer)</label>
        <label><input type="checkbox" id="tester" ${sel.tester?'checked':''}>Tester: show the solution at the end</label>
      </div>
      <div class="row"><button class="btn" data-act="start">Enter the study</button><button class="btn ghost" data-act="credits">Credits</button></div>
    </div>
    <div class="file"><div class="stamp">UNSOLVED</div>
      <div class="label">Police file</div>
      <dl>
        <div><dt>Victim</dt><dd>Alexander Reed, art collector</dd></div>
        <div><dt>Found</dt><dd>11:47 PM, by Margaret Ellis</dd></div>
        <div><dt>Cameras</dt><dd>Offline 11:32 to 11:47</dd></div>
        <div><dt>Suspects</dt><dd>6 guests, and you</dd></div>
        <div><dt>Clues</dt><dd>5 key clues in 5 rooms</dd></div>
      </dl>
      <p class="hint" style="margin-top:16px">Everyone has a secret. Only one hides a murder.</p>
    </div></div>
  </div>`;
}

function vSuspects(el){
  const sid=G.sus,s=S[sid];
  if(!G.said[sid]){G.said[sid]=s.open;G.log.push({sid,lab:'Opening',text:s.open})}
  const av=s.nodes.filter(nodeAvail),locked=s.nodes.length-av.length;
  el.innerHTML=`<div class="sus">
    <div class="sus-list" role="group" aria-label="Suspects">${IDS.map(id=>`<button class="sus-card" aria-pressed="${sid===id}" data-act="sus" data-s="${id}"><div class="pic">${portrait(id)}</div><div><b>${esc(S[id].name)}</b><span>${esc(S[id].role)}</span></div></button>`).join('')}</div>
    <div class="interview">
      <div class="big"><div class="pic" style="height:100%">${portrait(sid)}</div></div>
      <div class="talk">
        <div><div class="label">Interrogation</div><h2 style="font-size:28px;margin-top:4px">${esc(s.name)}</h2><div class="muted">${esc(s.role)}</div></div>
        <div class="says" aria-live="polite">${hl(G.said[sid])}</div>
        <div class="qs">${av.map(n=>`<button class="q ${n.ev?'press':''} ${G.asked[n.id]?'done':''}" data-act="ask" data-k="${n.id}">${n.ev?'Show them: ':''}${esc(n.q)}</button>`).join('')}</div>
        <p class="hint">${locked?`${locked} more question${locked>1?'s':''} will open as you find evidence or hear other statements.`:'You have heard everything this person will say for now.'}</p>
      </div></div></div>`;
}
function ask(id){
  const sid=G.sus,n=S[sid].nodes.find(x=>x.id===id);if(!n||!nodeAvail(n))return;
  G.said[sid]=n.a;
  if(!G.asked[id]){G.asked[id]=true;G.log.push({sid,lab:n.q,text:n.a});if(n.time&&!G.timeline.includes(n.time))G.timeline.push(n.time)}
  vSuspects($('#main'));updateBadges();
}

function vNotebook(el){
  const clues=ITEMS.filter(i=>i.kind==='clue'&&G.found[i.id]).sort((a,b)=>a.n-b.n);
  const dets=ITEMS.filter(i=>i.kind==='detail'&&G.found[i.id]);
  const suspOpts=`<option value="">Suspect</option>`+IDS.map(i=>`<option value="${i}">${esc(S[i].name)}</option>`).join('');
  const relOpts=`<option value="">Meaning</option>`+Object.entries(REL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
  const tlMin=t=>{const m=t.match(/(\d{1,2}):(\d{2})/);return m?+m[1]*60+ +m[2]:0};
  const tl=[...G.timeline].sort((x,y)=>tlMin(x)-tlMin(y));
  el.innerHTML=`<div class="nb-wrap"><div class="nb-head"><h2>Case notes</h2><span class="label">Reed Manor · Case file #0047</span></div><div class="nb">
   <section class="page"><i class="clip" aria-hidden="true"></i><h3>Clues <small>${clues.length} / 5</small></h3>${clues.length?`<ul>${clues.map(i=>`<li><b>${esc(i.name)}.</b> ${hlN(noteText(i))}</li>`).join('')}</ul>`:`<p class="empty">Nothing yet. Examine objects in the rooms.</p>`}</section>
   <section class="page"><h3>Timeline</h3>${tl.length?`<ul>${tl.map(t=>{const p=t.split(' · ');return `<li class="tl"><span class="ts">${esc(p[0])}</span><span>${hlN(p.slice(1).join(' · '))}</span></li>`}).join('')}</ul>`:`<p class="empty">Times from statements will appear here.</p>`}</section>
   <section class="page"><h3>Other details <small>${dets.length}</small></h3>${dets.length?`<ul>${dets.map(i=>`<li><b>${esc(i.name)}.</b> ${hlN(i.text)}</li>`).join('')}</ul>`:`<p class="empty">Nothing noted.</p>`}</section>
   <section class="page"><h3>Statements</h3>${G.log.length?`<ul>${G.log.map(l=>`<li><b class="nm">${esc(S[l.sid].name)}.</b> ${hlN(l.text)}</li>`).join('')}</ul>`:`<p class="empty">You have not questioned anyone.</p>`}</section>
   <section class="page board"><i class="tape" aria-hidden="true"></i><h3>Evidence board</h3><p class="hint" style="margin:0 0 12px">Connect each clue to a suspect and say what it means. Nervousness and appearance never count as proof.</p>
    ${clues.length?clues.map(c=>{const b=G.bsel[c.id]||{};return `<div class="bd"><b>${esc(c.name)}</b>
      <select class="sel" data-bs="${c.id}" aria-label="Suspect for ${esc(c.name)}">${suspOpts.replace(`value="${b.s}"`,`value="${b.s}" selected`)}</select>
      <select class="sel" data-br="${c.id}" aria-label="Meaning for ${esc(c.name)}">${relOpts.replace(`value="${b.r}"`,`value="${b.r}" selected`)}</select>
      <button class="btn ghost" data-act="connect" data-c="${c.id}">Connect</button></div>`}).join(''):`<p class="empty">Find a clue to start connecting.</p>`}
    ${G.board.length?`<ul class="links">${G.board.map((l,i)=>`<li><b>${esc(ITEMS.find(x=>x.id===l.c).name)}</b> → <span class="nm">${esc(S[l.s].name)}</span> · ${REL[l.r]} <button class="lnk" data-act="unlink" data-i="${i}" aria-label="Remove connection">remove</button></li>`).join('')}</ul>`:''}
   </section>
  </div></div>`;
}

function vAccuse(el){
  const found=ITEMS.filter(i=>i.kind==='clue'&&G.found[i.id]).sort((a,b)=>a.n-b.n);
  const sel=G.pickS||'';
  const evs=G.pickE||[];
  if(G.confirm&&sel){
    const picked=found.filter(i=>evs.includes(i.id));
    el.innerHTML=`<div class="end" style="margin:0"><div class="label">Confirmation</div>
      <h2 style="font-size:34px">You are accusing ${esc(S[sel].name)} of killing Alexander Reed.</h2>
      <p class="muted">Review your evidence before you continue. There is no taking it back.</p>
      <div class="box"><h3>Evidence you will present</h3>${picked.length?`<ul style="margin:0;padding-left:18px">${picked.map(i=>`<li><b>${esc(i.name)}.</b> ${hl(noteText(i))}</li>`).join('')}</ul>`:`<p class="empty" style="margin:0">None selected. This accusation is a guess.</p>`}</div>
      <div class="row"><button class="btn ghost" data-act="cancelconf">Review evidence</button><button class="btn" data-act="confirmacc">Confirm accusation</button></div></div>`;
    return;
  }
  el.innerHTML=`<div style="display:grid;gap:28px">
   <div><div class="label">${G.practice?'':'Time is running out'}</div><h2 style="font-size:36px;margin:4px 0 6px">Who is lying?</h2><p class="muted" style="margin:0;max-width:60ch">Several people lied to you. Which lie conceals the murder? Name your suspect, then choose the clues that support your explanation. You do not need every clue to accuse someone.</p></div>
   <fieldset class="pick"><legend class="legend">1. Your suspect</legend>${IDS.map(id=>`<label><div class="pic">${portrait(id)}</div><span class="row"><span>${esc(S[id].name)}</span><input type="radio" name="sus" value="${id}" ${sel===id?'checked':''}></span><span class="hint">${esc(S[id].role)}</span></label>`).join('')}</fieldset>
   <fieldset class="ev"><legend class="legend">2. Your evidence</legend>${found.length?found.map(i=>`<label><input type="checkbox" name="ev" value="${i.id}" ${evs.includes(i.id)?'checked':''}><span><b>${esc(i.name)}.</b> ${hl(noteText(i))}</span></label>`).join(''):`<p class="empty">You have found no clues yet. You can still accuse, but it will be a guess.</p>`}</fieldset>
   <div><button class="btn" id="go" data-act="accuse" ${sel?'':'disabled'}>${sel?'Accuse '+esc(S[sel].name):'Choose a suspect'}</button></div>
  </div>`;
}

/* ---------- ending ---------- */
function endGame(r){
  if(!G||G.ended)return;
  G.ended=true;stop3();if(G.timer)clearInterval(G.timer);
  let key;
  if(r.kind==='time')key='time';
  else if(r.sid==='victor'){const e=r.ev||[];key=['clock','panel','drawer'].every(x=>e.includes(x))?'win':'thin'}
  else key=r.sid;
  G.endKey=key;G.endR=r;G.review=false;
  renderEnd();window.scrollTo(0,0);
}
function renderEnd(){
  const E=ENDINGS[G.endKey],r=G.endR;
  const need=['clock','panel','drawer'].filter(k=>G.found[k]).length;
  const reveal=G.tester?`<div class="solve">Tester note: Victor Hale is always the killer. The full solution needs the Stopped clock, the Security panel and the Desk drawer recording. You found ${need} of 3.</div>`:'';
  const found=ITEMS.filter(i=>i.kind==='clue'&&G.found[i.id]).sort((a,b)=>a.n-b.n);
  app.innerHTML=`<div class="wrap"><div class="end">
    <div class="label">Case file #0047 · ${G.endKey==='time'?'Out of time':'Verdict'}</div>
    <h2>${esc(E.t)}</h2>
    ${E.p.map(p=>`<p>${esc(p)}</p>`).join('')}
    ${E.n?`<p class="muted">${esc(E.n)}</p>`:''}
    ${E.f?`<p class="final">${esc(E.f)}</p>`:''}
    ${caseBox()}
    <div class="solve">You found ${clueCount()} of 5 clues.</div>
    ${reveal}
    ${G.review?`<div class="box"><h3>Your evidence</h3>${found.length?`<ul style="margin:0;padding-left:18px">${found.map(i=>`<li><b>${esc(i.name)}.</b> ${hl(noteText(i))}</li>`).join('')}</ul>`:`<p class="empty" style="margin:0">You found no clues.</p>`}</div>`:''}
    <div class="row"><button class="btn ghost" data-act="review">${G.review?'Hide evidence':'Review your evidence'}</button><button class="btn" data-act="again">Play again</button><button class="btn ghost" data-act="credits">Credits</button></div>
  </div><div class="foot">Prototype. Characters and events are fictional. Portraits and the study image are AI-generated.</div></div>`;
}


function sceneSVG(room){
  const sky=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1320"/><stop offset="1" stop-color="#1c1a22"/></linearGradient></defs>`;
  const m={
   hallway:`<rect width="300" height="200" fill="#1a1411"/><rect y="150" width="300" height="50" fill="#251a14"/><rect x="25" y="30" width="60" height="120" fill="#120d0b" stroke="#4a3427" stroke-width="4"/><rect x="215" y="30" width="60" height="120" fill="#120d0b" stroke="#4a3427" stroke-width="4"/><rect x="105" y="45" width="42" height="62" fill="#0b0908" stroke="#8a6f3a" stroke-width="3"/><path d="M95 200L108 150H192L205 200Z" fill="#4a1218"/><circle cx="150" cy="22" r="6" fill="#e8b86a" opacity=".8"/><ellipse cx="150" cy="40" rx="70" ry="30" fill="#e8b86a" opacity=".07"/>`,
   kitchen:`<rect width="300" height="200" fill="#16120f"/><rect y="120" width="300" height="80" fill="#241b15"/><rect x="0" y="118" width="300" height="10" fill="#3a2a22"/><rect x="190" y="26" width="86" height="62" fill="#0e1622" stroke="#3a2a22" stroke-width="4"/><path d="M60 26v34M90 26v26M120 26v30" stroke="#6b6660" stroke-width="3"/><circle cx="60" cy="68" r="9" fill="#3a3836"/><circle cx="90" cy="58" r="8" fill="#3a3836"/><circle cx="120" cy="64" r="8" fill="#3a3836"/><rect x="20" y="130" width="120" height="60" fill="#1c1410" stroke="#3a2a22" stroke-width="2"/>`,
   balcony:`<rect width="300" height="200" fill="url(#sk)"/><circle cx="235" cy="45" r="16" fill="#c8d4e2"/><circle cx="235" cy="45" r="36" fill="#9fb2c8" opacity=".12"/><g stroke="#3a4f68" stroke-width="1" opacity=".8"><path d="M30 20l-4 14M70 50l-4 14M120 30l-4 14M170 70l-4 14M80 100l-4 14M200 90l-4 14M260 110l-4 14"/></g><rect y="150" width="300" height="50" fill="#14100e"/><rect y="118" width="300" height="8" fill="#3a2a22"/><g fill="#3a2a22"><rect x="20" y="118" width="8" height="60"/><rect x="80" y="118" width="8" height="60"/><rect x="140" y="118" width="8" height="60"/><rect x="200" y="118" width="8" height="60"/><rect x="260" y="118" width="8" height="60"/></g>`,
   gate:`<rect width="300" height="200" fill="url(#sk)"/><rect y="150" width="300" height="50" fill="#14100e"/><path d="M0 200L120 150H180L300 200Z" fill="#241d19"/><g stroke="#3a3836" stroke-width="5"><path d="M60 40v110M90 40v110M120 40v110M150 40v110M180 40v110M210 40v110M240 40v110"/></g><path d="M50 60H250M50 120H250" stroke="#3a3836" stroke-width="4"/><circle cx="270" cy="50" r="7" fill="#e8b86a"/><ellipse cx="270" cy="70" rx="40" ry="50" fill="#e8b86a" opacity=".1"/>`
  };
  return `<svg class="bg" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}${m[room]}</svg>`;
}

function vRooms2D(el){
  const room=G.room;
  const items=ITEMS.filter(i=>i.room===room);
  const name=ROOMS.find(r=>r[0]===room)[1];
  const bg=room==='study'?`<img src="${IMG.study}" alt="A dim mahogany study at night: lamp-lit desk, a wall clock, an empty picture frame and an overturned leather chair">`:sceneSVG(room);
  const cur=G.cur==='locked'?{kind:'lock',name:'Locked drawer',text:'The drawer is locked. Alexander kept the key close. Look around the study.'}:(G.cur?ITEMS.find(i=>i.id===G.cur):null);
  el.innerHTML=`
  <div class="rooms" role="group" aria-label="Rooms">${ROOMS.map(([k,l])=>roomTab(k,l,room===k,`data-act="room" data-r="${k}"`,'')).join('')}</div>
  <div class="split">
    <div class="scene-col"><div class="scene">${bg}<div class="shade"></div>
      ${items.map(i=>`<button class="hot ${G.found[i.id]?'seen':''}" style="left:${i.x}%;top:${i.y}%" data-act="look" data-i="${i.id}"><i></i>${esc(i.name)}</button>`).join('')}
      <div class="cap">${esc(name.toUpperCase())}</div></div>
      <p class="hint" style="margin-top:10px">Click an object to examine it. Rooms can be visited in any order.</p></div>
    <div class="side">
      <div class="box">${cur?`<span class="tag ${cur.kind==='clue'?'clue':''}">${cur.kind==='clue'?'Clue '+cur.n+' of 5':cur.kind==='lock'?'Locked':'Detail'}</span><h3>${esc(cur.name)}</h3><p style="margin:0">${hl(cur.id?itemText(cur):cur.text)}</p>`:`<h3>Examine the scene</h3><p class="muted" style="margin:0">Five objects across the house are real clues. The rest point at secrets that look suspicious but may have nothing to do with the death.</p>`}</div>
      <div class="box"><h3>Progress</h3><p style="margin:0" class="muted">Clues ${clueCount()} of 5. Details ${detailCount()} of 6.</p></div>
    </div>
  </div>`;
}


/* ================= 3D MANOR ================= */
const W3={ok:false,inited:false,running:false,room:0,busy:false,items:{},tweens:[],look:{yaw:0,pitch:0},lv:{yaw:0,pitch:0},
  S:{x:0,y:1.6,z:3.4,yaw:0,pitch:0},walking:false,inspecting:null,hover:null,rg:[],frames:0,markers:{},railGrp:null};
const ROOM_X=14, HOME_Z=3.4, HOME_Y=1.6;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

function ctex(w,h,draw,rx=1,ry=1){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t;
}
function rnd(a,b){return a+Math.random()*(b-a)}

function init3D(){
  if(W3.inited)return W3.ok;
  W3.inited=true;
  try{
    if(!window.THREE)throw new Error('three missing');
    const canvas=document.createElement('canvas');
    const r=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
    r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    r.outputEncoding=THREE.sRGBEncoding;
    r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.25;
    r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
    W3.r=r;W3.canvas=canvas;
    const scene=new THREE.Scene();scene.background=new THREE.Color(0x07080c);scene.fog=new THREE.FogExp2(0x07080c,0.028);
    const cam=new THREE.PerspectiveCamera(64,1.6,0.05,200);cam.rotation.order='YXZ';
    W3.scene=scene;W3.cam=cam;W3.ray=new THREE.Raycaster();
    build();
    bindInput(canvas);
    W3.ok=true;
  }catch(e){console.warn('3D unavailable',e);W3.ok=false}
  return W3.ok;
}

/* ---------- materials ---------- */
function mats(){
  const m={};
  const wood=ctex(256,256,(g,w,h)=>{g.fillStyle='#4a3326';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.strokeStyle=`rgba(${20+Math.random()*30|0},${10+Math.random()*20|0},5,${.15+Math.random()*.25})`;g.lineWidth=1+Math.random()*2;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd(-8,8),w*.6,y+rnd(-8,8),w,y+rnd(-6,6));g.stroke()}},1,1);
  const dark=ctex(256,256,(g,w,h)=>{g.fillStyle='#2b1d16';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=`rgba(0,0,0,${.2+Math.random()*.3})`;g.lineWidth=1+Math.random()*2;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);g.lineTo(w,y+rnd(-5,5));g.stroke()}},1,1);
  const floor=ctex(256,256,(g,w,h)=>{g.fillStyle='#2e2019';g.fillRect(0,0,w,h);const pw=w/4;for(let i=0;i<4;i++){g.fillStyle=`rgb(${40+Math.random()*14|0},${28+Math.random()*10|0},${20+Math.random()*8|0})`;g.fillRect(i*pw+2,0,pw-4,h);for(let k=0;k<14;k++){g.strokeStyle='rgba(0,0,0,.25)';g.beginPath();const x=i*pw+Math.random()*pw;g.moveTo(x,0);g.lineTo(x+rnd(-3,3),h);g.stroke()}}},6,5);
  const paper=ctex(128,256,(g,w,h)=>{g.fillStyle='#3a1a1d';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){g.fillStyle='#2f1417';g.fillRect(x,0,16,h)}for(let y=12;y<h;y+=32){for(let x=8;x<w;x+=32){g.fillStyle='rgba(201,164,90,.18)';g.beginPath();g.arc(x+8,y,2.4,0,7);g.fill()}}},5,2);
  const stone=ctex(256,256,(g,w,h)=>{g.fillStyle='#3a3a3d';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){const v=40+Math.random()*30|0;g.fillStyle=`rgba(${v},${v},${v+4},.5)`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*3,2+Math.random()*3)}g.strokeStyle='rgba(0,0,0,.5)';for(let x=0;x<=w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();g.beginPath();g.moveTo(0,x);g.lineTo(w,x);g.stroke()}},4,3);
  const grass=ctex(128,128,(g,w,h)=>{g.fillStyle='#0f1a12';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=20+Math.random()*30|0;g.fillStyle=`rgba(${v*.5|0},${v+14},${v*.6|0},.55)`;g.fillRect(Math.random()*w,Math.random()*h,1,3+Math.random()*3)}},8,8);
  const rug=ctex(256,256,(g,w,h)=>{g.fillStyle='#4a1217';g.fillRect(0,0,w,h);g.strokeStyle='#c9a45a';g.lineWidth=6;g.strokeRect(14,14,w-28,h-28);g.lineWidth=2;g.strokeRect(34,34,w-68,h-68);g.fillStyle='rgba(201,164,90,.35)';g.beginPath();g.moveTo(w/2,50);g.lineTo(w-50,h/2);g.lineTo(w/2,h-50);g.lineTo(50,h/2);g.closePath();g.fill();g.fillStyle='#2a0a0d';g.beginPath();g.arc(w/2,h/2,34,0,7);g.fill()},1,1);
  const S=(o)=>new THREE.MeshStandardMaterial(Object.assign({roughness:.85,metalness:0},o));
  m.wood=S({map:wood});m.dark=S({map:dark});m.floor=S({map:floor,roughness:.6});m.wall=S({map:paper});m.rug=S({map:rug,roughness:1});
  m.stone=S({map:stone});m.grass=S({map:grass,roughness:1});m.ceil=S({color:0x1a1411});m.gold=S({color:0xc9a45a,metalness:.7,roughness:.35});
  m.metal=S({color:0x6b7078,metalness:.8,roughness:.4});m.iron=S({color:0x1a1b1e,metalness:.6,roughness:.5});m.paper=S({color:0xd9d1bd,roughness:.95});
  m.white=S({color:0xe9e4d8});m.black=S({color:0x0d0d0f});m.red=S({color:0x7a1c22});m.leather=S({color:0x3a1a14,roughness:.6});m.green=S({color:0x1f4a35,roughness:.5});
  m.glass=new THREE.MeshStandardMaterial({color:0xaec3d8,transparent:true,opacity:.35,roughness:.1,metalness:.1});
  m.counter=S({color:0x2c2724,roughness:.5,metalness:.1});m.tile=S({color:0x1d2326,roughness:.4});
  m.hit=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
  m.glow=(c)=>new THREE.MeshBasicMaterial({color:c,fog:false});
  return m;
}
let M;

function B(parent,w,h,d,mat,x,y,z,o={}){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);
  if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;
  m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;parent.add(m);return m;
}
function CY(parent,rt,rb,h,mat,x,y,z,seg=16,o={}){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.position.set(x,y,z);
  if(o.rx)m.rotation.x=o.rx;if(o.rz)m.rotation.z=o.rz;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
function glowSprite(c){
  const t=ctex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,c);gr.addColorStop(.4,c.replace(/[\d.]+\)$/,'.35)'));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,blending:THREE.AdditiveBlending,depthTest:false,transparent:true,fog:false}));
  s.renderOrder=10;return s;
}

/* wall helper with doorway z in [2,4.4] */
function sideWall(rg,sx,door){
  const H=4.2,D=9,x=sx*6.9;
  if(!door){B(rg,.2,H,D,M.wall,x,H/2,0,{cast:false});return}
  B(rg,.2,H,6.5,M.wall,x,H/2,-4.5+3.25,{cast:false});          /* z -4.5..2.0 */
  B(rg,.2,H-2.7,2.4,M.wall,x,2.7+(H-2.7)/2,3.2,{cast:false});    /* lintel */
  B(rg,.2,H,.1,M.wall,x,H/2,4.45,{cast:false});
  B(rg,.12,2.7,.12,M.wood,x,1.35,2.0);B(rg,.12,2.7,.12,M.wood,x,1.35,4.4);
}
function indoorShell(rg,floorMat,doorL,doorR){
  const W=14,D=9,H=4.2;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),floorMat);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;rg.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(W,D),M.ceil);ce.rotation.x=Math.PI/2;ce.position.y=H;rg.add(ce);
  B(rg,W,H,.2,M.wall,0,H/2,-D/2,{cast:false});B(rg,W,H,.2,M.wall,0,H/2,D/2,{cast:false});
  sideWall(rg,-1,doorL);sideWall(rg,1,doorR);
  B(rg,W,.18,.12,M.wood,0,.09,-D/2+.1,{cast:false});            /* skirting */
  B(rg,W,.14,.14,M.wood,0,H-.07,-D/2+.1,{cast:false});          /* crown */
}
function outdoorGround(rg,mat,w=14,d=9){
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;rg.add(fl);
}

/* ---------- items ---------- */
function addItem(id,ri,hit,marker,camP,camT,name){
  const rg=W3.rg[ri];hit.userData.itemId=id;hit.material=M.hit;rg.add(hit);
  const mk=glowSprite('rgba(232,184,106,0.95)');mk.position.set(marker[0],marker[1],marker[2]);mk.scale.set(.34,.34,.34);rg.add(mk);
  W3.markers[id]=mk;
  const x0=ri*ROOM_X;
  W3.items[id]={id,ri,hit,name,camP:[camP[0]+x0,camP[1],camP[2]],camT:[camT[0]+x0,camT[1],camT[2]]};
}
function hitBox(w,h,d,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M.hit);m.position.set(x,y,z);return m}

function build(){
  M=mats();const sc=W3.scene;
  sc.add(new THREE.HemisphereLight(0x32445f,0x1a110d,.75));
  const moon=new THREE.DirectionalLight(0x8aa6da,.45);moon.position.set(20,30,12);sc.add(moon);
  W3.flash=new THREE.PointLight(0xfff0d8,.55,10,2);sc.add(W3.flash);
  for(let i=0;i<5;i++){const g=new THREE.Group();g.position.x=i*ROOM_X;sc.add(g);W3.rg.push(g)}
  /* stars + moon */
  const sp=[];for(let i=0;i<500;i++){const a=Math.random()*Math.PI*2,e=Math.random()*1.2+.15,R=120;sp.push(Math.cos(a)*Math.cos(e)*R+28,Math.sin(e)*R*.7+10,-Math.abs(Math.sin(a)*Math.cos(e)*R)-20)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  sc.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xcfd9ee,size:.5,sizeAttenuation:false,fog:false})));
  const mo=new THREE.Mesh(new THREE.SphereGeometry(3.2,24,16),M.glow(0xdfe7f3));mo.position.set(58,34,-90);sc.add(mo);
  const halo=glowSprite('rgba(170,195,235,0.5)');halo.scale.set(26,26,26);halo.position.copy(mo.position);sc.add(halo);
  study(W3.rg[0]);hallway(W3.rg[1]);kitchen(W3.rg[2]);balcony(W3.rg[3]);gate(W3.rg[4]);
  /* rain */
  const n=700,rp=new Float32Array(n*6);W3.rainN=n;
  for(let i=0;i<n;i++){const x=rnd(-14,14),y=rnd(0,9),z=rnd(-12,6);rp.set([x,y,z,x-.05,y-.5,z],i*6)}
  const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));
  W3.rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x9fb4d6,transparent:true,opacity:.38,fog:false}));W3.rain.frustumCulled=false;W3.rain.visible=false;sc.add(W3.rain);
}

/* ===== STUDY ===== */
function study(rg){
  indoorShell(rg,M.floor,false,true);
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(6.4,5),M.rug);rug.rotation.x=-Math.PI/2;rug.position.set(.2,.012,.4);rug.receiveShadow=true;rg.add(rug);
  /* bookshelf */
  B(rg,.5,3.6,6.6,M.dark,-6.65,1.8,-.8);
  const cols=[0x5a1a1e,0x2c3438,0x7a6238,0x3a2a22,0x1f3a2e,0x4a1218,0x6b3a1a];
  for(let s=0;s<4;s++){B(rg,.46,.06,6.5,M.wood,-6.4,.55+s*.85,-.8);for(let k=0;k<22;k++){const h=rnd(.45,.74);B(rg,.32,h,.16+Math.random()*.1,new THREE.MeshStandardMaterial({color:cols[(k*3+s)%cols.length],roughness:.8}),-6.38,.58+s*.85+h/2,-3.9+k*.3,{cast:false})}}
  /* back wall: window, frame, clock */
  const wtex=ctex(256,320,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0c1626');gr.addColorStop(1,'#1c2536');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#dfe7f3';g.beginPath();g.arc(190,70,16,0,7);g.fill();g.strokeStyle='rgba(150,180,220,.5)';g.lineWidth=1.5;for(let i=0;i<90;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+22);g.stroke()}g.fillStyle='#060a10';for(let i=0;i<6;i++){g.beginPath();g.moveTo(i*52,h);g.lineTo(i*52+26,h-60-Math.random()*50);g.lineTo(i*52+52,h);g.fill()}});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(2,2.6),new THREE.MeshBasicMaterial({map:wtex,fog:false}));win.position.set(3.8,2.35,-4.37);rg.add(win);
  [[-1,0,.12,2.7],[1,0,.12,2.7]].forEach(([sx])=>B(rg,.12,2.8,.14,M.wood,3.8+sx*1.06,2.35,-4.34));
  B(rg,2.3,.12,.14,M.wood,3.8,3.72,-4.34);B(rg,2.3,.14,.2,M.wood,3.8,.98,-4.3);B(rg,.08,2.6,.1,M.wood,3.8,2.35,-4.35);B(rg,2,.08,.1,M.wood,3.8,2.5,-4.35);
  B(rg,.5,3.5,.3,M.red,2.35,2.25,-4.2);B(rg,.5,3.5,.3,M.red,5.25,2.25,-4.2);
  const wl=new THREE.PointLight(0x6f8fd0,.7,7,2);wl.position.set(3.8,2.4,-3.4);rg.add(wl);
  /* empty frame */
  B(rg,1.5,.1,.08,M.gold,.5,3.15,-4.38);B(rg,1.5,.1,.08,M.gold,.5,1.95,-4.38);B(rg,.1,1.3,.08,M.gold,-.2,2.55,-4.38);B(rg,.1,1.3,.08,M.gold,1.2,2.55,-4.38);
  B(rg,1.32,1.12,.04,new THREE.MeshStandardMaterial({color:0x1b1613,roughness:1}),.5,2.55,-4.4);
  /* clock */
  const ct=ctex(256,256,(g,w,h)=>{g.fillStyle='#e8dfca';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.strokeStyle='#2a1d16';g.lineWidth=6;g.beginPath();g.arc(128,128,118,0,7);g.stroke();g.fillStyle='#2a1d16';g.font='bold 26px serif';g.textAlign='center';g.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,k)=>{const a=k*Math.PI/6;g.fillText(t,128+Math.sin(a)*92,128-Math.cos(a)*92)});
    const ha=(11+32/60)*Math.PI/6,ma=32*Math.PI/30;g.lineCap='round';g.strokeStyle='#14100d';g.lineWidth=9;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(ha)*56,128-Math.cos(ha)*56);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(ma)*88,128-Math.cos(ma)*88);g.stroke();g.fillStyle='#8b1e24';g.beginPath();g.arc(128,128,7,0,7);g.fill();
    g.strokeStyle='rgba(30,20,15,.7)';g.lineWidth=2;g.beginPath();g.moveTo(170,40);g.lineTo(150,90);g.lineTo(176,120);g.lineTo(158,168);g.stroke();g.beginPath();g.moveTo(150,90);g.lineTo(118,86);g.stroke()});
  const cf=new THREE.Mesh(new THREE.TorusGeometry(.5,.06,10,40),M.gold);cf.position.set(-2.1,2.9,-4.3);rg.add(cf);
  const cd=new THREE.Mesh(new THREE.CircleGeometry(.5,40),new THREE.MeshStandardMaterial({map:ct,roughness:.5}));cd.position.set(-2.1,2.9,-4.3);rg.add(cd);
  /* desk */
  B(rg,3.6,.14,1.5,M.wood,0,.98,-1.9);B(rg,.95,.9,1.3,M.wood,-1.3,.45,-1.9);B(rg,.95,.9,1.3,M.wood,1.3,.45,-1.9);B(rg,2.2,.7,.1,M.wood,0,.5,-2.55);
  B(rg,.05,.04,.04,M.gold,-1.3,.8,-1.22);
  /* drawer group */
  const dg=new THREE.Group();dg.position.set(1.3,0,-1.25);rg.add(dg);W3.drawer=dg;
  B(dg,.82,.3,.05,M.wood,0,.66,0);CY(dg,.025,.025,.05,M.gold,0,.66,.05,10,{rx:Math.PI/2});
  B(dg,.7,.12,.6,M.dark,0,.58,-.3);
  const rep=B(dg,.5,.01,.38,M.paper,0,.64,-.28,{ry:.1});W3.reportMesh=rep;
  /* papers */
  const pp=new THREE.Group();pp.position.set(-.9,1.06,-1.8);rg.add(pp);
  [[.0,.0,.15],[.12,.01,-.2],[-.1,.02,.4]].forEach(([x,y,r],k)=>B(pp,.55,.012,.4,k%2?M.paper:M.white,x,y,.02*k,{ry:r}));
  /* lamp */
  CY(rg,.2,.24,.04,M.metal,-1.3,1.07,-2.2,16);CY(rg,.02,.02,.5,M.gold,-1.3,1.3,-2.2,8);
  const shade=new THREE.Mesh(new THREE.ConeGeometry(.3,.26,20,1,true),new THREE.MeshStandardMaterial({color:0x2c6b4a,emissive:0x1f5a38,emissiveIntensity:.8,side:THREE.DoubleSide}));shade.position.set(-1.3,1.6,-2.2);rg.add(shade);
  const lamp=new THREE.PointLight(0xffc27a,2.0,11,1.6);lamp.position.set(-1.3,1.5,-2.2);lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.bias=-.0008;rg.add(lamp);
  const lg=glowSprite('rgba(255,200,120,0.55)');lg.scale.set(1.4,1.4,1.4);lg.position.set(-1.3,1.5,-2.2);lg.material.depthTest=true;rg.add(lg);
  /* glass + spill */
  const gl=CY(rg,.07,.05,.13,M.glass,-.15,1.1,-1.6,14);const sp=new THREE.Mesh(new THREE.CircleGeometry(.3,24),new THREE.MeshStandardMaterial({color:0x4a1216,roughness:.2,transparent:true,opacity:.85}));sp.rotation.x=-Math.PI/2;sp.position.set(.05,1.056,-1.55);rg.add(sp);
  for(let k=0;k<4;k++)B(rg,.05,.015,.035,M.glass,.2+k*.08,1.06,-1.5+k*.05,{ry:k});
  /* overturned chair */
  const ch=new THREE.Group();ch.position.set(2.7,.4,-.7);ch.rotation.set(0,.5,1.35);rg.add(ch);
  B(ch,.8,.1,.8,M.leather,0,0,0);B(ch,.8,.95,.1,M.leather,0,.5,-.4);[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]].forEach(([x,z])=>B(ch,.07,.7,.07,M.wood,x,-.4,z));
  /* lights from ceiling center for fill */
  const fill=new THREE.PointLight(0xffd2a0,.35,12,2);fill.position.set(0,3.5,1);rg.add(fill);
  /* items */
  addItem('clock',0,hitBox(1.2,1.2,.4,-2.1,2.9,-4.1),[-2.1,3.6,-4],[-2.1,2.9,-1.6],[-2.1,2.9,-4.3],'Stopped clock');
  addItem('papers',0,hitBox(.9,.3,.7,-.9,1.1,-1.8),[-.9,1.45,-1.8],[-.9,1.75,-.5],[-.9,1.06,-1.8],'Desk papers');
  addItem('drawer',0,hitBox(.9,.4,.5,1.3,.66,-1.1),[1.3,1.2,-1.1],[1.3,1.15,.7],[1.3,.62,-1.45],'Desk drawer');
}

/* ===== HALLWAY ===== */
function hallway(rg){
  indoorShell(rg,M.floor,true,true);
  const rn=new THREE.Mesh(new THREE.PlaneGeometry(14,2.2),M.rug);rn.rotation.x=-Math.PI/2;rn.position.set(0,.012,.6);rn.material=M.rug.clone();rn.material.map=M.rug.map.clone();rn.material.map.repeat.set(6,1);rn.material.map.needsUpdate=true;rg.add(rn);
  /* doors on back wall */
  [-4.4,4.4].forEach(x=>{B(rg,1.4,2.8,.12,M.dark,x,1.4,-4.38);B(rg,1.6,.12,.18,M.wood,x,2.86,-4.36);B(rg,.1,.1,.1,M.gold,x+.5,1.2,-4.28)});
  B(rg,1.4,.14,.1,M.gold,0,2.9,-4.4);
  [-2.2,2.2].forEach(x=>{B(rg,.9,1.2,.06,M.gold,x,2.4,-4.38);B(rg,.78,1.08,.04,new THREE.MeshStandardMaterial({color:0x201a1a,roughness:1}),x,2.4,-4.4)});
  /* sconces */
  [-6,-2.9,2.9,6].forEach((x)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),new THREE.MeshStandardMaterial({color:0xffd9a0,emissive:0xffb35a,emissiveIntensity:1.4}));s.position.set(x,2.5,-4.2);rg.add(s)});
  const l1=new THREE.PointLight(0xffb36a,1.0,12,1.8);l1.position.set(-2.9,2.5,-3.4);rg.add(l1);const l2=new THREE.PointLight(0xffb36a,1.0,12,1.8);l2.position.set(2.9,2.5,-3.4);rg.add(l2);
  /* camera panel */
  const pg=new THREE.Group();pg.position.set(-1.0,1.6,-4.3);rg.add(pg);
  B(pg,.8,1.0,.12,M.metal,0,0,0);B(pg,.7,.9,.02,M.iron,0,0,.07);
  for(let i=0;i<6;i++){B(pg,.12,.06,.04,M.black,-.24+(i%3)*.24,.25-Math.floor(i/3)*.2,.1);const led=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),M.glow(0xff2a2a));led.position.set(-.24+(i%3)*.24,.34-Math.floor(i/3)*.2,.1);pg.add(led)}
  B(pg,.5,.14,.02,new THREE.MeshBasicMaterial({color:0x14301f}),0,-.3,.1);
  /* coat rack */
  CY(rg,.04,.05,2.2,M.wood,4.9,1.1,-3.7,10);for(let k=0;k<4;k++){B(rg,.34,.04,.04,M.wood,4.9+(k%2?.17:-.17),1.9+(k>1?.2:0),-3.7+(k%2?.0:.0),{ry:k*1.4})}
  CY(rg,.2,.25,.1,M.dark,4.9,.05,-3.7,12);
  const coat=new THREE.Group();coat.position.set(4.9,1.35,-3.6);rg.add(coat);
  B(coat,.55,1.0,.2,new THREE.MeshStandardMaterial({color:0x2a2c34,roughness:.9}),0,0,0,{rz:.04});B(coat,.14,.8,.16,new THREE.MeshStandardMaterial({color:0x24262d,roughness:.9}),-.36,-.05,0,{rz:.1});B(coat,.14,.8,.16,new THREE.MeshStandardMaterial({color:0x24262d,roughness:.9}),.36,-.05,0,{rz:-.1});B(coat,.14,.1,.04,M.red,.18,.35,.11);
  /* bench + table */
  B(rg,1.6,.08,.5,M.wood,-5.3,.8,-3.9);[[-.7],[.7]].forEach(([x])=>B(rg,.08,.8,.4,M.wood,-5.3+x,.4,-3.9));
  addItem('panel',1,hitBox(.9,1.1,.3,-1.0,1.6,-4.2),[-1.0,2.35,-4.1],[-1.0,1.6,-1.8],[-1.0,1.6,-4.3],'Security panel');
  addItem('coat',1,hitBox(.9,1.3,.5,4.9,1.3,-3.6),[4.9,2.25,-3.4],[4.7,1.5,-1.4],[4.9,1.3,-3.6],'Coat rack');
}

/* ===== KITCHEN ===== */
function kitchen(rg){
  indoorShell(rg,M.tile,true,true);
  B(rg,14,.04,.04,M.black,0,0,0,{cast:false});
  /* back counter */
  B(rg,10,.9,.9,M.counter,-1.5,.45,-4.0);B(rg,10.2,.08,1.0,M.dark,-1.5,.94,-4.0);B(rg,10,.8,.06,M.tile,-1.5,1.4,-4.45);
  /* stove + pot */
  B(rg,1.1,.04,.8,M.black,-4.4,.99,-4.0);CY(rg,.2,.18,.28,M.metal,-4.4,1.15,-4.0,18);CY(rg,.21,.21,.03,M.metal,-4.4,1.31,-4.0,18);
  B(rg,1.3,.7,.6,M.metal,-4.4,3.2,-4.1);
  /* island */
  B(rg,2.8,.88,1.1,M.counter,-.5,.44,-.8);B(rg,3,.08,1.2,M.dark,-.5,.92,-.8);
  /* hanging pans */
  B(rg,2.4,.04,.04,M.iron,0.8,3.0,-3.6);[-.8,0,.8].forEach((x,k)=>{CY(rg,.18,.15,.07,M.iron,.8+x,2.6,-3.6,14);B(rg,.03,.3,.03,M.iron,.8+x+.2,2.7,-3.6,{rz:.5})});
  /* window */
  const wt=ctex(128,160,(g,w,h)=>{g.fillStyle='#0c1626';g.fillRect(0,0,w,h);g.fillStyle='#dfe7f3';g.beginPath();g.arc(90,40,9,0,7);g.fill();g.strokeStyle='rgba(150,180,220,.5)';for(let i=0;i<40;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y+14);g.stroke()}});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.4),new THREE.MeshBasicMaterial({map:wt,fog:false}));win.position.set(4.2,2.4,-4.37);rg.add(win);B(rg,2,.1,.12,M.wood,4.2,3.15,-4.34);B(rg,2,.1,.12,M.wood,4.2,1.65,-4.34);B(rg,.1,1.5,.12,M.wood,3.2,2.4,-4.34);B(rg,.1,1.5,.12,M.wood,5.2,2.4,-4.34);
  /* shelves + shoebox + jars */
  B(rg,2.4,.06,.5,M.wood,-1.6+5.4,1.6,-4.2+0);B(rg,2.4,.06,.5,M.wood,3.8,2.2,-4.2);
  B(rg,.55,.18,.32,new THREE.MeshStandardMaterial({color:0x6b5a3a,roughness:.95}),3.4,1.72,-4.2);
  [0,1,2].forEach(k=>CY(rg,.09,.09,.28,M.glass,4.2+k*.28,2.37,-4.2,10));
  /* notepad */
  const np=B(rg,.32,.03,.42,M.paper,-1.8,.99,-3.85,{ry:.2});CY(rg,.01,.01,.2,M.black,-1.6,1.015,-3.9,6,{rz:Math.PI/2});
  const cl=new THREE.PointLight(0xffe0b0,1.1,12,1.8);cl.position.set(0,3.5,-.5);rg.add(cl);
  const l2=new THREE.PointLight(0xffc27a,.7,8,1.8);l2.position.set(-3.2,2.2,-3.2);rg.add(l2);
  addItem('service',2,hitBox(.6,.2,.7,-1.8,1.0,-3.85),[-1.8,1.45,-3.85],[-1.8,1.7,-2.4],[-1.8,1.0,-3.85],'Service pad');
  addItem('pantry',2,hitBox(.8,.4,.55,3.4,1.75,-4.2),[3.4,2.15,-4.1],[3.4,1.8,-2.6],[3.4,1.75,-4.2],'Pantry tin');
}

/* ===== BALCONY ===== */
function balcony(rg){
  outdoorGround(rg,M.stone,14,9);
  const big=new THREE.Mesh(new THREE.PlaneGeometry(120,80),M.grass);big.rotation.x=-Math.PI/2;big.position.set(0,-.6,-48);rg.add(big);
  /* rail */
  B(rg,12.4,.1,.16,M.iron,0,1.1,-3.4);B(rg,12.4,.06,.1,M.iron,0,.3,-3.4);
  for(let i=-7;i<=7;i++)B(rg,.06,1.05,.06,M.iron,i*.8,.6,-3.4,{cast:false});
  B(rg,.3,1.2,.3,M.stone,-6.4,.6,-3.4);B(rg,.3,1.2,.3,M.stone,6.4,.6,-3.4);
  /* chair + table */
  const tb=new THREE.Group();tb.position.set(3.4,0,-1.4);rg.add(tb);
  CY(tb,.45,.45,.05,M.iron,0,.75,0,18);CY(tb,.04,.04,.75,M.iron,0,.38,0,8);CY(tb,.25,.3,.05,M.iron,0,.03,0,12);
  const phone=B(tb,.12,.012,.24,M.black,.1,.79,.05,{ry:.4});
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.1,.21),M.glow(0x5aa0e8));scr.rotation.x=-Math.PI/2;scr.position.set(.1,.797,.05);scr.rotation.z=.4;tb.add(scr);
  const pl=new THREE.PointLight(0x5aa0e8,.5,2,2);pl.position.set(.1,.95,.05);tb.add(pl);
  [[-1.2,.5],[1.1,.2]].forEach(([x,z],k)=>{const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=k?-.4:.5;tb.add(c);B(c,.55,.05,.55,M.iron,0,.5,0);B(c,.55,.6,.05,M.iron,0,.82,-.27);[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]].forEach(([a,b])=>B(c,.04,.5,.04,M.iron,a,.25,b))});
  /* lantern */
  const lan=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),new THREE.MeshStandardMaterial({color:0xffd9a0,emissive:0xffb35a,emissiveIntensity:1.6}));lan.position.set(-4.8,2.2,-3.2);rg.add(lan);B(rg,.04,.9,.04,M.iron,-4.8,2.75,-3.2);
  const ll=new THREE.PointLight(0xffc27a,1.1,10,1.6);ll.position.set(-4.4,2.2,-2.8);rg.add(ll);
  /* trees */
  for(let i=0;i<14;i++){const g=new THREE.Group();g.position.set(rnd(-14,14),0,rnd(-9,-16));rg.add(g);const h=rnd(4,8);CY(g,.2,.3,h*.45,M.black,0,h*.22-.5,0,6);const cn=new THREE.Mesh(new THREE.ConeGeometry(rnd(1.2,2),h*.8,7),new THREE.MeshStandardMaterial({color:0x060c09,roughness:1}));cn.position.y=h*.55;g.add(cn)}
  W3.railAnchor=new THREE.Group();W3.railAnchor.position.set(-1.0,1.16,-3.4);rg.add(W3.railAnchor);
  addItem('rail',3,hitBox(.9,.5,.6,-1.0,1.2,-3.4),[-1.0,1.7,-3.3],[-1.0,1.55,-2.0],[-1.0,1.14,-3.4],'Balcony ledge');
  addItem('phone',3,hitBox(.5,.3,.6,3.5,.9,-1.35),[3.5,1.3,-1.3],[3.5,1.5,-.3],[3.5,.8,-1.35],"Ethan's phone");
}

/* case-specific object on the rail */
function buildRailItem(c){
  const a=W3.railAnchor;
  while(a.children.length)a.remove(a.children[0]);
  const T=(w,h,d,mat,x,y,z,o)=>B(a,w,h,d,mat,x,y,z,o);
  const cr=new THREE.MeshStandardMaterial({color:0xb01c2e,roughness:.7});
  if(c==='olivia'){T(.012,.32,.012,cr,0,-.12,.02);T(.012,.2,.012,cr,.03,-.07,.02,{rz:.3})}
  if(c==='daniel'){T(.012,.28,.012,new THREE.MeshStandardMaterial({color:0x6a1018}),0,-.1,.02);for(let k=0;k<5;k++)T(.03,.012,.03,new THREE.MeshStandardMaterial({color:0x7a7a7a}),-.1+k*.05,.06,-.04,{ry:k})}
  if(c==='margaret'){const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,8,20),M.gold);t.position.set(0,.02,0);a.add(t);[0,1,2].forEach(k=>B(a,.025,.1,.008,M.gold,-.05+k*.05,-.07,0))}
  if(c==='ethan')T(.09,.06,.03,M.metal,0,.04,0);
  if(c==='victor'){const p=CY(a,.01,.01,.16,M.black,0,.01,0,8,{rz:Math.PI/2});CY(a,.012,.012,.02,M.gold,.04,.01,0,8,{rz:Math.PI/2})}
  if(c==='sofia'){T(.1,.02,.08,M.white,0,.02,0);[0,1,2,3].forEach(k=>T(.015,.015,.06,M.white,-.04+k*.025,.02,-.06))}
}

/* ===== GATE ===== */
function gate(rg){
  outdoorGround(rg,M.grass,14,9);
  const big=new THREE.Mesh(new THREE.PlaneGeometry(120,80),M.grass);big.rotation.x=-Math.PI/2;big.position.set(0,-.02,-48);rg.add(big);
  const path=new THREE.Mesh(new THREE.PlaneGeometry(2.4,9),M.stone);path.rotation.x=-Math.PI/2;path.position.set(0,.012,0);rg.add(path);
  /* gate */
  B(rg,.7,3.4,.7,M.stone,-2.6,1.7,-3.8);B(rg,.7,3.4,.7,M.stone,2.6,1.7,-3.8);B(rg,.9,.2,.9,M.stone,-2.6,3.45,-3.8);B(rg,.9,.2,.9,M.stone,2.6,3.45,-3.8);
  for(let i=-8;i<=8;i++)B(rg,.06,2.8,.06,M.iron,i*.28,1.45,-3.8);B(rg,4.7,.1,.1,M.iron,0,2.6,-3.8);B(rg,4.7,.1,.1,M.iron,0,.4,-3.8);
  const arc=new THREE.Mesh(new THREE.TorusGeometry(2.35,.05,8,30,Math.PI),M.iron);arc.position.set(0,2.8,-3.8);rg.add(arc);
  /* keypad + LED */
  const kp=B(rg,.28,.4,.1,M.metal,-1.9,1.3,-3.38);const led=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),M.glow(0x40e070));led.position.set(-1.9,1.45,-3.31);rg.add(led);
  /* lamp post */
  CY(rg,.06,.08,3.1,M.iron,3.7,1.55,-1.4,10);const lb=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),new THREE.MeshStandardMaterial({color:0xffe2b0,emissive:0xffb35a,emissiveIntensity:2}));lb.position.set(3.7,3.2,-1.4);rg.add(lb);
  const lamp=new THREE.PointLight(0xffc27a,1.9,14,1.5);lamp.position.set(3.5,3.1,-1.3);rg.add(lamp);
  const gl=glowSprite('rgba(255,200,120,0.6)');gl.scale.set(2.4,2.4,2.4);gl.position.set(3.7,3.2,-1.4);rg.add(gl);
  /* bench */
  const bn=new THREE.Group();bn.position.set(-3.2,0,-.8);bn.rotation.y=.3;rg.add(bn);
  B(bn,1.7,.08,.5,M.wood,0,.5,0);B(bn,1.7,.5,.06,M.wood,0,.85,-.22);[[-.7],[.7]].forEach(([x])=>B(bn,.08,.5,.4,M.iron,x,.25,0));
  for(let k=0;k<5;k++)B(rg,.12,.01,.09,M.paper,-3.6+k*.12+rnd(-.04,.04),.018,-.1+rnd(-.2,.3),{ry:rnd(0,3)});
  /* hedges */
  [-5.6,5.6].forEach(x=>B(rg,1.6,1.6,7,new THREE.MeshStandardMaterial({color:0x0f2a1a,roughness:1}),x,.8,-.5));
  for(let i=0;i<10;i++){const g=new THREE.Group();g.position.set(rnd(-14,14),0,rnd(-10,-18));rg.add(g);const h=rnd(5,9);CY(g,.25,.35,h*.4,M.black,0,h*.2,0,6);const cn=new THREE.Mesh(new THREE.ConeGeometry(rnd(1.3,2.2),h*.8,7),new THREE.MeshStandardMaterial({color:0x060c09,roughness:1}));cn.position.y=h*.55;g.add(cn)}
  const fl=new THREE.PointLight(0xffd0a0,.45,8,2);fl.position.set(0,2.4,1.5);rg.add(fl);
  addItem('gatelog',4,hitBox(.5,.7,.4,-1.9,1.3,-3.4),[-1.9,1.85,-3.3],[-1.6,1.5,-1.7],[-1.9,1.3,-3.4],'Gate terminal');
  addItem('bench',4,hitBox(1.8,.7,.8,-3.3,.5,-.8),[-3.2,1.3,-.8],[-3.0,1.7,1.2],[-3.4,.4,-.8],'Garden bench');
}

/* ---------- control + loop ---------- */
function bindInput(cv){
  let drag=null;
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,moved:0,yaw:W3.look.yaw,pitch:W3.look.pitch};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{
    if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved=Math.max(drag.moved,Math.abs(dx)+Math.abs(dy));
      if(!W3.inspecting&&!W3.busy){W3.look.yaw=clamp(drag.yaw+dx*.004,-1.1,1.1);W3.look.pitch=clamp(drag.pitch+dy*.003,-.5,.5)}return}
    pick(e,false);
  });
  cv.addEventListener('pointerup',e=>{cv.style.cursor='grab';if(drag&&drag.moved<6)pick(e,true);drag=null});
  cv.addEventListener('pointerleave',()=>{const t=$('#tip');if(t)t.hidden=true});
}
function pick(e,click){
  if(!G||W3.busy||W3.inspecting)return;
  const r=W3.canvas.getBoundingClientRect();
  const v=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
  W3.ray.setFromCamera(v,W3.cam);
  const hits=W3.ray.intersectObjects(W3.rg[W3.room].children.filter(o=>o.userData&&o.userData.itemId),false);
  const tip=$('#tip');
  if(hits.length){const id=hits[0].object.userData.itemId;
    if(click){inspect3(id);return}
    if(tip){tip.hidden=false;tip.textContent=W3.items[id].name;tip.style.left=(e.clientX-r.left+14)+'px';tip.style.top=(e.clientY-r.top+14)+'px'}
    W3.canvas.style.cursor='pointer';
  }else{if(tip)tip.hidden=true;W3.canvas.style.cursor='grab'}
}
function tw(obj,to,dur,ease=easeIO){
  return new Promise(res=>{const from={};for(const k in to)from[k]=obj[k];W3.tweens.push({obj,from,to,dur:dur*1000,t0:performance.now(),ease,res})});
}
function stepTweens(now){
  for(let i=W3.tweens.length-1;i>=0;i--){const t=W3.tweens[i];const p=clamp((now-t.t0)/t.dur,0,1),e=t.ease(p);
    for(const k in t.to)t.obj[k]=t.from[k]+(t.to[k]-t.from[k])*e;
    if(p>=1){W3.tweens.splice(i,1);t.res()}}
}
function homeOf(ri){return {x:ri*ROOM_X,y:HOME_Y,z:HOME_Z,yaw:0,pitch:0}}
function loop(now){
  if(!W3.running)return;requestAnimationFrame(loop);
  stepTweens(now);
  const S=W3.S,cam=W3.cam;
  W3.lv.yaw+=(W3.look.yaw-W3.lv.yaw)*.15;W3.lv.pitch+=(W3.look.pitch-W3.lv.pitch)*.15;
  const t=now/1000;
  const bob=W3.walking?Math.sin(t*10)*.045:Math.sin(t*.9)*.006;
  cam.position.set(S.x+(W3.inspecting?0:Math.sin(t*.4)*.02),S.y+bob,S.z);
  cam.rotation.y=S.yaw+W3.lv.yaw;cam.rotation.x=S.pitch+W3.lv.pitch;
  W3.flash.position.copy(cam.position);
  const outdoor=S.x>36;W3.rain.visible=outdoor||(S.x<8&&S.z>3.6);
  if(W3.rain.visible){const a=W3.rain.geometry.attributes.position.array;
    for(let i=0;i<W3.rainN;i++){const k=i*6;a[k+1]-=.35;a[k+4]-=.35;if(a[k+1]<0){const y=9;a[k+1]=y;a[k+4]=y-.5}}
    W3.rain.geometry.attributes.position.needsUpdate=true;W3.rain.position.set(S.x,0,0)}
  for(const id in W3.markers){const m=W3.markers[id],seen=G&&G.found[id],p=1+Math.sin(t*3+m.position.x)*.15;
    m.visible=!W3.inspecting&&W3.items[id].ri===W3.room&&!W3.busy;const sc=(seen?.3:.5)*p;m.scale.set(sc,sc,sc);m.material.opacity=seen?.45:1}
  if(W3.busy||W3.frames++<4)W3.r.shadowMap.needsUpdate=true;
  W3.r.render(W3.scene,cam);
}
function resize3(){
  const st=$('#stage');if(!st||!W3.ok)return;const w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;
  W3.r.setSize(w,h,false);W3.cam.aspect=w/h;W3.cam.fov=w/h<1?78:64;W3.cam.updateProjectionMatrix();
}
function start3(){if(!W3.ok||W3.running)return;W3.running=true;requestAnimationFrame(loop)}
function stop3(){W3.running=false}

/* ---------- gameplay hooks ---------- */
function reset3(){
  W3.busy=false;W3.inspecting=null;W3.walking=false;W3.tweens.length=0;W3.room=0;W3.look.yaw=W3.look.pitch=0;
  Object.assign(W3.S,homeOf(0));
  if(W3.drawer)W3.drawer.position.z=-1.25;
  buildRailItem('ethan');
}
async function toHome(){const h=homeOf(W3.room);await tw(W3.S,{x:h.x,y:h.y,z:h.z,yaw:h.yaw,pitch:h.pitch},.8)}
async function walkTo(ri){
  if(W3.busy||ri===W3.room)return;
  W3.busy=true;closeInspectUI();
  if(W3.inspecting){W3.inspecting=null}
  await toHome();
  W3.look.yaw=W3.look.pitch=0;
  const dir=ri>W3.room?1:-1,dist=Math.abs(ri-W3.room);
  await tw(W3.S,{yaw:-dir*Math.PI/2},.5);
  W3.walking=true;
  await tw(W3.S,{x:ri*ROOM_X},clamp(1.1+dist*.9,1.6,4.2),easeIO);
  W3.walking=false;W3.room=ri;
  await tw(W3.S,{yaw:0},.6);
  W3.busy=false;syncChips();
}
async function inspect3(id){
  if(W3.busy||W3.items[id].ri!==W3.room)return;W3.busy=true;
  const it=W3.items[id],[px,py,pz]=it.camP,[tx,ty,tz]=it.camT;
  const yaw=Math.atan2(-(tx-px),-(tz-pz)),pitch=Math.atan2(ty-py,Math.hypot(tx-px,tz-pz));
  W3.look.yaw=W3.look.pitch=0;
  W3.inspecting=id;
  await tw(W3.S,{x:px,y:py,z:pz,yaw,pitch},1.0);
  const locked=id==='drawer'&&!G.keyFound;
  if(id==='drawer'&&!locked)await tw(W3.drawer.position,{z:-.85},.5);
  W3.busy=false;
  if(locked){openLockedUI()}else{markFound(id);openInspectUI(id)}
}
async function leave3(){
  if(!W3.inspecting||W3.busy)return;W3.busy=true;
  const id=W3.inspecting;closeInspectUI();
  if(W3.drawer.position.z>-1.2)await tw(W3.drawer.position,{z:-1.25},.35);
  W3.inspecting=null;await toHome();W3.busy=false;
}
function syncChips(){document.querySelectorAll('.chip3').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.r===W3.room)))}

/* ================= 3D UI ================= */
function clockSVG(){
  return `<svg viewBox="0 0 200 200" width="150" height="150" role="img" aria-label="Clock face stopped at 11:32"><circle cx="100" cy="100" r="96" fill="#e8dfca" stroke="#2a1d16" stroke-width="6"/>${[...Array(12)].map((_,k)=>{const a=k*Math.PI/6;return `<line x1="${100+Math.sin(a)*80}" y1="${100-Math.cos(a)*80}" x2="${100+Math.sin(a)*88}" y2="${100-Math.cos(a)*88}" stroke="#2a1d16" stroke-width="${k%3?2:4}"/>`}).join('')}<path d="M138 18L120 62L146 92L128 140" fill="none" stroke="#3a2a22" stroke-width="2" opacity=".75"/><path d="M120 62L92 58" stroke="#3a2a22" stroke-width="1.5" opacity=".7" fill="none"/><line x1="100" y1="100" x2="87.9" y2="51.5" stroke="#14100d" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="84.2" y2="174.3" stroke="#14100d" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#8b1e24"/></svg>`;
}
function closeup(id){
  const it=ITEMS.find(i=>i.id===id);
  const row=(a,b,c)=>`<div class="r"><span>${a}</span><span>${b}</span>${c!==undefined?`<span>${c}</span>`:''}</div>`;
  const art={
   clock:`<div class="cu clock">${clockSVG()}<div class="cap2">Stopped · 11:32 PM · back cover open · brass key taped inside</div></div>`,
   drawer:`<div class="cu mono"><h4>VOICE RECORDER · 11:38</h4><p>ALEXANDER: Victor. I checked the signatures. Tomorrow, the bank gets everything.</p><p>VICTOR: Give me the recorder.</p><p>ALEXANDER: Put the paperweight down.</p><p class="small">Recording ends abruptly at 11:39.</p></div>`,
   panel:`<div class="cu mono"><h4>HALL CUPBOARD · CAMERA CONTROLLER</h4>${row('23:32:04','<b class="red">MANUAL SHUTDOWN</b>','local')}${row('23:47:04','AUTO RESTART','scheduled')}<p class="small">Command source: inside the house.</p></div>`,
   phone:`<div class="cu phone"><h4>CALL LOG</h4>${row('Outgoing','11:30 PM','<b>4 min</b>')}${row('Missed','11:08 PM','Dad')}${row('Missed','10:51 PM','Dad')}</div>`,
   gatelog:`<div class="cu mono"><h4>GATE TERMINAL · LOG</h4>${row('23:38','INTERCOM','driver → D. Cross')}${row('23:41','CONNECTION ENDS','')}${gateFull()?row('23:52','<b class="red">VEHICLE EXIT</b>','D. Cross'):row('23:5?','—','no exit yet')}</div>`
  };
  return art[id]||`<div class="cu pad"><h4>${esc(it.name.toUpperCase())}</h4><p class="hand">${hl(it.text)}</p></div>`;
}
function sideHTML(){
  const cur=G.cur==='locked'?{kind:'lock',name:'Locked drawer',text:`The drawer is locked. Alexander kept the key close. Look around the study.`}:(G.cur?ITEMS.find(i=>i.id===G.cur):null);
  return `<div class="box">${cur?`<span class="tag ${cur.kind==='clue'?'clue':''}">${cur.kind==='clue'?'Clue '+cur.n+' of 5':cur.kind==='lock'?'Locked':'Detail'}</span><h3>${esc(cur.name)}</h3><p style="margin:0">${hl(cur.id?itemText(cur):cur.text)}</p>`:`<h3>Walk the manor</h3><p class="muted" style="margin:0">Five objects across the house are real clues. Other things you find are details that may explain someone's behaviour. Lies are not proof of murder.</p>`}</div>
  <div class="box"><h3>Progress</h3><p style="margin:0" class="muted">Clues ${clueCount()} of 5. Details ${detailCount()} of 6.</p></div>`;
}
function markFound(id){
  G.found[id]=true;G.cur=id;if(id==='clock')G.keyFound=true;
  const side=$('#side');if(side)side.innerHTML=sideHTML();
  const c=$('#clues');if(c)c.textContent='Clues '+clueCount()+' / 5';
  updateBadges();
}
function openLockedUI(){
  const el=$('#inspect');if(!el)return;G.cur='locked';
  const side=$('#side');if(side)side.innerHTML=sideHTML();
  el.innerHTML=`<div class="insp-art"><div class="cu"><h4>LOCKED DRAWER</h4><p>The brass lock does not move.</p><p class="small">Somewhere in this room there may be a key.</p></div></div>
   <div class="insp-txt"><span class="tag">Locked</span><h3>Desk drawer</h3><p>The drawer is locked. Alexander kept the key close. Look around the study.</p><button class="btn" data-act="leave3">Step back</button></div>`;
  el.hidden=false;const b=el.querySelector('button');if(b)b.focus({preventScroll:true});
}
function openInspectUI(id){
  const it=ITEMS.find(i=>i.id===id),el=$('#inspect');if(!el||!it)return;
  const key=id==='clock'?`<p class="hint">You found a small brass key. It might open the desk drawer.</p>`:'';
  el.innerHTML=`<div class="insp-art">${closeup(id)}</div>
   <div class="insp-txt"><span class="tag ${it.kind==='clue'?'clue':''}">${it.kind==='clue'?'Clue '+it.n+' of 5':'Detail'}</span><h3>${esc(it.name)}</h3><p>${hl(itemText(it))}</p>${key}
   <button class="btn" data-act="leave3">Step back</button></div>`;
  el.hidden=false;
  const b=el.querySelector('button');if(b)b.focus({preventScroll:true});
}
function closeInspectUI(){const el=$('#inspect');if(el){el.hidden=true;el.innerHTML=''}}

let roObs=null;
function vRooms(el){
  if(!init3D()||!W3.ok){return vRooms2D(el)}
  if(W3.inspecting||W3.busy){
    W3.tweens.length=0;W3.busy=false;W3.walking=false;W3.inspecting=null;
    if(W3.drawer)W3.drawer.position.z=-1.25;
    Object.assign(W3.S,homeOf(W3.room));W3.look.yaw=W3.look.pitch=0;
  }
  G.room=ROOMS[W3.room][0];
  el.innerHTML=`
  <div class="rooms" role="group" aria-label="Rooms">${ROOMS.map(([k,l],i)=>roomTab(k,l,W3.room===i,`data-act="walk" data-r="${i}"`,'chip3')).join('')}</div>
  <div class="split">
    <div class="scene-col"><div class="stage" id="stage">
      <div class="cap" id="roomcap">${esc(ROOMS[W3.room][1].toUpperCase())}</div>
      <div class="tip" id="tip" hidden></div>
      <div class="inspect" id="inspect" hidden></div>
      <div class="drag-hint">Drag to look around · click a glowing marker to examine · ← → to walk</div>
    </div>
    <p class="hint" style="margin-top:10px">A stylized 3D model of Reed Manor. Walk between rooms with the buttons above and examine anything that glows.</p></div>
    <div class="side" id="side">${sideHTML()}</div>
  </div>`;
  const st=$('#stage');st.prepend(W3.canvas);
  resize3();
  if(roObs)roObs.disconnect();
  if(window.ResizeObserver){roObs=new ResizeObserver(resize3);roObs.observe(st)}
  W3.frames=0;
  start3();
}
async function doWalk(ri){
  await walkTo(ri);
  G.room=ROOMS[W3.room][0];
  const c=$('#roomcap');if(c)c.textContent=ROOMS[W3.room][1].toUpperCase();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||!G||G.ended)return;
  if(b.dataset.act==='walk'){if(W3.ok)doWalk(+b.dataset.r)}
  else if(b.dataset.act==='leave3'){leave3()}
});
document.addEventListener('keydown',e=>{
  if(!G||G.ended||G.view!=='rooms'||!W3.ok||!$('#stage'))return;
  if(e.key==='Escape'){leave3()}
  else if(!W3.inspecting&&!W3.busy&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){
    const ni=W3.room+(e.key==='ArrowRight'?1:-1);if(ni>=0&&ni<ROOMS.length){e.preventDefault();doWalk(ni)}
  }
});

/* ================= OPENING CINEMATIC ================= */
let CINE=null,CINE_A=null;
function sfxThunder(ac){if(!ac)return;try{const t=ac.currentTime,n=ac.sampleRate*2.2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=260;const g=ac.createGain();g.gain.value=.9;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t)}catch(e){}}
function sfxScream(ac){if(!ac)return;try{const t=ac.currentTime,o=ac.createOscillator(),o2=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter(),g=ac.createGain();
  o.type='sawtooth';o2.type='square';f.type='bandpass';f.frequency.value=1500;f.Q.value=1.1;
  o.frequency.setValueAtTime(520,t);o.frequency.linearRampToValueAtTime(1050,t+.22);o.frequency.linearRampToValueAtTime(880,t+1.2);o.frequency.linearRampToValueAtTime(420,t+1.7);
  o2.frequency.setValueAtTime(1040,t);o2.frequency.linearRampToValueAtTime(2100,t+.22);o2.frequency.linearRampToValueAtTime(1760,t+1.2);o2.frequency.linearRampToValueAtTime(840,t+1.7);
  lfo.frequency.value=7;lg.gain.value=28;lfo.connect(lg);lg.connect(o.frequency);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.28,t+.05);g.gain.setValueAtTime(.28,t+1.2);g.gain.linearRampToValueAtTime(0,t+1.8);
  o.connect(f);o2.connect(f);f.connect(g);g.connect(ac.destination);[o,o2,lfo].forEach(x=>x.start(t));[o,o2,lfo].forEach(x=>x.stop(t+1.9))}catch(e){}}

function noiseBuf(ac,sec){const n=ac.sampleRate*sec,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
function cineAudio(ac){
  if(!ac)return null;
  try{
    if(ac.state==='suspended')ac.resume();
    const A={ac,nodes:[]},t=ac.currentTime;
    const master=ac.createGain();master.gain.value=1;master.connect(ac.destination);A.master=master;
    /* rain bed */
    const rs=ac.createBufferSource();rs.buffer=noiseBuf(ac,3);rs.loop=true;
    const rh=ac.createBiquadFilter();rh.type='highpass';rh.frequency.value=900;
    const rl=ac.createBiquadFilter();rl.type='lowpass';rl.frequency.value=7000;
    const rg=ac.createGain();rg.gain.setValueAtTime(0,t);rg.gain.linearRampToValueAtTime(.16,t+2);
    rs.connect(rh);rh.connect(rl);rl.connect(rg);rg.connect(master);rs.start(t);A.rain=rg;A.nodes.push(rs);
    /* distant wind */
    const ws=ac.createBufferSource();ws.buffer=noiseBuf(ac,4);ws.loop=true;
    const wf=ac.createBiquadFilter();wf.type='bandpass';wf.frequency.value=350;wf.Q.value=.8;
    const wl=ac.createOscillator();wl.frequency.value=.15;const wlg=ac.createGain();wlg.gain.value=180;wl.connect(wlg);wlg.connect(wf.frequency);
    const wg=ac.createGain();wg.gain.value=.12;ws.connect(wf);wf.connect(wg);wg.connect(master);ws.start(t);wl.start(t);A.nodes.push(ws,wl);
    /* music: dark drone + dissonant pad + rising pulse + eerie high line */
    const mg=ac.createGain();mg.gain.setValueAtTime(0,t);mg.gain.linearRampToValueAtTime(.5,t+4);mg.connect(master);A.music=mg;
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(180,t);lp.frequency.linearRampToValueAtTime(900,t+16);lp.connect(mg);
    [[55,'sawtooth'],[55.7,'sawtooth'],[82.4,'triangle'],[58.3,'sawtooth']].forEach(([f,ty],i)=>{const o=ac.createOscillator();o.type=ty;o.frequency.value=f;const g=ac.createGain();g.gain.value=i===3?.12:.2;o.connect(g);g.connect(lp);o.start(t);A.nodes.push(o)});
    const hi=ac.createOscillator();hi.type='sine';hi.frequency.setValueAtTime(740,t);hi.frequency.linearRampToValueAtTime(784,t+10);hi.frequency.linearRampToValueAtTime(698,t+20);
    const vib=ac.createOscillator();vib.frequency.value=5.5;const vg=ac.createGain();vg.gain.value=6;vib.connect(vg);vg.connect(hi.frequency);
    const hg=ac.createGain();hg.gain.setValueAtTime(0,t);hg.gain.linearRampToValueAtTime(.05,t+6);hg.gain.linearRampToValueAtTime(.12,t+18);hi.connect(hg);hg.connect(mg);hi.start(t);vib.start(t);A.nodes.push(hi,vib);
    const hi2=ac.createOscillator();hi2.type='sine';hi2.frequency.value=784*1.0595;const g2=ac.createGain();g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.035,t+10);g2.gain.linearRampToValueAtTime(.09,t+18);hi2.connect(g2);g2.connect(mg);hi2.start(t);A.nodes.push(hi2);
    /* heartbeat that speeds up */
    A.beat=true;
    (function beat(i,when){
      if(!A.beat)return;const tt=Math.max(when,ac.currentTime);
      [0,.18].forEach((off,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(k?70:90,tt+off);o.frequency.exponentialRampToValueAtTime(38,tt+off+.16);g.gain.setValueAtTime(0,tt+off);g.gain.linearRampToValueAtTime(k?.5:.75,tt+off+.01);g.gain.exponentialRampToValueAtTime(.001,tt+off+.2);o.connect(g);g.connect(mg);o.start(tt+off);o.stop(tt+off+.25)});
      const gap=Math.max(.55,1.35-i*.045);
      setTimeout(()=>beat(i+1,ac.currentTime+.05),gap*1000);
    })(0,t+3);
    A.cutMusic=()=>{A.beat=false;const n=ac.currentTime;mg.gain.cancelScheduledValues(n);mg.gain.setValueAtTime(mg.gain.value,n);mg.gain.linearRampToValueAtTime(0,n+.12)};
    A.fadeAll=(s=1.5)=>{A.beat=false;const n=ac.currentTime;master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(0,n+s);setTimeout(()=>{A.nodes.forEach(x=>{try{x.stop()}catch(e){}})},s*1000+100)};
    A.duck=(v,s)=>{const n=ac.currentTime;rg.gain.cancelScheduledValues(n);rg.gain.setValueAtTime(rg.gain.value,n);rg.gain.linearRampToValueAtTime(v,n+s)};
    return A;
  }catch(e){console.warn('audio',e);return null}
}
function startCine(){
  G.cine=true;
  let ac=null;try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  app.innerHTML=`<div class="wrap"><div class="stage cine" id="stage"><div class="lb lt"></div><div class="lb lbm"></div><div class="sub" id="sub" aria-live="polite"></div><button class="btn ghost skip" data-act="skipcine">Skip intro</button></div></div>`;
  const st=$('#stage');st.prepend(W3.canvas);resize3();
  if(roObs)roObs.disconnect();if(window.ResizeObserver){roObs=new ResizeObserver(resize3);roObs.observe(st)}
  W3.busy=true;W3.inspecting=null;W3.look.yaw=W3.look.pitch=0;W3.frames=0;start3();
  runCine(ac);
}
async function runCine(ac){
  const A=cineAudio(ac);CINE_A=A;
  const C={skip:false};CINE=C;
  const skipP=new Promise(r=>C.stop=r);
  const T=(to,d)=>Promise.race([tw(W3.S,to,d),skipP]);
  const wait=ms=>Promise.race([new Promise(r=>setTimeout(r,ms)),skipP]);
  const chk=()=>{if(C.skip)throw 0};
  const cap=(a,b)=>{const el=$('#sub');if(!el)return;el.innerHTML=a?`<b>${a}</b>${b?`<span>${b}</span>`:''}`:'';el.classList.toggle('on',!!a)};
  const set=o=>Object.assign(W3.S,o);
  const flick=async(n)=>{for(let i=0;i<n&&!C.skip;i++){W3.r.toneMappingExposure=.25;W3.flash.intensity=0;await wait(60+Math.random()*90);W3.r.toneMappingExposure=1.25;W3.flash.intensity=.55;await wait(70+Math.random()*160)}};
  const bolt=async()=>{W3.r.toneMappingExposure=3;await wait(90);W3.r.toneMappingExposure=1.25;await wait(110);W3.r.toneMappingExposure=2.2;await wait(70);W3.r.toneMappingExposure=1.25};
  try{
    set({x:56,y:1.5,z:7.5,yaw:0,pitch:.05});
    cap('REED MANOR','11:20 PM · You came for an apology.');
    await wait(1400);chk();bolt();sfxThunder(ac);
    const mid=wait(3600).then(()=>{if(!C.skip){bolt();sfxThunder(ac)}});
    await T({z:3.0,pitch:.08},6.5);chk();
    cap('');await wait(500);chk();
    set({x:21,y:1.5,z:3.4,yaw:-.45,pitch:0});
    cap('THE GUESTS','Six guests. Everyone is hiding something.');
    wait(2500).then(()=>{if(!C.skip){bolt();sfxThunder(ac)}});
    await T({x:33,yaw:.3},6);chk();
    cap('');await wait(400);chk();
    set({x:20,y:1.6,z:3.4,yaw:Math.PI/2,pitch:0});W3.walking=true;
    cap('11:32 PM','The cameras go dark.');
    flick(7);
    await T({x:8},5);chk();
    W3.walking=false;
    cap('11:47 PM');if(A){A.cutMusic();A.duck(.07,.3)}
    await wait(1100);chk();bolt();sfxScream(ac);
    $('#stage')&&$('#stage').classList.add('shake');
    await wait(500);chk();
    cap('A SCREAM FROM THE STUDY','Margaret has found Alexander.');
    set({x:6.6,y:1.6,z:3.4});
    await T({yaw:0},.9);chk();
    $('#stage')&&$('#stage').classList.remove('shake');
    await T({x:0.6,y:1.35,z:1.2,pitch:-.2},4);chk();
    cap('ALEXANDER REED IS DEAD','At 11:47, he is found in his study.');
    await wait(2800);chk();
    cap('','');await wait(500);chk();
    cap('Everyone remembers your argument at dinner.');
    await wait(3000);chk();
    cap('');await wait(500);chk();
    cap('WHO IS LYING?','The police arrive at midnight. You have ten minutes to find an explanation they can believe.');
    await wait(4200);
  }catch(e){}
  finishCine(ac);
}
function finishCine(ac){
  if(!G||!G.cine)return;
  if(CINE_A){CINE_A.fadeAll(1.2);CINE_A=null}
  W3.tweens.length=0;W3.walking=false;W3.busy=false;
  W3.r.toneMappingExposure=1.25;W3.flash.intensity=.55;
  reset3();G.cine=false;CINE=null;
  if(!G.practice&&!G.timer)G.timer=setInterval(tick,1000);
  render();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=skipcine]');if(b&&CINE){CINE.skip=true;CINE.stop()}});


/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act;
  if(a==='start'){window.__sel.practice=$('#practice').checked;window.__sel.tester=$('#tester').checked;newGame(window.__sel);return}
  if(a==='credits'){showCredits(G&&G.ended?'end':'intro');return}
  if(a==='creditsback'){if(CREDITS_FROM==='end'&&G&&G.ended)renderEnd();else intro();window.scrollTo(0,0);return}
  if(!G)return;
  if(a==='view'){G.view=b.dataset.v;G.confirm=false;render()}
  else if(a==='room'){G.room=b.dataset.r;G.cur=null;vRooms($('#main'))}
  else if(a==='look'){const id=b.dataset.i;if(id==='drawer'&&!G.keyFound){G.cur='locked'}else{G.found[id]=true;if(id==='clock')G.keyFound=true;G.cur=id}render()}
  else if(a==='sus'){G.sus=b.dataset.s;vSuspects($('#main'))}
  else if(a==='ask'){ask(b.dataset.k)}
  else if(a==='connect'){const c=b.dataset.c,s=G.bsel[c]||{};if(s.s&&s.r&&!G.board.some(x=>x.c===c&&x.s===s.s&&x.r===s.r)){G.board.push({c,s:s.s,r:s.r});G.bsel[c]={}}vNotebook($('#main'))}
  else if(a==='unlink'){G.board.splice(+b.dataset.i,1);vNotebook($('#main'))}
  else if(a==='accuse'){G.confirm=true;vAccuse($('#main'))}
  else if(a==='cancelconf'){G.confirm=false;vAccuse($('#main'))}
  else if(a==='confirmacc'){endGame({kind:'acc',sid:G.pickS,ev:G.pickE||[]})}
  else if(a==='review'){G.review=!G.review;renderEnd()}
  else if(a==='again'){newGame({practice:G.practice,tester:G.tester,noIntro:true})}
});
document.addEventListener('change',e=>{
  if(!G)return;
  const t=e.target;
  if(t.name==='sus'){G.pickS=t.value;const g=$('#go');g.disabled=false;g.textContent='Accuse '+S[t.value].name}
  if(t.name==='ev'){G.pickE=[...document.querySelectorAll('input[name=ev]:checked')].map(x=>x.value)}
  if(t.dataset&&t.dataset.bs){(G.bsel[t.dataset.bs]=G.bsel[t.dataset.bs]||{}).s=t.value}
  if(t.dataset&&t.dataset.br){(G.bsel[t.dataset.br]=G.bsel[t.dataset.br]||{}).r=t.value}
});
intro();

/* write every time as numbers, anywhere in the game text (11:30, not "eleven-thirty") */
(function(){
  let busy=false;
  function fix(root){
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
    while((n=w.nextNode())){const v=n.nodeValue,t=numTimes(v);if(t!==v)n.nodeValue=t}
  }
  const obs=new MutationObserver(()=>{if(busy)return;busy=true;try{fix(app)}finally{busy=false}});
  obs.observe(app,{childList:true,subtree:true,characterData:true});
  fix(app);
})();
