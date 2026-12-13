const CATS = ['Көне сөз','Тарих','Салт-дәстүр','Ұлттық өнер','Тіл қазынасы','Тұлғалар','Ұлттық таным'];
// [бөлім, тақырып, сипаттама, мәтін]
const SEED = [
[0,'Қазақтың ұмытылып бара жатқан 10 сөзі','Тұрмыстан шығып бара жатқан атаулар.','Тұрмыс өзгерген сайын кейбір сөздер сирек айтылады.\n\n1. Кебеже — азық салатын сандық.\n2. Абдыра — киім-кешек сақтайтын сандық.\n3. Асадал — ыдыс-аяқ қоятын шкаф.\n4. Саба — қымыз ашытатын үлкен былғары ыдыс.\n5. Торсық — сусын құятын былғары ыдыс.\n6. Тегене — кең ағаш табақ.\n7. Ожау — сапты ожау, сусын құюға арналған.\n8. Келі — дән түйетін ыдыс.\n9. Мосы — қазан не шәйнек асатын үш аяқ.\n10. Адалбақан — киіз үйде киім, ер-тұрман ілетін бақан.'],
[0,'Кебеже, абдыра, асадал сөздерінің мағынасы','Үш бұйым — үш түрлі қызмет.','Кебеже — ет, құрт, май сияқты азық сақтайтын ағаш сандық. Көшкенде түйеге артуға ыңғайлы болған.\n\nАбдыра — киім мен бағалы заттар салынатын үлкен сандық.\n\nАсадал — ыдыс-аяқ пен тағам қоятын есікшелі шкаф. Бұл бұйымдар көбіне оюмен, сүйекпен әшекейленген.'],
[1,'Қазақ хандығының құрылу тарихы','Керей мен Жәнібек бастаған көш.','XV ғасырдың ортасында Керей мен Жәнібек сұлтандар өздеріне қараған елмен Әбілқайыр хандығынан бөлініп, Моғолстанға көшті. Олар Шу мен Қозыбасы өңіріне қоныстанды.\n\nМұхаммед Хайдар Дулати «Тарих-и Рашиди» еңбегінде Қазақ хандығының басталуын осы оқиғамен байланыстырады. Зерттеушілер көбіне 1465–1466 жылдарды атайды.'],
[1,'Қазақ тарихындағы маңызды оқиғалар','Дәуірлерді жалғаған белестер.','1465–1466 жылдар — Қазақ хандығының құрылуы.\n\n1729–1730 жылдар шамасы — Аңырақай шайқасы, жоңғарларға қарсы күрестегі ірі жеңіс.\n\n1917 жыл — Алаш қозғалысы Алашорда үкіметін құрды.\n\n1991 жылғы 16 желтоқсан — Қазақстан тәуелсіздігін жариялады.'],
[2,'Сыбаға беру дәстүрі','Құрмет пен ықыластың белгісі.','Сыбаға — сыйлы адамға арнап сақталатын дәм. Соғым сойылғанда ағайынның үлкендеріне, алыстан келетін жақынға арнайы ет сақталады.\n\nБұл дәстүр адамды ұмытпауды, көпшілікпен бөлісуді үйретеді.'],
[2,'Бесікке салу рәсімінің мәні','Сәбиге арналған ізгі тілек.','Нәрестені алғаш бесікке бөлегенде шілдехана жұртшылығы жиналып, көпті көрген әйелге рәсімді тапсырады. Бесік отпен аласталып, тыштырма ырымы жасалады.\n\nРәсімнің мәні — балаға амандық, өнегелі өмір тілеу.'],
[3,'Қазақ зергерлігіндегі күмістің орны','Әсемдік пен ырым тоғысқан өнер.','Қазақ зергерлері күмісті ерекше қадірлеген. Одан білезік, сақина, сырға, шолпы, өңіржиек жасалған, ер-тұрман мен белдік әшекейленген.\n\nХалық күмісті тазалықтың белгісі санаған. Зергерлер соғу, құю, қақтау, сіркелеу тәсілдерін қолданған.'],
[3,'Домбыраның тарихы мен рухани маңызы','Екі ішекке сыйған ел жады.','Домбыра — қазақтың екі ішекті шертпелі аспабы. Ол күйдің де, әннің де серігі. Құрманғазы, Дәулеткерей, Тәттімбет күйлері осы аспап арқылы жеткен.\n\n2014 жылы қазақтың домбырамен күй тарту өнері ЮНЕСКО-ның Материалдық емес мәдени мұра тізіміне енді.'],
[4,'Қазақ мақал-мәтелдерінің тәрбиелік мәні','Қысқа сөзде ұзақ тәжірибе бар.','«Отан — оттан да ыстық», «Білекті бірді жығар, білімді мыңды жығар», «Ағаш көркі — жапырақ, адам көркі — шүберек».\n\nМақал ұзақ ақылды бір ауыз сөзге сыйғызады. Бала оны оңай жаттап, өмірде өлшем етеді.'],
[4,'Шешендік сөздердің тарихы','Дауды сөзбен шешкен заман.','Дала қоғамында билер дауды шешендікпен шешкен. Төле би, Қазыбек би, Әйтеке би есімдері әділдік пен тапқыр сөздің үлгісіне айналды.\n\nШешендік сөздер арнау, толғау, дау түрінде ауыздан ауызға тарап, бізге жетті.'],
[5,'Абай Құнанбайұлының қара сөздері','45 сөзден тұратын ой мұрасы.','Абай (1845–1904) қара сөздерін өмірінің соңғы кезеңінде жазды. Барлығы 45 сөз.\n\nОнда білім, еңбек, ар-ұят, имандылық, ел мінезі туралы толғанады. Ақын адамды өзіне сын көзбен қарауға шақырады.'],
[5,'Ахмет Байтұрсынұлы — ұлт ұстазы','Әліпби түзеген ағартушы.','Ахмет Байтұрсынұлы (1872–1937) — ақын, тілші, ағартушы. Ол араб графикасына негізделген қазақ жазуын реформалап, оқулықтар жазды.\n\n«Қырық мысал», «Маса» кітаптарының авторы. 1913 жылдан шыққан «Қазақ» газетін басқарды. 1937 жылы саяси қуғын-сүргін құрбаны болды.'],
[5,'Шоқан Уәлихановтың ғылыми мұрасы','Қысқа ғұмыр, мол мұра.','Шоқан Уәлиханов (1835–1865) — ғалым, саяхатшы, этнограф. 1858–1859 жылдары Қашғарияға экспедиция жасап, құнды деректер жинады.\n\nОл қазақ пен қырғыз тарихын, фольклорын зерттеді, «Манас» жырының бір бөлігін хатқа түсірді.'],
[6,'Қазақ дүниетанымындағы «обал» мен «сауап» ұғымдары','Ішкі әділдіктің екі өлшемі.','«Обал болады» деген сөз баланы нанды шашпауға, жануарды қинамауға, көкті жұлмауға үйретеді.\n\n«Сауап болады» деген сөз мұқтажға көмектесуге, жақсылық жасауға жетелейді. Екі ұғым жазаланудан гөрі ар алдындағы жауапкершілікті оятады.'],
[6,'Үлкенге құрмет, кішіге ізет','Сыйластықтан басталатын тәрбие.','Қазақта үлкеннің алдын кесіп өтпеу, сәлем беру, төрден орын ұсыну — әдептілік белгісі.\n\nКішіге ізет көрсету де маңызды: оны тыңдау, қамқор болу, өнеге көрсету. Құрмет екі жаққа бірдей жүреді.']
];
const WORDS = [['Кебеже','Азық сақтайтын ағаш сандық.','Көшпелі үйдің «қоймасы» іспетті бұйым.'],['Адалбақан','Киіз үйде зат ілетін ашалы бақан.','Оған киім, қамшы, ер-тұрман ілінген.'],['Тегене','Кең ағаш ыдыс.','Қымыз сапыруға, тағам салуға қолданылған.'],['Мосы','Қазан асатын үш аяқ.','Далада ас пісіруге ыңғайлы құрал.']];
const FACTS = ['Киіз үй жасау білімі мен дағдылары 2014 жылы ЮНЕСКО тізіміне енген.','Жеті атаға дейін қыз алыспау дәстүрі қандас некеден сақтаған.','Шоқан Уәлиханов «Манас» жырын алғаш хатқа түсірушілердің бірі.'];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { alert('Жад толы немесе қолжетімсіз. Кішірек сурет таңдаңыз не ескі мақаланы өшіріңіз.'); return false; } };
let arts = load('tamyr_a', null) || SEED.map((s, i) => ({id: 's' + i, c: s[0], t: s[1], d: s[2], x: s[3], a: 'Арай', date: Date.UTC(2026, 10, 1 + i), views: 0}));
let favs = load('tamyr_f', []), editing = null, lastRead = '';

