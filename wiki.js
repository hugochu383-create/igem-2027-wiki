const $ = selector => document.querySelector(selector);
const nav = $('#nav'), toggle = $('#toggle'), dialog = $('dialog'), query = $('#query');
const pages = chapters.flatMap(ch => ch[3].map(page => ({ch, page})));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let zh = false;
try { zh = localStorage.getItem('lipiland.lang') === 'zh'; } catch {}
const label = row => row[zh ? 2 : 1];
const tr = (en, cn) => zh ? cn : en;
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const link = (p, inner = label(p)) => `<a href="#${p[0]}">${inner}</a>`;
const entries = ch => ch[3].map(p => link(p)).join('');
const current = () => pages.findIndex(({page}) => page[0] === location.hash.slice(1));

function menu(open = false) {
  toggle.setAttribute('aria-expanded', open);
  toggle.innerHTML = icon(open ? 'close' : 'menu');
  nav.classList.toggle('open', open);
  if (!open) nav.querySelectorAll('details').forEach(d => d.open = false);
}
function render() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-text]').forEach(el => el.textContent = tr(...el.dataset.text.split('|')));
  $('#language span').textContent = tr('中文', 'EN');
  $('#language').setAttribute('aria-label', tr('切换到中文', 'Switch to English'));
  toggle.setAttribute('aria-label', tr('Menu', '菜单'));
  $('#search').setAttribute('aria-label', tr('Search', '搜索'));
  $('#dismiss').setAttribute('aria-label', tr('Close', '关闭'));
  query.placeholder = tr('Find a page…', '输入页面名称…');
  nav.innerHTML = `<a href="#home">${tr('Home','首页')}</a>` + chapters.map(ch => `
    <details><summary>${label(ch)}${icon('chev')}</summary><div>${entries(ch)}</div></details>`).join('');
  $('#chapters').innerHTML = chapters.map(ch => `
    <div class="chapter"><span class="stamp">${icon(ch[0])}</span>
    <h3>${label(ch)}</h3>${entries(ch)}</div>`).join('');
  route(false);
}
function route(scroll = true) {
  menu();
  dialog.close();
  const idx = current(), home = idx < 0, reader = $('#reader');
  $('#home').hidden = $('#explore').hidden = !home;
  reader.hidden = home;
  nav.querySelectorAll('[aria-current]').forEach(el => el.removeAttribute('aria-current'));
  nav.querySelector(home ? 'a' : `a[href="#${pages[idx].page[0]}"]`).setAttribute('aria-current','page');
  document.title = 'LipiLand · iGEM 2027';
  if (!home) {
    const {ch, page} = pages[idx];
    const prev = pages[idx-1]?.page, next = pages[idx+1]?.page;
    const index = ['explore','Wiki Index','项目目录'];
    const body = articles[page[0]]?.[zh ? 'zh' : 'en'];
    document.title = label(page) + ' · ' + document.title;
    reader.innerHTML = `<div class="banner"><div>${link(index)} <span>/</span> ${label(ch)}</div>
      <h1>${label(page)}</h1></div>
      <div class="spread">
       <aside><h3>${icon(ch[0])}${label(ch)}</h3>${entries(ch)}</aside>
       <article>${body || `<div class="blank"><img src="sprout.svg" alt=""><span>${tr('Coming soon','待更新')}</span></div>`}
        <div class="pager">${link(prev || index, icon('arrow') + label(prev || index))}
        ${link(next || index, label(next || index) + icon('arrow'))}</div>
       </article></div>`;
    $('aside a[href="#' + page[0] + '"]').setAttribute('aria-current','page');
  }
  if (scroll) {
    const el = !home ? reader : location.hash === '#explore' ? $('#explore') : $('#home');
    el.focus({preventScroll:true});
    el.scrollIntoView({behavior: el.id === 'explore' && !reduced.matches ? 'smooth' : 'instant'});
  }
}
function results() {
  const needle = query.value.trim().toLowerCase();
  const found = pages.filter(({page,ch}) => [page[0],page[1],page[2],ch[1],ch[2]].join(' ').toLowerCase().includes(needle));
  $('#matches').innerHTML = found.map(({page,ch}) => link(page, `<small>${label(ch)}</small>${label(page)}${icon('arrow')}`)).join('')
    || `<p>${tr('No pages found', '未找到相关页面')}</p>`;
  $('#matches').scrollTop = 0;
}
$('#search').onclick = () => { menu(); query.value=''; results(); dialog.showModal(); query.focus(); };
query.oninput = results;
query.onkeydown = e => { if (e.key === 'Enter') $('#matches a')?.click(); };
dialog.onclick = e => { if (e.target === dialog) {
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
}};
$('#language').onclick = () => {
  zh = !zh;
  try { localStorage.setItem('lipiland.lang',zh ? 'zh' : 'en'); } catch {}
  render();
};
toggle.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    e.preventDefault();
    if (location.hash !== a.hash) history.pushState(null,'',a.hash);
    route();
    return;
  }
  if (!e.target.closest('header')) menu();
  const chosen = e.target.closest('details');
  nav.querySelectorAll('details').forEach(d => { if (d !== chosen) d.open = false; });
});
document.addEventListener('keydown', e => {
  if (dialog.open) return;
  if (e.key === 'Escape') {
    if (nav.classList.contains('open')) toggle.focus();
    else nav.querySelector('details[open] summary')?.focus();
    menu();
  }
  if (e.key === '/' && !e.metaKey && !e.ctrlKey) {e.preventDefault(); $('#search').click();}
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) menu();
  nav.querySelectorAll('details[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
});
window.addEventListener('hashchange', () => route());
history.scrollRestoration = 'manual';
render();
if (location.hash) route();
