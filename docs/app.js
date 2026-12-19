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

STORIES.en = {
  honesty: `{name} and the Wallet

🌳
{name} loved playing in the park near home.

👛
One day, {name} found a small wallet on the ground.

🔍
{He|She} opened it and saw lots of money and a card with the owner's name.

🤔
{name} thought for a moment and said, "This is not mine. The owner must be sad."

🏃
{He|She} ran to {his|her} mum, and together they took the wallet back.

😊
The man smiled and thanked {name}. {name} felt proud to be honest.

Honesty makes the heart happy.`,
  sharing: `{name} Shares the Cake

🎂
{name}'s mum bought a beautiful chocolate cake.

😋
{name} wanted to eat it all alone.

🚶
On the way, {he|she} saw a friend looking at the cake sadly.

💭
{name} remembered that sharing makes everyone happy.

🔪
{He|She} cut the cake into small pieces and gave one to {his|her} friend.

😄
The two friends laughed together, and the cake tasted even better.

When we share, joy grows.`,
  nature: `{name} Protects the Forest

🚌
{name} went on a school trip to the forest.

🌲
The trees were green and the birds were singing.

🥤
{name} saw bags and bottles thrown on the grass.

📣
{He|She} said to {his|her} friends, "Let's clean up together!"

🗑️
The children picked up the rubbish and put it in the bin.

🐦
The birds began to sing again, and everyone loved the clean forest.

We protect nature because it is our big home.`,
  perseverance: `{name} and the Bike

🚲
{name} wanted to learn to ride a bike.

😢
The first time, {he|she} fell and felt very sad.

💪
{His|Her} dad said, "Trying again is the secret of success."

🔁
{name} practised every day and never gave up.

🌟
One sunny day, {he|she} rode all alone without falling.

🎉
Everyone clapped, and {name} learned that patience works wonders.

With patience, we succeed.`,
  hygiene: `{name} Washes Hands

🏫
{name} came home from school feeling hungry.

🍎
{He|She} wanted to eat an apple right away.

✋
But {his|her} mum said, "Wash your hands first!"

🧼
{name} went to the sink and washed {his|her} hands with soap and water.

🦠
{He|She} remembered that soap chases away tiny germs.

😋
Then {he|she} ate the apple happily.

Being clean keeps us healthy.`
};
STORIES.ar.perseverance = `{name} والدرّاجة

🚲
{أراد|أرادت} {name} أن {يتعلّم|تتعلّم} ركوب الدرّاجة.

😢
{سقط|سقطت} {name} في المرة الأولى، و{حزن|حزنت} كثيراً.

💪
لكنّ {أباه|أباها} قال: «المحاولة من جديد هي سرّ النجاح».

🔁
{حاول|حاولت} {name} مرة ثانية وثالثة، و{استمر|استمرت} في التدريب كل يوم.

🌟
وفي يوم جميل، {ركب|ركبت} الدرّاجة {وحده|وحدها} دون أن {يسقط|تسقط}.

🎉
فرح الجميع، و{عرف|عرفت} {name} أن الصبر يصنع المستحيل.

من جدّ وجد.`;
STORIES.ar.hygiene = `{name} ويدان نظيفتان

🏫
{عاد|عادت} {name} من المدرسة {جائعاً|جائعة}.

🍎
و{أراد|أرادت} أن {يأكل|تأكل} تفاحة في الحال.

✋
لكنّ أمّ {name} قالت: «{اغسل|اغسلي} يديك أولاً!»

🧼
{ذهب|ذهبت} {name} إلى الحوض و{غسل|غسلت} {يديه|يديها} بالماء والصابون.

🦠
{تذكّر|تذكّرت} أن الصابون يُبعد الجراثيم الصغيرة.

😋
ثم {أكل|أكلت} التفاحة بسعادة.

النظافة تحمينا من المرض.`;
STORIES.fr.perseverance = `{name} et le vélo

🚲
{name} voulait apprendre à faire du vélo.

😢
La première fois, {il|elle} tomba et fut très {triste|triste}.

💪
Son papa lui dit : « Essayer encore est le secret de la réussite. »

🔁
{name} réessaya chaque jour, sans jamais abandonner.

🌟
Un beau jour, {il|elle} roula {tout seul|toute seule} sans tomber.

🎉
Tout le monde applaudit, et {name} comprit que la patience fait des miracles.

Avec de la patience, on réussit.`;
STORIES.fr.hygiene = `{name} se lave les mains

🏫
{name} rentra de l’école, {affamé|affamée}.

🍎
{Il|Elle} voulut manger une pomme tout de suite.

✋
Mais sa maman dit : « Lave-toi d’abord les mains ! »

🧼
{name} alla au lavabo et se lava les mains avec de l’eau et du savon.

🦠
{Il|Elle} se souvint que le savon chasse les petits microbes.

😋
Ensuite, {il|elle} mangea sa pomme avec plaisir.

La propreté nous protège des maladies.`;

const $ = id => document.getElementById(id);
const V = n => document.querySelector('input[name='+n+']:checked').value;
let logoURL = '';

function fill(tpl, name, g, lang) {
  const d = lang === 'ar' ? {f:'نور', m:'أمين'} : {f:'Nour', m:'Amine'}; // fr + en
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
let deferred = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('install').hidden = false; });
window.addEventListener('appinstalled', () => { $('install').hidden = true; });
$('install').onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('install').hidden = true; };
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) $('ioshint').hidden = false;
$('share').onclick = async () => {
  const data = { title: 'A7kili', text: 'Make a story booklet from one sheet of paper', url: location.href };
  try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); $('share').textContent = 'Link copied'; } } catch (e) {}
};
generate(); fit();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