// Әр кілтке бөлек дала композициясы (кодпен салынған сурет)
function art(key, cat) {
  let h = 7; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) % 99991;
  const r = n => (h = (h * 137 + 11) % 99991) % n;
  const sky = ['#1f6f78','#c4622d','#243C32','#8c2f39','#2d4a7a','#a9742c','#4b3b6b'][cat];
  const icon = [
    '<path d="M-60 0h120v60H-60zM-66 0q66-40 132 0M-30 0v60M30 0v60"/>',
    '<path d="M-60 60V-10h25v-30h70v30h25v70M-15 60V30q15-25 30 0v30"/>',
    '<path d="M-60-30Q0 60 60-30M-70 55Q0 80 70 55M-60-30v70M60-30v70"/>',
    '<ellipse cy="30" rx="38" ry="45"/><path d="M-6-15v-75h12v75M-2-90v140M3-90v140"/>',
    '<path d="M0-30Q-40-55-70-35V50Q-40 30 0 55Q40 30 70 50V-35Q40-55 0-30V55"/>',
    '<circle cy="-30" r="28"/><path d="M-55 60q5-65 55-65t55 65z"/>',
    '<path d="M-80 60Q-75-45 0-55Q75-45 80 60zM-15 60V15h30v45M-70 5Q0 30 70 5M0-55L-40 15M0-55L40 15"/>'][cat];
  const hill = (y, c) => `<path fill="${c}" d="M0 ${y}Q${100 + r(200)} ${y - 40 - r(60)} 400 ${y}T800 ${y - r(40)}V500H0z"/>`;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><rect width="800" height="500" fill="${sky}"/><circle cx="${120 + r(560)}" cy="${90 + r(120)}" r="${45 + r(55)}" fill="#f2c66d"/>${hill(330, '#b89a61')}${hill(380, '#70513c')}${hill(440, '#1a2d25')}<g transform="translate(${250 + r(300)} 320) scale(1.4)" fill="#243C32" stroke="#F3EBDD" stroke-width="5">${icon}</g></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
}
const cover = a => a.img || art(a.id + a.t, a.c);
const date = t => new Date(t).toLocaleDateString('kk-KZ');
const mins = x => Math.max(1, Math.ceil(x.trim().split(/\s+/).length / 180)) + ' мин оқу';
const card = a => `<a class="card" href="#a/${a.id}"><img src="${cover(a)}" alt="${esc(a.t)}"><h3>${esc(a.t)}</h3><p class="meta">${CATS[a.c]}, ${date(a.date)}, ${mins(a.x)}, ${a.views} қаралым</p><p>${esc(a.d)}</p></a>`;
const list = (title, items) => `<section><h2>${title}</h2><div class="grid">${items.map(card).join('') || '<p>Әзірге мақала жоқ.</p>'}</div></section>`;
const newest = () => [...arts].sort((a, b) => b.date - a.date);

