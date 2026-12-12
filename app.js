/* ---------- LOGIN GATE ---------- */
(function () {
  'use strict';
  var USER_KEY = 'bunkmate.users';
  var SESSION_KEY = 'bunkmate.session';

  function getUsers() { try { return JSON.parse(localStorage.getItem(USER_KEY)) || {}; } catch (e) { return {}; } }
  function saveUsers(u) { localStorage.setItem(USER_KEY, JSON.stringify(u)); }

  function showLogin(done) {
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;background:#17152D;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,sans-serif;';
    ov.innerHTML =
      '<div style="background:#282044;border:1px solid rgba(196,181,253,.14);border-radius:16px;padding:32px;max-width:420px;width:100%;color:#F8FAFC;">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">' +
          '<div style="width:36px;height:36px;border-radius:10px;background:#8B5CF6;display:grid;place-items:center;font-weight:700;color:#fff;">B</div>' +
          '<h1 style="font-size:22px;margin:0;">BunkMate</h1>' +
        '</div>' +
        '<p style="color:#A7A2BD;margin:0 0 22px;font-size:13px;">Attend Smart. Bunk Safe.</p>' +
        '<div style="display:flex;gap:8px;margin-bottom:20px;">' +
          '<button id="tabL" style="flex:1;padding:10px;border-radius:10px;border:0;font-weight:600;cursor:pointer;font-family:inherit;">Login</button>' +
          '<button id="tabR" style="flex:1;padding:10px;border-radius:10px;font-weight:600;cursor:pointer;font-family:inherit;">Register</button>' +
        '</div>' +
        '<input id="liU" placeholder="Username" style="width:100%;box-sizing:border-box;padding:11px 14px;background:#1F1A38;border:1px solid rgba(196,181,253,.14);border-radius:10px;color:#F8FAFC;margin-bottom:12px;font-family:inherit;font-size:14px;">' +
        '<input id="liP" type="password" placeholder="Password" style="width:100%;box-sizing:border-box;padding:11px 14px;background:#1F1A38;border:1px solid rgba(196,181,253,.14);border-radius:10px;color:#F8FAFC;margin-bottom:14px;font-family:inherit;font-size:14px;">' +
        '<div id="liE" style="color:#F87171;font-size:13px;margin-bottom:12px;min-height:18px;"></div>' +
        '<button id="liS" style="width:100%;padding:12px;background:#8B5CF6;color:#fff;border:0;border-radius:10px;font-weight:600;cursor:pointer;font-family:inherit;font-size:14px;"></button>' +
      '</div>';
    document.body.appendChild(ov);var pw=document.getElementById('liP'),tg=document.createElement('label');tg.style.cssText='display:flex;gap:8px;align-items:center;font-size:12.5px;color:#A7A2BD;margin:-4px 0 12px;cursor:pointer';tg.innerHTML='<input type="checkbox" style="width:auto"> Show password';tg.firstChild.onchange=function(){pw.type=this.checked?'text':'password'};pw.after(tg);

    var mode = 'login';
    function setMode(m) {
      mode = m;
      var l = document.getElementById('tabL'), r = document.getElementById('tabR'), s = document.getElementById('liS');
      l.style.background = m === 'login' ? '#8B5CF6' : 'transparent';
      l.style.color = m === 'login' ? '#fff' : '#A7A2BD';
      l.style.border = m === 'login' ? '0' : '1px solid rgba(196,181,253,.14)';
      r.style.background = m === 'register' ? '#8B5CF6' : 'transparent';
      r.style.color = m === 'register' ? '#fff' : '#A7A2BD';
      r.style.border = m === 'register' ? '0' : '1px solid rgba(196,181,253,.14)';
      s.textContent = m === 'login' ? 'Login' : 'Create Account';
      document.getElementById('liE').textContent = '';
    }
    document.getElementById('tabL').onclick = function () { setMode('login'); };
    document.getElementById('tabR').onclick = function () { setMode('register'); };

    function submit() {
      var u = document.getElementById('liU').value.trim();
      var p = document.getElementById('liP').value;
      var e = document.getElementById('liE');
      if (u.length < 2) { e.textContent = 'Username must be at least 2 characters.'; return; }
      if (p.length < 3) { e.textContent = 'Password must be at least 3 characters.'; return; }
      var users = getUsers();
      if (mode === 'register') {
        if (users[u]) { e.textContent = 'Username already taken.'; return; }
        users[u] = p; saveUsers(users);
        sessionStorage.setItem(SESSION_KEY, u);
        ov.remove(); done(u);
      } else {
        if (!users[u] || users[u] !== p) { e.textContent = 'Invalid username or password.'; return; }
        sessionStorage.setItem(SESSION_KEY, u);
        ov.remove(); done(u);
      }
    }
    document.getElementById('liS').onclick = submit;
    document.getElementById('liP').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') submit(); });
    setMode('login');
  }

  /* Check session IMMEDIATELY, before the app script runs */
  var existingUser = sessionStorage.getItem(SESSION_KEY);
  if (existingUser) {
    window.__BUNKMATE_USER = existingUser;
  } else {
    showLogin(function () { location.reload(); });
  }
})();

/* ======================= MAIN APP ======================= */
(function(){
'use strict';

/* ======================= THEME ======================= */
const THEME_KEY='bunkmate.theme';
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  try{localStorage.setItem(THEME_KEY,t);}catch(e){}
  $$('.theme[data-theme]').forEach(b=>b.classList.toggle('on',b.dataset.theme===t));
}
/* ======================= CALCULATION CORE ======================= */
/* CALC-START */
const EPS=1e-9;
const pct=(a,c)=>c>0?(a/c)*100:null;
const meets=(a,c,t)=>100*a>=t*c-EPS;
const safeBunks=(a,c,t)=>{const n=100*a-t*c;return n<0?0:Math.floor(n/t+EPS);};
const recoveryNeeded=(a,c,t)=>{const n=t*c-100*a;if(n<=0)return 0;if(t>=100)return Infinity;return Math.ceil(n/(100-t)-EPS);};
/* CALC-END */

/* ======================= STATE & STORAGE ======================= */
const KEY='bunkmate.v1.'+(window.__BUNKMATE_USER||'guest');
const SAMPLE=[['Mathematics',34,40,75,2],['Physics',25,35,75,0],['Programming',38,42,80,0],['Chemistry',23,30,75,1],['English',22,25,75,0]];
const uid=()=>'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const defaults=()=>({
  subjects:SAMPLE.map(([name,attended,conducted,target,cancelled])=>({id:uid(),name,attended,conducted,target,cancelled})),
  settings:{name:'Student',semester:'Semester 1 · 2026–27',defaultTarget:75}
});
const isInt=v=>Number.isInteger(v)&&v>=0;
function validData(d){
  if(!d||!Array.isArray(d.subjects)||!d.settings) return false;
  const st=d.settings;
  if(typeof st.name!=='string'||typeof st.semester!=='string'||typeof st.defaultTarget!=='number') return false;
  return d.subjects.every(s=>s&&typeof s.id==='string'&&typeof s.name==='string'&&isInt(s.attended)&&isInt(s.conducted)&&isInt(s.cancelled)&&s.attended<=s.conducted&&typeof s.target==='number'&&s.target>0&&s.target<=100);
}
let storageOK=true;
function load(){
  try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(validData(d))return d;}}catch(e){storageOK=false;}
  return defaults();
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;return true;}catch(e){storageOK=false;return false;}
}
let state=load();
const ui={selected:state.subjects[0]?state.subjects[0].id:null,page:'dashboard',manageOpen:false,manageMode:'edit',last:null,simMode:'attend',recT:'75',pendingFocus:null};

/* ======================= HELPERS ======================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TONE={success:'var(--success)',warning:'var(--warning)',danger:'var(--danger)',muted:'var(--muted)'};
const ICON={success:'check-circle-2',warning:'alert-circle',danger:'triangle-alert',muted:'info'};
const fmtPct=(p,d=2)=>{
  if(p===null||p===undefined) return '—';
  let s=p.toFixed(d);
  if(p<100&&Number(s)>=100) s=(100-Math.pow(10,-d)).toFixed(d);
  return s+'%';
};
const fmtT=t=>(+Number(t).toFixed(2))+'%';
const pl=(n,one,many)=>n+' '+(n===1?one:many);
const NO_DATA='No classes recorded yet.';
const sel=()=>state.subjects.find(s=>s.id===ui.selected)||null;
const icon=n=>`<i data-lucide="${n}"></i>`;
function refreshIcons(){ if(window.lucide&&lucide.createIcons) lucide.createIcons(); }

function statusOf(s){
  const p=pct(s.attended,s.conducted);
  if(p===null) return {key:'none',label:'No classes yet',cls:'muted'};
  if(!meets(s.attended,s.conducted,s.target)) return {key:'danger',label:'Below target',cls:'danger'};
  if(p<s.target+5) return {key:'warning',label:'Borderline',cls:'warning'};
  return {key:'safe',label:'On track',cls:'success'};
}
function totals(){
  const a=state.subjects.reduce((n,s)=>n+s.attended,0);
  const c=state.subjects.reduce((n,s)=>n+s.conducted,0);
  const x=state.subjects.reduce((n,s)=>n+s.cancelled,0);
  return {a,c,x,pct:pct(a,c)}; // total attended / total conducted, never an average of percentages
}
function overallTone(p){
  const t=state.settings.defaultTarget;
  if(p===null) return 'muted';
  if(p<t) return 'danger';
  return p<t+5?'warning':'success';
}
function badge(st){ return `<span class="badge ${st.cls}">${esc(st.label)}</span>`; }

function toast(msg,type='success'){
  const el=document.createElement('div');
  el.className='toast '+type;
  el.innerHTML=`${icon(ICON[type]||'info')}<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el); refreshIcons();
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),260);},3400);
}
function showErr(el,msg){ el.innerHTML=`${icon('triangle-alert')}<span>${esc(msg)}</span>`; el.hidden=false; refreshIcons(); }
function hideErr(el){ el.hidden=true; el.innerHTML=''; }

/* strict parsers: reject negatives, decimals, blanks, junk */
function parseCount(raw,label){
  const v=String(raw).trim();
  if(v==='') return {err:`${label} is required.`};
  if(/^-/.test(v)) return {err:`${label} can't be negative.`};
  if(!/^\d+$/.test(v)) return {err:`${label} must be a whole number (0, 1, 2…).`};
  const n=Number(v);
  if(n>100000) return {err:`${label} is too large.`};
  return {v:n};
}
function parseTarget(raw,label='Target'){
  const v=String(raw).trim();
  if(v==='') return {err:`${label} is required.`};
  if(/^-/.test(v)) return {err:`${label} can't be negative.`};
  if(!/^\d+(\.\d+)?$/.test(v)) return {err:`${label} must be a number between 1 and 100.`};
  const n=Number(v);
  if(n<=0||n>100) return {err:`${label} must be between 1 and 100.`};
  return {v:n};
}

