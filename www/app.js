const $=id=>document.getElementById(id);
const KEY='soninho_independente_v1';
const today=new Date().toLocaleDateString('en-CA');
const defaults={theme:'auto',profile:{name:'',birth:'',caregiver:'Mamãe'},mission1:'',mission2:'',records:{}};
let data={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')};
data.profile={...defaults.profile,...(data.profile||{})};data.records=data.records||{};
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
function applyTheme(){ $('themeSelect').value=data.theme;let t=data.theme;if(t==='auto')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.body.classList.toggle('dark',t==='dark');$('themeToggle').textContent=t==='dark'?'☼':'☾';$('themeToggle').title='Tema: '+data.theme}
function dateLabel(d){if(!d)return '';return new Date(d+'T12:00:00').toLocaleDateString('pt-BR')}
function renderProfile(){const p=data.profile;$('welcomeTitle').textContent=p.name?`O soninho de ${p.name}`:'Vamos cuidar do soninho?';$('welcomeText').textContent=p.name?`Cada pequena conquista de ${p.name} merece ser celebrada.`:'Cadastre seu bebê e acompanhe cada pequena conquista.';$('babyName').value=p.name;$('birthDate').value=p.birth;$('caregiver').value=p.caregiver}
function renderMissions(){$('mission1Date').value=data.mission1||'';$('mission2Date').value=data.mission2||'';$('mission2Status').textContent=data.mission2?`Missão planejada para ${dateLabel(data.mission2)}.`:'Ainda não agendada.'}
function renderDay(){ $('todayDate').textContent=new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'short'});let r=data.records[today]||{};document.querySelectorAll('[data-task]').forEach(el=>el.checked=!!r[el.dataset.task]);$('notes').value=r.notes||'';$('feedingSleep').value=r.feedingSleep||''}
function renderHistory(){let entries=Object.entries(data.records).sort((a,b)=>b[0].localeCompare(a[0]));$('recordCount').textContent=`${entries.length} ${entries.length===1?'registro':'registros'}`;$('history').innerHTML=entries.length?entries.slice(0,10).map(([d,r])=>{let done=['feed','separated','rock','parent','safe'].filter(k=>r[k]).length;return `<div class="history-item"><strong>${dateLabel(d)} · ${done}/5 etapas</strong><p>${(r.feedingSleep||'Alimentação para dormir não registrada').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</p><p>${(r.notes||'Sem anotação').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</p></div>`}).join(''):'<p class="muted">Seus registros aparecerão aqui.</p>'}
$('themeSelect').addEventListener('change',()=>{data.theme=$('themeSelect').value;save();applyTheme()});
$('themeToggle').addEventListener('click',()=>{let current=data.theme;if(current==='auto')current=document.body.classList.contains('dark')?'dark':'light';data.theme=current==='light'?'dark':'light';save();applyTheme()});
$('profileOpen').addEventListener('click',()=>$('profileDialog').showModal());
$('profileForm').addEventListener('submit',e=>{if(e.submitter&&e.submitter.id==='profileSave'){e.preventDefault();data.profile={name:$('babyName').value.trim(),birth:$('birthDate').value,caregiver:$('caregiver').value};save();renderProfile();$('profileDialog').close()}});
$('mission1Save').addEventListener('click',()=>{data.mission1=$('mission1Date').value;save();$('saveStatus').textContent=data.mission1?'Missão salva!':'Escolha uma data para iniciar.'});
$('mission2Save').addEventListener('click',()=>{data.mission2=$('mission2Date').value;save();renderMissions();$('saveStatus').textContent=data.mission2?'Próxima missão agendada!':'Escolha uma data para agendar.'});
$('saveDay').addEventListener('click',()=>{let r={};document.querySelectorAll('[data-task]').forEach(el=>r[el.dataset.task]=el.checked);r.notes=$('notes').value;r.feedingSleep=$('feedingSleep').value;data.records[today]=r;save();renderHistory();$('saveStatus').textContent='Registro de hoje salvo. Cada passo conta! ♡'});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(data.theme==='auto')applyTheme()});
applyTheme();renderProfile();renderMissions();renderDay();renderHistory();
