let st={cat:"All",q:"",d:"",fav:false,sort:"",diet:"",favs:[]};
try{st.favs=JSON.parse(localStorage.getItem("rb-favs")||"[]")}catch(e){}
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem("rb-favs",JSON.stringify(st.favs))}catch(e){}};
const isFav=id=>st.favs.includes(id);
function toggle(id){st.favs=isFav(id)?st.favs.filter(x=>x!==id):[...st.favs,id];save();render();if($("modal").classList.contains("open"))openR(id)}
const slug=r=>r.n.toLowerCase().replace(/[^a-z]+/g,'-');
const NEWIDS=R.slice().sort((a,b)=>b.id-a.id).slice(0,typeof NEW_COUNT==="number"?NEW_COUNT:6).map(r=>r.id);
const img=r=>{const L=[].concat(PHOTOS[r.n]||slug(r)+'.jpg');return `<img src="${L[0]}" data-alt="${L.slice(1).join('|')}" alt="${r.n}" loading="lazy" onerror="var a=(this.dataset.alt||'').split('|').filter(Boolean);if(a.length){this.dataset.alt=a.slice(1).join('|');this.src=a[0]}else this.remove()">`};
function tile(r){const h=HUE[r.c];return `background:linear-gradient(135deg,hsl(${h} 70% 82%),hsl(${h} 65% 70%))`}
function render(){
  const ROM=["","I","II","III","IV","V"];
  $("chips").innerHTML=CATS.map((c,i)=>{const n=c==="All"?R.length:R.filter(r=>r.c===c).length;return `<button class="toc" aria-pressed="${!st.fav&&st.cat===c}" data-cat="${c}"><span class="tn">${ROM[i]}</span><span class="tt">${c==="All"?"All recipes":c}</span><span class="td"></span><span class="tc">${n}</span></button>`}).join("");
  $("favBtn").setAttribute("aria-pressed",st.fav);$("favBtn").className="chip";$("favCount").textContent=st.favs.length;
  const q=st.q.toLowerCase().trim();
  const list=R.filter(r=>(st.fav?isFav(r.id):(st.cat==="All"||r.c===st.cat))&&(!st.d||r.d===st.d)&&(!st.diet||(st.diet==="veg")===!!NUT[r.n].v)&&(!q||r.n.toLowerCase().includes(q)||r.i.join(" ").toLowerCase().includes(q)));
  if(st.sort){const o={Easy:1,Medium:2,Hard:3};list.sort((x,y)=>st.sort==="az"?x.n.localeCompare(y.n):st.sort==="time"?x.t-y.t:o[x.d]-o[y.d])}
  $("title").textContent=st.fav?"Your favorites":(st.cat==="All"?"All recipes":st.cat);
  $("count").textContent=list.length+(list.length===1?" recipe":" recipes");
  $("intro").textContent=st.fav||st.cat==="All"?"":(INTRO[st.cat]||"");
  $("grid").innerHTML=list.map(r=>`<div class="relative"><button class="card" data-open="${r.id}" aria-label="Open ${r.n}"><div class="tile" style="${tile(r)}">${img(r)}<span class="pgno">No. ${String(r.id).padStart(2,"0")}</span><span class="vd ${NUT[r.n].v?"v":"n"}" title="${NUT[r.n].v?"Vegetarian":"Non-vegetarian"}"></span>${NEWIDS.includes(r.id)?'<span class="newtag">New</span>':""}</div><div class="p-4"><h3 class="serif text-xl">${r.n}</h3><div class="flex flex-wrap gap-2 mt-3"><span class="badge">⏱ ${r.t} min</span><span class="badge">${r.d}</span><span class="badge">${r.c}</span></div><p class="mt-3 text-sm" style="color:var(--mut)">${PORTIONS[r.n].map(o=>o[0]).join(" · ")}</p></div></button><button class="heart" data-fav="${r.id}" aria-pressed="${isFav(r.id)}" aria-label="${isFav(r.id)?"Remove from":"Add to"} favorites">${isFav(r.id)?"♥":"♡"}</button></div>`).join("");
  const none=!list.length;$("empty").classList.toggle("hidden",!none);
  if(none){$("emptyT").textContent=st.fav&&!st.favs.length?"No favorites yet":"No recipes found";$("emptyD").textContent=st.fav&&!st.favs.length?"Tap the heart on any recipe to save it here.":"Try a different word, category or difficulty."}
}
function openR(id){
  const r=R.find(x=>x.id===id);sel={opt:0,qty:1};
  const facts=[["Category",r.c],["Total time","about "+r.t+" min"],["Prep time",r.h+" min"],["Difficulty",r.d],["Serves","About "+r.sv],["Diet",NUT[r.n].v?"Vegetarian":"Non-vegetarian"],["Spice",["Not spicy","Mild","Medium","Hot"][NUT[r.n].sp]]];
  $("sheet").innerHTML=`<aside class="mside"><div class="tile msq" style="${tile(r)}">${img(r)}</div>
  <dl class="mfacts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd${k==="Total time"?' id="ftime"':k==="Serves"?' id="fserve"':""}>${v}</dd></div>`).join("")}</dl>${nutriHTML(r)}
  <div class="mbtns"><button class="btn" data-cook="${r.id}">Start cooking</button><button class="chip" data-fav="${r.id}">${isFav(r.id)?"♥ Saved to favorites":"♡ Add to favorites"}</button><button class="chip" data-copy="${r.id}">Copy ingredients</button><button class="chip" data-shop="${r.id}">Add to shopping list</button><button class="chip" data-print>Print recipe</button></div></aside>
  <div class="mbody"><button class="chip closeX" id="closeM" aria-label="Close">✕</button>
  <p class="eyebrow">${r.c} &nbsp;·&nbsp; Recipe No. ${String(r.id).padStart(2,"0")}</p><h2 id="mTitle" class="serif text-3xl md:text-4xl">${r.n}</h2><div id="buy" class="mt-4" data-rid="${r.id}">${buyHTML(r)}</div>
  <div class="grid md:grid-cols-5 gap-8 mt-6"><div class="md:col-span-2" id="ings">${ingHTML(r)}</div>
  <div class="md:col-span-3"><h3 class="serif text-2xl mb-1">Method</h3><p class="text-sm mb-3" style="color:var(--mut)">Tap a step to mark it done.</p><ol class="space-y-4">${r.p.map((x,k)=>`<li class="step flex gap-3" data-step><span class="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold" style="background:var(--pri);color:var(--pi)">${k+1}</span><span>${x}</span></li>`).join("")}</ol>${r.tip?`<div class="tipbox"><b>Chef's tip</b><span>${r.tip}</span></div>`:""}</div></div><div class="mt-8"><h3 class="serif text-2xl mb-2">My notes</h3><textarea class="field" rows="3" data-note="${r.id}" placeholder="Write your own tips here, like in a real recipe book...">${notes[r.id]||""}</textarea></div></div>`;
  $("modal").classList.add("open");document.body.style.overflow="hidden";$("closeM").focus();
}
function closeM(){$("modal").classList.remove("open");document.body.style.overflow=""}
document.addEventListener("click",e=>{
  if(e.target.id==="svc"||e.target.closest("[data-sclose]")){closeS();return}
  const sv=e.target.closest("[data-svc]");if(sv){closeM();openS(sv.dataset.svc);return}
  if(handleShop(e))return;
  const cp=e.target.closest("[data-copy]");
  if(cp){const r=R.find(x=>x.id==cp.dataset.copy);const t=r.n+" - ingredients\n"+ingLines(r).map(x=>"- "+x).join("\n");
    navigator.clipboard.writeText(t).then(()=>{cp.textContent="Copied";setTimeout(()=>cp.textContent="Copy ingredients",1800)}).catch(()=>{cp.textContent="Copy not allowed"});return}
  if(e.target.closest("[data-print]")){window.print();return}
  const sp=e.target.closest("[data-step]");if(sp){sp.classList.toggle("done");return}
  const f=e.target.closest("[data-fav]");if(f){toggle(+f.dataset.fav);return}
  const o=e.target.closest("[data-open]");if(o){openR(+o.dataset.open);return}
  const c=e.target.closest("[data-cat]");if(c){st.cat=c.dataset.cat;st.fav=false;render();return}
  if(e.target.id==="modal"||e.target.closest("#closeM"))closeM();
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeM();closeS()}});
$("q").addEventListener("input",e=>{st.q=e.target.value;render()});
$("diff").addEventListener("change",e=>{st.d=e.target.value;render()});
$("favBtn").addEventListener("click",()=>{st.fav=!st.fav;render()});
$("reset").addEventListener("click",()=>{st={...st,cat:"All",q:"",d:"",fav:false,sort:"",diet:""};$("q").value="";$("diff").value="";$("sort").value="";$("diet").value="";render()});
$("themeBtn").addEventListener("click",()=>{const r=document.documentElement,dark=matchMedia("(prefers-color-scheme: dark)").matches;const cur=r.dataset.theme||(dark?"dark":"light");r.dataset.theme=cur==="dark"?"light":"dark"});
render();

$("sort").addEventListener("change",e=>{st.sort=e.target.value;render()});
$("surprise").addEventListener("click",()=>openR(R[Math.floor(Math.random()*R.length)].id));
/* ---- Portions, shopping list, notes ---- */
const getL=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const setL=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let sel={opt:0,qty:1};
function buyHTML(r){
  return `<p class="text-sm font-bold">Choose your portion</p><div class="flex flex-wrap gap-2 mt-2">${PORTIONS[r.n].map((o,i)=>`<button class="chip" data-opt="${i}" aria-pressed="${i===sel.opt}">${o[0]}</button>`).join("")}</div><p class="text-xs mt-2" style="color:var(--mut)">Ingredients, serving size and time change with the portion.</p>`}
function handleShop(e){
  const t=e.target,b=$("buy"),r=b&&R.find(x=>x.id==b.dataset.rid);let m;
  if(cookPlan(e,t))return true;
  if((m=t.closest("[data-shop]"))){const q=R.find(x=>x.id==m.dataset.shop),L=getL("rb-shop",[]);ingLines(q).forEach(x=>{if(!L.some(y=>y.t===x&&y.r===q.n))L.push({t:x,r:q.n,d:0})});setL("rb-shop",L);m.textContent="Added ✓";return true}
  if(m=t.closest("[data-sh]")){const L=getL("rb-shop",[]),k=+m.dataset.sh;L[k].d=L[k].d?0:1;setL("rb-shop",L);showShop();return true}
  if(t.closest("[data-shclear]")){setL("rb-shop",[]);showShop();return true}
  if((m=t.closest("[data-opt]"))&&r){sel.opt=+m.dataset.opt;b.innerHTML=buyHTML(r);$("ings").innerHTML=ingHTML(r);updFacts(r);return true}
  return false}
const openBox=()=>{$("svc").classList.add("open");document.body.style.overflow="hidden"};
const X='<button class="chip closeX" data-sclose aria-label="Close">✕</button>';
function openS(t){if(t==="shop")showShop();else if(t==="plan")showPlan()}
function closeS(){stopT();$("svc").classList.remove("open");if(!$("modal").classList.contains("open"))document.body.style.overflow=""}
const notes=getL("rb-notes",{});
document.addEventListener("input",e=>{const id=e.target.dataset&&e.target.dataset.note;if(id){notes[id]=e.target.value;setL("rb-notes",notes)}});
function showShop(){
  const L=getL("rb-shop",[]);
  $("svcBox").innerHTML=`${X}<h2 class="serif text-3xl pr-12">Shopping list</h2>${L.length?`<ul class="mt-4">${L.map((x,i)=>`<li class="step py-2 flex gap-3 items-start${x.d?" done":""}" data-sh="${i}" style="border-bottom:1px solid var(--ln)"><span class="shrink-0" style="color:var(--acc)">${x.d?"✓":"○"}</span><span>${x.t}<small class="block" style="color:var(--mut)">${x.r}</small></span></li>`).join("")}</ul><button class="chip mt-5" data-shclear>Clear list</button>`:`<p class="mt-4" style="color:var(--mut)">Your list is empty. Open a recipe and tap Add to shopping list.</p>`}`;openBox();
}
/* ---- Portion ke hisaab se miqdaar, backup ingredients, waqt ---- */
const FR={0.25:"¼",0.5:"½",0.75:"¾"};
function amt(q,u){
  if(u==="g"&&q>=1000){q/=1000;u="kg"}else if(u==="ml"&&q>=1000){q/=1000;u="l"}
  const big=u==="kg"||u==="l",st=big?0.05:(u==="g"||u==="ml")?(q>=100?10:5):u==="pcs"?0.5:0.25;
  const v=Math.max(st,Math.round(q/st)*st),w=Math.floor(v),f=+(v-w).toFixed(2);
  const s=big?String(+v.toFixed(2)):(w?String(w):"")+(FR[f]||"");
  return s+(u==="pcs"?" ×":" "+u);
}
const fac=r=>PORTIONS[r.n][sel.opt][1];
const ingLines=r=>r.ing.map(([q,u,n])=>amt(q*fac(r),u)+" "+n);
function ingHTML(r){
  const o=PORTIONS[r.n][sel.opt];
  return `<h3 class="serif text-2xl mb-1">Ingredients</h3><p class="text-sm mb-3" style="color:var(--mut)">For ${o[0]} · serves about ${Math.round(r.sv*o[1])}</p><ul class="space-y-3">${r.ing.map(([q,u,n])=>{const k=n.split(",")[0],s=SUBS[k.toLowerCase()];return `<li class="step flex gap-2" data-step><span style="color:var(--acc)">●</span><span>${amt(q*o[1],u)} ${n}${s?`<small class="block" style="color:var(--mut)">No ${k}? Use: ${s}</small>`:""}</span></li>`}).join("")}</ul>${sel.opt>0&&r.big?`<div class="tipbox"><b>Making more? (${o[0]})</b><span>${r.big}</span></div>`:""}`;
}
function updFacts(r){const f=fac(r);$("ftime").textContent="about "+Math.round(r.t+(f-1)*r.tx)+" min";$("fserve").textContent="About "+Math.round(r.sv*f)}
/* ---- Cover page and world chefs ---- */
$("bookPub").textContent=BOOK.publisher;
$("coverChefs").textContent=CHEFS.slice(0,6).map(c=>c.n).join("  ·  ");
$("chefList").innerHTML=CHEFS.map(c=>`<article class="chef"><span class="cinit">${c.n.split(" ").map(w=>w[0]).slice(0,2).join("")}</span><div><h3 class="serif">${c.n}</h3><p class="cc">${c.c}</p><p class="cd">${c.d}</p></div></article>`).join("");

$("diet").addEventListener("change",e=>{st.diet=e.target.value;render()});
const nutriHTML=r=>{const n=NUT[r.n];return `<div class="nutri"><b>Per serving (approx.)</b><div><span>${n.k}<small>kcal</small></span><span>${n.p} g<small>protein</small></span><span>${n.c} g<small>carbs</small></span><span>${n.f} g<small>fat</small></span></div></div>`};
/* ---- Cooking mode with timer ---- */
let cook={r:null,i:0,tm:null,left:0};
const clock=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
function secs(s){const m=s.match(/(\d+)(?:\s*(?:to|-)\s*(\d+))?\s*(second|minute|hour)s?/i);if(!m)return 0;const n=+(m[2]||m[1]),u=m[3].toLowerCase();return u==="hour"?n*3600:u==="minute"?n*60:n}
function stopT(){if(cook.tm){clearInterval(cook.tm);cook.tm=null}}
function beep(){try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();setTimeout(()=>{o.stop();c.close()},600);navigator.vibrate&&navigator.vibrate(300)}catch(e){}}
function showCook(){
  const r=cook.r,s=r.p[cook.i],sec=secs(s);
  $("svcBox").innerHTML=`${X}<p class="eyebrow">${r.n}</p><h2 class="serif text-3xl pr-12">Step ${cook.i+1} of ${r.p.length}</h2><div class="prog"><i style="width:${(cook.i+1)/r.p.length*100}%"></i></div><p class="cstep">${s}</p>${sec?`<div class="ctime"><span id="clock">${clock(cook.left||sec)}</span><button class="chip" data-ctimer="${sec}">${cook.tm?"Stop timer":"Start timer"}</button></div>`:""}<div class="flex gap-2 mt-6"><button class="chip" data-cprev ${cook.i?"":"disabled"}>← Back</button><button class="btn flex-1" data-cnext>${cook.i<r.p.length-1?"Next step →":"Finish"}</button></div>`;openBox();
}
function cookPlan(e,t){
  let m;
  if(m=t.closest("[data-cook]")){closeM();cook={r:R.find(x=>x.id==m.dataset.cook),i:0,tm:null,left:0};showCook();return true}
  if(t.closest("[data-cnext]")){stopT();cook.left=0;if(cook.i<cook.r.p.length-1){cook.i++;showCook()}else{$("svcBox").innerHTML=`${X}<h2 class="serif text-3xl pr-12">Enjoy your meal!</h2><p class="mt-3" style="color:var(--mut)">${cook.r.n} is ready. Happy eating.</p><button class="btn mt-5" data-sclose>Close</button>`}return true}
  if(t.closest("[data-cprev]")){stopT();cook.left=0;cook.i=Math.max(0,cook.i-1);showCook();return true}
  if(m=t.closest("[data-ctimer]")){if(cook.tm){stopT();showCook()}else{cook.left=+m.dataset.ctimer;cook.tm=setInterval(()=>{cook.left--;const c=$("clock");if(c)c.textContent=clock(Math.max(0,cook.left));if(cook.left<=0){stopT();if(c)c.textContent="Time is up!";const b=document.querySelector("[data-ctimer]");if(b)b.textContent="Start timer";cook.left=0;beep()}},1000);showCook()}return true}
  if(t.closest("[data-plan-add]")){const P=getL("rb-plan",{}),ids=[...new Set(Object.values(P).filter(Boolean))],L=getL("rb-shop",[]);ids.forEach(id=>{const q=R.find(x=>x.id==id);q.ing.map(([n,u,nm])=>amt(n,u)+" "+nm).forEach(x=>{if(!L.some(y=>y.t===x&&y.r===q.n))L.push({t:x,r:q.n,d:0})})});setL("rb-shop",L);$("ps").textContent=ids.length?"Added ingredients of "+ids.length+" recipe(s) to your shopping list.":"Choose some meals first.";return true}
  if(t.closest("[data-plan-clear]")){setL("rb-plan",{});showPlan();return true}
  return false}
/* ---- Weekly meal planner ---- */
function showPlan(){
  const P=getL("rb-plan",{}),D=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const opts=(k,l)=>`<option value="">${l}: choose</option>`+R.map(r=>`<option value="${r.id}"${P[k]==r.id?" selected":""}>${r.n}</option>`).join("");
  $("svcBox").innerHTML=`${X}<h2 class="serif text-3xl pr-12">Meal planner</h2><p class="text-sm mt-1" style="color:var(--mut)">Choose lunch and dinner for each day, then add all the ingredients to your shopping list.</p><div class="mt-4">${D.map((d,i)=>`<div class="plan"><b>${d}</b><div><select class="field" data-plan="${i}L" aria-label="${d} lunch">${opts(i+"L","Lunch")}</select><select class="field" data-plan="${i}D" aria-label="${d} dinner">${opts(i+"D","Dinner")}</select></div></div>`).join("")}</div><div class="flex gap-2 mt-5 flex-wrap"><button class="btn" data-plan-add>Add all to shopping list</button><button class="chip" data-plan-clear>Clear plan</button></div><p id="ps" class="text-sm mt-3" role="status"></p>`;openBox();
}
document.addEventListener("change",e=>{const k=e.target.dataset&&e.target.dataset.plan;if(k){const P=getL("rb-plan",{});P[k]=e.target.value;setL("rb-plan",P)}});
/* ---- Kitchen guide: converter, glossary, pantry, index ---- */
const CV={cup:[240,"ml"],tbsp:[15,"ml"],tsp:[5,"ml"],oz:[28.35,"g"],lb:[453.6,"g"],kg:[2.205,"lb"]};
function conv(){const v=parseFloat($("cvIn").value),k=$("cvSel").value;if(isNaN(v)){$("cvOut").textContent="";return}
  const r=k==="C"?v*9/5+32:k==="F"?(v-32)*5/9:v*CV[k][0],u=k==="C"?"°F":k==="F"?"°C":CV[k][1],f=k==="C"?"°C":k==="F"?"°F":k;
  $("cvOut").textContent=v+" "+f+" = "+(+r.toFixed(1))+" "+u}
$("cvIn").addEventListener("input",conv);$("cvSel").addEventListener("change",conv);conv();
$("gloss").innerHTML=GLOSS.map(([t,m])=>`<div><dt class="serif">${t}</dt><dd>${m}</dd></div>`).join("");
$("pantry").innerHTML=PANTRY.map(x=>`<span class="pill">${x}</span>`).join("");
(function(){
  const E={};
  R.forEach(r=>{E["r:"+r.n]={l:r.n,ids:[r.id],rec:1};
    r.ing.forEach(([q,u,n])=>{const k=n.split(",")[0].trim(),kk=k.toLowerCase();if(["salt","oil","water"].includes(kk))return;const e=E[kk]=E[kk]||{l:k[0].toUpperCase()+k.slice(1),ids:[]};if(!e.ids.includes(r.id))e.ids.push(r.id)})});
  const G={};Object.values(E).sort((x,y)=>x.l.localeCompare(y.l)).forEach(e=>{(G[e.l[0].toUpperCase()]=G[e.l[0].toUpperCase()]||[]).push(e)});
  $("indexList").innerHTML=Object.keys(G).sort().map(L=>`<div class="ix"><h3 class="serif">${L}</h3><ul>${G[L].map(e=>`<li><span${e.rec?' class="ixr"':""}>${e.l}</span><span class="ixn">${e.ids.map(id=>`<button data-open="${id}" aria-label="Open recipe ${id}">${String(id).padStart(2,"0")}</button>`).join("")}</span></li>`).join("")}</ul></div>`).join("");
})();

/* ---- Recently added ---- */
$("newList").innerHTML=NEWIDS.map(id=>R.find(r=>r.id===id)).map(r=>`<button class="ncard" data-open="${r.id}" aria-label="Open ${r.n}"><span class="tile" style="${tile(r)}">${img(r)}<span class="newtag">New</span></span><span class="nbody"><b class="serif">${r.n}</b><small>${r.c} · ${r.t} min</small></span></button>`).join("");
/* ---- Join for new recipes (opens the visitor's email app) ---- */
$("joinForm").addEventListener("submit",e=>{
  e.preventDefault();
  const n=$("jn").value.trim(),m=$("je").value.trim(),s=$("jmsg"),to=BOOK.email||"",ok=x=>/^\S+@\S+\.\S+$/.test(x);
  if(!ok(m)){s.style.color="var(--heart)";s.textContent="Please enter a valid email address.";return}
  if(!ok(to)||/example\.com$/i.test(to)){s.style.color="var(--heart)";s.textContent="The Join email is not set yet. Add it as BOOK.email in js/data.js.";return}
  s.style.color="var(--pri)";s.textContent="Opening your email app. Press send to finish joining.";
  location.href=`mailto:${to}?subject=${encodeURIComponent("Join Cook Book for new recipes")}&body=${encodeURIComponent("Please add me to the list for new recipes.\n\nName: "+(n||"-")+"\nEmail: "+m)}`;
});