/* ======================= REUSABLE VISUALS ======================= */
function ring(p,size,stroke,tone,sub){
  const r=(size-stroke)/2, c=size/2, v=p===null?0:Math.min(100,Math.max(0,p));
  const center=p===null
    ?`<span>${NO_DATA}</span>`
    :`<b style="font-size:${Math.round(size*0.17)}px">${fmtPct(p)}</b><span>${sub}</span>`;
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${p===null?NO_DATA:fmtPct(p)}">
      <circle cx="${c}" cy="${c}" r="${r}" fill="none" style="stroke:var(--track)" stroke-width="${stroke}"/>
      ${v>0?`<circle class="ring-fill" cx="${c}" cy="${c}" r="${r}" fill="none" style="stroke:${TONE[tone]}" stroke-width="${stroke}" stroke-linecap="round" pathLength="100" stroke-dasharray="${v} 100" transform="rotate(-90 ${c} ${c})"/>`:''}
    </svg><div class="ring-center">${center}</div></div>`;
}
function bar(p,target,tone){
  return `<div class="bar" role="img" aria-label="${p===null?NO_DATA:fmtPct(p)}${target!=null?', required '+fmtT(target):''}"><div class="fill" style="width:${p===null?0:Math.min(100,p)}%;background:${TONE[tone]}"></div>${target!=null?`<span class="tick" style="left:${target}%"></span>`:''}</div>`;
}
function columns(items,h=200,cls=''){
  return `<div class="cols ${cls}" style="--h:${h}px">`+items.map(i=>`
    <div class="col"><div class="col-val" style="color:${TONE[i.tone]}">${i.pct===null?'—':fmtPct(i.pct,1)}</div>
    <div class="col-track"><div class="col-fill" style="height:${i.pct===null?0:Math.min(100,i.pct)}%;background:${TONE[i.tone]}"></div>${i.target!=null?`<div class="col-target" style="bottom:${i.target}%" title="Required ${fmtT(i.target)}"></div>`:''}</div>
    <div class="col-label" title="${esc(i.label)}">${esc(i.label)}</div></div>`).join('')+`</div>`;
}
function hBars(items){
  return items.map(i=>`<div class="hb"><div class="hb-top"><span class="hb-name">${esc(i.label)}</span><b style="color:${TONE[i.tone]}">${fmtPct(i.pct)}</b></div>${bar(i.pct,i.target,i.tone)}</div>`).join('');
}
function emptyHTML(btn){
  return `<div class="empty"><div class="ti">${icon('book-open')}</div><h3>No subjects yet</h3><p>Add your first subject to start tracking attendance, safe bunks and recovery.</p>${btn?`<button class="btn primary" data-open-manage type="button">${icon('plus')}Add your first subject</button>`:''}</div>`;
}

/* ======================= NAVIGATION ======================= */
const PAGES=['dashboard','hub','simulator','reports','cancelled','settings'];
function showPage(name){
  if(!PAGES.includes(name)) name='dashboard';
  ui.page=name;
  $$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+name));
  $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.nav===name));
  document.body.classList.remove('nav-open');
  if(name==='settings') fillSettings();
  window.scrollTo({top:0});
  if(ui.pendingFocus){
    const f=ui.pendingFocus; ui.pendingFocus=null;
    setTimeout(()=>{const el=document.getElementById(f);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});},60);
  }
}
function goto(name,focus){
  ui.pendingFocus=focus||null;
  if(location.hash==='#'+name) showPage(name); else location.hash=name;
}
window.addEventListener('hashchange',()=>showPage(location.hash.slice(1)));

/* ======================= RENDER: TOP BAR ======================= */
function renderTop(){
  const n=state.settings.name.trim();
  $('#welcomeMsg').textContent='Welcome back'+(n?', '+n:'');
  $('#semLabel').textContent=state.settings.semester||'Semester';
}

/* ======================= RENDER: DASHBOARD ======================= */
function renderDashboard(){
  const el=$('#dashBody'), S=state.subjects;
  if(!S.length){ el.innerHTML=emptyHTML(true); return; }
  const T=totals(), tgt=state.settings.defaultTarget;
  const rows=S.map(s=>({s,p:pct(s.attended,s.conducted),st:statusOf(s),b:s.conducted>0?safeBunks(s.attended,s.conducted,s.target):0}));
  const below=rows.filter(r=>r.st.key==='danger');
  const onTrack=rows.filter(r=>r.st.key==='safe').length, border=rows.filter(r=>r.st.key==='warning').length;
  const bunkTotal=rows.reduce((n,r)=>n+r.b,'0'|0);
  const withBunks=rows.filter(r=>r.b>0).length;
  const oTone=overallTone(T.pct);
  const seg=(n,tone)=>n>0?`<span class="f" style="flex:${n};background:${TONE[tone]}"></span>`:'';

  const cards=`<div class="grid g-4">
    <div class="card sum"><div class="sum-top"><span class="sum-label">Overall attendance</span><span class="ti ${oTone==='muted'?'':oTone}">${icon('percent')}</span></div>
      <div class="sum-val" style="color:${TONE[oTone]}">${T.pct===null?'—':fmtPct(T.pct)}</div>
      <div class="sum-sub">${T.pct===null?NO_DATA:`${T.a} of ${T.c} classes attended`}</div>
      <div class="ind"><span class="f" style="flex:${T.pct||0};background:${TONE[oTone]}"></span><span style="flex:${100-(T.pct||0)}"></span></div></div>
    <div class="card sum"><div class="sum-top"><span class="sum-label">Total subjects</span><span class="ti">${icon('book-open')}</span></div>
      <div class="sum-val">${S.length}</div>
      <div class="sum-sub">${onTrack} on track · ${border} borderline · ${below.length} below</div>
      <div class="ind">${seg(onTrack,'success')}${seg(border,'warning')}${seg(below.length,'danger')}${rows.some(r=>r.st.key==='none')?seg(rows.filter(r=>r.st.key==='none').length,'muted'):''}</div></div>
    <div class="card sum"><div class="sum-top"><span class="sum-label">Safe bunks available</span><span class="ti success">${icon('shield-check')}</span></div>
      <div class="sum-val c-success">${bunkTotal}</div>
      <div class="sum-sub">Across ${pl(withBunks,'subject','subjects')} that can spare a class</div>
      <div class="ind"><span class="f" style="flex:${withBunks};background:var(--success)"></span><span style="flex:${S.length-withBunks}"></span></div></div>
    <div class="card sum"><div class="sum-top"><span class="sum-label">Below required</span><span class="ti ${below.length?'danger':'success'}">${icon(below.length?'triangle-alert':'check-circle-2')}</span></div>
      <div class="sum-val ${below.length?'c-danger':'c-success'}">${below.length}</div>
      <div class="sum-sub">${below.length?'Subjects that need attention':'Every subject meets its target'}</div>
      <div class="ind"><span class="f" style="flex:${below.length};background:var(--danger)"></span><span style="flex:${S.length-below.length}"></span></div></div>
  </div>`;

  const quick=`<div class="quick" style="margin:18px 0">
    <button class="qa" data-go="hub" data-focus="card-record" type="button"><span class="ti success">${icon('clipboard-check')}</span><span>Record Attendance<small>Present, absent or cancelled</small></span></button>
    <button class="qa" data-go="hub" data-focus="card-bunk" type="button"><span class="ti">${icon('shield-check')}</span><span>Calculate Safe Bunks<small>How many can you miss?</small></span></button>
    <button class="qa" data-go="hub" data-focus="card-recovery" type="button"><span class="ti warning">${icon('trending-up')}</span><span>Calculate Recovery<small>Classes needed to catch up</small></span></button>
    <button class="qa" data-go="simulator" type="button"><span class="ti">${icon('flask-conical')}</span><span>Open Simulator<small>Predict your future</small></span></button>
  </div>`;

  const diff=T.pct===null?null:T.pct-tgt;
  const ringCard=`<div class="card ring-card"><div class="card-title" style="align-self:flex-start;margin:0"><span class="ti">${icon('pie-chart')}</span>Overall attendance</div>
    ${ring(T.pct,188,15,oTone,'overall')}
    <div class="tri"><div class="stat"><span>Attended</span><b>${T.a}</b></div><div class="stat"><span>Conducted</span><b>${T.c}</b></div><div class="stat"><span>Cancelled</span><b>${T.x}</b></div></div>
    <p class="small muted" style="text-align:center">${diff===null?NO_DATA:`${Math.abs(diff).toFixed(2)} points ${diff>=0?'above':'below'} your ${fmtT(tgt)} target`}</p></div>`;

  const subj=`<div class="card"><div class="card-head"><div class="card-title"><span class="ti">${icon('list-checks')}</span>Subject-wise attendance</div></div>
    ${rows.map(r=>`<div class="srow"><div class="srow-top"><div class="srow-name"><span>${esc(r.s.name)}</span>${badge(r.st)}</div><b style="color:${TONE[r.st.cls]}">${fmtPct(r.p)}</b></div>
      ${bar(r.p,r.s.target,r.st.cls)}
      <div class="srow-foot"><span>Required ${fmtT(r.s.target)}</span><span>${r.p===null?NO_DATA:`${r.s.attended} / ${r.s.conducted} classes`}</span></div></div>`).join('')}</div>`;

  const chart=`<div class="card"><div class="card-title"><span class="ti">${icon('bar-chart-3')}</span>Attendance overview</div>
    ${columns(rows.map(r=>({label:r.s.name,pct:r.p,target:r.s.target,tone:r.st.cls})),200)}
    <div class="legend"><span><i style="background:var(--success)"></i>On track</span><span><i style="background:var(--warning)"></i>Borderline</span><span><i style="background:var(--danger)"></i>Below target</span><span><i class="dash"></i>Required</span></div></div>`;

  const attn=`<div class="card"><div class="card-title"><span class="ti ${below.length?'danger':'success'}">${icon(below.length?'triangle-alert':'check-circle-2')}</span>Attention required</div>
    ${below.length?below.map(r=>{const need=recoveryNeeded(r.s.attended,r.s.conducted,r.s.target);return `<div class="warn-item"><span class="ti">${icon('triangle-alert')}</span><div><b>${esc(r.s.name)}</b><p><span class="c-danger" style="font-weight:600">${fmtPct(r.p)}</span> now · target ${fmtT(r.s.target)}</p><p>${isFinite(need)?`Attend the next ${pl(need,'class','classes')} to recover.`:'Target can no longer be reached.'}</p></div></div>`}).join('')
    :`<div class="ok-box"><span class="ti success">${icon('check-circle-2')}</span><div><b>You're all clear</b><p class="small muted">Every subject is at or above its required attendance.</p></div></div>`}</div>`;

  el.innerHTML=cards+quick+`<div class="grid g-1-2" style="margin-bottom:18px">${ringCard}${subj}</div><div class="grid g-2-1">${chart}${attn}</div>`;
}

/* ======================= RENDER: HUB ======================= */
function ensureSelected(){
  if(!state.subjects.find(s=>s.id===ui.selected)) ui.selected=state.subjects[0]?state.subjects[0].id:null;
}
function fillSelects(){
  ensureSelected();
  $$('select.subj-select').forEach(sl=>{
    sl.innerHTML=state.subjects.map(s=>`<option value="${s.id}">${esc(s.name)} — ${fmtPct(pct(s.attended,s.conducted),1)==='—'?'no data':fmtPct(pct(s.attended,s.conducted),1)}</option>`).join('');
    if(ui.selected) sl.value=ui.selected;
  });
}
function renderHub(){
  const has=state.subjects.length>0, s=sel();
  $('#hubEmpty').hidden=has; $('#subjectPanel').hidden=!has; $('#hubBody').hidden=!has;
  if(!has){ $('#hubEmpty').innerHTML=emptyHTML(false); ui.manageOpen=true; ui.manageMode='new'; }
  $('#card-manage').hidden=!ui.manageOpen;
  $('#manageToggle').querySelector('span').textContent=ui.manageOpen?'Hide editor':'Add / edit subjects';
  if(!has||!s) return;
  const p=pct(s.attended,s.conducted), st=statusOf(s);

  $('#subjectInfo').innerHTML=`
    <div class="stat"><span>Current attendance</span><b style="color:${TONE[st.cls]}">${fmtPct(p)}</b></div>
    <div class="stat"><span>Required</span><b>${fmtT(s.target)}</b></div>
    <div class="stat"><span>Classes attended</span><b>${s.attended}</b></div>
    <div class="stat"><span>Classes conducted</span><b>${s.conducted}</b></div>
    <div class="stat"><span>Cancelled</span><b>${s.cancelled}</b></div>`;

  const gap=p===null?null:p-s.target;
  $('#currentCalc').innerHTML=`
    <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;justify-content:center">
      ${ring(p,150,13,st.cls,'attendance')}
      <div class="statgrid" style="flex:1;min-width:200px;grid-template-columns:1fr 1fr">
        <div class="stat"><span>Attended</span><b>${s.attended}</b></div>
        <div class="stat"><span>Conducted</span><b>${s.conducted}</b></div>
        <div class="stat"><span>Required</span><b>${fmtT(s.target)}</b></div>
        <div class="stat"><span>Status</span><b style="font-size:14px">${badge(st)}</b></div>
      </div></div>
    <div style="margin-top:20px">${bar(p,s.target,st.cls)}
      <div class="srow-foot"><span>0%</span><span>${gap===null?NO_DATA:`${Math.abs(gap).toFixed(2)} points ${gap>=0?'above':'below'} target`}</span><span>100%</span></div></div>`;

  renderRecordResult();
}
function renderRecordResult(){
  const el=$('#recordResult'), l=ui.last;
  if(!l||l.id!==ui.selected){ el.hidden=true; el.innerHTML=''; return; }
  const s=sel(), b=l.before, a=l.after;
  const names={present:'Present',absent:'Absent',cancelled:'Cancelled'};
  const tone={present:'success',absent:'danger',cancelled:'warning'}[l.type];
  const chg=(x,y)=>x!==y?'chg':'';
  el.hidden=false;
  el.innerHTML=`<div class="confirm"><div class="confirm-head"><b><span class="c-${tone}">${icon(ICON[tone])}</span>Recorded ${names[l.type]} · ${esc(s.name)}</b>
    <button class="btn ghost sm" data-undo type="button">${icon('undo-2')}Undo</button></div>
    <div>${l.type==='cancelled'
      ?`Attendance is unchanged at <b>${fmtPct(pct(a.attended,a.conducted))}</b>. Cancelled classes don't count.`
      :`Attendance <b>${fmtPct(pct(b.attended,b.conducted))}</b> → <b class="c-${tone}">${fmtPct(pct(a.attended,a.conducted))}</b>`}</div>
    <div class="delta-row">
      <div class="${chg(b.attended,a.attended)}">Attended<b>${b.attended} → ${a.attended}</b></div>
      <div class="${chg(b.conducted,a.conducted)}">Conducted<b>${b.conducted} → ${a.conducted}</b></div>
      <div class="${chg(b.cancelled,a.cancelled)}">Cancelled<b>${b.cancelled} → ${a.cancelled}</b></div></div></div>`;
  refreshIcons();
}

function clearCalcResults(){
  ['#bunkResult','#recoverResult'].forEach(id=>{const e=$(id);e.hidden=true;e.innerHTML='';});
  hideErr($('#bunkErr')); hideErr($('#recErr'));
}
function syncTargets(){
  const s=sel(); if(!s) return;
  $('#bunkTarget').value=+s.target.toFixed(2);
  setRecT([75,80,85,90].includes(s.target)?String(s.target):'custom');
  if(![75,80,85,90].includes(s.target)) $('#recCustom').value=+s.target.toFixed(2);
}
function setRecT(t){
  ui.recT=t;
  $$('#recChips .chip').forEach(c=>c.classList.toggle('on',c.dataset.t===t));
  $('#recCustomWrap').hidden=t!=='custom';
}

/* record */
function record(type){
  const s=sel(); if(!s) return;
  const before={attended:s.attended,conducted:s.conducted,cancelled:s.cancelled};
  if(type==='present'){s.attended++;s.conducted++;}
  else if(type==='absent'){s.conducted++;}
  else {s.cancelled++;}   // cancelled never touches attended or conducted
  save();
  ui.last={id:s.id,type,before,after:{attended:s.attended,conducted:s.conducted,cancelled:s.cancelled}};
  clearCalcResults(); render();
  const p=pct(s.attended,s.conducted);
  if(type==='present') toast(`Present recorded for ${s.name}. Now at ${fmtPct(p)}.`,'success');
  else if(type==='absent'){
    if(!meets(s.attended,s.conducted,s.target)) toast(`Absent recorded. ${s.name} is now below ${fmtT(s.target)} (${fmtPct(p)}).`,'danger');
    else toast(`Absent recorded for ${s.name}. Now at ${fmtPct(p)}.`,'warning');
  } else toast(`Cancelled class logged for ${s.name}. Attendance unchanged.`,'warning');
}
function undo(){
  const l=ui.last, s=sel(); if(!l||!s||l.id!==s.id) return;
  Object.assign(s,l.before); ui.last=null; save(); clearCalcResults(); render(); toast('Last entry undone.','success');
}

/* safe bunk */
function runBunk(){
  const s=sel(), err=$('#bunkErr'), out=$('#bunkResult');
  if(!s) return;
  hideErr(err); out.hidden=true;
  const t=parseTarget($('#bunkTarget').value,'Target attendance');
  if(t.err){ showErr(err,t.err); return; }
  const T=t.v;
  let cls,big,unit='',msg,detail='';
  if(s.conducted===0){
    cls='muted'; big='—'; msg=NO_DATA;
  } else {
    const p=pct(s.attended,s.conducted);
    if(!meets(s.attended,s.conducted,T)){
      cls='danger'; big='0'; unit='classes';
      const r=recoveryNeeded(s.attended,s.conducted,T);
      msg=`You're already below ${fmtT(T)} in ${esc(s.name)} (${fmtPct(p)}). You can't safely bunk any class right now.`;
      detail=isFinite(r)?`Attend the next ${pl(r,'class','classes')} in a row to get back to ${fmtT(T)}.`:`A ${fmtT(T)} target can't be reached again after a missed class.`;
    } else {
      const n=safeBunks(s.attended,s.conducted,T);
      if(n===0){
        cls='warning'; big='0'; unit='classes';
        msg=`You're at ${fmtPct(p)}, above ${fmtT(T)}, but there's no room to skip in ${esc(s.name)}.`;
        detail=`Missing the next class would drop you to ${fmtPct(pct(s.attended,s.conducted+1))}.`;
      } else {
        cls='success'; big=String(n); unit=n===1?'class':'classes';
        msg=`You can safely bunk ${n} more ${n===1?'class':'classes'} while maintaining at least ${fmtT(T)} attendance.`;
        detail=`Missing all ${n} leaves you at ${fmtPct(pct(s.attended,s.conducted+n))}. One more would drop you to ${fmtPct(pct(s.attended,s.conducted+n+1))}.`;
      }
    }
  }
  out.className='result '+cls;
  out.innerHTML=`<div class="result-top"><span class="result-big">${big}</span><span class="result-unit">${unit}</span></div><p>${msg}</p>${detail?`<p class="detail">${detail}</p>`:''}`;
  out.hidden=false;
}

