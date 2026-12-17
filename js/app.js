"use strict";let lang="en",tab="guide";
const T={guide:["Guide","গাইড"],species:["Species","প্রজাতি"],identify:["Identify","শনাক্ত"],habitat:["Habitat checker","আবাস যাচাই"],log:["Sighting log","দেখার লগ"],quiz:["Quiz","কুইজ"]};
const $=s=>document.querySelector(s);
function renderTabs(){$("#tabs").innerHTML=Object.keys(T).map(k=>`<button data-t="${k}" class="${k===tab?'on':''}">${T[k][lang==="bn"?1:0]}</button>`).join("");
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();});}
function render(){renderTabs();const m=$("#main");
$("#tag").textContent=lang==="bn"?"বাংলাদেশের সি অ্যানিমোনের অফলাইন ফিল্ড গাইড":"Offline field guide to the sea anemones of Bangladesh";
if(tab==="guide")m.innerHTML=`<div class="grid">${FACTS.map(f=>`<div class="card"><p>${lang==="bn"?f.bn:f.en}</p><p class="src">${f.src}</p></div>`).join("")}</div>`;
if(tab==="species"){m.innerHTML=`<input id="q" placeholder="Search / খুঁজুন"><select id="g"><option value="all">All habitats</option><option>rocky</option><option>sandy</option><option>estuary</option><option>tube</option></select><div class="grid" id="list"></div>`;
const draw=()=>{const r=searchSpecies($("#q").value,$("#g").value);$("#list").innerHTML=r.length?r.map(s=>`<div class="card"><h3><i>${s.name}</i></h3><p>${s.bn}</p><p>${s.habitat}</p><p>${s.note}</p></div>`).join(""):"<p>No match.</p>";};
$("#q").oninput=draw;$("#g").onchange=draw;draw();}
if(tab==="identify")m.innerHTML=CLUES.map((c,i)=>`<div class="card"><p>${c.q}</p><select id="c${i}"><option value="">Choose…</option>${SPECIES.map(s=>`<option value="${s.id}">${s.name}</option>`).join("")}</select><p id="r${i}"></p></div>`).join("")+`<button id="chk">Check</button>`;
if(tab==="identify")$("#chk").onclick=()=>CLUES.forEach((c,i)=>{$("#r"+i).textContent=$("#c"+i).value===c.a?"✓ Correct":"✗ Try again";});
if(tab==="habitat")m.innerHTML=`<div class="card"><select id="h"><option value="rocky">Rocky shore / reef</option><option value="sandy">Sand / mud</option><option value="estuary">Estuary / delta</option><option value="fresh">Freshwater inland</option></select><button id="hb">Check</button><p id="hr"></p></div>`;
if(tab==="habitat")$("#hb").onclick=()=>{$("#hr").textContent=habitatCheck($("#h").value);};
if(tab==="log"){const logs=JSON.parse(localStorage.getItem("anemone-log")||"[]");
m.innerHTML=`<div class="card"><input type="date" id="d"><input id="p" placeholder="Place (general area only)"><input id="n" type="number" placeholder="Count"><p class="err" id="e"></p><button id="add">Add</button> <button id="exp">Export JSON</button><textarea id="io" placeholder="Import JSON here"></textarea><button id="imp">Import</button></div><div class="grid">${logs.map(l=>`<div class="card">${l.date} — ${l.place} × ${l.count||1}</div>`).join("")||"<p>No sightings yet.</p>"}</div>`;
$("#add").onclick=()=>{const e={date:$("#d").value,place:$("#p").value,count:$("#n").value};const errs=validateLog(e);if(errs.length){$("#e").textContent=errs.join("; ");return;}logs.push(e);localStorage.setItem("anemone-log",JSON.stringify(logs));render();};
$("#exp").onclick=()=>{$("#io").value=JSON.stringify(logs);};
$("#imp").onclick=()=>{try{const v=JSON.parse($("#io").value);if(!Array.isArray(v)||v.some(x=>validateLog(x).length))throw 0;localStorage.setItem("anemone-log",JSON.stringify(v));render();}catch{$("#e").textContent="Invalid import — data unchanged.";}};}
if(tab==="quiz")m.innerHTML=QUIZ.map((q,i)=>`<div class="card"><p>${q.q}</p>${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${o}</label><br>`).join("")}</div>`).join("")+`<button id="qs">Score</button><p id="qr"></p>`;
if(tab==="quiz")$("#qs").onclick=()=>{const ans=QUIZ.map((_,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});$("#qr").textContent=`Score: ${scoreQuiz(ans)}/${QUIZ.length}`;};}
$("#lang").onclick=()=>{lang=lang==="en"?"bn":"en";$("#lang").textContent=lang==="en"?"বাংলা":"English";render();};
render();
