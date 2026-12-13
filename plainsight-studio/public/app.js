
const S=[{id:'website',name:'Website design',cat:'Websites',d:'A clear, fast site that shows what you do and how to book you.',p:'$2,400',t:'3 to 5 weeks'},{id:'store',name:'Online store',cat:'Websites',d:'Sell products with simple checkout and easy stock updates.',p:'$4,800',t:'5 to 8 weeks'},{id:'brand',name:'Brand identity',cat:'Brand',d:'Logo, colours and type, with a one-page guide your team can follow.',p:'$1,800',t:'2 to 3 weeks'},{id:'print',name:'Packaging and print',cat:'Brand',d:'Menus, labels and packaging that match your site.',p:'$900',t:'1 to 2 weeks'},{id:'search',name:'Local search',cat:'Growth',d:'Show up when nearby customers search for what you sell.',p:'$450 a month',t:'Ongoing'},{id:'email',name:'Email and social',cat:'Growth',d:'Monthly campaigns that bring past customers back.',p:'$600 a month',t:'Ongoing'}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#menu')?.addEventListener('click',e=>{const o=e.currentTarget.getAttribute('aria-expanded')==='true';e.currentTarget.setAttribute('aria-expanded',String(!o));$('#nav').classList.toggle('open',!o)});
const L=$('#list');
if(L){let cat='All',q='';
const draw=()=>{const r=S.filter(s=>(cat==='All'||s.cat===cat)&&(s.name+' '+s.d).toLowerCase().includes(q));
L.innerHTML=r.map(s=>`<li class="row"><div><h3>${s.name}</h3><p>${s.d}</p></div><p class="meta"><strong>From ${s.p}</strong><br>${s.t}</p><a class="btn btn--ghost" href="quote.html?service=${s.id}" aria-label="Request a quote for ${s.name}">Request a quote</a></li>`).join('');
$('#empty').hidden=r.length>0;$('#count').textContent=r.length+(r.length===1?' service':' services')+' shown'};
const setChips=()=>$$('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.c===cat)));
$$('.chip').forEach(c=>c.onclick=()=>{cat=c.dataset.c;setChips();draw()});
$('#q').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
$('#reset').onclick=()=>{q='';$('#q').value='';cat='All';setChips();draw()};draw()}
const F=$('#quote');
if(F){const sel=$('#service');
sel.innerHTML='<option value="">Choose a service</option>'+S.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')+'<option value="other">Not sure yet</option>';
sel.value=new URLSearchParams(location.search).get('service')||'';
const R={name:v=>v.trim()?'':'Enter your full name.',email:v=>/^\S+@\S+\.\S+$/.test(v)?'':'Enter an email like name@company.com.',service:v=>v?'':'Choose a service, or pick "Not sure yet".',details:v=>v.trim().length>=20?'':'Add at least 20 characters so we can give a useful quote.',consent:(v,el)=>el.checked?'':'Tick this box so we can reply to you.'};
const check=el=>{const m=R[el.id](el.value,el),e=$('#'+el.id+'-e');e.textContent=m;e.hidden=!m;el.setAttribute('aria-invalid',String(!!m));return m};
const els=$$('[data-v]');els.forEach(el=>el.addEventListener('blur',()=>check(el)));
const box=$('#errs');box.onclick=e=>{if(e.target.tagName==='A'){e.preventDefault();$(e.target.hash).focus()}};
F.onsubmit=ev=>{ev.preventDefault();$('#server').hidden=true;const bad=els.filter(check);
if(bad.length){box.innerHTML='<strong>Fix '+bad.length+(bad.length>1?' fields':' field')+' to send your request</strong><ul>'+bad.map(el=>`<li><a href="#${el.id}">${$('#'+el.id+'-e').textContent}</a></li>`).join('')+'</ul>';box.hidden=false;box.focus();return}
box.hidden=true;const b=$('#send');b.disabled=true;b.textContent='Sending…';
setTimeout(()=>{b.disabled=false;b.textContent='Send request';
if($('#email').value.trim().toLowerCase()==='fail@example.com'){$('#server').hidden=false;$('#server').focus();return}
F.hidden=true;$('#who').textContent=$('#name').value.trim().split(' ')[0];$('#ref').textContent='PS-'+Math.floor(1000+Math.random()*9000);const d=$('#done');d.hidden=false;d.focus()},900)}}