/* recovery */
function runRecovery(){
  const s=sel(), err=$('#recErr'), out=$('#recoverResult');
  if(!s) return;
  hideErr(err); out.hidden=true;
  const raw=ui.recT==='custom'?$('#recCustom').value:ui.recT;
  const t=parseTarget(raw,'Target attendance');
  if(t.err){ showErr(err,t.err); return; }
  const T=t.v;
  let cls,big,unit='',msg,detail='';
  if(s.conducted===0){ cls='muted'; big='—'; msg=NO_DATA; }
  else if(meets(s.attended,s.conducted,T)){
    cls='success'; big='0'; unit='classes';
    msg=`No recovery needed. ${esc(s.name)} is already at ${fmtPct(pct(s.attended,s.conducted))}, which meets ${fmtT(T)}.`;
  } else {
    const r=recoveryNeeded(s.attended,s.conducted,T);
    if(!isFinite(r)){
      cls='danger'; big='—'; msg=`A ${fmtT(T)} target can't be reached again once a class has been missed.`;
      detail='Pick a target below 100%.';
    } else {
      cls='warning'; big=String(r); unit=r===1?'class in a row':'classes in a row';
      msg=`Attend the next ${pl(r,'class','classes')} in a row to reach at least ${fmtT(T)} in ${esc(s.name)}.`;
      detail=`Attendance goes from ${fmtPct(pct(s.attended,s.conducted))} (${s.attended}/${s.conducted}) to ${fmtPct(pct(s.attended+r,s.conducted+r))} (${s.attended+r}/${s.conducted+r}). This assumes you attend every one of those classes.`;
    }
  }
  out.className='result '+cls;
  out.innerHTML=`<div class="result-top"><span class="result-big">${big}</span><span class="result-unit">${unit}</span></div><p>${msg}</p>${detail?`<p class="detail">${detail}</p>`:''}`;
  out.hidden=false;
}

