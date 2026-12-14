{
const MODULES=[
  {id:'01',file:'01-java.html',short:'Java',name:'Java 17 a 25',line:1,q:16},
  {id:'02',file:'02-spring-micronaut.html',short:'Spring',name:'Spring Boot e Micronaut',line:1,q:16},
  {id:'03',file:'03-aws.html',short:'AWS',name:'AWS para backend',line:1,q:16},
  {id:'04',file:'04-produto.html',short:'Produto',name:'Convivendo com Produto',line:1,q:15},
  {id:'05',file:'05-sql-nosql.html',short:'SQL',name:'SQL e NoSQL',line:1,q:16},
  {id:'06',file:'06-filas.html',short:'Filas',name:'Filas: SQS, SNS, Kafka e RabbitMQ',line:1,q:19},
  {id:'07',file:'07-iac.html',short:'IaC',name:'Infraestrutura como Código',line:1,q:16},
  {id:'08',file:'08-pipelines.html',short:'CI/CD',name:'Pipelines de CI/CD',line:1,q:15},
  {id:'09',file:'09-observabilidade.html',short:'Observ.',name:'Observabilidade: Grafana e New Relic',line:1,q:16},
  {id:'10',file:'10-system-design.html',short:'Design',name:'System Design',line:2,q:16},
  {id:'11',file:'11-seguranca.html',short:'Segurança',name:'Segurança de código',line:2,q:16},
  {id:'12',file:'12-arquitetura.html',short:'Arquitet.',name:'Arquitetura e código limpo',line:2,q:16},
  {id:'13',file:'13-testes.html',short:'Testes',name:'Testes automatizados',line:2,q:15},
  {id:'14',file:'14-microsservicos.html',short:'APIs',name:'APIs e microsserviços',line:2,q:16},
  {id:'15',file:'15-containers.html',short:'Docker',name:'Docker e Kubernetes',line:2,q:16},
  {id:'16',file:'16-kotlin.html',short:'Kotlin',name:'Kotlin para quem vem do Java',line:3,q:16},
  {id:'17',file:'17-reativo.html',short:'Reativo',name:'Programação reativa: WebFlux e Reactor',line:3,q:15},
  {id:'18',file:'18-git.html',short:'Git',name:'Git, branches e code review',line:3,q:15},
  {id:'19',file:'19-sql-avancado.html',short:'PL/SQL',name:'SQL avançado e Oracle PL/SQL',line:3,q:16},
  {id:'20',file:'20-dominio-financeiro.html',short:'Pagamentos',name:'Domínio financeiro: PIX, Open Finance e cartões',line:3,q:16},
  {id:'21',file:'21-spring-batch.html',short:'Batch',name:'Processamento em lote com Spring Batch',line:3,q:15},
  {id:'22',file:'22-algoritmos.html',short:'Algoritmos',name:'Estruturas de dados e algoritmos',line:3,q:16},
  {id:'23',file:'23-ia-backend.html',short:'IA',name:'IA no backend: Spring AI, LLMs e RAG',line:3,q:16},
  {id:'24',file:'24-consistencia.html',short:'Consist.',name:'Consistência e transações distribuídas',line:4,q:17},
  {id:'25',file:'25-idempotencia.html',short:'Idempot.',name:'Idempotência, exactly-once e dual writes',line:4,q:17},
  {id:'26',file:'26-cache.html',short:'Cache',name:'Cache sob pressão: invalidação, thundering herd e hot keys',line:4,q:17},
  {id:'27',file:'27-carga.html',short:'Carga',name:'Sistemas sob carga: back pressure, rate limiting e cold start',line:4,q:17},
  {id:'28',file:'28-mudancas.html',short:'Mudanças',name:'Mudanças seguras: feature flags, schemas, backfill e shadow tables',line:4,q:17},
  {id:'29',file:'29-casos.html',short:'Casos',name:'System design: estudos de caso',line:4,q:16},
  {id:'30',file:'30-principios.html',short:'Princípios',name:'Segurança por design: os princípios',line:5,q:16},
  {id:'31',file:'31-fundamentos-seg.html',short:'Fundamentos',name:'Fundamentos de segurança: CIA, risco e NIST CSF',line:5,q:16},
  {id:'32',file:'32-redes.html',short:'Redes',name:'Redes e protocolos para segurança',line:5,q:16},
  {id:'33',file:'33-linux.html',short:'Linux',name:'Linux, hardening e Python para segurança',line:5,q:16},
  {id:'34',file:'34-criptografia.html',short:'Cripto',name:'Criptografia aplicada',line:5,q:17},
  {id:'35',file:'35-identidade.html',short:'Identidade',name:'Identidade e zero trust',line:5,q:17},
  {id:'36',file:'36-appsec.html',short:'AppSec',name:'AppSec avançado',line:5,q:16},
  {id:'37',file:'37-devsecops.html',short:'DevSecOps',name:'DevSecOps',line:5,q:16},
  {id:'38',file:'38-cloud-sec.html',short:'Nuvem',name:'Segurança em nuvem AWS',line:5,q:16},
  {id:'39',file:'39-soc.html',short:'SOC',name:'Defesa e SOC',line:5,q:16},
  {id:'40',file:'40-ofensiva.html',short:'Ofensiva',name:'Segurança ofensiva em laboratório',line:5,q:16},
  {id:'41',file:'41-grc.html',short:'GRC',name:'GRC e regulação bancária',line:5,q:16}
];
window.TRILHA=MODULES;
const KEY='trilha-backend-v1:';
/* Progresso: com o server.py rodando, fica no arquivo progress.json (sobrevive a troca de porta/navegador).
   Sem o servidor (outra hospedagem, file://), cai no localStorage como antes. */
const API='/api/progress';
let mem=null,srv=false,timer=null,dirty={};
const readLocal=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(KEY))o[k.slice(KEY.length)]=JSON.parse(localStorage.getItem(k))}}catch(e){}return o};
try{
  if(/^https?:$/.test(location.protocol)){
    const x=new XMLHttpRequest();x.open('GET',API,false);x.send();
    if(x.status===200){const d=JSON.parse(x.responseText);if(d&&typeof d==='object'&&!Array.isArray(d)){mem=d;srv=true}}
  }
}catch(e){}
const flush=()=>{timer=null;const body=JSON.stringify(dirty);dirty={};try{fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{})}catch(e){}};
if(srv&&!Object.keys(mem).length){const old=readLocal();if(Object.keys(old).length){mem=old;dirty=Object.assign({},old);timer=setTimeout(flush,50)}}
addEventListener('pagehide',()=>{if(srv&&timer){clearTimeout(timer);flush()}});
const store={
  get(k){if(srv)return Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null;try{return JSON.parse(localStorage.getItem(KEY+k)||'null')}catch(e){return null}},
  set(k,v){
    if(srv){mem[k]=v;dirty[k]=v;clearTimeout(timer);timer=setTimeout(flush,250)}
    try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}
  }
};
window.TRILHA_STORE=store;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const doneOf=m=>{const got=store.get('got:'+m.id)||[];const tot=store.get('tot:'+m.id)||m.q;return {got:got.length,tot}};

