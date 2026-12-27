'use strict'
const $ = id => document.getElementById(id)
const pages = sections.flatMap(s=>s[3].map(p=>({s,p})))
let lang = 1
try { if(localStorage.getItem('lq-language')==='zh')lang=2 }catch{}
const t = (en,zh)=>lang===1?en:zh
const icon = key => '<svg aria-hidden="true"><use href="#'+key+'"/></svg>'
const link = (p, extra='') => '<a href="#'+p[0]+'" '+extra+'>'+p[lang]+'</a>'
const route = ()=>location.hash.slice(1)||'home'
const nav = $('nav'), finder = $('finder')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function motion(){
  document.body.classList.toggle('paused',paused)
  $('motion').innerHTML=icon(paused?'play':'pause')
  $('motion').ariaLabel=paused?t('Play animation','播放动画'):t('Pause animation','暂停动画')
}
$('motion').onclick=()=>{paused=!paused;motion()}
for(const [i,[x,y,size]] of [[13,29,21],[23,19,31],[26,48,18],[18,56,26],[33,61,16],[7,70,22],[76,22,20],[81,39,27],[91,54,16],[68,16,17],[55,79,19],[43,85,17],[26,77,15],[72,71,22],[65,56,12],[8,46,15],[94,18,20]].entries()){
  const spark=document.createElement('i')
  spark.style.cssText='left:'+x+'%;top:'+y+'%;--size:'+size+'px;--delay:-'+(i*.71)+'s'
  $('lights').append(spark)
}
function closeNav(){
  nav.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true})
  nav.classList.remove('open')
  $('burger').setAttribute('aria-expanded','false')
  $('burger').innerHTML=icon('menu')
}
$('burger').onclick=()=>{
  if(nav.classList.contains('open'))return closeNav()
  nav.classList.add('open')
  $('burger').setAttribute('aria-expanded','true')
  $('burger').innerHTML=icon('close')
}
nav.onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return closeNav()
  const opening=btn.nextElementSibling.hidden
  nav.querySelectorAll('button').forEach(b=>{
    b.nextElementSibling.hidden=!(opening&&b===btn)
    b.setAttribute('aria-expanded',String(!b.nextElementSibling.hidden))
  })
}
document.addEventListener('click',e=>{if(!e.target.closest('nav,#burger'))closeNav()})
document.addEventListener('focusin',e=>{if(!e.target.closest('nav,#burger'))closeNav()})
function search(){
  const q=$('query').value.trim().toLowerCase()
  $('matches').innerHTML=pages.filter(({s,p})=>[...s.slice(0,3),...p.slice(0,3)].join(' ').toLowerCase().includes(q))
    .map(({s,p})=>'<a href="#'+p[0]+'">'+p[lang]+'<small>'+s[lang]+'</small></a>').join('')||t('No pages found','没有匹配的页面')
  $('matches').scrollTop=0
}
$('query').oninput=search
$('query').onkeydown=e=>{if(e.key==='Enter')$('matches').querySelector('a')?.click()}
$('matches').onclick=e=>{if(e.target.closest('a'))finder.close()}
$('find').onclick=()=>{$('query').value='';search();finder.showModal();$('query').focus()}
document.addEventListener('keydown',e=>{
  if(finder.open)return
  if(e.key==='Escape'){
    const current=nav.querySelector('[aria-expanded=true]')
    if(nav.classList.contains('open'))$('burger').focus()
    else if(current)current.focus()
    closeNav()
  }
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();$('find').click()}
})
function draw(keepPosition=false){
  const key=route(), idx=pages.findIndex(({p})=>p[0]===key)
  const current=pages[idx],guide=t('Wiki Guide','维基目录')
  document.documentElement.lang=t('en','zh-CN')
  document.title=(current?current.p[lang]+' · ':'')+'LipiQuest · iGEM 2027'
  $('language').textContent=t('中文','EN')
  $('language').ariaLabel=t('切换为中文','Switch to English')
  $('burger').ariaLabel=t('Navigation','导航')
  $('find').ariaLabel=$('search-title').textContent=t('Search Wiki','搜索维基')
  $('query').placeholder=t('Find a page…','输入页面名称…')
  finder.querySelector('button').ariaLabel=t('Close','关闭')
  $('topic').textContent=t('Biomanufacturing Functional Fatty Acids','功能脂肪酸生物制造')
  document.querySelector('.cta span').textContent=t('Explore Wiki','探索维基')
  document.querySelector('#guide h2').textContent=guide
  nav.innerHTML='<a href="#home" '+(!current?'aria-current="page"':'')+'>'+t('Home','首页')+'</a>'+sections.map(s=>
    '<div class="group '+(s===current?.s?'active':'')+'"><button aria-expanded="false" aria-controls="list-'+s[0]+'">'+s[lang]+icon('down')+'</button><div class="links" id="list-'+s[0]+'" hidden>'+s[3].map(p=>link(p)).join('')+'</div></div>').join('')
  $('directory').innerHTML=sections.map(s=>'<div class="row"><h3>'+icon(s[0])+s[lang]+'</h3><div>'+s[3].map(p=>link(p)).join('')+'</div></div>').join('')
  $('home').hidden=!!current
  $('reader').hidden=!current
  if(current){
    const {s,p}=current
    const neighbor=delta=>pages[idx+delta]?.p||['guide','Wiki Guide','维基目录']
    const prev=neighbor(-1),next=neighbor(1)
    $('reader').innerHTML='<div class="chapter">'+icon(s[0])+s[lang]+'</div><h2>'+p[lang]+'</h2><div class="book"><aside><a href="#guide">← '+guide+'</a>'+s[3].map(x=>link(x,x===p?'aria-current="page"':'')).join('')+'</aside><div class="paper"><article></article><div class="pager"><a href="#'+prev[0]+'">'+icon('arrow')+prev[lang]+'</a><a href="#'+next[0]+'">'+next[lang]+icon('arrow')+'</a></div></div></div>'
    document.querySelector('article').textContent=p[lang+2]||''
  }
  closeNav()
  motion()
  if(!keepPosition)window.scrollTo({top:key==='guide'?$('guide').offsetTop:0,behavior:'instant'})
}
$('language').onclick=()=>{
  lang=3-lang
  try{localStorage.setItem('lq-language',t('en','zh'))}catch{}
  draw(true)
}
window.addEventListener('hashchange',()=>draw())
draw()
