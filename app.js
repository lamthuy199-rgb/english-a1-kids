const $=s=>document.querySelector(s),app=$('#app');
let S;try{S=JSON.parse(localStorage.getItem('a1-kids'))||{}}catch(e){S={}}
S.best=S.best||{};
const save=()=>{try{localStorage.setItem('a1-kids',JSON.stringify(S))}catch(e){}};
const stars=()=>Object.values(S.best).reduce((a,b)=>a+b,0);
const norm=s=>s.toLowerCase().replace(/[^a-z ]/g,'').trim();
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ALL=SKILLS.flatMap(s=>s.acts),praise=['Great job!','Well done!','Super!','Excellent!','Fantastic!'];
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',4000)}
function say(t){if(!('speechSynthesis' in window)){toast('🔇 Trình duyệt chưa hỗ trợ âm thanh. Hãy đọc chữ trên màn hình nhé!');return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}

function home(){const done=ALL.filter(a=>S.best[a.id]).length,st=stars(),badge=st>=30?'🥇':st>=15?'🥈':st>=5?'🥉':'🌱';
 app.innerHTML=`<h1>🌈 English A1 Fun</h1><p class=sub>Chọn một khu vực để luyện tập! Choose a zone!</p>
 <div class=stats><span>⭐ ${st}</span><span>Badge ${badge}</span><div class=bar><i style="width:${done/ALL.length*100}%"></i></div><span>${done}/${ALL.length}</span></div>
 <div class=grid>${SKILLS.map(s=>`<section class=card style="--c:${s.color}"><div class=big>${s.emoji}</div><h2>${s.name}</h2><p>${s.vi}</p>${s.acts.map(a=>`<button data-a="${a.id}">${a.title} ${'⭐'.repeat(S.best[a.id]||0)}</button>`).join('')}</section>`).join('')}</div>`;
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>intro(ALL.find(a=>a.id===b.dataset.a)))}

function intro(a){app.innerHTML=`<div class="qbox center"><h2>${a.title}</h2><p>📘 ${a.vi}</p><p>⏱️ About 5 minutes · ${a.qs.length} questions</p><button class=b id=go>Start ▶</button> <button class="b alt" id=h>🏠 Home</button></div>`;
 $('#go').onclick=()=>show(a,{i:0,score:0});$('#h').onclick=home}

function show(a,st){if(st.i>=a.qs.length)return result(a,st);
 const q=a.qs[st.i];st.tries=0;st.done=false;
 app.innerHTML=`<div class=top><button class=b id=h>🏠 Home</button><div class=bar><i style="width:${st.i/a.qs.length*100}%"></i></div><b>⭐ ${st.score}</b></div><h2>${a.title} · ${st.i+1}/${a.qs.length}</h2><div id=q class=qbox></div><div id=fb class=fb></div>`;
 $('#h').onclick=home;
 R[q.t](q,$('#q'),(ok,hint,rev)=>{if(st.done)return;const fb=$('#fb');let end=false;
  if(ok){if(!st.tries)st.score++;fb.className='fb ok';fb.innerHTML='🎉 '+praise[Math.random()*5|0];end=true}
  else if(++st.tries>=2){fb.className='fb no';fb.innerHTML='💡 Answer: '+rev;end=true}
  else{fb.className='fb no';fb.innerHTML='💪 Try again! '+hint}
  if(end){st.done=true;fb.innerHTML+=` <button class=b id=nx>Next ▶</button>`;$('#nx').onclick=()=>{st.i++;show(a,st)}}})}

function result(a,st){const n=a.qs.length,pct=st.score/n,s=pct>=.9?3:pct>=.6?2:1;
 S.best[a.id]=Math.max(S.best[a.id]||0,s);save();
 const idx=ALL.indexOf(a),nx=ALL[idx+1];
 app.innerHTML=`<div class="qbox center"><div class=big>${'⭐'.repeat(s)}</div><h2>${s==3?'Amazing!':s==2?'Good job!':'Nice try! Keep going!'}</h2><p>✅ ${st.score} / ${n}</p>
 <button class=b id=re>🔁 Try again</button> ${nx?'<button class="b alt" id=nx>Next activity ▶</button>':''} <button class=b id=h style="background:#2fbf71">🏠 Home</button></div>`;
 $('#re').onclick=()=>show(a,{i:0,score:0});if(nx)$('#nx').onclick=()=>intro(nx);$('#h').onclick=home}