/* station strip */
for(const n of document.querySelectorAll('nav.line')){
  const cur=n.dataset.current;
  let html='<a href="index.html">← Trilha</a><ol>';
  MODULES.forEach((m,i)=>{
    if(i>0&&MODULES[i-1].line!==m.line)html+='<li class="gap" aria-hidden="true"></li>';
    const d=doneOf(m);
    const cls=[m.id===cur?'on':'',d.tot&&d.got>=d.tot?'ok':''].join(' ');
    html+=`<li class="${cls}"><a href="${m.file}" title="${esc(m.name)}"${m.id===cur?' aria-current="page"':''}><i></i><span>${esc(m.short)}</span></a></li>`;
  });
  n.innerHTML=html+'</ol>';
  const on=n.querySelector('li.on');
  if(on&&n.scrollWidth>n.clientWidth)n.scrollLeft=on.offsetLeft-n.clientWidth/2;
}

/* prev / next */
for(const n of document.querySelectorAll('nav.pager')){
  const i=MODULES.findIndex(m=>m.id===n.dataset.current);
  const p=MODULES[i-1],x=MODULES[i+1];
  n.innerHTML=(p?`<a class="prev" href="${p.file}"><small>← Anterior</small><b>${esc(p.name)}</b></a>`:`<a class="prev" href="index.html"><small>← Voltar</small><b>Mapa da trilha</b></a>`)+
    (x?`<a class="next" href="${x.file}"><small>Próximo →</small><b>${esc(x.name)}</b></a>`:`<a class="next" href="index.html"><small>Fim da linha →</small><b>Mapa da trilha</b></a>`);
}