/* manage subjects */
function fillManage(){
  const isNew=ui.manageMode==='new'||!sel(), s=sel();
  $('#manageTitle').textContent=isNew?'Add a new subject':'Edit '+s.name;
  $('#mSave span').textContent=isNew?'Add subject':'Save changes';
  $('#mDelete').hidden=isNew;
  $('#mNew').hidden=isNew;
  hideErr($('#mErr'));
  if(isNew){
    $('#mName').value=''; $('#mTarget').value=+state.settings.defaultTarget.toFixed(2);
    $('#mAtt').value='0'; $('#mCon').value='0'; $('#mCan').value='0';
  } else {
    $('#mName').value=s.name; $('#mTarget').value=+s.target.toFixed(2);
    $('#mAtt').value=s.attended; $('#mCon').value=s.conducted; $('#mCan').value=s.cancelled;
  }
}
function openManage(mode){
  ui.manageOpen=true; ui.manageMode=mode; renderHub(); fillManage(); refreshIcons();
}
function saveManage(){
  const err=$('#mErr'); hideErr(err);
  const name=$('#mName').value.trim().replace(/\s+/g,' ');
  if(!name){ showErr(err,'Subject name is required.'); return; }
  const isNew=ui.manageMode==='new'||!sel();
  const dup=state.subjects.some(x=>x.name.toLowerCase()===name.toLowerCase()&&(isNew||x.id!==ui.selected));
  if(dup){ showErr(err,'A subject with this name already exists.'); return; }
  const t=parseTarget($('#mTarget').value,'Required attendance'); if(t.err){ showErr(err,t.err); return; }
  const a=parseCount($('#mAtt').value,'Classes attended'); if(a.err){ showErr(err,a.err); return; }
  const c=parseCount($('#mCon').value,'Classes conducted'); if(c.err){ showErr(err,c.err); return; }
  const x=parseCount($('#mCan').value,'Classes cancelled'); if(x.err){ showErr(err,x.err); return; }
  if(a.v>c.v){ showErr(err,"Attended classes can't be more than conducted classes."); return; }
  if(isNew){
    const ns={id:uid(),name,target:t.v,attended:a.v,conducted:c.v,cancelled:x.v};
    state.subjects.push(ns); ui.selected=ns.id; ui.manageMode='edit';
    toast(`${name} added.`,'success');
  } else {
    Object.assign(sel(),{name,target:t.v,attended:a.v,conducted:c.v,cancelled:x.v});
    toast(`${name} updated.`,'success');
  }
  ui.last=null; save(); clearCalcResults(); render(); fillManage(); syncTargets(); refreshIcons();
}
function deleteSubject(){
  const s=sel(); if(!s) return;
  if(!confirm(`Delete "${s.name}" and all its records? This can't be undone.`)) return;
  state.subjects=state.subjects.filter(x=>x.id!==s.id);
  ui.selected=state.subjects[0]?state.subjects[0].id:null; ui.last=null;
  ui.manageMode=state.subjects.length?'edit':'new';
  save(); clearCalcResults(); render(); fillManage(); syncTargets();
  toast(`${s.name} deleted.`,'warning');
}

/* ======================= RENDER: SIMULATOR ======================= */
function renderSim(){
  const has=state.subjects.length>0;
  $('#simEmpty').hidden=has; $('#simBody').hidden=!has;
  if(!has){ $('#simEmpty').innerHTML=emptyHTML(true); return; }
  $$('#scnRow .scn').forEach(b=>b.classList.toggle('on',b.dataset.mode===ui.simMode));
  $('#simAttend').disabled=ui.simMode==='miss';
  $('#simMiss').disabled=ui.simMode==='attend';
  runSim();
}
function runSim(){
  const s=sel(); if(!s) return;
  const err=$('#simErr'), out=$('#simResult'); hideErr(err);
  let N=0,M=0;
  if(ui.simMode!=='miss'){ const r=parseCount($('#simAttend').value,'Classes you will attend'); if(r.err){ showErr(err,r.err); out.innerHTML=`<div class="verdict muted">${icon('info')}<span>Fix the highlighted input to see a prediction.</span></div>`; refreshIcons(); return; } N=r.v; }
  if(ui.simMode!=='attend'){ const r=parseCount($('#simMiss').value,'Classes you might miss'); if(r.err){ showErr(err,r.err); out.innerHTML=`<div class="verdict muted">${icon('info')}<span>Fix the highlighted input to see a prediction.</span></div>`; refreshIcons(); return; } M=r.v; }
  const cur=pct(s.attended,s.conducted);
  const pa=s.attended+N, pc=s.conducted+N+M, pp=pct(pa,pc);
  const curTone=statusOf(s).cls;
  const predTone=pp===null?'muted':!meets(pa,pc,s.target)?'danger':pp<s.target+5?'warning':'success';
  const diff=(cur===null||pp===null)?null:pp-cur;
  const unchanged=N===0&&M===0;
  let verdict;
  if(pp===null) verdict={tone:'muted',msg:NO_DATA};
  else if(unchanged) verdict={tone:curTone,msg:`Change N or M to see how ${esc(s.name)} would move. You're currently at ${fmtPct(cur)}.`};
  else verdict={tone:predTone,msg:`${esc(s.name)} would finish at <b>${fmtPct(pp)}</b>, ${meets(pa,pc,s.target)?'meeting':'below'} your ${fmtT(s.target)} target.`};
  const dTxt=diff===null?'—':(diff>0?'+':diff<0?'−':'')+Math.abs(diff).toFixed(2)+' pts';
  const dTone=diff===null||Math.abs(diff)<5e-3?'muted':diff>0?'success':'danger';
  out.innerHTML=`<div class="verdict ${verdict.tone}"><span class="c-${verdict.tone}">${icon(ICON[verdict.tone])}</span><span>${verdict.msg}</span></div>
    <div class="sim-stats">
      <div class="stat"><span>Current attendance</span><b>${fmtPct(cur)}</b></div>
      <div class="stat"><span>Predicted attendance</span><b style="color:${TONE[predTone]}">${fmtPct(pp)}</b></div>
      <div class="stat"><span>Predicted attended</span><b>${pa}</b></div>
      <div class="stat"><span>Predicted conducted</span><b>${pc}</b></div>
      <div class="stat"><span>Difference</span><b style="color:${TONE[dTone]}">${dTxt}</b></div></div>
    <div class="card-title" style="font-size:13px;color:var(--muted);margin-bottom:6px">Before vs after</div>
    <div class="ba">${columns([{label:'Current',pct:cur,target:s.target,tone:curTone},{label:'Predicted',pct:pp,target:s.target,tone:predTone}],210)}</div>
    <div class="legend" style="justify-content:center"><span><i class="dash"></i>Required ${fmtT(s.target)}</span></div>`;
  refreshIcons();
}