const R={
 pic(q,el,check){say(q.say);const o=shuffle(q.opts.map((t,i)=>[t,i]));
  el.innerHTML=`<div class=prompt>👂 Listen and choose</div><button class=b id=l>🔊 Listen again</button><div class=opts>${o.map(x=>`<button class="opt pic">${x[0]}</button>`).join('')}</div>`;
  $('#l').onclick=()=>say(q.say);
  el.querySelectorAll('.opt').forEach((b,i)=>b.onclick=()=>check(o[i][1]===q.a,'Listen again 👂',q.opts[q.a]))},
 type(q,el,check){say(q.say);
  el.innerHTML=`<button class=b id=l>🔊 Listen</button><p class=prompt>✍️ Type what you hear</p><input id=in autocomplete=off autocapitalize=off><br><button class=b id=ck>Check ✅</button>`;
  $('#l').onclick=()=>say(q.say);$('#ck').onclick=()=>check(norm($('#in').value)===norm(q.say),'Listen again and check the letters!',q.say)},
 mc(q,el,check){const o=shuffle(q.opts.map((t,i)=>[t,i]));
  el.innerHTML=`${q.p?`<div class=passage>${q.p}</div>`:''}<div class=prompt>${q.q}</div><div class=opts>${o.map(x=>`<button class=opt>${x[0]}</button>`).join('')}</div>`;
  el.querySelectorAll('.opt').forEach((b,i)=>b.onclick=()=>check(o[i][1]===q.a,q.p?'Read the text again 📖':'Think about the sentence 🤔',q.opts[q.a]))},
 speak(q,el,check){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  el.innerHTML=`<div class=prompt>${q.text}</div><button class=b id=l>🔊 Listen</button> <button class="b alt" id=m>🎤 Speak</button><p id=ss></p>`;
  $('#l').onclick=()=>say(q.text);
  $('#m').onclick=()=>{if(!SR){$('#ss').innerHTML='Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy nghe mẫu, đọc to, rồi bấm: <button class=b id=ok>✅ I said it!</button>';$('#ok').onclick=()=>check(true);return}
   const r=new SR();r.lang='en-US';
   r.onresult=e=>{const h=norm(e.results[0][0].transcript).split(' '),t=norm(q.text).split(' ');
    $('#ss').textContent='👂 '+h.join(' ');check(t.filter(w=>h.includes(w)).length/t.length>=.6,'Listen to the model, then speak slowly 🐢',q.text)};
   r.onerror=()=>{$('#ss').innerHTML='😕 Chưa nghe được hoặc chưa cho phép micro. Hãy thử lại, hoặc bấm: <button class=b id=ok>✅ I said it!</button>';$('#ok').onclick=()=>check(true)};
   r.start();$('#ss').textContent='🎙️ Listening...'}},
 order(q,el,check){let bank=shuffle(q.w.map((w,i)=>[w,i])),ans=[];
  const draw=()=>{el.innerHTML=`<div class=prompt>Put the words in order 🧩</div><div class=zone>${ans.map((x,i)=>`<button class=tile data-r=${i}>${x[0]}</button>`).join('')}</div><div class=zone>${bank.map((x,i)=>`<button class=tile data-b=${i}>${x[0]}</button>`).join('')}</div><button class=b id=ck>Check ✅</button>`;
   el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ans.push(bank.splice(+b.dataset.b,1)[0]);draw()});
   el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{bank.push(ans.splice(+b.dataset.r,1)[0]);draw()});
   $('#ck').onclick=()=>check(ans.map(x=>x[0]).join(' ')===q.w.join(' '),'Check the word order ✍️',q.w.join(' ')+'.')};draw()},
 free(q,el,check){el.innerHTML=`<div class=prompt>✏️ ${q.topic}</div><p>${q.hints.map(h=>`<span class=chip>${h}</span>`).join('')}</p><textarea id=tx rows=4 placeholder="Write ${q.min}–4 sentences..."></textarea><br><button class=b id=ck>Check ✅</button>`;
  $('#ck').onclick=()=>{const t=$('#tx').value.trim(),n=t.split(/[.!?]+/).filter(x=>x.trim()).length,k=q.hints.some(h=>t.toLowerCase().includes(h.toLowerCase())),tips=[];
   if(n<q.min)tips.push(`Write at least ${q.min} sentences.`);if(!k)tips.push('Use some words from the pink box.');
   if(t&&!/^[A-Z]/.test(t))tips.push('Start with a capital letter.');if(t&&!/[.!?]$/.test(t))tips.push('End with a full stop (.)');
   check(!tips.length,tips.join(' ')||'Write more!','Example: '+q.ex)}}
};
home();