/* svg diagrams: keep text legible (scroll on narrow screens) and stop over-scaling on wide ones */
for(const s of document.querySelectorAll('.diagram svg[viewBox]')){
  const vb=s.viewBox&&s.viewBox.baseVal;if(!vb||!vb.width)continue;
  s.style.minWidth=Math.round(vb.width*0.9)+'px';
  s.style.maxWidth=Math.round(vb.width*1.15)+'px';
}

/* copy buttons */
for(const c of document.querySelectorAll('.code')){
  const b=c.querySelector('.code-h button');const pre=c.querySelector('pre');
  if(!b||!pre)continue;
  b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(pre.innerText);b.textContent='Copiado'}catch(e){b.textContent='Selecione e copie'}
    setTimeout(()=>{b.textContent='Copiar'},1800);
  });
}

/* syntax highlight, only for languages highlight.js knows */
if(window.hljs){
  for(const el of document.querySelectorAll('pre code[class*="language-"]')){
    const lang=(el.className.match(/language-([\w-]+)/)||[])[1];
    if(lang&&hljs.getLanguage(lang)){try{hljs.highlightElement(el)}catch(e){}}
  }
}

/* stacked tables: label cells for phones */
for(const t of document.querySelectorAll('table.stack')){
  const heads=[...(t.tHead?t.tHead.rows[0].cells:[])].map(c=>c.textContent.trim());
  for(const r of t.tBodies[0]?t.tBodies[0].rows:[]){
    [...r.cells].forEach((c,i)=>{if(!c.dataset.l)c.dataset.l=heads[i]||''});
  }
}

/* section nav highlight */
const tocLinks=[...document.querySelectorAll('.toc a[href^="#"]')];
if(tocLinks.length&&'IntersectionObserver' in window){
  const map=new Map(tocLinks.map(a=>[a.getAttribute('href').slice(1),a]));
  const secObs=new IntersectionObserver(es=>{
    for(const e of es){if(e.isIntersecting){tocLinks.forEach(a=>a.classList.remove('on'));const a=map.get(e.target.id);if(a)a.classList.add('on')}}
  },{rootMargin:'-20% 0px -70% 0px'});
  map.forEach((a,id)=>{const s=document.getElementById(id);if(s)secObs.observe(s)});
}

/* quiz: "sei responder" progress, random question, open all */
const mod=document.body.dataset.mod;
const qs=[...document.querySelectorAll('.q')];
if(mod&&qs.length){
  store.set('tot:'+mod,qs.length);
  let got=new Set(store.get('got:'+mod)||[]);
  const fill=document.querySelector('.qmeter .fill'),txt=document.querySelector('.qmeter p');
  const paint=()=>{
    let n=0;
    qs.forEach(q=>{const on=got.has(q.id);q.classList.toggle('done',on);const cb=q.querySelector('.got input');if(cb)cb.checked=on;if(on)n++});
    if(fill)fill.style.width=(100*n/qs.length)+'%';
    if(txt)txt.textContent=`${n} de ${qs.length} perguntas que você já sabe responder`;
  };
  qs.forEach(q=>{
    const cb=q.querySelector('.got input');
    if(cb)cb.addEventListener('change',()=>{cb.checked?got.add(q.id):got.delete(q.id);store.set('got:'+mod,[...got]);paint()});
  });
  paint();
  const rnd=document.getElementById('q-random');
  if(rnd)rnd.addEventListener('click',()=>{
    const pool=qs.filter(q=>!got.has(q.id));
    const list=pool.length?pool:qs;
    const q=list[Math.floor(Math.random()*list.length)];
    qs.forEach(o=>{const d=o.querySelector('details');if(d&&o!==q)d.open=false});
    const d=q.querySelector('details');if(d)d.open=false;
    q.classList.remove('flash');void q.offsetWidth;q.classList.add('flash');
    q.scrollIntoView({block:'center'});
    const s=q.querySelector('summary');if(s)s.focus({preventScroll:true});
  });
  const all=document.getElementById('q-all');
  if(all)all.addEventListener('click',()=>{
    const open=all.dataset.open!=='1';
    qs.forEach(q=>{const d=q.querySelector('details');if(d)d.open=open});
    all.dataset.open=open?'1':'0';
    all.textContent=open?'Fechar respostas':'Abrir todas as respostas';
  });
  const reset=document.getElementById('q-reset');
  if(reset)reset.addEventListener('click',()=>{got=new Set();store.set('got:'+mod,[]);paint()});
}
}