function home() {
  const m = newest()[0], day = Math.floor(Date.now() / 864e5), w = WORDS[day % WORDS.length];
  return (m ? `<div class="hero"><img src="${m.img || art('hero', 6)}" alt="Қазақ даласы мен киіз үй"><div><h1>${esc(m.t)}</h1><p>${esc(m.d)}</p><a class="btn" href="#a/${m.id}">Оқуды жалғастыру</a></div></div>` : '')
  + list('Соңғы жарияланымдар', newest().slice(0, 6))
  + list('Оқырман таңдауы', [...arts].sort((a, b) => b.views - a.views).slice(0, 3))
  + `<section class="duo"><div class="box"><h2>Күннің көне сөзі</h2><h3>${w[0]}</h3><p><b>${w[1]}</b></p><p>${w[2]}</p></div><div class="box"><h2>Сіз білесіз бе?</h2><p>${FACTS[day % FACTS.length]}</p></div></section>`
  + `<section><h2>Тақырыптық бөлімдер</h2><div class="grid">${CATS.map((c, i) => `<a class="card" href="#c/${i}"><img src="${art('cat' + i, i)}" alt="${c}"><h3>${c}</h3></a>`).join('')}</div></section>`
  + `<section class="box"><h2>Жоба туралы</h2><p>«ТАМЫР» — ұлттық мұраны заманауи цифрлық форматта танытатын, жастардың мәдениетке қызығушылығын арттыруды көздейтін журнал. Жоба авторы — Арай.</p></section>`;
}

function page(a) {
  const fav = favs.includes(a.id);
  return `<article class="article"><img src="${cover(a)}" alt="${esc(a.t)}"><h1>${esc(a.t)}</h1><p><em>${esc(a.d)}</em></p><p class="meta">${CATS[a.c]}. Автор: ${esc(a.a)}. ${date(a.date)}, ${mins(a.x)}, ${a.views} қаралым</p><div class="text">${esc(a.x)}</div>
  <div class="row"><button data-do="share">Бөлісу</button><button data-do="fav" class="${fav ? 'gold' : ''}">${fav ? '★ Таңдаулыда' : '☆ Таңдаулыға қосу'}</button><button data-do="edit">Өңдеу</button><button data-do="del">Өшіру</button></div></article>`
  + list('Ұқсас мақалалар', newest().filter(b => b.c === a.c && b.id !== a.id).slice(0, 3));
}