/* ======================= RENDER: REPORTS ======================= */
function renderReports(){
  const el=$('#reportBody'), S=state.subjects;
  if(!S.length){ el.innerHTML=emptyHTML(true); return; }
  const T=totals(), oTone=overallTone(T.pct);
  const rows=S.map(s=>({s,p:pct(s.attended,s.conducted),st:statusOf(s)}));
  const low=rows.filter(r=>r.st.key==='danger');
  const missed=T.c-T.a;
  const dA=T.c?T.a/T.c*100:0, dM=T.c?missed/T.c*100:0;

  const overall=`<div class="grid g-4" style="margin-bottom:18px">
    <div class="card sum"><span class="sum-label">Overall percentage</span><div class="sum-val" style="color:${TONE[oTone]}">${fmtPct(T.pct)}</div><div class="sum-sub">${T.pct===null?NO_DATA:'Total attended ÷ total conducted'}</div></div>
    <div class="card sum"><span class="sum-label">Total attended</span><div class="sum-val">${T.a}</div><div class="sum-sub">Classes you were present for</div></div>
    <div class="card sum"><span class="sum-label">Total conducted</span><div class="sum-val">${T.c}</div><div class="sum-sub">Classes that took place</div></div>
    <div class="card sum"><span class="sum-label">Total cancelled</span><div class="sum-val c-warning">${T.x}</div><div class="sum-sub">Not counted anywhere above</div></div></div>`;

  const table=`<div class="card" style="margin-bottom:18px"><div class="card-title"><span class="ti">${icon('table')}</span>Subject-wise report</div>
    <div class="tbl-wrap"><table><thead><tr><th>Subject</th><th>Attendance</th><th>Required</th><th>Attended</th><th>Conducted</th><th>Cancelled</th><th>Status</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="name">${esc(r.s.name)}</td><td style="color:${TONE[r.st.cls]};font-weight:600">${fmtPct(r.p)}</td><td>${fmtT(r.s.target)}</td><td>${r.s.attended}</td><td>${r.s.conducted}</td><td>${r.s.cancelled}</td><td>${badge(r.st)}</td></tr>`).join('')}
    </tbody></table></div></div>`;

  const lowCard=`<div class="card" style="margin-bottom:18px"><div class="card-title"><span class="ti ${low.length?'danger':'success'}">${icon(low.length?'triangle-alert':'check-circle-2')}</span>Low attendance report</div>
    ${low.length?low.map(r=>{const need=recoveryNeeded(r.s.attended,r.s.conducted,r.s.target);return `<div class="low-item"><span class="ti danger">${icon('triangle-alert')}</span><div class="grow"><b>${esc(r.s.name)}</b><span>${r.s.attended} of ${r.s.conducted} classes · needs ${fmtT(r.s.target)}</span></div><div style="min-width:150px;flex:1">${bar(r.p,r.s.target,'danger')}</div><b class="c-danger">${fmtPct(r.p)}</b><span class="small muted">${isFinite(need)?`Attend next ${need} to recover`:'Cannot recover'}</span></div>`}).join('')
    :`<div class="ok-box"><span class="ti success">${icon('check-circle-2')}</span><div><b>No subjects below target</b><p class="small muted">Great work. Everything is at or above its requirement.</p></div></div>`}</div>`;

  const donut=`<div class="card"><div class="card-title"><span class="ti">${icon('pie-chart')}</span>Overall split</div>
    <div class="donut-wrap"><div class="ring" style="width:190px;height:190px"><svg width="190" height="190" viewBox="0 0 190 190" role="img" aria-label="Overall attendance ${fmtPct(T.pct)}">
      <circle cx="95" cy="95" r="80" fill="none" style="stroke:var(--track)" stroke-width="22"/>
      ${T.c?`<circle cx="95" cy="95" r="80" fill="none" style="stroke:var(--primary)" stroke-width="22" pathLength="100" stroke-dasharray="${dA} ${100-dA}" stroke-dashoffset="0" transform="rotate(-90 95 95)"/>`:''}
      ${T.c&&missed>0?`<circle cx="95" cy="95" r="80" fill="none" style="stroke:var(--danger)" stroke-width="22" pathLength="100" stroke-dasharray="${dM} ${100-dM}" stroke-dashoffset="${-dA}" transform="rotate(-90 95 95)"/>`:''}
      </svg><div class="ring-center">${T.pct===null?`<span>${NO_DATA}</span>`:`<b style="font-size:28px">${fmtPct(T.pct)}</b><span>overall</span>`}</div></div>
      <div class="donut-legend"><div><i style="background:var(--primary)"></i><p><b>${T.a}</b><span>Classes attended</span></p></div><div><i style="background:var(--danger)"></i><p><b>${missed}</b><span>Classes missed</span></p></div></div></div></div>`;

  const hb=`<div class="card"><div class="card-title"><span class="ti">${icon('bar-chart-horizontal')}</span>Subject comparison</div>
    ${hBars(rows.map(r=>({label:r.s.name,pct:r.p===null?0:r.p,target:r.s.target,tone:r.st.cls})))}
    <div class="legend"><span><i class="dash"></i>Required percentage</span></div></div>`;

  el.innerHTML=overall+table+lowCard+`<div class="grid g-2">${donut}${hb}</div>`;
}

/* ======================= RENDER: CANCELLED ======================= */
function renderCancelled(){
  const has=state.subjects.length>0;
  $('#canEmpty').hidden=has; $('#canBody').hidden=!has;
  if(!has){ $('#canEmpty').innerHTML=emptyHTML(true); return; }
  const total=state.subjects.reduce((n,s)=>n+s.cancelled,0);
  const max=Math.max(1,...state.subjects.map(s=>s.cancelled));
  $('#canSummary').innerHTML=`<div style="display:flex;align-items:baseline;gap:10px;margin-bottom:18px"><span class="big-num c-warning">${total}</span><span class="muted">total cancelled ${total===1?'class':'classes'}</span></div>
    ${total===0?`<p class="small muted" style="margin-bottom:14px">No cancelled classes logged yet.</p>`:''}
    ${state.subjects.map(s=>`<div class="crow"><span class="cn">${esc(s.name)}</span><div class="cbar"><div class="bar"><div class="fill" style="width:${s.cancelled/max*100}%;background:var(--warning)"></div></div></div><b>${s.cancelled}</b></div>`).join('')}`;
}
function addCancelled(){
  const s=sel(), err=$('#canErr'); hideErr(err);
  const r=parseCount($('#canCount').value,'Number of cancelled classes');
  if(r.err){ showErr(err,r.err); return; }
  if(r.v<1){ showErr(err,'Enter at least 1 cancelled class.'); return; }
  s.cancelled+=r.v; ui.last=null; save(); render();
  $('#canCount').value='1';
  toast(`${pl(r.v,'cancelled class','cancelled classes')} added to ${s.name}. Attendance unchanged.`,'warning');
}

/* ======================= SETTINGS ======================= */
function fillSettings(){
  $('#setName').value=state.settings.name;
  $('#setSem').value=state.settings.semester;
  $('#setTarget').value=+state.settings.defaultTarget.toFixed(2);
  syncSetChips();
  $('#storageWarn').hidden=storageOK; refreshIcons();
}
function syncSetChips(){
  const v=$('#setTarget').value.trim();
  $$('#setChips .chip').forEach(c=>c.classList.toggle('on',c.dataset.t===v));
}
function saveAll(){
  const t=parseTarget($('#setTarget').value,'Default target');
  if(t.err){ toast(t.err,'danger'); return; }
  state.settings.name=$('#setName').value.trim().slice(0,30);
  state.settings.semester=$('#setSem').value.trim().slice(0,40);
  state.settings.defaultTarget=t.v;
  const ok=save(); render(); $('#storageWarn').hidden=storageOK;
  toast(ok?'Data saved on this device.':'Could not save: browser storage is unavailable.',ok?'success':'danger');
}

/* ======================= MASTER RENDER ======================= */
function render(){
  ensureSelected();
  renderTop(); renderDashboard(); fillSelects(); renderHub(); renderSim(); renderReports(); renderCancelled();
  refreshIcons();
}

/* ======================= EVENTS ======================= */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-nav],[data-go]'); if(!t) return;
  if(t.dataset.nav){ goto(t.dataset.nav); return; }
  if(t.dataset.go){ goto(t.dataset.go,t.dataset.focus); return; }
  if(t.dataset.rec){ record(t.dataset.rec); return; }
  if(t.hasAttribute('data-undo')){ undo(); return; }
  if(t.hasAttribute('data-open-manage')){ goto('hub','card-subject'); openManage('new'); return; }
});
$('#menuBtn').addEventListener('click',()=>document.body.classList.toggle('nav-open'));
$('#brandBtn').addEventListener('click',()=>goto('dashboard'));
$('#brandBtn').addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){ e.preventDefault(); goto('dashboard'); }
});
$('#scrim').addEventListener('click',()=>document.body.classList.remove('nav-open'));
$('#avatarBtn').addEventListener('click',()=>goto('settings'));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.body.classList.remove('nav-open'); });

document.addEventListener('change',e=>{
  if(e.target.matches('select.subj-select')){
    ui.selected=e.target.value; ui.last=null; clearCalcResults(); render(); syncTargets();
    if(ui.manageOpen&&ui.manageMode==='edit') fillManage();
  }
});

$('#manageToggle').addEventListener('click',()=>{
  if(ui.manageOpen){ ui.manageOpen=false; renderHub(); }
  else openManage(state.subjects.length?'edit':'new');
});
$('#mNew').addEventListener('click',()=>{ ui.manageMode='new'; fillManage(); renderHub(); refreshIcons(); $('#mName').focus(); });
$('#mDelete').addEventListener('click',deleteSubject);
$('#manageForm').addEventListener('submit',e=>{e.preventDefault();saveManage();});

$('#bunkForm').addEventListener('submit',e=>{e.preventDefault();runBunk();});
$('#recoverForm').addEventListener('submit',e=>{e.preventDefault();runRecovery();});
$('#recChips').addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c) return;
  setRecT(c.dataset.t); $('#recoverResult').hidden=true; hideErr($('#recErr'));
  if(c.dataset.t==='custom') $('#recCustom').focus();
});
['#bunkTarget','#recCustom'].forEach(id=>$(id).addEventListener('input',()=>{ $('#bunkResult').hidden=true; $('#recoverResult').hidden=true; }));

$('#scnRow').addEventListener('click',e=>{
  const b=e.target.closest('.scn'); if(!b) return;
  ui.simMode=b.dataset.mode; renderSim();
});
['#simAttend','#simMiss'].forEach(id=>$(id).addEventListener('input',runSim));
$('#simReset').addEventListener('click',()=>{
  ui.simMode='attend'; $('#simAttend').value='0'; $('#simMiss').value='0'; renderSim(); toast('Simulator reset.','success');
});

$('#canForm').addEventListener('submit',e=>{e.preventDefault();addCancelled();});

$('#setChips').addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c) return;
  $('#setTarget').value=c.dataset.t; syncSetChips();
});
$('#setTarget').addEventListener('input',syncSetChips);
$('#logoutBtn').addEventListener('click',()=>{
  if(!confirm('Log out of BunkMate? Your data stays saved.')) return;
  try{sessionStorage.removeItem('bunkmate.session');}catch(e){}
  location.reload();
});
$('#resetData').addEventListener('click',()=>{
  if(!confirm('Reset everything to the sample data? Your current records will be replaced.')) return;
  state=defaults(); ui.selected=state.subjects[0].id; ui.last=null; ui.manageOpen=false; ui.manageMode='edit';
  save(); clearCalcResults(); render(); syncTargets(); fillSettings();
  toast('Sample data restored.','success');
});

/* ======================= INIT ======================= */
render(); syncTargets();
showPage(location.hash.slice(1)||'dashboard');
refreshIcons();
let th='royal'; try{ th=localStorage.getItem(THEME_KEY)||'royal'; }catch(e){}
applyTheme(th);
$$('.theme[data-theme]').forEach(btn=>{
  btn.addEventListener('click',()=>{ applyTheme(btn.dataset.theme); toast('Theme switched to '+btn.textContent.trim()+'.','success'); });
});
/* ======================= FEATURE: CSV EXPORT ======================= */
function exportCsv() {
  if (!state.subjects.length) { toast('Nothing to export yet.', 'warning'); return; }
  const T = totals();
  const rows = [['Subject','Required %','Attended','Conducted','Cancelled','Attendance %','Status']];
  state.subjects.forEach(s => {
    const p = pct(s.attended, s.conducted);
    rows.push([s.name, s.target, s.attended, s.conducted, s.cancelled,
      p === null ? 'N/A' : p.toFixed(2), statusOf(s).label]);
  });
  rows.push(['TOTAL', '', T.a, T.c, T.x, T.pct === null ? 'N/A' : T.pct.toFixed(2), '']);
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bunkmate-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('Report exported as CSV.', 'success');
}
$('#exportCsvBtn').addEventListener('click', exportCsv);
$('#saveData').addEventListener('click', saveAll);

/* ======================= FEATURE: QUICK ATTENDANCE MODE ======================= */
function showQuickMode() {
  if (!state.subjects.length) { toast('Add a subject first.', 'warning'); return; }
  let m = document.getElementById('quickMode');
  if (m) { m.remove(); return; }
  m = document.createElement('div');
  m.id = 'quickMode';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(8,6,24,.85);z-index:1000;overflow-y:auto;padding:20px;backdrop-filter:blur(4px)';
  const rowHTML = s => {
    const p = pct(s.attended, s.conducted);
    return `<div class="qm-row" data-qm-row>
      <div class="qm-info" data-qm-info><b>${esc(s.name)}</b><span>${s.attended}/${s.conducted} · ${p===null?'N/A':fmtPct(p)}</span></div>
      <div class="qm-btns">
        <button type="button" class="qm-p" data-qm="${s.id}|present">Present</button>
        <button type="button" class="qm-a" data-qm="${s.id}|absent">Absent</button>
        <button type="button" class="qm-c" data-qm="${s.id}|cancelled">Cancelled</button>
      </div>
    </div>`;
  };
  m.innerHTML = `<div style="max-width:660px;margin:0 auto;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:22px;box-shadow:var(--shadow)">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px">
      <div><h2 style="font-size:18px;font-weight:700">Quick attendance</h2><p style="font-size:12.5px;color:var(--muted);margin-top:2px">Tap once per subject. Modal stays open — close when done.</p></div>
      <button type="button" id="qmClose" style="width:32px;height:32px;border-radius:8px;color:var(--muted);cursor:pointer;font-size:20px;line-height:1">×</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px">${state.subjects.map(rowHTML).join('')}</div>
    <button class="btn primary block" id="qmDone" type="button" style="margin-top:16px"><i data-lucide="check"></i>Done</button>
  </div>`;
  m.addEventListener('click', ev => {
    if (ev.target === m || ev.target.id === 'qmClose' || ev.target.id === 'qmDone' || ev.target.closest('#qmDone')) { m.remove(); return; }
    const btn = ev.target.closest('[data-qm]');
    if (!btn) return;
    const [id, type] = btn.dataset.qm.split('|');
    const s = state.subjects.find(x => x.id === id);
    if (!s) return;
    if (type === 'present') { s.attended++; s.conducted++; }
    else if (type === 'absent') { s.conducted++; }
    else { s.cancelled++; }
    save(); render();
    ui.last = null;
    const row = btn.closest('[data-qm-row]');
    const info = row && row.querySelector('[data-qm-info]');
    if (info) {
      const p = pct(s.attended, s.conducted);
      info.innerHTML = `<b>${esc(s.name)}</b><span>${s.attended}/${s.conducted} · ${p===null?'N/A':fmtPct(p)}</span>`;
    }
    toast(`${type === 'present' ? 'Present' : type === 'absent' ? 'Absent' : 'Cancelled'} · ${s.name}`, type === 'present' ? 'success' : 'warning');
  });
  document.body.appendChild(m);
  refreshIcons();
}
$('#quickModeBtn').addEventListener('click', showQuickMode);

/* ======================= FEATURE: CLEAR ALL DATA ======================= */
$('#clearAllData').addEventListener('click', () => {
  if (!state.subjects.length) { toast('Nothing to clear.', 'warning'); return; }
  if (!confirm('Delete ALL subjects and records? This cannot be undone.')) return;
  state.subjects = []; ui.selected = null; ui.last = null;
  save(); clearCalcResults(); render(); syncTargets(); fillSettings();
  toast('All subjects cleared.', 'warning');
});

/* ======================= FEATURE: KEYBOARD SHORTCUTS ======================= */
function showShortcutsModal() {
  if (document.getElementById('shortcutsModal')) return;
  const keys = [
    ['1','Dashboard'],['2','Attendance Hub'],['3','Future Simulator'],
    ['4','Reports'],['5','Holidays & Cancelled'],['6','Settings'],
    ['P','Mark Present (Hub)'],['A','Mark Absent (Hub)'],['C','Mark Cancelled (Hub)'],
    ['B','Calculate safe bunks (Hub)'],['R','Calculate recovery (Hub)'],
    ['Ctrl+S','Save'],['Ctrl+K','Command palette'],['Ctrl+Z / Ctrl+Y','Undo / redo changes'],['F','Focus mode'],['?','This help'],['Esc','Close / dismiss']
  ];
  const m = document.createElement('div');
  m.id = 'shortcutsModal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(8,6,24,.75);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)';
  m.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:26px;max-width:520px;width:100%;box-shadow:var(--shadow)">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2 style="font-size:18px;font-weight:700">Keyboard shortcuts</h2>
      <button type="button" id="scClose" style="width:32px;height:32px;border-radius:8px;color:var(--muted);cursor:pointer;font-size:20px;line-height:1">×</button>
    </div>
    <div style="display:grid;grid-template-columns:auto 1fr;gap:10px 16px;font-size:13px">
      ${keys.map(([k,l]) => `<kbd>${esc(k)}</kbd><span>${esc(l)}</span>`).join('')}
    </div>
  </div>`;
  m.addEventListener('click', ev => {
    if (ev.target === m || ev.target.id === 'scClose') m.remove();
  });
  document.body.appendChild(m);
}

