// ═══════════════════════════════════════════
// PARTICLE BACKGROUND
// ═══════════════════════════════════════════
(function(){
  const c=document.getElementById('bg-canvas');
  const ctx=c.getContext('2d');
  let W,H,particles=[];
  function resize(){W=c.width=window.innerWidth;H=c.height=window.innerHeight}
  resize();window.addEventListener('resize',resize);
  for(let i=0;i<70;i++){
    particles.push({
      x:Math.random()*2000,y:Math.random()*1200,
      vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,
      r:Math.random()*1.5+.5,
      alpha:Math.random()*.4+.1,
      color:Math.random()>.5?'201,168,76':'46,204,154'
    });
  }
  const lines=[];
  for(let i=0;i<20;i++){
    lines.push({
      x:Math.random()*2000,y:Math.random()*1200,
      vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,
      alpha:Math.random()*.08+.03
    });
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    // Grid
    ctx.strokeStyle='rgba(201,168,76,0.025)';ctx.lineWidth=1;
    for(let x=0;x<W;x+=80){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=80){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    // Particles
    particles.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0)p.x=W;if(p.x>W)p.x=0;
      if(p.y<0)p.y=H;if(p.y>H)p.y=0;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${p.color},${p.alpha})`;ctx.fill();
    });
    // Connection lines
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x,dy=particles[i].y-particles[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<120){
          ctx.beginPath();ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(201,168,76,${.04*(1-d/120)})`;ctx.lineWidth=.5;ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ═══════════════════════════════════════════
// MARKET TICKER
// ═══════════════════════════════════════════
const TICKER_DATA=[
  {sym:'EUR/USD',val:'1.0918',chg:'+0.12%',up:true},{sym:'EUR/GBP',val:'0.8542',chg:'-0.08%',up:false},
  {sym:'CAC 40',val:'8,124.3',chg:'+0.45%',up:true},{sym:'DAX',val:'18,842.1',chg:'+0.31%',up:true},
  {sym:'S&P 500',val:'5,234.7',chg:'+0.22%',up:true},{sym:'NASDAQ',val:'16,482.3',chg:'-0.15%',up:false},
  {sym:'DOW',val:'38,942.0',chg:'+0.18%',up:true},{sym:'NIKKEI',val:'38,742.1',chg:'-0.35%',up:false},
  {sym:'GOLD',val:'$2,342.80',chg:'+0.55%',up:true},{sym:'OIL WTI',val:'$78.42',chg:'-0.82%',up:false},
  {sym:'BTC',val:'$67,420',chg:'+1.24%',up:true},{sym:'ETH',val:'$3,524',chg:'+0.87%',up:true},
  {sym:'EUR/CHF',val:'0.9371',chg:'+0.03%',up:true},{sym:'EUR/JPY',val:'157.20',chg:'+0.05%',up:true},
  {sym:'FTSE 100',val:'8,420.1',chg:'+0.18%',up:true},{sym:'HANG SENG',val:'18,234.5',chg:'-0.62%',up:false},
  {sym:'USD/CNY',val:'7.2340',chg:'-0.12%',up:false},{sym:'USD/AED',val:'3.6725',chg:'0.00%',up:true},
];
(function(){
  const html=TICKER_DATA.map(t=>`<span class="ticker-item"><span class="ticker-sym">${t.sym}</span><span class="ticker-val">${t.val}</span><span class="ticker-chg ${t.up?'up':'dn'}">${t.chg}</span></span>`).join('');
  const el=document.getElementById('ticker-scroll');
  el.innerHTML=html+html;// duplicate for seamless loop
})();

// Animate ticker values
setInterval(()=>{
  document.querySelectorAll('.ticker-chg').forEach(el=>{
    const isUp=el.classList.contains('up');
    const delta=(Math.random()*.04-.02).toFixed(2);
    const v=parseFloat(el.textContent)+(parseFloat(delta)||0);
    // just subtle shimmer
  });
},5000);

// ═══════════════════════════════════════════
// CLOCK
// ═══════════════════════════════════════════
setInterval(()=>{
  const el=document.getElementById('time-badge');
  if(el) el.textContent=new Date().toLocaleTimeString('fr-FR')+' · Paris';
},1000);

// ═══════════════════════════════════════════
// DATABASE
// ═══════════════════════════════════════════
const DB_KEY='corpbank-v7';
const SEED={
  accounts:{
    principal:{name:'Compte Principal EUR',type:'Pro EUR',iban:'FR76 3000 4000 0100 0000 4821',currency:'€',balance:3241800},
    usd:{name:'Compte USD International',type:'FX USD',iban:'US 1027 8022 1100 9204',currency:'$',balance:1580000},
    epargne:{name:'Épargne Entreprise',type:'Terme fixe',iban:'FR76 3000 4000 0100 0073',currency:'€',balance:500000}
  },
  transactions:[
    {id:'t001',date:'2026-03-04 09:14',label:'Virement LVMH Group',account:'principal',type:'credit',amount:240000,status:'ok',motif:'Facture Q1'},
    {id:'t002',date:'2026-03-03 16:32',label:'Change EUR → USD',account:'usd',type:'debit',amount:80000,status:'ok',motif:'Conversion FX'},
    {id:'t003',date:'2026-03-02 11:05',label:'Paiement Acme SA',account:'principal',type:'debit',amount:34500,status:'pending',motif:'Facture ACME-03'},
    {id:'t004',date:'2026-03-01 08:00',label:'Prélèvement Allianz',account:'principal',type:'debit',amount:12800,status:'fail',motif:'Assurance pro'},
    {id:'t005',date:'2026-02-28 14:22',label:'Crédit ligne financement',account:'principal',type:'credit',amount:500000,status:'ok',motif:'Ligne revolving'},
    {id:'t006',date:'2026-02-25 10:00',label:'Virement Airbus Group',account:'principal',type:'credit',amount:180000,status:'ok',motif:'Contrat A2026'},
    {id:'t007',date:'2026-02-22 09:30',label:'Loyer siège Paris',account:'principal',type:'debit',amount:45000,status:'ok',motif:'Loyer Fév 2026'},
    {id:'t008',date:'2026-02-20 15:10',label:'Masse salariale Fév',account:'principal',type:'debit',amount:248000,status:'ok',motif:'Paie 02/2026'},
    {id:'t009',date:'2026-02-15 11:20',label:'Dividendes reçus',account:'principal',type:'credit',amount:95000,status:'ok',motif:'Q4 2025'},
    {id:'t010',date:'2026-02-10 08:45',label:'Change USD → EUR',account:'usd',type:'credit',amount:46153,status:'ok',motif:'FX $50 000'}
  ],
  users:[
    {id:'u001',name:'Marc Renaud',initials:'MR',email:'admin@corpbank.fr',password:'Admin2026!',role:'Admin',fonction:'Super Administrateur',color:'linear-gradient(135deg,#C9A84C,#E8C97A)',status:'active',createdAt:'2025-01-01'},
    {id:'u002',name:'Sophie Laurent',initials:'SL',email:'sophie.laurent@corpbank.fr',password:'Manager123',role:'Manager',fonction:'Contrôleur de gestion',color:'linear-gradient(135deg,#2E8FCC,#6EC6F5)',status:'active',createdAt:'2025-03-15'},
    {id:'u003',name:'Thomas Bernard',initials:'TB',email:'thomas.bernard@corpbank.fr',password:'Viewer123',role:'Viewer',fonction:'Trésorier',color:'linear-gradient(135deg,#2ECC9A,#5EE8C4)',status:'active',createdAt:'2025-06-10'},
    {id:'u004',name:'Audrey Martin',initials:'AM',email:'audrey.martin@corpbank.fr',password:'Manager123',role:'Manager',fonction:'Compliance Officer',color:'linear-gradient(135deg,#E05C5C,#F58585)',status:'active',createdAt:'2025-09-01'}
  ],
  loginLog:[],
  meta:{lastUpdate:new Date().toISOString()}
};
let DB=JSON.parse(JSON.stringify(SEED));
let currentUser=null;

async function loadDB(){try{const r=await window.storage.get(DB_KEY);if(r&&r.value)DB=JSON.parse(r.value);else await saveDB();}catch(e){}}
async function saveDB(){DB.meta.lastUpdate=new Date().toISOString();try{await window.storage.set(DB_KEY,JSON.stringify(DB));}catch(e){}}
async function resetDB(){if(!confirm('Réinitialiser toute la base de données ?'))return;DB=JSON.parse(JSON.stringify(SEED));try{await window.storage.delete(DB_KEY);}catch(e){}await saveDB();renderAll();doToast('🔄','Base réinitialisée');}

// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════
function fmt(n,c='€'){return c+' '+Math.abs(n).toLocaleString('fr-FR');}
function fmtD(d){return d.split(' ')[0].split('-').reverse().join('/')+(d.includes(' ')?' '+d.split(' ')[1]:'');}
function totals(){
  let bal=0;for(const k in DB.accounts)if(DB.accounts[k].currency==='€')bal+=DB.accounts[k].balance;
  const cr=DB.transactions.filter(t=>t.type==='credit'&&t.status!=='fail').reduce((s,t)=>s+t.amount,0);
  const db=DB.transactions.filter(t=>t.type==='debit'&&t.status!=='fail').reduce((s,t)=>s+t.amount,0);
  return{bal,cr,db,cnt:DB.transactions.length};
}
function getIcon(t){const l=t.label.toLowerCase();if(l.includes('change')||l.includes('fx')||l.includes('usd'))return 'gold">🔄';if(t.type==='credit')return 'blue">🏦';if(t.status==='fail')return 'red">🧾';return 'green">💶';}
function sBadge(s){return s==='ok'?'<span class="txn-status s-ok">OK</span>':s==='pending'?'<span class="txn-status s-pending">En cours</span>':'<span class="txn-status s-fail">Rejeté</span>';}
function badge(s){return s==='ok'?'<span class="badge badge-green">OK</span>':s==='pending'?'<span class="badge badge-gold">En cours</span>':'<span class="badge badge-red">Rejeté</span>';}
function rolePill(r){const m={Admin:'role-pill admin',Manager:'role-pill manager',Viewer:'role-pill viewer'};return `<span class="${m[r]||'badge badge-gold'}">${r}</span>`;}
function canDo(a){if(!currentUser)return false;const p={Admin:['view','transfer','approve','analytics','fx','reports','users','settings','markets','compliance'],Manager:['view','transfer','analytics','fx','reports','markets','compliance'],Viewer:['view']};return(p[currentUser.role]||[]).includes(a);}

// ═══════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════
function doLogin(){
  const email=document.getElementById('login-email').value.trim().toLowerCase();
  const pwd=document.getElementById('login-pwd').value;
  const errEl=document.getElementById('login-error');
  const user=DB.users.find(u=>u.email.toLowerCase()===email&&u.password===pwd);
  if(!user){errEl.style.display='block';document.getElementById('login-pwd').value='';return;}
  if(user.status==='suspended'){errEl.style.display='block';errEl.textContent='Compte suspendu. Contactez un administrateur.';return;}
  errEl.style.display='none';
  currentUser=user;
  DB.loginLog.unshift({user:user.name,role:user.role,time:new Date().toLocaleString('fr-FR'),action:'Connexion'});
  if(DB.loginLog.length>20)DB.loginLog=DB.loginLog.slice(0,20);
  saveDB();startApp();
}
function logout(){
  if(currentUser){DB.loginLog.unshift({user:currentUser.name,role:currentUser.role,time:new Date().toLocaleString('fr-FR'),action:'Déconnexion'});saveDB();}
  currentUser=null;chatHistory=[];
  document.getElementById('app').style.display='none';
  document.getElementById('login-screen').style.display='flex';
  document.getElementById('login-email').value='';document.getElementById('login-pwd').value='';
  document.getElementById('chat-win').classList.remove('open');
}
function startApp(){
  document.getElementById('login-screen').style.display='none';
  document.getElementById('app').style.display='block';
  const u=currentUser;
  document.getElementById('s-av').style.background=u.color;
  document.getElementById('s-av').insertAdjacentHTML('afterbegin',`<span style="position:relative;z-index:1">${u.initials}</span>`);
  document.getElementById('s-name').textContent=u.name;
  document.getElementById('s-role').textContent=u.role+' · '+u.fonction;
  document.querySelectorAll('.nav-item[data-roles]').forEach(item=>{
    const roles=item.dataset.roles.split(',');
    item.classList.toggle('hidden',!roles.includes(u.role));
  });
  document.getElementById('btn-params').style.display=u.role==='Admin'?'flex':'none';
  document.getElementById('btn-chat').style.display='flex';
  document.getElementById('chat-fab').style.display='flex';
  renderAll();navigate('dashboard');
  doToast('👋','Bienvenue, '+u.name+' · CorpBank Global');
}

// ═══════════════════════════════════════════
// WORLD MAP DOTS
// ═══════════════════════════════════════════
const CITIES=[
  {name:'Paris',x:47,y:30},{name:'Londres',x:43,y:26},{name:'Francfort',x:50,y:28},
  {name:'New York',x:22,y:33},{name:'Singapour',x:75,y:55},{name:'Tokyo',x:83,y:32},
  {name:'Dubai',x:64,y:42},{name:'Hong Kong',x:79,y:40},{name:'São Paulo',x:30,y:70},
  {name:'Sydney',x:84,y:72},{name:'Chicago',x:20,y:31},{name:'Zurich',x:50,y:29}
];
function renderMap(){
  const wrap=document.getElementById('map-dots');if(!wrap)return;
  wrap.innerHTML=CITIES.map((c,i)=>`
    <div class="map-dot" style="left:${c.x}%;top:${c.y}%;animation-delay:${i*0.3}s">
      <div class="map-dot-label">${c.name}</div>
    </div>`).join('');
}

// ═══════════════════════════════════════════
// RENDER DASHBOARD
// ═══════════════════════════════════════════
function renderDashboard(){
  const {bal,cr,db,cnt}=totals();
  document.getElementById('dash-kpi').innerHTML=`
    <div class="kpi-card"><div class="kpi-accent gold"></div><div class="kpi-icon">💰</div><div class="kpi-label">Solde total EUR</div><div class="kpi-value" id="kv-bal">${fmt(bal)}</div><div class="kpi-delta up">↑ Mis à jour en direct</div></div>
    <div class="kpi-card"><div class="kpi-accent green"></div><div class="kpi-icon">📈</div><div class="kpi-label">Flux entrants</div><div class="kpi-value">${fmt(cr)}</div><div class="kpi-delta up">↑ Cumulé 2026</div></div>
    <div class="kpi-card"><div class="kpi-accent red"></div><div class="kpi-icon">📉</div><div class="kpi-label">Flux sortants</div><div class="kpi-value">${fmt(db)}</div><div class="kpi-delta down">↓ Cumulé 2026</div></div>
    <div class="kpi-card"><div class="kpi-accent blue"></div><div class="kpi-icon">🔄</div><div class="kpi-label">Transactions</div><div class="kpi-value">${cnt}</div><div class="kpi-delta flat">En base de données</div></div>`;
  // Animate KPI values
  animateCounter('kv-bal',bal);

  // Markets
  const markets=[
    {name:'CAC 40',val:'8,124.3',chg:'+0.45%',up:true},{name:'DAX',val:'18,842',chg:'+0.31%',up:true},
    {name:'S&P 500',val:'5,234.7',chg:'+0.22%',up:true},{name:'NIKKEI',val:'38,742',chg:'-0.35%',up:false},
    {name:'GOLD',val:'$2,342',chg:'+0.55%',up:true},{name:'OIL WTI',val:'$78.42',chg:'-0.82%',up:false},
    {name:'BTC',val:'$67,420',chg:'+1.24%',up:true},{name:'EUR/USD',val:'1.0918',chg:'+0.12%',up:true}
  ];
  document.getElementById('dash-markets').innerHTML=markets.map(m=>`
    <div class="market-item">
      <div class="market-name">${m.name}</div>
      <div class="market-val">${m.val}</div>
      <div class="market-chg ${m.up?'up':'dn'}">${m.chg}</div>
    </div>`).join('');

  // Chart
  const months=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû'];
  const maxH=140;
  const data=[{i:60,e:40},{i:80,e:55},{i:70,e:45},{i:105,e:65},{i:90,e:58},{i:135,e:72},{i:120,e:76},{i:Math.min(148,Math.round(cr/8000)||148),e:Math.min(82,Math.round(db/8000)||82)}];
  document.getElementById('dash-chart').innerHTML=data.map((m,i)=>`
    <div class="bar-col">
      <div class="bar bar-in" style="height:${m.i}px;animation:barGrow .6s ease ${i*.08}s both"></div>
      <div class="bar bar-out" style="height:${m.e}px;animation:barGrow .6s ease ${i*.08+.1}s both"></div>
      <div class="bar-label">${months[i]}</div>
    </div>`).join('');

  // Accounts
  document.getElementById('dash-accounts').innerHTML=Object.entries(DB.accounts).slice(0,2).map(([k,a])=>`
    <div class="acc-item${k==='principal'?' featured':''}" onclick="navigate('comptes')">
      <div class="acc-top"><div class="acc-name">${a.name.toUpperCase()}</div><div class="acc-type">${a.type}</div></div>
      <div class="acc-iban">${a.iban}</div>
      <div class="acc-balance">${fmt(a.balance,a.currency)}</div>
      ${k==='principal'?'<div class="progress-bar"><div class="progress-fill" style="width:0%" id="pbar-main"></div></div>':''}
    </div>`).join('');
  setTimeout(()=>{const p=document.getElementById('pbar-main');if(p)p.style.width='72%';},300);

  // Actions
  document.getElementById('dash-actions').innerHTML=canDo('transfer')?`
    <div class="action-btn" onclick="openModal('m-vir')"><div class="action-icon">↗</div><div class="action-label">Virement</div></div>
    <div class="action-btn" onclick="doToast('📄','Relevé généré')"><div class="action-icon">📄</div><div class="action-label">Relevé</div></div>
    <div class="action-btn" onclick="navigate('fx')"><div class="action-icon">🔄</div><div class="action-label">Change FX</div></div>
    <div class="action-btn" onclick="navigate('rapports')"><div class="action-icon">📊</div><div class="action-label">Rapport</div></div>`:
    `<div class="action-btn" onclick="navigate('comptes')"><div class="action-icon">💳</div><div class="action-label">Comptes</div></div>
     <div class="action-btn" onclick="doToast('📄','Relevé généré')"><div class="action-icon">📄</div><div class="action-label">Relevé</div></div>`;

  // Transactions
  document.getElementById('dash-txn').innerHTML=DB.transactions.slice(0,5).map(t=>`
    <div class="txn-item"><div class="txn-icon ${getIcon(t)}"></div>
    <div class="txn-info"><div class="txn-name">${t.label}</div><div class="txn-date">${fmtD(t.date)}</div></div>
    <div><div class="txn-amount ${t.type==='credit'?'credit':''}">${t.type==='credit'?'+':'−'} ${fmt(t.amount,t.account==='usd'?'$':'€')}</div>${sBadge(t.status)}</div></div>`).join('');

  // Alerts
  const failed=DB.transactions.filter(t=>t.status==='fail'),pending=DB.transactions.filter(t=>t.status==='pending');
  let al=`<div class="alert-item warn"><div class="alert-icon">⚠️</div><div><div class="alert-text"><strong>Renouvellement KYC requis</strong></div><div class="alert-sub">Avant le 15 Mars 2026</div></div></div>`;
  if(failed.length)al+=`<div class="alert-item danger"><div class="alert-icon">🔴</div><div><div class="alert-text"><strong>${failed.length} transaction(s) rejetée(s)</strong></div><div class="alert-sub">${failed.map(t=>t.label).join(', ')}</div></div></div>`;
  if(pending.length)al+=`<div class="alert-item info"><div class="alert-icon">⏳</div><div><div class="alert-text"><strong>${pending.length} en attente de validation</strong></div><div class="alert-sub">${pending.map(t=>t.label).join(', ')}</div></div></div>`;
  document.getElementById('dash-alerts').innerHTML=al;
  renderMap();
}

// ═══════════════════════════════════════════
// COUNTER ANIMATION
// ═══════════════════════════════════════════
function animateCounter(id,target){
  const el=document.getElementById(id);if(!el)return;
  let start=0,duration=1200,step=16;
  const inc=target/Math.ceil(duration/step);
  let cur=0;
  const t=setInterval(()=>{
    cur=Math.min(cur+inc,target);
    el.textContent='€ '+Math.round(cur).toLocaleString('fr-FR');
    if(cur>=target)clearInterval(t);
  },step);
}

// ═══════════════════════════════════════════
// RENDER OTHER PAGES
// ═══════════════════════════════════════════
function renderVirements(){
  document.getElementById('vir-list').innerHTML=DB.transactions.map(t=>`
    <div class="txn-item"><div class="txn-icon ${getIcon(t)}"></div>
    <div class="txn-info"><div class="txn-name">${t.label}</div><div class="txn-date">${fmtD(t.date)} · ${t.motif||''}</div></div>
    <div><div class="txn-amount ${t.type==='credit'?'credit':''}">${t.type==='credit'?'+':'−'} ${fmt(t.amount,t.account==='usd'?'$':'€')}</div>${sBadge(t.status)}</div></div>`).join('');
}

function renderComptes(){
  const colors=['gold','blue','green'];
  document.getElementById('comptes-cards').innerHTML=Object.entries(DB.accounts).map(([k,a],i)=>`
    <div class="card" style="margin-bottom:0">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><span class="badge badge-${colors[i]}">${a.type}</span><span style="font-size:12px;color:var(--green)">● Actif</span></div>
      <div class="acc-name">${a.name.toUpperCase()}</div>
      <div style="font-family:'DM Mono',monospace;font-size:10px;color:var(--text-secondary);margin:5px 0 9px">${a.iban}</div>
      <div style="font-family:'Playfair Display',serif;font-size:26px;font-weight:700">${fmt(a.balance,a.currency)}</div>
      ${k==='principal'?'<div class="progress-bar" style="margin-top:8px"><div class="progress-fill" style="width:72%"></div></div>':''}
      <div class="btn-row" style="margin-top:12px">
        ${canDo('transfer')?`<button class="btn-primary" onclick="openModal('m-vir')" style="flex:1;padding:9px;font-size:12px">Virer</button>`:''}
        <button class="btn-secondary" onclick="doToast('📄','Relevé généré')" style="flex:1;padding:9px;font-size:12px">Relevé</button>
      </div>
    </div>`).join('');
  document.getElementById('comptes-tbody').innerHTML=DB.transactions.map(t=>`
    <tr><td style="font-family:'DM Mono',monospace;font-size:11px">${fmtD(t.date)}</td><td>${t.label}</td>
    <td>${DB.accounts[t.account]?.name||t.account}</td>
    <td style="font-family:'DM Mono',monospace;${t.type==='credit'?'color:var(--green)':''}">${t.type==='credit'?'+':'−'} ${fmt(t.amount,t.account==='usd'?'$':'€')}</td>
    <td>${badge(t.status)}</td></tr>`).join('');
}

function renderAnalytique(){
  const {bal,cr,db,cnt}=totals();const net=cr-db;
  document.getElementById('anal-kpi').innerHTML=`
    <div class="kpi-card"><div class="kpi-accent gold"></div><div class="kpi-label">Ratio flux</div><div class="kpi-value">${db>0?(cr/db).toFixed(2):'—'}x</div><div class="kpi-delta ${cr>db?'up':'down'}">${cr>db?'↑ Positif':'↓ Négatif'}</div></div>
    <div class="kpi-card"><div class="kpi-accent green"></div><div class="kpi-label">Flux net</div><div class="kpi-value">${fmt(Math.abs(net))}</div><div class="kpi-delta ${net>0?'up':'down'}">${net>0?'↑ Bénéficiaire':'↓ Déficitaire'}</div></div>
    <div class="kpi-card"><div class="kpi-accent blue"></div><div class="kpi-label">Volume total</div><div class="kpi-value">${fmt(cr+db)}</div><div class="kpi-delta flat">${cnt} opérations</div></div>
    <div class="kpi-card"><div class="kpi-accent red"></div><div class="kpi-label">Solde EUR</div><div class="kpi-value">${fmt(bal)}</div><div class="kpi-delta up">↑ Comptes EUR</div></div>`;
  const cats={'Fournisseurs':['acme','fournisseur'],'Masse salariale':['salar','paie'],'Loyers':['loyer'],'Assurances':['assur'],'Financier':['financ','divid','ligne']};
  const ct={};
  DB.transactions.filter(t=>t.type==='debit'&&t.status!=='fail').forEach(t=>{
    let f=false;for(const[c,kw]of Object.entries(cats)){if(kw.some(k=>t.label.toLowerCase().includes(k)||(t.motif||'').toLowerCase().includes(k))){ct[c]=(ct[c]||0)+t.amount;f=true;break;}}if(!f)ct['Autres']=(ct['Autres']||0)+t.amount;
  });
  const mx=Math.max(...Object.values(ct),1);
  document.getElementById('anal-dep').innerHTML=Object.entries(ct).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`
    <div class="stat-row"><span class="stat-label">${k}</span><div style="display:flex;align-items:center">
    <span class="stat-val">${fmt(v)}</span><div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${Math.round(v/mx*100)}%"></div></div></div></div>`).join('');
  document.getElementById('anal-flux').innerHTML=`
    <div class="stat-row"><span class="stat-label">Total entrées</span><span class="stat-val" style="color:var(--green)">${fmt(cr)}</span></div>
    <div class="stat-row"><span class="stat-label">Total sorties</span><span class="stat-val" style="color:var(--red)">${fmt(db)}</span></div>
    <div class="stat-row"><span class="stat-label">Flux net</span><span class="stat-val" style="color:${net>0?'var(--green)':'var(--red)'}">${fmt(Math.abs(net))}</span></div>
    <div class="stat-row"><span class="stat-label">Ratio entrées/sorties</span><span class="stat-val">${db>0?(cr/db).toFixed(2):'—'}x</span></div>`;
  document.getElementById('anal-tbody').innerHTML=DB.transactions.map(t=>`
    <tr><td style="font-family:'DM Mono',monospace;font-size:11px">${fmtD(t.date)}</td><td>${t.label}</td>
    <td><span class="badge ${t.type==='credit'?'badge-green':'badge-red'}">${t.type==='credit'?'Crédit':'Débit'}</span></td>
    <td style="font-family:'DM Mono',monospace;${t.type==='credit'?'color:var(--green)':''}">${t.type==='credit'?'+':'−'} ${fmt(t.amount)}</td>
    <td style="font-size:11px;color:var(--text-secondary)">${t.motif||'—'}</td></tr>`).join('');
}

function renderMarches(){
  document.getElementById('marches-kpi').innerHTML=`
    <div class="kpi-card"><div class="kpi-accent gold"></div><div class="kpi-icon">📈</div><div class="kpi-label">CAC 40</div><div class="kpi-value">8,124</div><div class="kpi-delta up">↑ +0.45%</div></div>
    <div class="kpi-card"><div class="kpi-accent green"></div><div class="kpi-icon">🇺🇸</div><div class="kpi-label">S&P 500</div><div class="kpi-value">5,234</div><div class="kpi-delta up">↑ +0.22%</div></div>
    <div class="kpi-card"><div class="kpi-accent red"></div><div class="kpi-icon">🇯🇵</div><div class="kpi-label">NIKKEI</div><div class="kpi-value">38,742</div><div class="kpi-delta down">↓ −0.35%</div></div>
    <div class="kpi-card"><div class="kpi-accent blue"></div><div class="kpi-icon">₿</div><div class="kpi-label">Bitcoin</div><div class="kpi-value">$67,420</div><div class="kpi-delta up">↑ +1.24%</div></div>`;
  const indices=[
    ['CAC 40','8,124.3','+0.45%',true,'Paris'],['DAX','18,842.1','+0.31%',true,'Francfort'],
    ['FTSE 100','8,420.1','+0.18%',true,'Londres'],['S&P 500','5,234.7','+0.22%',true,'New York'],
    ['NASDAQ','16,482.3','-0.15%',false,'New York'],['NIKKEI 225','38,742.1','-0.35%',false,'Tokyo'],
    ['HANG SENG','18,234.5','-0.62%',false,'Hong Kong'],['CSI 300','3,642.8','+0.08%',true,'Shanghai']
  ];
  document.getElementById('indices-list').innerHTML=indices.map(([n,v,c,u,m])=>`
    <div class="stat-row"><span class="stat-label">${n} <span style="font-size:10px;color:var(--text-secondary)">· ${m}</span></span>
    <div style="display:flex;align-items:center;gap:10px">
      <span class="stat-val">${v}</span>
      <span style="font-size:11px;font-weight:600;color:${u?'var(--green)':'var(--red)'}">${c}</span>
    </div></div>`).join('');
  const matieres=[
    ['Or (XAU)','$2,342.80','+0.55%',true],['Argent (XAG)','$27.42','+0.32%',true],
    ['Pétrole WTI','$78.42','-0.82%',false],['Pétrole Brent','$82.15','-0.74%',false],
    ['Gaz naturel','$1.84','+1.20%',true],['Cuivre','$4.12','-0.28%',false],
    ['Blé','$548.25','+0.42%',true],['Maïs','$435.50','-0.18%',false]
  ];
  document.getElementById('matieres-list').innerHTML=matieres.map(([n,v,c,u])=>`
    <div class="stat-row"><span class="stat-label">${n}</span>
    <div style="display:flex;align-items:center;gap:10px">
      <span class="stat-val">${v}</span>
      <span style="font-size:11px;font-weight:600;color:${u?'var(--green)':'var(--red)'}">${c}</span>
    </div></div>`).join('');
  // Chart
  const months=['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû'];
  const d=[{i:90,e:70,g:80},{i:100,e:85,g:95},{i:95,e:78,g:88},{i:115,e:95,g:105},{i:108,e:88,g:100},{i:125,e:100,g:115},{i:118,e:95,g:108},{i:130,e:108,g:120}];
  document.getElementById('marches-chart').innerHTML=d.map((m,i)=>`
    <div class="bar-col">
      <div class="bar bar-in" style="height:${m.i}px;animation:barGrow .6s ease ${i*.08}s both"></div>
      <div class="bar" style="height:${m.e}px;background:linear-gradient(180deg,rgba(59,158,245,.4),rgba(59,158,245,.1));border-radius:4px 4px 0 0;animation:barGrow .6s ease ${i*.08+.1}s both"></div>
      <div class="bar" style="height:${m.g}px;background:linear-gradient(180deg,rgba(46,204,154,.35),rgba(46,204,154,.08));border-radius:4px 4px 0 0;animation:barGrow .6s ease ${i*.08+.2}s both"></div>
      <div class="bar-label">${months[i]}</div>
    </div>`).join('');
}

function renderFX(){
  const rates=[
    ['EUR','USD','1.0918','+0.12%',true],['EUR','GBP','0.8542','-0.08%',false],
    ['EUR','CHF','0.9371','+0.03%',true],['EUR','JPY','157.20','+0.05%',true],
    ['EUR','AUD','1.6420','+0.22%',true],['EUR','CAD','1.4820','-0.14%',false],
    ['EUR','CNY','7.8940','+0.08%',true],['EUR','AED','4.0050','+0.12%',true],
    ['USD','JPY','144.06','-0.07%',false],['GBP','USD','1.2778','+0.20%',true]
  ];
  document.getElementById('fx-rates-grid').innerHTML=`<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px">
    ${rates.map(([f,t,r,c,u])=>`
    <div style="background:linear-gradient(135deg,rgba(22,40,72,.8),rgba(15,31,58,.6));border:1px solid var(--border);border-radius:12px;padding:14px;text-align:center;cursor:pointer;transition:all .25s" onmouseenter="this.style.borderColor='rgba(201,168,76,.35)';this.style.transform='translateY(-2px)'" onmouseleave="this.style.borderColor='var(--border)';this.style.transform='none'">
      <div style="font-size:10px;color:var(--text-secondary);margin-bottom:4px;letter-spacing:.1em">${f}/${t}</div>
      <div style="font-family:'DM Mono',monospace;font-size:18px;font-weight:500;margin:3px 0">${r}</div>
      <div style="font-size:10.5px;font-weight:600;color:${u?'var(--green)':'var(--red)'}">${c}</div>
    </div>`).join('')}
  </div>`;
  const fxT=DB.transactions.filter(t=>t.label.toLowerCase().includes('change')||t.label.toLowerCase().includes('usd'));
  document.getElementById('fx-hist').innerHTML=fxT.length?fxT.map(t=>`
    <div class="txn-item"><div class="txn-icon gold">🔄</div>
    <div class="txn-info"><div class="txn-name">${t.label}</div><div class="txn-date">${fmtD(t.date)}</div></div>
    <div><div class="txn-amount ${t.type==='credit'?'credit':''}">${t.type==='credit'?'+':'−'} ${fmt(t.amount,t.account==='usd'?'$':'€')}</div>${sBadge(t.status)}</div></div>`).join('') :
    '<div style="padding:20px;text-align:center;color:var(--text-secondary)">Aucune opération FX</div>';
}

function renderConformite(){
  document.getElementById('conf-kpi').innerHTML=`
    <div class="kpi-card"><div class="kpi-accent green"></div><div class="kpi-icon">✅</div><div class="kpi-label">Score conformité</div><div class="kpi-value">94/100</div><div class="kpi-delta up">↑ Excellent</div></div>
    <div class="kpi-card"><div class="kpi-accent gold"></div><div class="kpi-icon">⏳</div><div class="kpi-label">Contrôles en attente</div><div class="kpi-value">3</div><div class="kpi-delta flat">À traiter</div></div>
    <div class="kpi-card"><div class="kpi-accent blue"></div><div class="kpi-icon">🔍</div><div class="kpi-label">Audits réalisés</div><div class="kpi-value">47</div><div class="kpi-delta up">↑ En 2026</div></div>
    <div class="kpi-card"><div class="kpi-accent green"></div><div class="kpi-icon">🛡️</div><div class="kpi-label">Incidents sécurité</div><div class="kpi-value">0</div><div class="kpi-delta up">↑ Aucun</div></div>`;
  const conf=[
    {label:'KYC — Vérification clients',status:'ok',date:'Valide jusqu\'au 15 Avr 2026'},
    {label:'AML — Anti-blanchiment',status:'ok',date:'Dernière revue : 01 Mar 2026'},
    {label:'GDPR — Protection données',status:'ok',date:'Conforme · DPO désigné'},
    {label:'Renouvellement agréments',status:'warn',date:'À renouveler avant 15 Mar 2026'},
    {label:'Contrôles Bâle III',status:'ok',date:'Ratio CET1 : 14.2%'},
    {label:'Déclaration fiscale FATCA',status:'warn',date:'Échéance : 30 Mar 2026'},
    {label:'Certification ISO 27001',status:'ok',date:'Valide jusqu\'en Déc 2026'},
    {label:'Rapport COREP',status:'ok',date:'Soumis le 28 Fév 2026'}
  ];
  document.getElementById('conf-list').innerHTML=conf.map(c=>`
    <div class="compliance-item">
      <div class="compliance-status c-${c.status}"></div>
      <div style="flex:1"><div class="compliance-label">${c.label}</div><div class="compliance-date">${c.date}</div></div>
      <span class="badge ${c.status==='ok'?'badge-green':'badge-gold'}">${c.status==='ok'?'OK':'Attention'}</span>
    </div>`).join('');
  const audit=[
    {label:'Chiffrement TLS 1.3',status:'ok',date:'Actif'},
    {label:'Pare-feu WAF',status:'ok',date:'Actif'},
    {label:'Backup journalier',status:'ok',date:'03 Mar 2026 03:00'},
    {label:'Test de pénétration',status:'warn',date:'Planifié Mars 2026'},
    {label:'MFA utilisateurs',status:'ok',date:'100% activé'},
    {label:'SOC 2 Type II',status:'ok',date:'Certifié Jan 2026'}
  ];
  document.getElementById('audit-list').innerHTML=audit.map(a=>`
    <div class="compliance-item">
      <div class="compliance-status c-${a.status}"></div>
      <div style="flex:1"><div class="compliance-label">${a.label}</div><div class="compliance-date">${a.date}</div></div>
    </div>`).join('');
  const auditRows=[
    {time:'2026-03-04 09:14',user:'Marc Renaud',action:'Connexion',result:'Succès',ip:'192.168.1.42'},
    {time:'2026-03-04 08:30',user:'Sophie Laurent',action:'Virement €240,000',result:'Validé',ip:'10.0.0.8'},
    {time:'2026-03-03 17:52',user:'Thomas Bernard',action:'Export rapport PDF',result:'Succès',ip:'172.16.0.5'},
    {time:'2026-03-03 16:20',user:'Système',action:'Backup automatique',result:'Succès',ip:'localhost'},
    {time:'2026-03-03 14:05',user:'Audrey Martin',action:'Consultation comptes',result:'Succès',ip:'10.0.0.12'},
    {time:'2026-03-02 09:00',user:'Inconnu',action:'Tentative de connexion',result:'Bloqué',ip:'185.234.x.x'}
  ];
  document.getElementById('audit-tbody').innerHTML=auditRows.map(r=>`
    <tr>
      <td style="font-family:'DM Mono',monospace;font-size:11px">${r.time}</td>
      <td>${r.user}</td>
      <td>${r.action}</td>
      <td><span class="badge ${r.result==='Bloqué'?'badge-red':r.result==='Validé'?'badge-blue':'badge-green'}">${r.result}</span></td>
      <td style="font-family:'DM Mono',monospace;font-size:11px">${r.ip}</td>
    </tr>`).join('');
}

function renderRapports(){
  const reports=[
    {icon:'📊',name:'Rapport T4 2025',info:'PDF · 48 pages · 15 Jan 2026',badge:'Disponible'},
    {icon:'📋',name:'Rapport T1 2026 (brouillon)',info:'3 signatures requises',badge:'En attente'},
    {icon:'📈',name:'Rapport annuel 2025',info:'PDF · 124 pages · 28 Fév 2026',badge:'Signé'},
    {icon:'🛡️',name:'Rapport conformité AML',info:'Réglementaire · Mar 2026',badge:'Disponible'},
    {icon:'💱',name:'Rapport FX consolidé',info:'Risque de change T1 2026',badge:'En cours'}
  ];
  document.getElementById('reports-list').innerHTML=reports.map(r=>`
    <div class="txn-item">
      <div class="txn-icon blue">${r.icon}</div>
      <div class="txn-info"><div class="txn-name">${r.name}</div><div class="txn-date">${r.info}</div></div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px">
        <span class="badge ${r.badge==='Signé'?'badge-green':r.badge==='En attente'?'badge-gold':'badge-blue'}">${r.badge}</span>
        <button class="btn-secondary" onclick="doToast('📄','Téléchargement…')" style="padding:4px 10px;font-size:11px">DL</button>
      </div>
    </div>`).join('');
}

function renderUsers(){
  const isAdmin=canDo('users');
  document.getElementById('users-admin').style.display=isAdmin?'block':'none';
  document.getElementById('users-denied').style.display=isAdmin?'none':'block';
  if(!isAdmin)return;
  const total=DB.users.length,admins=DB.users.filter(u=>u.role==='Admin').length,managers=DB.users.filter(u=>u.role==='Manager').length,viewers=DB.users.filter(u=>u.role==='Viewer').length,susp=DB.users.filter(u=>u.status==='suspended').length;
  document.getElementById('user-kpis').innerHTML=`
    <div class="kpi-card"><div class="kpi-accent gold"></div><div class="kpi-icon">👥</div><div class="kpi-label">Total utilisateurs</div><div class="kpi-value">${total}</div><div class="kpi-delta up">Actifs : ${total-susp}</div></div>
    <div class="kpi-card"><div class="kpi-accent red"></div><div class="kpi-icon">🔑</div><div class="kpi-label">Administrateurs</div><div class="kpi-value">${admins}</div></div>
    <div class="kpi-card"><div class="kpi-accent blue"></div><div class="kpi-icon">👔</div><div class="kpi-label">Managers</div><div class="kpi-value">${managers}</div></div>
    <div class="kpi-card"><div class="kpi-accent green"></div><div class="kpi-icon">👁</div><div class="kpi-label">Viewers</div><div class="kpi-value">${viewers}</div><div class="kpi-delta ${susp>0?'down':'flat'}">${susp>0?'⚠ '+susp+' suspendu(s)':'Aucun suspendu'}</div></div>`;
  document.getElementById('users-list').innerHTML=DB.users.map(u=>`
    <div class="user-row">
      <div class="u-avatar" style="background:${u.color}">${u.initials}</div>
      <div class="u-info"><div class="u-name">${u.name}${u.id==='u001'?'<span class="tag">Super Admin</span>':''}</div><div class="u-meta">${u.email} · ${u.fonction}</div></div>
      ${rolePill(u.role)}
      <span class="badge ${u.status==='suspended'?'badge-red':'badge-green'}" style="margin:0 6px">${u.status==='suspended'?'Suspendu':'Actif'}</span>
      <div class="u-actions">
        <div class="icon-btn" onclick="openEditUser('${u.id}')">✏️</div>
        ${u.id!==currentUser.id?`<div class="icon-btn danger" onclick="toggleSusp('${u.id}')">${u.status==='suspended'?'✅':'🚫'}</div>`:''}
        ${u.id!==currentUser.id&&u.id!=='u001'?`<div class="icon-btn danger" onclick="delUser('${u.id}')">🗑️</div>`:''}
      </div>
    </div>`).join('');
  document.getElementById('badge-users').textContent=DB.users.length;
  document.getElementById('login-log').innerHTML=DB.loginLog.slice(0,8).map(l=>`
    <div style="padding:7px 0;border-bottom:1px solid rgba(201,168,76,.05);font-size:12px;display:flex;justify-content:space-between">
      <span>${l.action} — <strong>${l.user}</strong></span>
      <span style="color:var(--text-secondary)">${l.time}</span>
    </div>`).join('')||'<div style="padding:20px;text-align:center;color:var(--text-secondary)">Aucun log</div>';
}

function renderAll(){renderDashboard();renderVirements();renderComptes();renderAnalytique();renderMarches();renderFX();renderConformite();renderRapports();renderUsers();}

// ═══════════════════════════════════════════
// ACTIONS
// ═══════════════════════════════════════════
async function submitVir(){
  if(!canDo('transfer')){doToast('🔒','Permission refusée');return;}
  const from=document.getElementById('vir-from').value,to=document.getElementById('vir-to').value.trim();
  const amt=parseFloat(document.getElementById('vir-amt').value),motif=document.getElementById('vir-motif').value.trim(),iban=document.getElementById('vir-iban').value.trim();
  if(!to||!amt||amt<=0){doToast('❌','Remplissez tous les champs');return;}
  const t={id:'t'+Date.now(),date:new Date().toISOString().replace('T',' ').slice(0,16),label:'Virement vers '+to,account:from,type:'debit',amount:amt,status:amt>100000?'pending':'ok',motif:motif||iban};
  if(DB.accounts[from])DB.accounts[from].balance-=amt;
  DB.transactions.unshift(t);await saveDB();renderAll();closeModal('m-vir');
  doToast('✅',amt>100000?'Soumis — validation requise':'Virement exécuté avec succès');
  ['vir-to','vir-iban','vir-amt','vir-motif'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
}
async function submitVirPage(){
  if(!canDo('transfer')){doToast('🔒','Permission refusée');return;}
  const from=document.getElementById('vf-from').value,to=document.getElementById('vf-to').value.trim();
  const amt=parseFloat(document.getElementById('vf-amt').value),motif=document.getElementById('vf-motif').value.trim(),iban=document.getElementById('vf-iban').value.trim();
  if(!to||!amt||amt<=0){doToast('❌','Remplissez tous les champs');return;}
  const t={id:'t'+Date.now(),date:new Date().toISOString().replace('T',' ').slice(0,16),label:'Virement vers '+to,account:from,type:'debit',amount:amt,status:amt>100000?'pending':'ok',motif:motif||iban};
  if(DB.accounts[from])DB.accounts[from].balance-=amt;
  DB.transactions.unshift(t);await saveDB();renderAll();clearVir();
  doToast('✅',amt>100000?'Soumis — validation requise':'Virement exécuté');
}
function clearVir(){['vf-to','vf-iban','vf-amt','vf-motif'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';}); }

async function createUser(){
  if(!canDo('users')){doToast('🔒','Admin uniquement');return;}
  const name=document.getElementById('nu-name').value.trim(),email=document.getElementById('nu-email').value.trim();
  const pwd=document.getElementById('nu-pwd').value,role=document.getElementById('nu-role').value,fn=document.getElementById('nu-fn').value.trim();
  if(!name||!email||!pwd){doToast('❌','Tous les champs requis');return;}
  if(pwd.length<6){doToast('❌','Mot de passe : 6 caractères minimum');return;}
  if(DB.users.find(u=>u.email.toLowerCase()===email.toLowerCase())){doToast('❌','Email déjà utilisé');return;}
  const cols=['linear-gradient(135deg,#9B59B6,#C39BD3)','linear-gradient(135deg,#16A085,#1ABC9C)','linear-gradient(135deg,#E67E22,#F0A500)'];
  const initials=name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  DB.users.push({id:'u'+Date.now(),name,initials,email,password:pwd,role,fonction:fn||role,color:cols[DB.users.length%cols.length],status:'active',createdAt:new Date().toLocaleDateString('fr-FR')});
  await saveDB();renderUsers();closeModal('m-adduser');
  doToast('✅','Compte créé pour '+name);
  ['nu-name','nu-email','nu-pwd','nu-fn'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
}
function openEditUser(id){
  const u=DB.users.find(x=>x.id===id);if(!u)return;
  ['eu-id','eu-name','eu-email','eu-pwd','eu-role','eu-fn','eu-status'].forEach(i=>{const el=document.getElementById(i);if(!el)return;if(i==='eu-id')el.value=id;else if(i==='eu-name')el.value=u.name;else if(i==='eu-email')el.value=u.email;else if(i==='eu-pwd')el.value='';else if(i==='eu-role')el.value=u.role;else if(i==='eu-fn')el.value=u.fonction||'';else if(i==='eu-status')el.value=u.status||'active';});
  openModal('m-edituser');
}
async function saveUser(){
  const id=document.getElementById('eu-id').value,u=DB.users.find(x=>x.id===id);if(!u)return;
  const np=document.getElementById('eu-pwd').value;
  u.name=document.getElementById('eu-name').value.trim()||u.name;
  u.email=document.getElementById('eu-email').value.trim()||u.email;
  u.role=document.getElementById('eu-role').value;
  u.fonction=document.getElementById('eu-fn').value.trim()||u.fonction;
  u.status=document.getElementById('eu-status').value;
  if(np.length>=6)u.password=np;
  else if(np.length>0&&np.length<6){doToast('❌','Mot de passe : 6 caractères minimum');return;}
  u.initials=u.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  await saveDB();renderUsers();closeModal('m-edituser');doToast('✅','Utilisateur mis à jour');
}
async function toggleSusp(id){
  const u=DB.users.find(x=>x.id===id);if(!u)return;
  u.status=u.status==='suspended'?'active':'suspended';
  await saveDB();renderUsers();doToast(u.status==='suspended'?'🚫':'✅',u.name+' '+(u.status==='suspended'?'suspendu':'réactivé'));
}
async function delUser(id){
  const u=DB.users.find(x=>x.id===id);if(!u)return;
  if(!confirm('Supprimer '+u.name+' ?'))return;
  DB.users=DB.users.filter(x=>x.id!==id);
  await saveDB();renderUsers();doToast('🗑️','Compte supprimé');
}

// FX Calculator
function calcFx(){
  const sel=document.getElementById('fx-pair').value.split(',');
  const rate=parseFloat(sel[0]),curr=sel[1]||'USD';
  const amt=parseFloat(document.getElementById('fx-amt').value)||0;
  document.getElementById('fx-res').textContent=curr+' '+(amt*rate*0.9975).toLocaleString('fr-FR',{maximumFractionDigits:2});
  document.getElementById('fx-det').textContent=`Taux : 1 EUR = ${rate} ${curr} · Frais : 0.25%`;
}

// Export
function dlFile(content,filename,mime){const b=new Blob([content],{type:mime}),url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);}
function exportJSON(){const now=new Date().toISOString().slice(0,10);dlFile(JSON.stringify({exportedAt:new Date().toISOString(),exportedBy:currentUser?.name,tables:{accounts:DB.accounts,transactions:DB.transactions,users:DB.users.map(u=>({...u,password:'[MASQUE]'})),loginLog:DB.loginLog}},null,2),'corpbank-db-'+now+'.json','application/json');doToast('✅','Export JSON téléchargé');}
function exportCSV(t){const now=new Date().toISOString().slice(0,10);let csv='',fn='';
  if(t==='transactions'){fn='corpbank-transactions-'+now+'.csv';csv='ID,Date,Libelle,Compte,Type,Montant,Statut,Motif\n'+DB.transactions.map(x=>[x.id,x.date,'"'+x.label+'"',(DB.accounts[x.account]?.name||x.account),x.type,x.amount,x.status,'"'+(x.motif||'')+'"'].join(',')).join('\n');}
  else if(t==='users'){fn='corpbank-utilisateurs-'+now+'.csv';csv='ID,Nom,Email,Role,Fonction,Statut,Cree\n'+DB.users.map(u=>[u.id,'"'+u.name+'"',u.email,u.role,'"'+(u.fonction||'')+'"',u.status,u.createdAt||'?'].join(',')).join('\n');}
  else if(t==='accounts'){fn='corpbank-comptes-'+now+'.csv';csv='Cle,Nom,Type,IBAN,Devise,Solde\n'+Object.entries(DB.accounts).map(([k,a])=>[k,'"'+a.name+'"',a.type,a.iban,a.currency,a.balance].join(',')).join('\n');}
  dlFile('\uFEFF'+csv,fn,'text/csv;charset=utf-8;');doToast('📊','CSV téléchargé');}

// ═══════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════
function doSearch(q){
  const box=document.getElementById('s-results');
  if(!q||q.length<2){box.style.display='none';return;}
  const r=[];
  DB.transactions.filter(t=>t.label.toLowerCase().includes(q.toLowerCase())).slice(0,3).forEach(t=>r.push(`<div class="search-result-item" onclick="navigate('virements');document.getElementById('s-results').style.display='none'">🔄 ${t.label} — ${fmt(t.amount)}</div>`));
  DB.users.filter(u=>u.name.toLowerCase().includes(q.toLowerCase())||u.email.toLowerCase().includes(q.toLowerCase())).slice(0,2).forEach(u=>r.push(`<div class="search-result-item" onclick="navigate('utilisateurs');document.getElementById('s-results').style.display='none'">👤 ${u.name} — ${u.role}</div>`));
  Object.values(DB.accounts).filter(a=>a.name.toLowerCase().includes(q.toLowerCase())).forEach(a=>r.push(`<div class="search-result-item" onclick="navigate('comptes');document.getElementById('s-results').style.display='none'">💳 ${a.name} — ${fmt(a.balance,a.currency)}</div>`));
  if(!r.length)r.push(`<div class="search-result-item" style="color:var(--text-secondary)">Aucun résultat</div>`);
  box.innerHTML=r.join('');box.style.display='block';
}

// ═══════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════
const TITLES={dashboard:'Tableau de bord',virements:'Virements',comptes:'Comptes',analytique:'Analytique',marches:'Marchés Mondiaux',fx:'FX & Devises',rapports:'Rapports',conformite:'Conformité & Audit',utilisateurs:'Utilisateurs',parametres:'Paramètres'};
function navigate(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const page=document.getElementById('page-'+id);if(page)page.classList.add('active');
  const nav=document.querySelector('[data-page="'+id+'"]');if(nav)nav.classList.add('active');
  document.getElementById('topbar-title').textContent=TITLES[id]||id;
  window.scrollTo(0,0);
  if(id==='utilisateurs')renderUsers();
  if(id==='parametres'){const s=canDo('settings');document.getElementById('params-admin').style.display=s?'block':'none';document.getElementById('params-denied').style.display=s?'none':'block';}
}
document.querySelectorAll('.nav-item[data-page]').forEach(item=>item.addEventListener('click',()=>navigate(item.dataset.page)));
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
document.querySelectorAll('.modal-overlay').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open');}));
function togglePwd(id,el){const i=document.getElementById(id);i.type=i.type==='password'?'text':'password';el.textContent=i.type==='password'?'👁':'🙈';}

let toastT;
function doToast(icon,msg){
  const t=document.getElementById('toast');
  document.getElementById('ti').textContent=icon;document.getElementById('tm').textContent=msg;
  t.style.display='flex';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',3500);
}

// ═══════════════════════════════════════════
// BAR GROW ANIMATION
// ═══════════════════════════════════════════
const barStyle=document.createElement('style');
barStyle.textContent='@keyframes barGrow{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}.bar{transform-origin:bottom}';
document.head.appendChild(barStyle);

// ═══════════════════════════════════════════
// CHATBOT
// ═══════════════════════════════════════════
const RESPONSES=[
  {keys:['solde','balance','argent','avoir','combien','total','montant'],reply:()=>{
    const a=DB.accounts;const {bal,cr,db}=totals();
    return `💰 **Vos soldes actuels :**\n\n• Compte Principal EUR : **${fmt(a.principal.balance)}**\n• Compte USD International : **${fmt(a.usd.balance,'$')}**\n• Épargne Entreprise : **${fmt(a.epargne.balance)}**\n\n**Total consolidé EUR : ${fmt(bal)}**\n\nFlux net : ${fmt(Math.abs(cr-db))} ${cr>db?'✅ bénéficiaire':'⚠️ déficitaire'}`;
  }},
  {keys:['transaction','virement','opération','paiement','dernière','récent','historique'],reply:()=>{
    const last=DB.transactions.slice(0,5);
    if(!last.length)return '📭 Aucune transaction.';
    return `📊 **5 dernières transactions :**\n\n${last.map(t=>`• **${t.date.slice(0,10)}** — ${t.label}\n  ${t.type==='credit'?'+':'−'} ${fmt(t.amount)} ${t.status==='ok'?'✅':t.status==='pending'?'⏳':'❌'}`).join('\n')}\n\n*${DB.transactions.length} transactions en base*`;
  }},
  {keys:['faire virement','initier','envoyer','comment virer','payer'],reply:()=>{
    if(!canDo('transfer'))return `🔒 Rôle **${currentUser.role}** — virements non autorisés. Contactez un Admin/Manager.`;
    return `↗ **Initier un virement :**\n\n1. Menu → **Virements**\n2. Remplir : bénéficiaire, IBAN, montant, motif\n3. Cliquer **Soumettre**\n\n⚠️ Virements **> 100 000€** → validation Admin requise.`;
  }},
  {keys:['taux','change','fx','devise','dollar','euro','livre','usd','eur','gbp','chf','jpy','conversion','paire'],reply:()=>`🔄 **Taux de change en direct :**\n\n• EUR/USD : **1.0918** ↑ +0.12%\n• EUR/GBP : **0.8542** ↓ −0.08%\n• EUR/CHF : **0.9371** ↑ +0.03%\n• EUR/JPY : **157.20** ↑ +0.05%\n• EUR/AED : **4.0050** ↑ +0.12%\n• EUR/CNY : **7.8940** ↑ +0.08%\n\n*Frais de conversion : 0.25% · Mis à jour en temps réel*`},
  {keys:['marchés','marché','bourse','cac','dax','nasdaq','indices','actions','bitcoin','btc','gold','or'],reply:()=>`📈 **Marchés mondiaux :**\n\n• CAC 40 : **8,124.3** ↑ +0.45%\n• DAX : **18,842.1** ↑ +0.31%\n• S&P 500 : **5,234.7** ↑ +0.22%\n• NIKKEI : **38,742** ↓ −0.35%\n• Bitcoin : **$67,420** ↑ +1.24%\n• Or : **$2,342** ↑ +0.55%\n• Pétrole WTI : **$78.42** ↓ −0.82%\n\n*Page Marchés Mondiaux pour les graphiques détaillés →*`},
  {keys:['utilisateur','user','membre','équipe','personnel','staff','admin','manager'],reply:()=>{
    const n=DB.users.length,a=DB.users.filter(u=>u.role==='Admin').length,m=DB.users.filter(u=>u.role==='Manager').length,v=DB.users.filter(u=>u.role==='Viewer').length;
    return `👥 **Utilisateurs (${n}) :**\n\n${DB.users.map(u=>`• **${u.name}** — ${u.role} — ${u.email} ${u.status==='suspended'?'🚫':'✅'}`).join('\n')}\n\n*Admins: ${a} · Managers: ${m} · Viewers: ${v}*`;
  }},
  {keys:['conformité','kyc','aml','audit','sécurité','réglementation','bâle'],reply:()=>`🛡️ **Conformité CorpBank :**\n\n• Score global : **94/100** ✅\n• KYC : Valide jusqu'au 15 Avr 2026\n• AML : Conforme · Dernière revue 01 Mar\n• GDPR : Conforme · DPO désigné\n• Certification ISO 27001 : Valide\n• Bâle III · Ratio CET1 : **14.2%**\n\n⚠️ 2 renouvellements avant 15 Mar 2026`},
  {keys:['alerte','problème','erreur','rejeté','échec','fail','suspendu'],reply:()=>{
    const failed=DB.transactions.filter(t=>t.status==='fail');
    const pending=DB.transactions.filter(t=>t.status==='pending');
    return `⚠️ **Alertes actives :**\n\n• Transactions rejetées : **${failed.length}** ${failed.length?'❌\n  '+failed.map(t=>`❌ ${t.label}`).join('\n  '):'✅'}\n• En attente : **${pending.length}** ${pending.length?'⏳\n  '+pending.map(t=>`⏳ ${t.label}`).join('\n  '):'✅'}\n• KYC : renouvellement avant **15 Mar 2026**`;
  }},
  {keys:['rapport','report','export','pdf','csv','générer','document'],reply:()=>`📋 **Rapports disponibles :**\n\n• Rapport T4 2025 — PDF · 48 pages ✅\n• Rapport T1 2026 — Brouillon · 3 signatures ⏳\n• Rapport Annuel 2025 — PDF · 124 pages ✅\n• Rapport AML conformité — Mars 2026\n\n**Générer →** Menu Rapports · Choisir type, période, format`},
  {keys:['profil','moi','qui suis','connecté','session','rôle','permission'],reply:()=>{
    const perms={Admin:'Accès total à toutes les fonctionnalités',Manager:'Virements, Analytique, FX, Marchés, Rapports, Conformité',Viewer:'Lecture seule'};
    return `👤 **Votre profil :**\n\n• Nom : **${currentUser.name}**\n• Email : ${currentUser.email}\n• Rôle : **${currentUser.role}**\n• Fonction : ${currentUser.fonction}\n• Statut : ✅ Actif · Connecté\n\n📋 **Permissions :** ${perms[currentUser.role]}`;
  }},
  {keys:['analytique','analyse','statistique','kpi','ratio','flux','dépense'],reply:()=>{
    const {bal,cr,db,cnt}=totals();
    return `📊 **Résumé analytique :**\n\n• Flux entrants : **${fmt(cr)}** ↑\n• Flux sortants : **${fmt(db)}** ↓\n• Flux net : **${fmt(Math.abs(cr-db))}** ${cr>db?'✅':'⚠️'}\n• Ratio : **${db>0?(cr/db).toFixed(2):'—'}x**\n• ${cnt} opérations · Solde EUR : ${fmt(bal)}`;
  }},
  {keys:['financement','crédit','prêt','ligne','revolving','emprunt'],reply:()=>`📑 **Lignes de financement :**\n\n• Ligne revolving : **€3,000,000** (40% utilisé)\n• Prêt moyen terme : **€2,000,000** (70% remboursé)\n• Crédit documentaire : **€500,000** disponible\n\n**Disponible immédiat : €3,200,000**\n\n*Prochaine échéance : 01 Avr 2026 — €26,750*`},
  {keys:['monde','mondial','international','global','pays','présence','bureau','réseau'],reply:()=>`🌍 **Présence mondiale CorpBank :**\n\n• **47 pays** actifs · **12 bureaux** régionaux\n• **€8.2 milliards** d'actifs sous gestion\n• Principaux hubs : Paris 🇫🇷 · Londres 🇬🇧 · NY 🇺🇸 · Singapour 🇸🇬 · Dubai 🇦🇪 · Tokyo 🇯🇵\n• Membre : BIS · FMI · SWIFT · Visa · Mastercard`},
  {keys:['bonjour','bonsoir','salut','hello','hi','coucou'],reply:()=>{
    const h=new Date().getHours(),g=h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir';
    return `${g} **${currentUser.name}** ! 👋\n\nJe suis **CorpBot**, votre assistant bancaire international.\n\nAccès direct à :\n💰 Soldes (${fmt(totals().bal)}) · 📊 ${DB.transactions.length} transactions\n🌍 47 pays · 🔄 10 paires FX · 📈 Marchés\n\nQue puis-je faire pour vous ?`;
  }},
  {keys:['merci','super','parfait','excellent','bravo','génial','top'],reply:()=>`De rien ! 😊 Je suis toujours disponible pour vous aider avec vos opérations bancaires.`},
  {keys:['aide','help','comment','guide','fonctionnement','navigation'],reply:()=>`🆘 **Guide CorpBank Global :**\n\n⬛ **Tableau de bord** — KPIs & vue globale\n↔ **Virements** — Paiements internationaux\n💳 **Comptes** — Soldes & historique\n📊 **Analytique** — Statistiques & ratios\n📈 **Marchés** — Indices & matières premières\n🔄 **FX & Devises** — Conversions 10 paires\n📋 **Rapports** — PDF · Excel · CSV\n🛡️ **Conformité** — KYC · AML · Audit\n👥 **Utilisateurs** *(Admin)*\n⚙️ **Paramètres & Export** *(Admin)*`}
];

function getBotReply(input){
  const q=input.toLowerCase().trim();
  for(const e of RESPONSES){if(e.keys.some(k=>q.includes(k)))return e.reply();}
  const {bal,cnt}=totals();
  return `🤔 Je n'ai pas bien compris : *"${input}"*\n\nInfos immédiates :\n• Solde : **${fmt(bal)}** · **${cnt}** transactions\n• Utilisateurs : **${DB.users.length}** · 47 pays actifs\n\nEssayez : *"Mon solde"*, *"Marchés"*, *"Taux FX"*, *"Conformité"*, *"Aide"*`;
}

let chatHistory=[],chatOpen=false,botTyping=false;

function toggleChat(){
  chatOpen=!chatOpen;
  const win=document.getElementById('chat-win');
  win.classList.toggle('open',chatOpen);
  document.getElementById('chat-notif-dot').style.display='none';
  if(chatOpen){
    if(chatHistory.length===0){
      const h=new Date().getHours(),g=h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir';
      setTimeout(()=>addBotMsg(`${g} **${currentUser?.name}** ! 👋\n\nJe suis **CorpBot**, l'assistant de *CorpBank Global*.\n\nJ'ai accès en temps réel à vos soldes, transactions, marchés, FX et conformité.\n\nComment puis-je vous aider ?`),200);
    }
    setTimeout(()=>document.getElementById('chat-input').focus(),300);
  }
}
function clearChat(){chatHistory=[];document.getElementById('chat-msgs').innerHTML='';setTimeout(()=>addBotMsg('Conversation réinitialisée. Bonjour ! Comment puis-je vous aider ?'),100);}
function nowTime(){return new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});}
function renderMd(t){return t.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');}
function addBotMsg(text){
  const msgs=document.getElementById('chat-msgs'),div=document.createElement('div');
  div.className='msg bot';
  div.innerHTML=`<div class="msg-sender">🤖 CorpBot</div><div class="msg-bubble">${renderMd(text)}</div><div class="msg-meta">${nowTime()}</div>`;
  msgs.appendChild(div);chatHistory.push({role:'assistant',content:text});
  msgs.scrollTop=msgs.scrollHeight;
}
function addUserMsg(text){
  const msgs=document.getElementById('chat-msgs'),div=document.createElement('div');
  div.className='msg user';
  div.innerHTML=`<div class="msg-bubble">${text}</div><div class="msg-meta">${nowTime()}</div>`;
  msgs.appendChild(div);chatHistory.push({role:'user',content:text});
  msgs.scrollTop=msgs.scrollHeight;
}
function showTyping(){
  const msgs=document.getElementById('chat-msgs'),div=document.createElement('div');
  div.className='msg bot';div.id='typing-el';
  div.innerHTML=`<div class="typing"><span></span><span></span><span></span></div>`;
  msgs.appendChild(div);msgs.scrollTop=msgs.scrollHeight;
}
function hideTyping(){const t=document.getElementById('typing-el');if(t)t.remove();}
function sendMsg(){
  if(botTyping)return;
  const inp=document.getElementById('chat-input'),text=inp.value.trim();
  if(!text)return;
  inp.value='';addUserMsg(text);botTyping=true;showTyping();
  const delay=400+Math.random()*600;
  setTimeout(()=>{hideTyping();addBotMsg(getBotReply(text));botTyping=false;updateSuggs(text);},delay);
}
function quickAsk(text){document.getElementById('chat-input').value=text;sendMsg();}
function updateSuggs(q){
  const ql=q.toLowerCase();let s;
  if(ql.includes('solde')||ql.includes('compte'))s=['📊 Transactions','🔄 Taux FX','📈 Marchés','⚠️ Alertes'];
  else if(ql.includes('marché')||ql.includes('bourse'))s=['💰 Mon solde','🔄 Taux FX','🛡️ Conformité','📊 Analytique'];
  else if(ql.includes('taux')||ql.includes('fx'))s=['💰 Mon solde','📈 Marchés','↗ Faire un virement','📊 Analytique'];
  else s=['💰 Mon solde','📊 Transactions','🔄 Taux FX','🌍 Présence mondiale'];
  document.getElementById('chat-suggs').innerHTML=s.map(x=>`<span class="sugg" onclick="quickAsk('${x.replace(/^[^ ]+ /,'')}')">${x}</span>`).join('');
}

// ═══════════════════════════════════════════
// LIVE DATA SIMULATION
// ═══════════════════════════════════════════
setInterval(()=>{
  // Subtle market flicker on ticker
  document.querySelectorAll('.ticker-chg').forEach(el=>{
    if(Math.random()>.85){
      const wasUp=el.classList.contains('up');
      const flip=Math.random()>.7;
      if(flip){el.classList.toggle('up');el.classList.toggle('dn');}
    }
  });
},8000);

// ═══════════════════════════════════════════
// BOOT
// ═══════════════════════════════════════════
(async()=>{
  await loadDB();
  document.getElementById('login-email').addEventListener('keydown',e=>{
    if(e.key==='Enter') document.getElementById('login-pwd').focus();
  });
  const cl=document.getElementById('time-badge');
  if(cl) cl.textContent=new Date().toLocaleTimeString('fr-FR')+' · Paris';
})();

