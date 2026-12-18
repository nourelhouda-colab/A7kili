'use strict';
// {a|b} = masculine|feminine variant. {name} = child's name.
const STORIES = {
  ar: {
    honesty: `{name} والمحفظة

🌳
{كان|كانت} {name} {يحب|تحب} اللعب في الحديقة قرب البيت.

👛
وفي يوم من الأيام، {وجد|وجدت} {name} محفظة صغيرة على الأرض.

🔍
{فتحها فرأى|فتحتها فرأت} فيها نقوداً كثيرة وبطاقة عليها اسم صاحبها.

🤔
{فكّر|فكّرت} {name} قليلاً، ثم {قال|قالت}: «هذه ليست لي، وصاحبها حزين الآن».

🏃
{ركض إلى أمّه|ركضت إلى أمّها} و{أخبرها|أخبرتها}، فذهبا معاً وأعادا المحفظة إلى صاحبها.

😊
ابتسم الرجل وشكر {name}، و{شعر|شعرت} {name} بفرح كبير لأنّ{ه|ها} {كان|كانت} {صادقاً|صادقة}.

الأمانة تجعل القلب سعيداً.`,
    sharing: `{name} يتقاسم الفرح

🎂
اشترت أمّ {name} كعكة جميلة بالشوكولاتة.

😋
و{أراد|أرادت} {name} أن {يأكلها|تأكلها} كلها {وحده|وحدها}.

🚶
وفي الطريق {رأى|رأت} {name} صديقاً {ينظر|ينظر} إلى الكعكة بحزن.

💭
{تذكّر|تذكّرت} {name} أن المشاركة تُفرح القلوب.

🔪
{قسم|قسمت} الكعكة إلى قطع صغيرة و{أعطى|أعطت} {صديقه|صديقها} قطعة.

😄
ضحك الصديقان معاً، وصارت الكعكة ألذّ من قبل.

حين نتشارك تكبر الفرحة.`,
    nature: `{name} يحمي الغابة

🚌
{ذهب|ذهبت} {name} مع صفّ{ه|ها} في رحلة إلى الغابة.

🌲
كانت الأشجار خضراء والطيور تغنّي.

🥤
{رأى|رأت} {name} أكياساً وقارورات مرمية على العشب.

📣
{قال|قالت} {name} {لأصدقائه|لأصدقائها}: «لنُنظّف المكان معاً!»

🗑️
جمع الأطفال النفايات ووضعوها في الصندوق.

🐦
عادت الطيور تغنّي، وفرح الجميع بالغابة النظيفة.

نحافظ على الطبيعة لأنها بيتنا الكبير.`
  },
  fr: {
    honesty: `{name} et le portefeuille

🌳
{name} adorait jouer dans le jardin près de la maison.

👛
Un jour, {name} trouva un petit portefeuille par terre.

🔍
{Il|Elle} l’ouvrit et vit beaucoup d’argent et une carte avec le nom du propriétaire.

🤔
{name} réfléchit un instant, puis dit : « Ce n’est pas à moi. Son propriétaire doit être triste. »

🏃
{Il|Elle} courut voir sa maman, et ensemble ils rapportèrent le portefeuille.

😊
Le monsieur sourit et remercia {name}. {name} était {fier|fière} d’avoir été honnête.

L’honnêteté rend le cœur heureux.`,
    sharing: `{name} partage son gâteau

🎂
La maman de {name} acheta un beau gâteau au chocolat.

😋
{name} voulait le manger {tout seul|toute seule}.

🚶
En chemin, {il|elle} vit un ami qui regardait le gâteau d’un air triste.

💭
{name} se souvint que partager rend tout le monde heureux.

🔪
{Il|Elle} coupa le gâteau en petits morceaux et en donna un à son ami.

😄
Les deux amis rirent ensemble, et le gâteau fut encore meilleur.

Quand on partage, la joie grandit.`,
    nature: `{name} protège la forêt

🚌
{name} partit avec sa classe en sortie dans la forêt.

🌲
Les arbres étaient verts et les oiseaux chantaient.

🥤
{name} vit des sacs et des bouteilles jetés sur l’herbe.

📣
{Il|Elle} dit à ses amis : « Nettoyons ensemble ! »

🗑️
Les enfants ramassèrent les déchets et les mirent dans la poubelle.

🐦
Les oiseaux se remirent à chanter, et tout le monde était content de la forêt propre.

Protégeons la nature, c’est notre grande maison.`
  }
};
const $ = id => document.getElementById(id);
const V = n => document.querySelector('input[name='+n+']:checked').value;
let logoURL = '';