/* ======================= FEATURE: GLOBAL KEYBOARD HANDLER ======================= */
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'select' || tag === 'textarea';

  if (e.key === 'Escape') {
    const sm = document.getElementById('shortcutsModal');
    if (sm) { sm.remove(); return; }
    const qm = document.getElementById('quickMode');
    if (qm) { qm.remove(); return; }
    if (typing) { e.target.blur(); return; }
    return;
  }
  if (typing) return;

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    saveAll();
    return;
  }
  if (e.key === '?') {
    e.preventDefault();
    showShortcutsModal();
    return;
  }
  if (e.key >= '1' && e.key <= '6') {
    const pages = ['dashboard','hub','simulator','reports','cancelled','settings'];
    goto(pages[+e.key - 1]);
    return;
  }
  if (ui.page === 'hub' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const k = e.key.toLowerCase();
    if (k === 'p') { record('present'); return; }
    if (k === 'a') { record('absent'); return; }
    if (k === 'c') { record('cancelled'); return; }
    if (k === 'b') { runBunk(); return; }
    if (k === 'r') { runRecovery(); return; }
  }
});


/* ======================= EXTRAS: NAVIGATION, PREFERENCES, HISTORY, TOOLS ======================= */
const ls=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},ss=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const NAMES=['Dashboard','Attendance Hub','Future Simulator','Reports & Analytics','Holidays & Cancelled','Settings'];
const LANG={en:NAMES,hi:['डैशबोर्ड','उपस्थिति केंद्र','भविष्य सिम्युलेटर','रिपोर्ट','छुट्टियाँ और रद्द','सेटिंग्स'],te:['డాష్‌బోర్డ్','హాజరు కేంద్రం','భవిష్యత్ సిమ్యులేటర్','నివేదికలు','సెలవులు & రద్దు','సెట్టింగ్‌లు'],ur:['ڈیش بورڈ','حاضری مرکز','مستقبل سمیلیٹر','رپورٹس','چھٹیاں اور منسوخ','سیٹنگز']};
const USR=window.__BUNKMATE_USER||'guest',HK='bunkmate.hist.'+USR,LK='bunkmate.log.'+USR,PK='bunkmate.prefs';
const P=Object.assign({fs:1,den:0,foc:0,acc:'',lang:'en',rm:0},ls(PK,{}));