/* ===== progress model, sidebar and section marks ===== */
{
const M=window.TRILHA||[],S=window.TRILHA_STORE;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const LABEL={none:'Não iniciado',doing:'Estudando',done:'Concluído'};
const LINES={1:['Linha 1 · stack da vaga','var(--green)'],2:['Linha 2 · nível pleno','var(--line2)'],3:['Linha 3 · o que as vagas pedem','var(--line3)'],4:['Linha 4 · rumo ao sênior','var(--coral)'],5:['Linha 5 · cibersegurança','var(--line5)']};
const SKIP=new Set(['perguntas','fontes','aulas']);

/* shared progress API, also used by the hub and the panel */
const P={
  got:id=>(S.get('got:'+id)||[]),
  qTot:id=>S.get('tot:'+id)||((M.find(m=>m.id===id)||{}).q)||0,
  secs:id=>(S.get('sec:'+id)||[]),
  secTot:id=>S.get('sectot:'+id)||0,
  touch(id){S.set('last',{id,date:today()});const log=S.get('days')||[];const t=today();if(!log.includes(t)){log.push(t);S.set('days',log.slice(-400))}},
  status(id){const s=S.get('status:'+id);if(s)return s;return (P.secs(id).length||P.got(id).length)?'doing':'none'},
  setStatus(id,v){S.set('status:'+id,v);P.touch(id)},
  pct(id){const qt=P.qTot(id),st=P.secTot(id);const parts=[];if(qt)parts.push(P.got(id).length/qt);if(st)parts.push(P.secs(id).length/st);if(P.status(id)==='done')return 1;return parts.length?parts.reduce((a,b)=>a+b,0)/parts.length:0}
};
window.TRILHA_PROGRESS=P;

const mod=document.body.dataset.mod;
const OUT_SKIP=new Set([]);
const outlineOf=doc=>[...doc.querySelectorAll('.toc a[href^="#"]')].map(a=>{const id=a.getAttribute('href').slice(1);const sec=doc.getElementById(id);if(!sec)return null;return {id,name:a.textContent.trim(),subs:[...sec.querySelectorAll('h3')].map((h,i)=>({id:id+'-t'+(i+1),name:h.textContent.trim()}))}}).filter(Boolean);
if(mod)document.querySelectorAll('.toc a[href^="#"]').forEach(a=>{const id=a.getAttribute('href').slice(1);const sec=document.getElementById(id);if(sec)sec.querySelectorAll('h3').forEach((h,i)=>{if(!h.id)h.id=id+'-t'+(i+1)})});
if(mod&&location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>t.scrollIntoView(),50)}
const OUT={};
try{Object.assign(OUT,JSON.parse(sessionStorage.getItem('trilha-outline')||'{}'))}catch(e){}
const saveOut=()=>{try{sessionStorage.setItem('trilha-outline',JSON.stringify(OUT))}catch(e){}};
if(mod){const f=(M.find(m=>m.id===mod)||{}).file;if(f){OUT[f]=outlineOf(document);saveOut()}}
const openSet=new Set();
const tocLinks=[...document.querySelectorAll('.toc a[href^="#"]')];
const sections=tocLinks.map(a=>({id:a.getAttribute('href').slice(1),name:a.textContent.trim()})).filter(s=>!SKIP.has(s.id)&&document.getElementById(s.id));
if(mod)S.set('sectot:'+mod,sections.length);

