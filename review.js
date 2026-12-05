/* Review pages: checkmarks and % on tests already taken, and a question-by-question review of each
   attempt (his answer, the correct answer, the explanation, coaching tips, and overall feedback).
   Load after the main script and sim-2hr.js. Reads only the saved history; it never changes it. */
(function(){
  document.head.insertAdjacentHTML('beforeend',`<style>
  .done{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:99px;background:#e3f4ea;color:var(--good);font-size:13px;font-weight:700;vertical-align:middle}
  .test-card.taken{border-color:#9fd3b5}
  .fb{border-left:4px solid var(--good);background:#f3faf6;padding:12px 16px;border-radius:8px;margin:12px 0}
  .fb.auto{border-left-color:var(--blue);background:#f4f8fc}
  .fb h3{margin:0 0 6px;font-size:16px}.fb ul{margin:6px 0 0;padding-left:20px}
  .rq{border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:10px 0;background:white}
  .rq.wrong{border-left:5px solid var(--bad)}.rq.right{border-left:5px solid var(--good)}.rq.blank{border-left:5px solid #c9a227}
  .rq .opt{padding:5px 10px;border-radius:7px;margin:3px 0}
  .rq .opt.key{background:#e3f4ea;font-weight:700}.rq .opt.mine{background:#fbe5e5}
  .rq .why{margin-top:8px;font-size:15px}.rq .tip{margin-top:6px;padding:8px 10px;background:#fff7da;border-radius:7px;font-size:15px}
  .pill{font-size:13px;font-weight:700;padding:2px 8px;border-radius:99px}
  .pill.r{background:#e3f4ea;color:var(--good)}.pill.w{background:#fbe5e5;color:var(--bad)}.pill.b{background:#fff1c2;color:#7a5d00}
  .filter{margin:6px 0 4px}.filter button.active{background:var(--navy);color:white}
  </style>`);

  const pct=(a,b)=>b?Math.round(a/b*100):0;
  const totals=a=>{const r=a.results.reduce((n,x)=>n+x.correct,0),t=a.results.reduce((n,x)=>n+x.total,0);return {r,t,p:pct(r,t)}};
  const testOf=a=>T.find(x=>x.title===a.title);
  const local=s=>new Date(s).getTime();

  // Claude's notes on questions he has missed, keyed "title|section|question number".
  const COACH={
    'Mini Test 1|Language|2':'“Neither” means “neither one,” so it is singular: “Neither one <b>is</b> correct.” Ignore the “of the answers” in the middle.',
    'English Boost|Language|7':'This question was rewritten on Nov 21, after an attempt on Nov 19, so an earlier answer may have been checked against the new wording. The lesson still counts: “The reason … was because” says the same thing twice.',
    'Challenge Test 4|Quantitative Skills|5':'42 is only <i>part</i> of the number, so divide: 42 ÷ 0.35 = 120. Choosing 147 means multiplying 42 × 3.5. Always plug back in: 35% of 147 is about 51, not 42.',
    'Challenge Test 4|Quantitative Skills|6':'Only 15 seconds of math (13, 14, 12, 10). The clock got this one, not the question. When about 1 minute is left, fill in every blank.',
    'Challenge Test 4|Mathematics|2':'$36 is only the price after the discount: that is stopping one step early. Add the 10% tax: $36 + $3.60 = $39.60. Count the steps (“discount… <b>then</b> tax” is 2).',
    'Challenge Test 4|Language|2':'“Repeated” already means “done again,” so “again” is extra. On “clearest” or “most concise” questions, pick the shortest sentence that still makes sense.',
    'Challenge Test 4|Language|6':'Cheap is good, not durable is bad: the idea turns around, so you need a contrast word like <b>however</b>, not “for example.”',
    'Challenge Test 4|Language|8':'“o<b>cc</b>u<b>rr</b>ence” has two c’s and two r’s.',
    'Challenge Test 5|Verbal Skills|3':'verify, confirm, and substantiate all mean <i>prove it’s true</i> (sub-<b>stan</b>tiate → sub<b>stan</b>ce → solid proof). Speculate means <i>guess</i>.',
    'Challenge Test 5|Verbal Skills|6':'Use real words: “All dogs are animals. Some animals are fish.” Does that mean some dogs are fish? No! With “some,” you usually can’t connect the groups. Only pick what is <b>guaranteed</b>.',
    'Challenge Test 5|Quantitative Skills|5':'Left blank because of time. Divide: 84 ÷ 1.2 = 70. Watch for the trap 67.2, which is 84 minus 20%.',
    'Challenge Test 5|Quantitative Skills|6':'Left blank because of time. Shortcut: just compare length + width (12, 13, 12, 12). The biggest sum has the biggest perimeter.',
    'Challenge Test 5|Language|1':'Cover up “Jordan and”: “given to I” sounds wrong and “given to me” sounds right.',
    'Challenge Test 5|Language|2':'“Now” and “at this point in time” mean the same thing. The shortest complete sentence wins.',
    'Challenge Test 5|Language|4':'<b>A</b>ffect = <b>A</b>ction (verb). <b>E</b>ffect = <b>E</b>nd result (noun). “May ___” needs an action, so “affect.”',
  };

  // Claude's written review of the attempts sent so far (shown on attempts made before this was written).
  const REVIEWED_BEFORE=local('2026-12-04T16:30:00');
  const TEST_FEEDBACK={
    'Mini Test 1':'Nearly perfect, and fast. The only miss was subject–verb agreement: “Neither of the answers <b>is</b>.” “Neither” = “neither one,” which is singular.',
    'English Boost':'Verbal and Reading were perfect. The one Language miss (Q7) probably wasn’t a real mistake: that question was rewritten after this attempt, so the old answer was checked against the new version.',
    'Challenge Test 4':'Verbal and Reading were perfect. Quant: the clock ran out on Q6, and Q5 reversed the percent (multiplied instead of divided). Math: stopped one step early on discount + tax. Language: wordiness (“repeated again”), a contrast transition, and the double letters in “occurrence.” These questions sit at the harder end of the HSPT, so 81% at real pace is solid.',
    'Challenge Test 5':'Reading and Math were perfect, with plenty of time left. Quant: the clock ran out for the second test in a row, leaving 2 blanks. Guess after about 45 seconds, and fill every blank in the last minute. The Language misses are all rules you can memorize: “Jordan and <b>me</b>,” shortest sentence wins, and <b>a</b>ffect = <b>a</b>ction. Verbal: watch for the “must be true” logic trap.',
  };

  // Claude's written review of the first 2-hour simulation (Dec 4 evening).
  const SIM_REVIEW={title:'Full Simulation — 2 Hours',from:local('2026-12-04T16:30:00'),to:local('2026-12-05T06:00:00'),text:`
    <p><b>Huge wins:</b> Quant pacing is fixed. You answered all 44 with almost 2 minutes left (93%). Math 94%. Reading comprehension: 33 of 34 right.</p>
    <p><b>The big one: Language (56%) was mostly about how the question works, not about what you know.</b> These questions ask you to find the sentence with the <b>mistake</b>. You chose “No mistakes” 13 times when there was an error, and 7 times you picked a sentence that was correct. Many of these rules you already know (“Me and Carlos,” “affect/effect,” “Neither… were”). Read A, B, and C one at a time, ask “what’s wrong here?”, and choose D only if all three are clean. On the real test, “No mistakes” is right only once in a while.</p>
    <p><b>Opposite questions:</b> on abundant, conceal, obscure, and tranquil you chose the word that means the <b>same</b>. That is the trap. Say “opposite” to yourself before you answer.</p>
    <p><b>Words to review:</b> prudent (wise), vivid (clear), commence (begin), reprimand (scold), arduous (difficult), concise (brief), novice (beginner, opposite: expert), obscure (unknown, opposite: famous), tranquil (calm, opposite: turbulent).</p>
    <p><b>Math traps:</b> 0.25 × 0.4: count decimal places (2 + 1 = 3), so 100 → 0.100 = 0.1. Scale problems: change feet to inches <i>first</i> (16 ft = 192 in). Working backward: undo in reverse order (49 − 5, then ÷ 4).</p>
    <p><b>Don’t overthink:</b> “Maria > Jon > Lee” is simply true. Only “some” statements make things uncertain.</p>`};

  // Tips matched to the kinds of questions that were missed (any test, including future attempts).
  const TIPS=[
    [/first two statements|must be true|Therefore, no/i,'Logic: only pick what is <b>guaranteed</b>. With “some,” you usually can’t connect the groups. Test it with real words (dogs, animals, fish).'],
    [/series|comes next/i,'Number series: write the difference or ratio between each pair of terms. If that doesn’t work, look for two patterns that take turns.'],
    [/Examine \(a\)/,'Comparisons: work out (a), (b), and (c) as numbers first, write them down, then read the choices.'],
    [/(is|becomes|increased by \d+% is) \d+\. What (is|was) the (original )?number|of a number is|of what number/i,'Working backward from a percent: when you know the part or the new total, <b>divide</b>, then plug back in to check.'],
    [/then|plus|instead of|over 40|after/i,'Multi-step problems: count the steps first. Wrong choices are often the number you get if you stop halfway.',/Mathematics|Quantitative/],
    [/concise|clearest|wordy/i,'Wordiness: pick the shortest sentence that still says everything. “Again,” “at this point in time,” and “in my opinion, I think” are repeats.'],
    [/\b(Neither|Each of|One of|Either|Everyone|Everybody)\b/,'Agreement: “neither,” “each,” “one,” and “everyone” are singular, so use is/was/has. Cross out the “of …” phrase in the middle.',/Language/,true],
    [/\b(and I|and me|Me and|and I\.)\b/i,'Pronouns: cover up the other person (“Jordan and”) and read it: “given to me,” “I built.”',/Language/,true],
    [/\b(affect|effect)/i,'<b>A</b>ffect = <b>A</b>ction (verb). <b>E</b>ffect = <b>E</b>nd result (noun).',/Language/,true],
    [/transition|best completes the sentence/i,'Transitions: does the second idea add on (also, in addition, therefore) or turn around (however, but)?',/Language/],
    [/spelling/i,'Spelling: look hard at double letters (occurrence, committee, beginning, tomorrow) and “i before e except after c.”'],
    [/not belong/i,'Odd one out: decide what three of the words share, then find the one that breaks the pattern.'],
    [/ is to /,'Analogies: make a sentence for the first pair (“an author <i>writes</i> a novel”) and use the same sentence for the second pair.'],
    [/means the same|means the opposite|underlined word|closest in meaning/i,'Vocabulary: if you don’t know a word, look for a part you do know (sub-<b>stan</b>tiate → substance).'],
    [/passage|author|suggests|inferred|main purpose|main idea|title/i,'Reading: find the sentence in the passage that proves your answer before you pick it.',/Reading/],
  ];
  function tipsFor(sec,x){const text=x[0],all=x[0]+' '+x[1].join(' ');const out=[];
    for(const [re,tip,secRe,useOpts] of TIPS){if(secRe&&!secRe.test(sec))continue;if(re.test(useOpts?all:text))out.push(tip)}return out}

  // Per-question facts from an attempt.
  function rows(a,test){const out=[];test.sections.forEach((s,si)=>s.items.forEach((x,qi)=>{
    const id=`${si}-${qi}`,mine=a.answers[id],ev=(a.events||[]).filter(e=>e.id===id);
    out.push({s,si,qi,x,id,mine,ok:mine===x[2],ev,rightToWrong:mine!==x[2]&&ev.some(e=>e.answer===x[2]),first:ev[0]?Math.round(ev[0].at/1000):null})}));return out}

  function autoFeedback(a,test){
    const R=rows(a,test),{p}=totals(a),li=[],tips=new Map();
    const strong=a.results.filter(r=>pct(r.correct,r.total)>=90).map(r=>r.name);
    const weak=a.results.filter(r=>pct(r.correct,r.total)<75).map(r=>`${r.name} (${pct(r.correct,r.total)}%)`);
    if(strong.length)li.push(`Strong: <b>${strong.join(', ')}</b>.`);
    if(weak.length)li.push(`Needs work: <b>${weak.join(', ')}</b>.`);
    a.results.forEach(r=>{const blanks=r.total-r.answered;if(blanks)li.push(`${r.name}: <b>${blanks} left blank</b>${r.timedOut?' when time ran out':''}. In the last minute, fill in every blank. Wrong answers cost nothing.`);
      else if(r.elapsed!==undefined&&r.limit&&r.elapsed<r.limit*0.6&&pct(r.correct,r.total)<85)li.push(`${r.name}: finished with lots of time left but missed some. Use the spare time to recheck.`)});
    const nm=R.filter(q=>!q.ok&&q.mine&&q.x[1][3]==='No mistakes'&&q.mine==='D').length;
    if(nm>=2)li.push(`Language: you chose <b>“No mistakes” ${nm} times when one sentence had an error</b>. On these questions you are hunting for the WRONG sentence. Check A, B, and C one at a time, and pick D only if all three are clean.`);
    const pickedRight=R.filter(q=>!q.ok&&q.mine&&q.mine!=='D'&&q.x[1][3]==='No mistakes'&&q.x[2]!=='D').length;
    if(pickedRight>=2)li.push(`Language: ${pickedRight} times you picked a sentence that was actually <b>correct</b>. The question asks which one has the <b>mistake</b>.`);
    const opp=R.filter(q=>!q.ok&&/means the opposite/.test(q.x[0])).length;
    if(opp>=2)li.push(`Verbal: ${opp} “opposite” questions missed. The trap answer is always a word that means the <b>same</b>. Before you choose, say “opposite” to yourself.`);
    const rw=R.filter(q=>q.rightToWrong).length;if(rw)li.push(`You changed a <b>right answer to a wrong one ${rw} time${rw>1?'s':''}</b>. Only change an answer if you find a real mistake.`);
    R.filter(q=>!q.ok).forEach(q=>tipsFor(q.s.name,q.x).forEach(t=>tips.set(t,(tips.get(t)||0)+1)));
    const top=[...tips.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6);
    return `<div class="fb auto"><h3>Coach notes (${p}%)</h3><ul>${li.map(x=>`<li>${x}</li>`).join('')||'<li>Clean run. Nothing to fix here!</li>'}</ul>${top.length?`<p style="margin:10px 0 0"><b>Tips for the questions you missed:</b></p><ul>${top.map(([t,n])=>`<li>${t}${n>1?` <span class="small">(${n} questions)</span>`:''}</li>`).join('')}</ul>`:''}</div>`;
  }

  function show(view){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.view===view));$('#practice').classList.toggle('hidden',view!=='practice');$('#review').classList.toggle('hidden',view!=='review');window.scrollTo(0,0)}

  let filter='mistakes';
  window.showAttempt=(id,f)=>{if(f)filter=f;const a=saved().find(x=>x.id===id);const test=a&&testOf(a);show('review');
    if(!test){$('#review').innerHTML=`<div class="card"><p>This test is no longer in the app.</p><button class="outline" onclick="review()">Back</button></div>`;return}
    const {r,t,p}=totals(a),R=rows(a,test),mine=TEST_FEEDBACK[a.title]&&a.id<REVIEWED_BEFORE?TEST_FEEDBACK[a.title]:(a.title===SIM_REVIEW.title&&a.id>=SIM_REVIEW.from&&a.id<SIM_REVIEW.to?SIM_REVIEW.text:null);
    let html=`<div class="card"><button class="outline" onclick="review()">← All results</button>
      <h1 style="margin-bottom:4px">${a.title}</h1><div class="small">${a.date}${a.durationSeconds?' • took '+format(a.durationSeconds):''}</div>
      <p class="score">${p}% <span style="font-size:22px;color:var(--muted)">(${r}/${t})</span></p>
      ${mine?`<div class="fb"><h3>Claude’s review</h3>${mine}</div>`:''}${autoFeedback(a,test)}
      <table class="table"><tr><th>Section</th><th>Score</th><th>%</th><th>Time used</th><th>Blank</th></tr>${a.results.map(x=>`<tr><td>${x.name}</td><td>${x.correct}/${x.total}</td><td class="${pct(x.correct,x.total)>=80?'good':'bad'}">${pct(x.correct,x.total)}%</td><td>${x.elapsed!==undefined?format(x.elapsed)+' / '+format(x.limit):'—'}</td><td>${x.total-x.answered||''}</td></tr>`).join('')}</table>
      <div class="filter">Show: <button class="outline ${filter==='mistakes'?'active':''}" onclick="showAttempt(${a.id},'mistakes')">Mistakes only (${R.filter(q=>!q.ok).length})</button> <button class="outline ${filter==='all'?'active':''}" onclick="showAttempt(${a.id},'all')">All questions (${R.length})</button></div>`;
    test.sections.forEach((s,si)=>{const list=R.filter(q=>q.si===si&&(filter==='all'||!q.ok));const res=a.results[si];
      html+=`<h2 style="margin:22px 0 4px">${s.name} — ${pct(res.correct,res.total)}%</h2>`;
      const recount=R.filter(q=>q.si===si&&q.ok).length;
      if(recount!==res.correct)html+=`<p class="small">Note: a question in this section was edited after this attempt, so the questions below may not match the saved score (${res.correct}/${res.total}).</p>`;
      if(!list.length){html+=`<p class="small">No mistakes in this section. 🎉</p>`;return}
      if(s.passage)html+=`<details><summary>Show the reading passage</summary><div class="passage">${s.passage}</div></details>`;
      list.forEach(q=>{const {x}=q,note=COACH[`${a.title}|${s.name}|${q.qi+1}`],status=q.ok?'right':q.mine?'wrong':'blank';
        const tips=q.ok?[]:tipsFor(s.name,x);
        html+=`<div class="rq ${status}"><div class="qnum">Question ${q.qi+1} &nbsp; <span class="pill ${status[0]}">${q.ok?'Correct':q.mine?'Incorrect':'Left blank'}</span>${q.first!==null?` <span class="small">• first answered at ${q.first}s${q.ev.length>1?` • changed ${q.ev.length-1}×`:''}</span>`:''}</div>
          ${x[4]?`<details><summary>Show the passage</summary><div class="passage">${x[4]}</div></details>`:''}
          <div class="stem" style="font-size:17px">${x[0]}</div>
          ${x[1].map((o,i)=>{const L='ABCD'[i],k=L===x[2],m=L===q.mine;return `<div class="opt ${k?'key':m?'mine':''}"><b>${L}.</b> ${o}${k?' &nbsp;✓ correct answer':''}${m&&!k?' &nbsp;✗ your answer':''}${m&&k?' (your answer)':''}</div>`}).join('')}
          ${!q.mine?`<div class="small" style="margin-top:6px">You didn’t answer this one. On the real test, always guess: there’s no penalty.</div>`:''}
          ${q.rightToWrong?`<div class="small bad" style="margin-top:6px">You had the right answer first, then changed it.</div>`:''}
          ${x[3]?`<div class="why"><b>Why:</b> ${x[3]}</div>`:''}
          ${note?`<div class="tip"><b>Claude’s tip:</b> ${note}</div>`:tips.length?`<div class="tip"><b>Tip:</b> ${tips[0]}</div>`:''}</div>`})});
    $('#review').innerHTML=html+`<br><button class="outline" onclick="review()">← All results</button></div>`;
  };

  // Results list: % and links to the question review.
  const importBtn=`<button class="outline" onclick="importView()">Import results from a copied summary</button>`;
  review=function(){const a=saved();show('review');
    $('#review').innerHTML=a.length?`<div class="card"><h1>Results</h1><p class="small">Results are saved only in the browser where the test was taken. To see them on another device, copy the summary there and use “Import results” here. Open any test to see every question, his answer, the right answer, and feedback.</p>
      <table class="table"><tr><th>Test</th><th>Score</th><th>When</th><th></th></tr>${a.map(x=>{const {r,t,p}=totals(x);return `<tr><td>✓ <b>${x.title}</b>${x.imported?' <span class="small">(imported)</span>':''}</td><td class="${p>=80?'good':'bad'}">${p}% <span class="small">(${r}/${t})</span></td><td class="small">${x.date}${x.durationSeconds?'<br>took '+format(x.durationSeconds):''}</td><td><button class="primary" onclick="showAttempt(${x.id})">Questions &amp; feedback</button> <button class="outline" onclick="exportRun(${x.id})">Copy summary</button></td></tr>`}).join('')}</table><br>${importBtn}</div>`
      :`<div class="card empty"><h2>No saved practice runs yet</h2><p>Results are saved only in the browser where a test was taken. If he took tests on another device, paste their summaries here.</p>${importBtn}</div>`};

  // Import: rebuild attempts from the text made by “Copy summary”. Several summaries can be pasted at once.
  const toSec=s=>{const m=String(s).match(/(\d+):(\d+)/);return m?(+m[1])*60+(+m[2]):undefined};
  function parseDate(s){const m=String(s).match(/(\d{1,2})\/(\d{1,2})\/(\d{4}),?\s+(\d{1,2}):(\d{2}):(\d{2})\s*(AM|PM)?/i);
    if(!m)return NaN;let h=+m[4];if(m[7]){const pm=/pm/i.test(m[7]);if(h===12)h=pm?12:0;else if(pm)h+=12}
    return new Date(+m[3],+m[1]-1,+m[2],h,+m[5],+m[6]).getTime()}
  function parseSummaries(text){const out=[],problems=[];
    const lines=text.replace(/\\\s*$/gm,'').split(/\r?\n/).map(l=>l.trim());
    const blocks=[];lines.forEach(l=>{const m=l.match(/^HSPT Practice Coach summary\s*[—-]\s*(.+)$/);if(m)blocks.push({title:m[1].trim(),lines:[]});else if(blocks.length)blocks[blocks.length-1].lines.push(l)});
    if(!blocks.length)problems.push('No summary found. It should start with “HSPT Practice Coach summary — ”.');
    for(const b of blocks){const test=T.find(t=>t.title===b.title);if(!test){problems.push(`“${b.title}” is not a test in the app.`);continue}
      let completed='',dur,si=-1;const answers={},events=[],results=test.sections.map(s=>({name:s.name,total:s.items.length,correct:0,answered:0,changes:0}));let seen=0;
      for(const l of b.lines){let m;
        if(m=l.match(/^Completed:\s*(.+)$/))completed=m[1];
        else if(m=l.match(/^Total completion time:\s*(\d+:\d+)/))dur=toSec(m[1]);
        else if(m=l.match(/^(.+?):\s*(\d+)\/(\d+);(.*)$/)){si=test.sections.findIndex(s=>s.name===m[1].trim());if(si<0){problems.push(`${b.title}: unknown section “${m[1]}”.`);continue}
          const r=results[si];r.correct=+m[2];const rest=m[4];let t;
          if(t=rest.match(/time (\d+:\d+) of (\d+:\d+)/)){r.elapsed=toSec(t[1]);r.limit=toSec(t[2]);r.timedOut=r.elapsed>=r.limit}
          if(t=rest.match(/answered (\d+)\//))r.answered=+t[1];if(t=rest.match(/changed answers (\d+)/))r.changes=+t[1]}
        else if((m=l.match(/^Q(\d+):\s*([A-D]|blank)\b.*?(?:first answer at (\d+) sec)?/i))&&si>=0){const qi=+m[1]-1;if(qi>=test.sections[si].items.length)continue;seen++;
          if(m[2]!=='blank'){const id=`${si}-${qi}`;answers[id]=m[2].toUpperCase();const at=l.match(/first answer at (\d+) sec/);events.push({id,answer:answers[id],changed:false,at:at?+at[1]*1000:0})}}}
      if(!seen){problems.push(`${b.title}: no question lines found.`);continue}
      const id=parseDate(completed);
      out.push({id:isNaN(id)?Date.now()+out.length:id,title:b.title,date:completed||new Date().toLocaleString(),durationSeconds:dur,results,answers,events,imported:true})}
    return {out,problems}}
  window.importView=()=>{show('review');$('#review').innerHTML=`<div class="card"><button class="outline" onclick="review()">← Results</button><h1>Import results</h1>
    <p>On the device where he took the test, open Parent review, click “Copy summary,” and paste it below. You can paste several summaries at once.</p>
    <textarea id="importText" style="width:100%;min-height:300px;padding:12px;font:13px/1.45 ui-monospace,Menlo,monospace;border:1px solid var(--line);border-radius:8px" placeholder="HSPT Practice Coach summary — …"></textarea><br><br>
    <button class="primary" onclick="doImport()">Import</button> <span id="importMsg"></span></div>`};
  window.doImport=()=>{const {out,problems}=parseSummaries($('#importText').value);const a=saved();let added=0,dup=0;
    out.forEach(x=>{if(a.some(y=>y.title===x.title&&(y.id===x.id||y.date===x.date))){dup++;return}a.push(x);added++});
    a.sort((x,y)=>y.id-x.id);put(a);
    if(added&&!problems.length){review();$('#review .card').insertAdjacentHTML('afterbegin',`<div class="notice">Imported ${added} test${added>1?'s':''}${dup?` (${dup} already here)`:''}.</div>`);return}
    $('#importMsg').innerHTML=`${added?`<b class="good">Imported ${added}.</b> `:''}${dup?`${dup} already here. `:''}${problems.map(p=>`<div class="bad">${p}</div>`).join('')}`};

  // Checkmarks and % on the test list.
  const baseHome=practiceHome;
  practiceHome=function(){baseHome();const a=saved(),cards=document.querySelectorAll('#practice .test-card');
    T.forEach((t,i)=>{const mine=a.filter(x=>x.title===t.title),card=cards[i+1];if(!mine.length||!card)return;
      const last=totals(mine[0]).p,best=Math.max(...mine.map(x=>totals(x).p));card.classList.add('taken');
      card.querySelector('h3').insertAdjacentHTML('beforeend',` <span class="done">✓ Taken${mine.length>1?' '+mine.length+'×':''}</span>`);
      card.querySelector('.meta').insertAdjacentHTML('afterend',`<div class="meta" style="margin-top:6px"><b>Last: ${last}%</b>${mine.length>1?` • Best: ${best}%`:''} • <a href="#" onclick="showAttempt(${mine[0].id});return false">See answers &amp; feedback</a></div>`)})};

  // After finishing a test, offer the review right away.
  const baseComplete=complete;
  complete=function(){baseComplete();const a=saved()[0];if(a)$('#practice .card').insertAdjacentHTML('beforeend',` <button class="primary" style="margin-top:10px" onclick="showAttempt(${a.id})">See my answers &amp; feedback</button>`)};

  if(!run)practiceHome();
})();