/* modal helper */
const xc=()=>{const m=$('#xm');if(m)m.remove()};
const xm=h=>{xc();const m=document.createElement('div');m.id='xm';m.className='xm';m.innerHTML='<div class="xb">'+h+'</div>';m.onclick=e=>{if(e.target===m)xc()};document.body.appendChild(m);refreshIcons();return m};
const xmenu=(el,items)=>{el.innerHTML=items.map((a,i)=>`<button type="button" data-i="${i}">${a[0]}</button>`).join('');el.onclick=e=>{const b=e.target.closest('[data-i]');if(b){el.hidden=true;items[+b.dataset.i][1]()}}};

/* preferences: text size, density, focus mode, accent colour, navigation language + RTL, reduced motion */
function xapply(){const b=document.body,r=document.documentElement;b.style.setProperty('--xfs',P.fs);b.classList.toggle('xcomp',!!P.den);b.classList.toggle('xfocus',!!P.foc);b.classList.toggle('xrm',!!P.rm);
if(P.acc){r.style.setProperty('--primary',P.acc);r.style.setProperty('--primary-hi',P.acc)}else{r.style.removeProperty('--primary');r.style.removeProperty('--primary-hi')}
r.lang=P.lang;r.dir=P.lang==='ur'?'rtl':'ltr';$$('.nav-item').forEach((n,i)=>{n.lastChild.textContent=LANG[P.lang][i]});ss(PK,P);
if(P.foc&&!xapply.n){xapply.n=1;toast('Focus mode on. Press Esc to exit.','success')}if(!P.foc)xapply.n=0}
function xprefs(){const m=xm(`<h2>Preferences</h2><label class="field"><span>Text size</span><input id="xfs" type="range" min="0.85" max="1.3" step="0.05" value="${P.fs}"></label>
<label class="xrow"><input type="checkbox" id="xden"${P.den?' checked':''}> Compact density</label>
<label class="xrow"><input type="checkbox" id="xfoc"${P.foc?' checked':''}> Focus mode (hides navigation, Esc exits)</label>
<label class="xrow"><input type="checkbox" id="xrm"${P.rm?' checked':''}> Reduce motion</label>
<label class="field"><span>Accent colour</span><input id="xacc" type="color" value="${P.acc||'#8B5CF6'}" style="height:42px;padding:4px"></label>
<label class="field"><span>Navigation language</span><select id="xlg"><option value="en">English</option><option value="hi">हिन्दी</option><option value="te">తెలుగు</option><option value="ur">اردو (RTL)</option></select></label>
<div class="row-actions"><button class="btn ghost sm" data-x="exp">Backup (JSON)</button><button class="btn ghost sm" data-x="imp">Import backup</button><button class="btn ghost sm" data-x="csv">Export CSV</button><button class="btn ghost sm" data-x="print">Print / PDF</button><button class="btn ghost sm" data-x="reset">Reset look</button><button class="btn danger-ghost sm" data-x="del">Delete my account</button></div>`);
$('#xlg',m).value=P.lang;
const h=e=>{const t=e.target;if(t.id==='xfs')P.fs=+t.value;else if(t.id==='xden')P.den=+t.checked;else if(t.id==='xfoc'){P.foc=+t.checked;if(P.foc)xc()}else if(t.id==='xrm')P.rm=+t.checked;else if(t.id==='xacc')P.acc=t.value;else if(t.id==='xlg')P.lang=t.value;else return;xapply()};
m.addEventListener('input',h);m.addEventListener('change',h);
m.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;({exp:xexp,imp:ximp,csv:exportCsv,print:()=>{xc();setTimeout(print,150)},reset:()=>{Object.assign(P,{fs:1,den:0,foc:0,acc:'',lang:'en',rm:0});xapply();xc()},del:xdel})[b.dataset.x]()})}

/* backup export / import / account deletion */
function xexp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,1)],{type:'application/json'}));a.download='bunkmate-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Backup downloaded.','success')}
function ximp(){const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{try{const d=JSON.parse(await f.files[0].text());if(!validData(d))throw 0;state=d;ui.last=null;save();ensureSelected();clearCalcResults();render();syncTargets();toast('Backup imported.','success')}catch(e){toast('That file is not a valid BunkMate backup.','danger')}};f.click()}
function xdel(){if(!confirm('Delete your account and all its data from this device? This cannot be undone.'))return;try{const us=JSON.parse(localStorage.getItem('bunkmate.users')||'{}');delete us[window.__BUNKMATE_USER];localStorage.setItem('bunkmate.users',JSON.stringify(us));[KEY,HK,LK].forEach(k=>localStorage.removeItem(k));sessionStorage.removeItem('bunkmate.session')}catch(e){}location.reload()}

/* undo / redo, version history, change tracking and activity log */
let snap=JSON.stringify(state),U=[],Rd=[],V=ls(HK,[]),LG=ls(LK,[]);
function xlog(oldS){const om=new Map(JSON.parse(oldS).subjects.map(s=>[s.id,s])),out=[];
state.subjects.forEach(s=>{const p=om.get(s.id);if(!p){out.push('Added · '+s.name);return}om.delete(s.id);const a=s.attended-p.attended,c=s.conducted-p.conducted,x=s.cancelled-p.cancelled;
if(a===1&&c===1&&!x)out.push('Present · '+s.name);else if(!a&&c===1&&!x)out.push('Absent · '+s.name);else if(!a&&!c&&x===1)out.push('Cancelled · '+s.name);else if(a||c||x||p.name!==s.name||p.target!==s.target)out.push('Edited · '+s.name)});
om.forEach(s=>out.push('Deleted · '+s.name));return out}
const _save=save;
save=function(){const ns=JSON.stringify(state);if(ns!==snap){U.push(snap);if(U.length>50)U.shift();Rd=[];const t=Date.now();xlog(snap).forEach(c=>LG.unshift({t,c}));LG=LG.slice(0,100);ss(LK,LG);V.unshift({t,s:snap});V=V.slice(0,15);ss(HK,V);snap=ns;xbell()}return _save()};
function xmove(from,to,w){if(!from.length){toast('Nothing to '+w+'.','warning');return}const p=from.pop();let d;try{d=JSON.parse(p)}catch(e){return}if(!validData(d))return;to.push(snap);state=d;snap=p;_save();ui.last=null;ensureSelected();clearCalcResults();render();syncTargets();xbell();toast((w==='undo'?'Undone':'Redone')+'.','success')}
function xhist(){const row=(v,i)=>{let d;try{d=JSON.parse(v.s)}catch(e){return''}const a=d.subjects.reduce((n,s)=>n+s.attended,0),c=d.subjects.reduce((n,s)=>n+s.conducted,0);return `<div class="crow"><span class="cn">${new Date(v.t).toLocaleString()}<br><span class="small muted">${d.subjects.length} subjects · ${fmtPct(pct(a,c),1)} overall</span></span><button class="btn ghost sm" data-r="${i}">Restore</button></div>`};
const m=xm(`<h2>Version history</h2><p class="small muted" style="margin-bottom:12px">Each entry is the state just before a change. Undo: Ctrl+Z. Redo: Ctrl+Y.</p><div class="row-actions" style="margin-bottom:12px"><button class="btn ghost sm" data-u>Undo</button><button class="btn ghost sm" data-d>Redo</button></div>${V.length?V.map(row).join(''):'<p class="muted small">No earlier versions yet.</p>'}`);
m.onclick=e=>{if(e.target===m){xc();return}const r=e.target.closest('[data-r]');
if(r){try{const d=JSON.parse(V[+r.dataset.r].s);if(!validData(d))throw 0;state=d;save();ensureSelected();clearCalcResults();render();syncTargets();xc();toast('Version restored.','success')}catch(x){toast('Could not restore that version.','danger')}}
else if(e.target.closest('[data-u]')){xc();xmove(U,Rd,'undo')}else if(e.target.closest('[data-d]')){xc();xmove(Rd,U,'redo')}}}