/* "marcar como estudada" under each section title */
const marks=[];
if(mod)sections.forEach(s=>{
  const sec=document.getElementById(s.id);const h=sec&&sec.querySelector('h2');if(!h)return;
  const b=document.createElement('button');b.type='button';b.className='mark';b.dataset.sec=s.id;
  h.insertAdjacentElement('afterend',b);marks.push(b);
});

/* sidebar */
const side=document.createElement('aside');side.className='side';side.id='side';side.setAttribute('aria-label','Navegação da trilha');
const bd=document.createElement('div');bd.className='side-bd';
const btn=document.createElement('button');btn.type='button';btn.className='side-btn';btn.setAttribute('aria-controls','side');
btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.5"/><path d="M9.5 4v16"/></svg><span class="tip"></span>';
document.body.append(side,bd,btn);
if(!/(^|\/)(index\.html)?$/.test(location.pathname)){
  const home=document.createElement('a');home.href='index.html';home.className='home-btn';home.setAttribute('aria-label','Tela inicial');
  home.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9v11h5v-6h4v6h5V9"/></svg><span class="tip">Tela inicial</span>';
  document.body.append(home);
}
const isPanel=/painel\.html$/.test(location.pathname);

const subHtml=m=>{
  const o=OUT[m.file];
  if(!o)return `<p class="sm-load">Carregando conteúdo…</p>`;
  return `<ul class="sm-sub">`+o.map(s=>`<li><a href="${m.file}#${esc(s.id)}">${esc(s.name)}</a>${s.subs.length?`<ul>`+s.subs.map(t=>`<li><a href="${m.file}#${esc(t.id)}">${esc(t.name)}</a></li>`).join('')+`</ul>`:''}</li>`).join('')+`</ul>`;
};
const fetchOut=async f=>{
  try{const r=await fetch(f);if(!r.ok)throw 0;const doc=new DOMParser().parseFromString(await r.text(),'text/html');OUT[f]=outlineOf(doc);saveOut()}
  catch(e){OUT[f]=[{id:'',name:'Não consegui carregar. Abra o módulo.',subs:[]}]}
  paint();
};
const paint=()=>{
  let h=`<div class="side-h"><a href="index.html">Trilha Backend Java</a></div>`;
  h+=`<a class="side-pn${isPanel?' on':''}" href="painel.html">Painel de estudos</a>`;
  if(mod){
    const m=M.find(x=>x.id===mod)||{};const st=P.status(mod);const done=new Set(P.secs(mod));
    h+=`<div class="side-cur"><b>${esc(+mod+' · '+(m.name||''))}</b><div class="seg" role="group" aria-label="Status do módulo">`+
      ['none','doing','done'].map(v=>`<button type="button" data-st="${v}" aria-pressed="${st===v}">${LABEL[v]}</button>`).join('')+`</div>`+
      `<p>Seções ${done.size} de ${sections.length} · Perguntas ${P.got(mod).length} de ${P.qTot(mod)}</p><ul class="side-secs">`+
      sections.map(s=>`<li><input type="checkbox" id="ss-${esc(s.id)}" data-sec="${esc(s.id)}"${done.has(s.id)?' checked':''} aria-label="Marcar ${esc(s.name)} como estudada"><a href="#${esc(s.id)}">${esc(s.name)}</a></li>`).join('')+
      (document.getElementById('perguntas')?`<li><span style="width:18px;flex:none"></span><a href="#perguntas">Perguntas (${P.got(mod).length}/${P.qTot(mod)})</a></li>`:'')+
      `</ul></div>`;
  }
  [1,2,3,4,5].forEach(n=>{
    const ms=M.filter(m=>m.line===n);if(!ms.length)return;
    h+=`<p class="side-ln"><i style="background:${LINES[n][1]}"></i>${LINES[n][0]}</p><ol class="side-mods">`+
      ms.map(m=>{const op=openSet.has(m.file);return `<li><div class="sm-row"><a href="${m.file}"${m.id===mod?' class="on" aria-current="page"':''}><span class="sn">${+m.id}</span><span>${esc(m.name)}</span><span class="dot ${P.status(m.id)}" title="${LABEL[P.status(m.id)]}"></span><span class="sb"><i style="width:${Math.round(P.pct(m.id)*100)}%"></i></span></a><button type="button" class="sm-tog" data-f="${m.file}" aria-expanded="${op}" aria-label="${op?'Recolher':'Ver'} conteúdo de ${esc(m.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div>${op?subHtml(m):''}</li>`}).join('')+`</ol>`;
  });
  side.innerHTML=h;
  marks.forEach(b=>{const on=P.secs(mod).includes(b.dataset.sec);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ Seção estudada':'Marcar seção como estudada'});
};
const toggleSec=id=>{const s=new Set(P.secs(mod));s.has(id)?s.delete(id):s.add(id);S.set('sec:'+mod,[...s]);P.touch(mod);paint()};
side.addEventListener('click',e=>{
  const tg=e.target.closest('.sm-tog');
  if(tg){const f=tg.dataset.f;openSet.has(f)?openSet.delete(f):openSet.add(f);paint();if(openSet.has(f)&&!OUT[f])fetchOut(f);const nb=side.querySelector(`.sm-tog[data-f="${f}"]`);if(nb)nb.focus({preventScroll:true});return}
  const st=e.target.closest('[data-st]');if(st){P.setStatus(mod,st.dataset.st);paint();return}
  if(e.target.id==='side-x'){setOpen(false);return}
  if(e.target.closest('.side-mods a,.side-secs a')&&!matchMedia('(min-width:1280px)').matches)setOpen(false);
  const sa=e.target.closest('.sm-sub a,.side-secs a');if(sa&&mod){const f=(M.find(m=>m.id===mod)||{}).file;const [pf,h]=sa.getAttribute('href').split('#');if((pf===''||pf===f)&&h){const t=document.getElementById(h);if(t){e.preventDefault();t.scrollIntoView();history.replaceState(null,'','#'+h)}}}
});
side.addEventListener('change',e=>{if(e.target.dataset.sec)toggleSec(e.target.dataset.sec)});
marks.forEach(b=>b.addEventListener('click',()=>toggleSec(b.dataset.sec)));
document.addEventListener('change',e=>{if(e.target.closest('.q .got'))setTimeout(paint,0)});

const label=()=>{const o=document.documentElement.classList.contains('side-open');const t=o?'Fechar menu':'Abrir menu';btn.setAttribute('aria-label',t);btn.setAttribute('aria-expanded',o);btn.querySelector('.tip').textContent=t};
const setOpen=o=>{document.documentElement.classList.toggle('side-open',o);S.set('side',o?'open':'closed');label()};
btn.addEventListener('click',()=>setOpen(!document.documentElement.classList.contains('side-open')));
bd.addEventListener('click',()=>setOpen(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('side-open')&&!matchMedia('(min-width:1280px)').matches)setOpen(false)});
const saved=S.get('side');
document.documentElement.classList.toggle('side-open',matchMedia('(min-width:1280px)').matches?saved!=='closed':false);
if(mod){const f=(M.find(m=>m.id===mod)||{}).file;if(f)openSet.add(f)}
label();
window.TRILHA_REPAINT=paint;
paint();
}

/* eye button "Ver resposta" on every question */
{
const EYE='<svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.8 9.8 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
const deco=root=>{
  for(const s of (root||document).querySelectorAll('.q summary:not(.has-rv)')){
    s.classList.add('has-rv');
    const d=s.closest('details');
    const base=(s.textContent||'').trim();
    const b=document.createElement('span');b.className='rv';b.innerHTML=EYE+'<span class="tip"></span>';
    s.append(b);
    const set=()=>{const t=d&&d.open?'Ocultar resposta':'Ver resposta';b.querySelector('.tip').textContent=t;s.setAttribute('aria-label',base+' · '+t)};
    set();if(d)d.addEventListener('toggle',set);
  }
};
window.TRILHA_DECORATE_Q=deco;
deco(document);
}