function fill(tpl, name, g, lang) {
  const d = lang === 'ar' ? {f:'نور', m:'أمين'} : {f:'Nour', m:'Amine'};
  const nm = name.trim() || d[g];
  return tpl.replaceAll('{name}', nm)
            .replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, f) => g === 'f' ? f : m);
}
function generate() {
  $('text').value = fill(STORIES[V('lang')][V('topic')], $('name').value, V('gender'), V('lang'));
  render();
}
const EMOJI_RE = /^(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)\n/u;
function cell(cls, html, flip, n) {
  const d = document.createElement('div');
  d.className = 'cell ' + cls + (flip ? ' flip' : '');
  d.innerHTML = `<div class="inner">${html}</div><span class="num">${n}</span>`;
  return d;
}
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function render() {
  const blocks = $('text').value.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
  while (blocks.length < 8) blocks.push('');
  const title = blocks[0], story = blocks.slice(1, 7), msg = blocks[7];
  const logo = logoURL ? `<img class="logo" src="${logoURL}" alt="">` : '';
  const pub = $('pub').value.trim() ? `<div class="pub">${esc($('pub').value.trim())}</div>` : '';
  const pages = [];                               // physical pages 1..8
  pages[1] = ['cover', `<div class="title">${esc(title)}</div>${logo}${pub}`];
  story.forEach((b, i) => {
    const m = b.match(EMOJI_RE);
    const emoji = m ? `<div class="emoji">${m[1]}</div>` : '';
    pages[i + 2] = ['', `${emoji}<div class="body">${esc(m ? b.slice(m[0].length) : b)}</div>`];
  });
  pages[8] = ['back', `<div class="msg">${esc(msg)}</div>${logo}${pub}`];
  // one-sheet fold: top row (upside down) = 5,4,3,2 ; bottom row = 6,7,8,1
  const layout = [[5,1],[4,1],[3,1],[2,1],[6,0],[7,0],[8,0],[1,0]];
  const sheet = $('sheet');
  sheet.className = 'sheet ' + V('age');
  sheet.dir = V('lang') === 'ar' ? 'rtl' : 'ltr';
  sheet.innerHTML = '';
  layout.forEach(([p, flip]) => sheet.appendChild(cell(pages[p][0], pages[p][1], flip, p)));
  sheet.insertAdjacentHTML('beforeend', '<div class="cut"></div>');
  if (typeof fit === 'function') fit();
}
$('gen').onclick = generate;
$('text').addEventListener('input', render);
$('pub').addEventListener('input', render);
document.querySelectorAll('input[name=age]').forEach(e => e.addEventListener('change', render));
document.querySelectorAll('input[name=lang],input[name=topic],input[name=gender]').forEach(e => e.addEventListener('change', generate));
$('name').addEventListener('input', generate);
$('logo').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader(); r.onload = () => { logoURL = r.result; render(); }; r.readAsDataURL(f);
};
$('print').onclick = () => window.print();
function fit() {
  const wrap = $('wrap'), sheet = $('sheet');
  const k = Math.min(1, wrap.clientWidth / sheet.offsetWidth);
  sheet.style.transform = 'scale(' + k + ')';
  wrap.style.height = (sheet.offsetHeight * k) + 'px';
}
window.addEventListener('resize', fit);
window.addEventListener('beforeprint', () => { $('sheet').style.transform = 'none'; });
window.addEventListener('afterprint', fit);
generate(); fit();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