const current = () => arts.find(a => '#a/' + a.id === location.hash);
function render() {
  const [r, v] = location.hash.slice(1).split('/'), a = current();
  if (a && lastRead !== a.id) { a.views++; save('tamyr_a', arts); }
  lastRead = a ? a.id : '';
  let q = '';
  if (r === 's') q = decodeURIComponent(v || '').toLowerCase();
  $('#app').innerHTML = a ? page(a)
    : r === 'c' && CATS[v] ? list(CATS[v], newest().filter(x => x.c == v))
    : r === 'fav' ? list('Таңдаулылар', newest().filter(x => favs.includes(x.id)))
    : r === 's' ? list('Іздеу нәтижесі', newest().filter(x => (x.t + ' ' + x.x).toLowerCase().includes(q)))
    : home();
  $('#nav').innerHTML = `<a href="#">Басты бет</a>` + CATS.map((c, i) => `<a href="#c/${i}" class="${r === 'c' && v == i ? 'on' : ''}">${c}</a>`).join('');
  $('#nav').classList.remove('open');
}

function openForm(a) {
  editing = a || null;
  const f = $('#form'); f.reset();
  $('#ftitle').textContent = a ? 'Мақаланы өңдеу' : 'Жаңа мақала';
  if (a) ['t', 'd', 'x', 'c', 'a'].forEach(k => f.elements[k].value = a[k]);
  $('#dlg').showModal();
}
// Суретті 900px-ке дейін кішірейтіп сақтаймыз (LocalStorage шегі үшін)
const shrink = file => new Promise((ok, no) => {
  const i = new Image();
  i.onload = () => { const k = Math.min(1, 900 / i.width), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(i.src); ok(c.toDataURL('image/jpeg', .75)); };
  i.onerror = no; i.src = URL.createObjectURL(file);
});

$('#form').onsubmit = async e => {
  e.preventDefault();
  const el = e.target.elements, data = {t: el.t.value.trim(), d: el.d.value.trim(), x: el.x.value.trim(), c: +el.c.value, a: el.a.value.trim()};
  if (!data.t || !data.d || !data.x || !data.a) return alert('Барлық өрісті толтырыңыз.');
  try { if (el.img.files[0]) data.img = await shrink(el.img.files[0]); } catch { return alert('Сурет ашылмады. JPG немесе PNG таңдаңыз.'); }
  const item = editing ? {...editing, ...data} : {id: 'u' + Date.now(), date: Date.now(), views: 0, ...data};
  const next = editing ? arts.map(a => a.id === item.id ? item : a) : [item, ...arts];
  if (!save('tamyr_a', next)) return;
  arts = next; $('#dlg').close();
  if (editing) render(); else if (location.hash) location.hash = ''; else render();
};

$('#app').onclick = async e => {
  const act = e.target.dataset.do, a = current();
  if (!act || !a) return;
  if (act === 'edit') openForm(a);
  if (act === 'del' && confirm('Мақала өшірілсін бе?')) { arts = arts.filter(x => x !== a); save('tamyr_a', arts); location.hash = ''; }
  if (act === 'fav') { favs = favs.includes(a.id) ? favs.filter(i => i !== a.id) : [...favs, a.id]; save('tamyr_f', favs); render(); }
  if (act === 'share') {
    try {
      if (navigator.share) await navigator.share({title: a.t, text: a.d, url: location.href});
      else { await navigator.clipboard.writeText(a.t + '\n' + location.href); alert('Сілтеме көшірілді.'); }
    } catch (err) { if (err.name !== 'AbortError') prompt('Сілтемені көшіріңіз:', location.href); }
  }
};

$('#form').elements.c.innerHTML = CATS.map((c, i) => `<option value="${i}">${c}</option>`).join('');
$('#add').onclick = () => openForm();
$('#cancel').onclick = () => $('#dlg').close();
$('#burger').onclick = () => $('#nav').classList.toggle('open');
$('#sbtn').onclick = () => { const s = $('#search'); s.hidden = !s.hidden; s.focus(); };
$('#search').oninput = e => { history.replaceState(null, '', e.target.value ? '#s/' + encodeURIComponent(e.target.value) : '#'); render(); };
window.onhashchange = () => { render(); scrollTo(0, 0); };
save('tamyr_a', arts);
render();