/* notification centre + activity feed */
const xalerts=()=>state.subjects.map(s=>({s,st:statusOf(s)})).filter(x=>x.st.key==='danger'||x.st.key==='warning');
function xbell(){const d=$('#xdot');if(!d)return;const n=xalerts().filter(x=>x.st.key==='danger').length;d.textContent=n||'';d.hidden=!n}
function xnotif(){const al=xalerts();xm(`<h2>Notifications</h2>${al.length?al.map(({s,st})=>{const p=pct(s.attended,s.conducted),r=recoveryNeeded(s.attended,s.conducted,s.target);return `<div class="warn-item"><span class="ti">${icon('triangle-alert')}</span><div><b>${esc(s.name)}: ${st.label}</b><p>${fmtPct(p)} now, target ${fmtT(s.target)}. ${st.key==='danger'?(isFinite(r)?'Attend the next '+pl(r,'class','classes')+' to recover.':'Target can no longer be reached.'):'One missed class could push this below target.'}</p></div></div>`}).join(''):`<div class="ok-box"><span class="ti success">${icon('check-circle-2')}</span><div><b>You're all clear</b></div></div>`}
<h3 style="margin:18px 0 8px">Recent activity</h3>${LG.length?LG.slice(0,12).map(l=>`<div class="crow"><span class="cn">${esc(l.c)}</span><span class="small muted">${new Date(l.t).toLocaleString()}</span></div>`).join(''):'<p class="muted small">No changes yet.</p>'}`)}

/* command palette (Ctrl/Cmd + K) */
function xpal(){const m=xm('<input id="xpi" placeholder="Type a command, page or subject…" aria-label="Command palette"><div id="xpl"></div>');const inp=$('#xpi',m),list=$('#xpl',m);let it=[],k=0;
const A=[...PAGES.map((p,i)=>['Go to '+NAMES[i],()=>goto(p)]),...state.subjects.map(s=>['Subject: '+s.name,()=>{ui.selected=s.id;ui.last=null;render();syncTargets();goto('hub')}]),
['Quick attendance mode',showQuickMode],['Mark present (selected subject)',()=>record('present')],['Mark absent (selected subject)',()=>record('absent')],['Mark cancelled (selected subject)',()=>record('cancelled')],
['Undo last change',()=>xmove(U,Rd,'undo')],['Redo',()=>xmove(Rd,U,'redo')],['Version history',xhist],['Notifications and activity',xnotif],['Preferences',xprefs],['Toggle focus mode',()=>{P.foc=P.foc?0:1;xapply()}],
['Export CSV',exportCsv],['Print / save as PDF',()=>setTimeout(print,150)],['Backup data (JSON)',xexp],['Import backup',ximp],['Share my attendance',xshare],['Read summary aloud',xspeak],['Voice command',xvoice],['Take the tour',()=>xtour(0)],['Keyboard shortcuts',showShortcutsModal],
...['royal','midnight','light'].map(t=>['Theme: '+t,()=>applyTheme(t)])];
const draw=()=>{const q=inp.value.toLowerCase();it=A.filter(a=>a[0].toLowerCase().includes(q)).slice(0,9);k=Math.min(k,Math.max(0,it.length-1));list.innerHTML=it.map((a,i)=>`<button type="button" data-i="${i}"${i===k?' class="on"':''}>${esc(a[0])}</button>`).join('')||'<p class="muted small">No matches.</p>'};
inp.oninput=()=>{k=0;draw()};
inp.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();k=Math.min(it.length-1,k+1);draw()}else if(e.key==='ArrowUp'){e.preventDefault();k=Math.max(0,k-1);draw()}else if(e.key==='Enter'&&it[k]){const f=it[k][1];xc();f()}};
list.onclick=e=>{const b=e.target.closest('[data-i]');if(b){const f=it[+b.dataset.i][1];xc();f()}};draw();inp.focus()}

/* share, read aloud, voice commands */
async function xshare(){const T=totals(),tx=`My attendance on BunkMate: ${fmtPct(T.pct)} overall (${T.a}/${T.c}). `+state.subjects.map(s=>`${s.name} ${fmtPct(pct(s.attended,s.conducted),1)}`).join(', ');try{if(navigator.share)await navigator.share({title:'My attendance',text:tx});else{await navigator.clipboard.writeText(tx);toast('Summary copied.','success')}}catch(e){}}
function xspeak(){const s=window.speechSynthesis;if(!s){toast('Speech is not supported here.','warning');return}s.cancel();const T=totals(),low=state.subjects.filter(x=>statusOf(x).key==='danger').map(x=>x.name);
s.speak(new SpeechSynthesisUtterance(T.pct===null?'No classes recorded yet.':`Overall attendance is ${T.pct.toFixed(1)} percent. `+(low.length?'Below target: '+low.join(', ')+'.':'Every subject meets its target.')))}
function xvoice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){toast('Voice commands are not supported in this browser.','warning');return}const r=new R();r.lang='en-IN';toast('Listening… try "go to reports", "mark present", "safe bunks", "undo".','success');
r.onresult=e=>{const t=e.results[0][0].transcript.toLowerCase(),i=NAMES.findIndex(n=>t.includes(n.toLowerCase().split(' ')[0]));
if(/present/.test(t))record('present');else if(/absent/.test(t))record('absent');else if(/cancel/.test(t))record('cancelled');else if(/bunk/.test(t)){goto('hub','card-bunk');runBunk()}else if(/undo/.test(t))xmove(U,Rd,'undo');else if(/read|summary/.test(t))xspeak();else if(i>=0)goto(PAGES[i]);else toast('Heard "'+t+'" but no command matched.','warning')};
r.onerror=()=>toast('Voice input failed.','warning');r.start()}

/* guided tour */
function xtour(n){const S=[['#sidebar','Use the sidebar, or keys 1 to 6, to move between pages.'],['#brandBtn','Click the logo any time to return to the dashboard.'],['#xfab','Quick actions live here: record attendance, open the command palette and more.'],['#avatarBtn','Open settings and your profile here.']];
$$('.xhl').forEach(e=>e.classList.remove('xhl'));const o=$('#xtour');if(o)o.remove();if(n>=S.length){ss('bunkmate.tour',1);return}
const el=$(S[n][0]);if(el)el.classList.add('xhl');const c=document.createElement('div');c.id='xtour';c.className='xtour';
c.innerHTML=`<p>${S[n][1]}</p><div class="row-actions"><button class="btn ghost sm" data-s>Skip</button><button class="btn primary sm" data-n>${n<S.length-1?'Next':'Done'}</button></div>`;
c.onclick=e=>{if(e.target.closest('[data-s]'))xtour(9);else if(e.target.closest('[data-n]'))xtour(n+1)};document.body.appendChild(c)}

/* injected UI: progress bar, skip link, floating action button, context menu, bell, suggestions */
document.body.insertAdjacentHTML('afterbegin','<button class="xskip" id="xskip" type="button">Skip to content</button><div class="xprog" id="xprog"></div>');
document.body.insertAdjacentHTML('beforeend','<button class="xfab" id="xfab" type="button" aria-label="Quick actions" aria-expanded="false">＋</button><div class="xmenu" id="xfm" hidden></div><div class="xmenu" id="xcm" hidden></div><div class="xnet" id="xnet" hidden>You are offline. Your data is saved on this device and everything still works.</div><datalist id="xsug">'+['Mathematics','Physics','Chemistry','Biology','English','Programming','Data Structures','Electronics','Economics','History'].map(s=>`<option value="${s}">`).join('')+'</datalist>');
$('#xskip').onclick=()=>{const c=$('.content');c.tabIndex=-1;c.focus()};
$('#mName').setAttribute('list','xsug');
$('#avatarBtn').insertAdjacentHTML('beforebegin','<button class="avatar xbell" id="xbell" type="button" aria-label="Notifications"><i data-lucide="bell"></i><span class="xdot" id="xdot" hidden></span></button>');
$('#xbell').onclick=xnotif;
xmenu($('#xfm'),[['⚡ Quick attendance mode',showQuickMode],['✔ Present (selected subject)',()=>record('present')],['✘ Absent (selected subject)',()=>record('absent')],['⊘ Cancelled (selected subject)',()=>record('cancelled')],['⌕ Command palette (Ctrl K)',xpal],['↑ Back to top',()=>scrollTo({top:0,behavior:'smooth'})]]);
xmenu($('#xcm'),[['Dashboard',()=>goto('dashboard')],['Attendance Hub',()=>goto('hub')],['Quick attendance mode',showQuickMode],['Undo',()=>xmove(U,Rd,'undo')],['Redo',()=>xmove(Rd,U,'redo')],['Command palette',xpal],['Preferences',xprefs],['Print / PDF',()=>setTimeout(print,150)]]);
$('#xfab').onclick=()=>{const m=$('#xfm');m.hidden=!m.hidden;$('#xfab').setAttribute('aria-expanded',!m.hidden)};
addEventListener('contextmenu',e=>{if(e.target.closest('input,select,textarea,.xb'))return;e.preventDefault();const c=$('#xcm');c.hidden=false;c.style.left=Math.max(4,Math.min(e.clientX,innerWidth-220))+'px';c.style.top=Math.max(4,Math.min(e.clientY,innerHeight-320))+'px'});
document.addEventListener('click',e=>{if(!e.target.closest('#xcm'))$('#xcm').hidden=true;if(!e.target.closest('#xfm,#xfab'))$('#xfm').hidden=true});

/* scroll progress and swipe navigation between pages */
addEventListener('scroll',()=>{$('#xprog').style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
let tx=0,ty=0,sk=null;
addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;sk=e.target.closest('input,select,.tbl-wrap,.xb,#quickMode')},{passive:true});
addEventListener('touchend',e=>{if(sk)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)<90||Math.abs(dy)>50)return;const i=PAGES.indexOf(ui.page)+(dx<0?1:-1);if(i>=0&&i<PAGES.length)goto(PAGES[i])},{passive:true});

/* keyboard: Ctrl+K palette, Ctrl+Z / Ctrl+Y undo and redo, F focus mode, Esc closes things */
document.addEventListener('keydown',e=>{const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
if(mod&&k==='k'){e.preventDefault();$('#xm')?xc():xpal();return}
if(e.key==='Escape'){xc();$('#xfm').hidden=true;$('#xcm').hidden=true;if($('#xtour'))xtour(9);if(P.foc){P.foc=0;xapply()}return}
if(/^(input|select|textarea)$/i.test(e.target.tagName||'')||$('#xm'))return;
if(mod&&k==='z'&&!e.shiftKey){e.preventDefault();xmove(U,Rd,'undo')}else if(mod&&(k==='y'||(k==='z'&&e.shiftKey))){e.preventDefault();xmove(Rd,U,'redo')}else if(!mod&&!e.altKey&&k==='f'){P.foc=P.foc?0:1;xapply()}});

/* page titles, breadcrumbs, aria-current */
const _sp=showPage;
showPage=function(n){_sp(n);const i=PAGES.indexOf(ui.page);document.title=NAMES[i]+' · BunkMate';
$$('.nav-item').forEach(b=>b.dataset.nav===ui.page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
const h=$('#page-'+ui.page+' h1');if(h&&!$('.xbc',h.parentNode)){const b=document.createElement('nav');b.className='xbc';b.setAttribute('aria-label','Breadcrumb');b.innerHTML='<a href="#dashboard">BunkMate</a> / '+esc(NAMES[i]);h.before(b)}};

/* offline detection, error log, service worker (PWA) */
const xnet=()=>{$('#xnet').hidden=navigator.onLine};
addEventListener('online',xnet);addEventListener('offline',xnet);xnet();
addEventListener('error',e=>{const L=ls('bunkmate.errors',[]);L.unshift({t:Date.now(),m:String(e.message)});ss('bunkmate.errors',L.slice(0,20))});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});

xapply();xbell();showPage(ui.page);
if(window.__BUNKMATE_USER&&!ls('bunkmate.tour',0))setTimeout(()=>xtour(0),900);

})();
