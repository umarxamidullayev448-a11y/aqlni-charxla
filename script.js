'use strict';
/* ---------- Yordamchi funksiyalar ---------- */
const $ = s => document.querySelector(s), R = n => Math.floor(Math.random() * n), P = a => a[R(a.length)];
const SH = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let S = {}; try { S = JSON.parse(localStorage.getItem('aqlni')) || {}; } catch (e) { S = {}; }
S.results = S.results || [];
const save = () => { try { localStorage.setItem('aqlni', JSON.stringify(S)); } catch (e) { } };
function beep(f, d = .15) {
  if (S.snd === false) return;
  try { const a = beep.c || (beep.c = new (window.AudioContext || window.webkitAudioContext)()), o = a.createOscillator(), g = a.createGain();
    o.frequency.value = f; g.gain.value = .08; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + d); } catch (e) { }
}
/* savol: {q, a, o:[variantlar]} */
const M = (q, a, pool, n = 4) => { const o = new Set([a]); for (const x of SH(pool.filter(x => x !== a))) { if (o.size >= n) break; o.add(x); } return { q, a, o: SH([...o]) }; };
const NO = (q, a) => M(q, a, [1, -1, 2, -2, 3, -3, 10, -10].map(d => a + d).filter(x => x >= 0));
const bank = arr => { const k = Symbol(); return (i, st) => { const [q, a, ...w] = (st[k] ||= SH(arr))[i % arr.length].split('|'); return { q, a, o: SH([a, ...w]) }; }; };
const mix = (...f) => (i, st) => P(f)(i, st);

/* ---------- Ma'lumotlar ---------- */
const COL = [['Qizil', '🟥'], ['Ko‘k', '🟦'], ['Yashil', '🟩'], ['Sariq', '🟨'], ['Binafsha', '🟪'], ['To‘q sariq', '🟧']];
const AN = [['🐶', 'It'], ['🐱', 'Mushuk'], ['🐮', 'Sigir'], ['🐴', 'Ot'], ['🐑', 'Qo‘y'], ['🐔', 'Tovuq'], ['🐘', 'Fil'], ['🦁', 'Sher'], ['🐸', 'Baqa'], ['🐰', 'Quyon']];
const FR = [['🍎', 'Olma'], ['🍌', 'Banan'], ['🍇', 'Uzum'], ['🍉', 'Tarvuz'], ['🍊', 'Apelsin'], ['🍓', 'Qulupnay'], ['🍐', 'Nok'], ['🍒', 'Olcha'], ['🍑', 'Shaftoli'], ['🍋', 'Limon']];
const SP = [['🔴', 'Doira'], ['🟦', 'Kvadrat'], ['🔺', 'Uchburchak'], ['⭐', 'Yulduz'], ['❤️', 'Yurak'], ['💎', 'Romb']];
const NM = ['Ali', 'Vali', 'Sardor', 'Malika', 'Nodira', 'Aziz', 'Dilya', 'Bobur'];
const CAT = [['Olma', 'Nok', 'Uzum', 'Banan', 'Shaftoli'], ['It', 'Mushuk', 'Ot', 'Sigir', 'Qo‘y'], ['Qizil', 'Ko‘k', 'Yashil', 'Sariq', 'Oq'], ['Stol', 'Stul', 'Divan', 'Shkaf', 'Karavot'], ['Toshkent', 'Samarqand', 'Buxoro', 'Xiva', 'Qarshi'], ['Poyezd', 'Samolyot', 'Velosiped', 'Avtobus', 'Kema'], ['Qalam', 'Daftar', 'Kitob', 'Ruchka', 'Chizg‘ich']];
const WD1 = ['OLMA', 'KITOB', 'MAKTAB', 'QALAM', 'DARAXT', 'BAHOR', 'OYNA', 'STOL', 'QUYOSH', 'MUSHUK', 'DAFTAR'];
const WD2 = ['MATEMATIKA', 'KOMPYUTER', 'LOGIKA', 'TAFAKKUR', 'XOTIRA', 'SAYYORA', 'KUTUBXONA', 'MUSOBAQA', 'TELEFON', 'DASTURCHI'];
const CW = ['KOD', 'MIYA', 'AQL', 'LOGIKA', 'SHIFR', 'SONLAR', 'FIKR'];
const AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const cp = (w, k) => [...w].map(c => AL[(AL.indexOf(c) + k + 26) % 26]).join('');
const scr = w => { let s; do { s = SH(w.split('')).join(''); } while (s === w); return s; };
const RID = bank([
  'Ikkita qo‘li bor, lekin ushlay olmaydi. Bu nima?|Soat|Odam|Daraxt|Kitob',
  'Kechasi osmonda porlaydi, kunduzi ko‘rinmaydi. Bu nima?|Oy|Quyosh|Bulut|Qush',
  'Ali Validan baland, Vali Samardan baland. Eng past bo‘yli kim?|Samar|Ali|Vali|Hammasi teng',
  'Haftada nechta kun bor?|7|5|6|8',
  'Qaysi hayvon sut beradi?|Sigir|Tovuq|Baliq|Ilon',
  'Yil fasllaridan qaysi biri eng sovuq?|Qish|Yoz|Bahor|Kuz',
  'Uchta olmadan bittasini yesang, nechta olma qoladi?|2|1|3|0',
  'Suvda yashaydi, qanoti yo‘q, lekin suzadi. Bu nima?|Baliq|Qush|Mushuk|Ot',
  '2 ta tuxum va yana 2 ta tuxum, jami nechta tuxum?|4|2|6|22',
  'Qaysi biri uchadi?|Qaldirg‘och|Baliq|Sigir|It']);
const PAR = bank([
  'Bir odam: “Men yolg‘on gapiryapman” dedi. Bu gap...|Paradoks (o‘ziga zid)|Haqiqat|Yolg‘on|Savol',
  'Sartarosh o‘zini o‘zi qirmaydiganlarni qiradi. U o‘zini qiradimi?|Ziddiyat chiqadi|Ha|Yo‘q|Ba’zan',
  'Barcha A lar B. Barcha B lar C. Demak barcha A lar...|C|C emas|B emas|Noma’lum',
  'Yomg‘ir yog‘sa, yer ho‘l bo‘ladi. Yer ho‘l. Demak albatta yomg‘ir yog‘gan?|Yo‘q, boshqa sabab ham bo‘lishi mumkin|Ha|Yo‘q, yog‘magan|Faqat qishda',
  'Ikki eshik: biri omad, biri tuzoq. Qo‘riqchilardan biri doim rost, biri doim yolg‘on. Nima qilasiz?|Bittasidan “Ikkinchisi qaysi eshikni aytadi?” deb so‘rab, teskarisini tanlayman|Hech narsa so‘ramayman|Tasodifiy tanlayman|Bittasiga ishonaman',
  'Soat 3 marta chalinishi 2 soniya olsa, 6 marta chalinishi necha soniya oladi?|5|4|6|3',
  'G‘isht og‘irligi 1 kg + yarim g‘isht og‘irligiga teng. G‘isht necha kg?|2|1,5|1|0,5',
  'Nilufar har kuni 2 barobar ko‘payib, 30-kunda ko‘lni to‘liq qoplaydi. Yarmini qaysi kuni qopladi?|29-kun|15-kun|28-kun|20-kun',
  'Qorong‘ida 3 ta qizil va 3 ta ko‘k paypoq bor. Bir xil rangli juft kafolati uchun kamida nechta olish kerak?|3|2|4|6',
  'Agar A bo‘lsa B. B yo‘q. Demak A...|A emas|A bor|Noma’lum|Ba’zan bor']);

/* ---------- Savol generatorlari ---------- */
const cyc = (it, len = 7) => { const h = it.length + R(len - it.length), a = Array.from({ length: len }, (_, i) => it[i % it.length]), c = a[h]; a[h] = '❓'; return M('Qonuniyatni davom ettir:\n' + a.join(' '), c, it.concat(FR.map(x => x[0])), 4); };
const geo = () => { const s = 1 + R(3), r = 2 + R(2), a = [0, 1, 2, 3, 4].map(i => s * r ** i), h = 2 + R(3), c = a[h]; a[h] = '?'; return NO(a.join(', ') + '\nTushib qolgan son (?) nechta?', c); };
const sqf = lv => () => {
  const t = R(lv ? 6 : 4), s = 1 + R(5), d = 2 + R(4); let a;
  if (t == 0) a = [0, 1, 2, 3, 4, 5].map(i => s * d ** i);
  else if (t == 1) a = [1, 2, 3, 4, 5, 6].map(i => i * i + s);
  else if (t == 2) { a = [s, s + d]; for (let i = 2; i < 6; i++) a.push(a[i - 1] + a[i - 2]); }
  else if (t == 3) a = [0, 1, 2, 3, 4, 5].map(i => s + d * i * (i + 1) / 2);
  else if (t == 4) a = [1, 2, 3, 4, 5, 6].map(i => i ** 3 + s);
  else a = [0, 1, 2, 3, 4, 5].map(i => i % 2 ? 100 - d * i : s + d * i);
  const h = 2 + R(3), r = a[h]; a[h] = '?';
  return NO(a.join(', ') + '\nTushib qolgan son (?) nechta?', r);
};
const chain = k => () => {
  const n = SH(NM).slice(0, k), p = R(k), st = SH(n.slice(0, -1).map((x, i) => R(2) ? `${x} ${n[i + 1]}dan oldin keldi.` : `${n[i + 1]} ${x}dan keyin keldi.`));
  return M(st.join(' ') + `\nKim ${['birinchi', 'ikkinchi', 'uchinchi', 'to‘rtinchi'][p]} keldi?`, n[p], n, k);
};
const FL = len => () => {
  const s = Array.from({ length: len }, () => R(10)).join(''), w = () => { const a = s.split(''), i = R(len); a[i] = (+a[i] + 1 + R(8)) % 10; return a.join(''); };
  return M('Raqamlarni eslab qoling:\n' + s, s, [w(), w(), w(), w(), w(), w()], 4);
};
const wrd = L => (i, st) => { const o = (st.w ||= SH(L)), w = o[i % o.length]; return M('Harflardan so‘z yasang:\n' + scr(w), w, L, 4); };
const GN = {
  col: () => { const [n, e] = P(COL); return M(`Qaysi biri ${n.toUpperCase()} rang?`, e, COL.map(x => x[1]), 3); },
  shp: () => { const [e, n] = P(SP); return M(`Qaysi biri ${n.toLowerCase()}?`, e, SP.map(x => x[0]), 4); },
  ani: () => { const [e, n] = P(AN); return M(`${e}\nBu qaysi hayvon?`, n, AN.map(x => x[1]), 3); },
  fru: () => { const [e, n] = P(FR); return M(`Qaysi biri ${n.toLowerCase()}?`, e, FR.map(x => x[0]), 4); },
  odd: () => { const f = P(FR)[0]; return { q: 'Qaysi rasm boshqalardan farq qiladi?', a: f, o: SH([...SH(AN).slice(0, 3).map(x => x[0]), f]) }; },
  siz: () => { const p = P([['🐘', '🐭'], ['🏠', '🔑'], ['🌳', '🌱'], ['🚌', '🚲'], ['🐋', '🐟']]), big = R(2); return { q: `Qaysi biri ${big ? 'KATTA' : 'KICHIK'}?`, a: big ? p[0] : p[1], o: SH(p) }; },
  cnt: () => { const n = 1 + R(10); return M('Nechta?\n' + '🍎'.repeat(n), n, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4); },
  shd: () => { const [e] = P(AN); return { q: 'Bu rasmning soyasini toping:\n' + e, a: e, o: SH([e, ...SH(AN).filter(x => x[0] !== e).slice(0, 2).map(x => x[0])]) }; },
  pz: () => cyc(SH(FR).slice(0, 2).map(x => x[0]), 6),
  ar: () => { const t = R(3), a = 2 + R(9), b = 2 + R(9); let q, r; if (t == 0) { q = `${a} + ${b}`; r = a + b; } else if (t == 1) { q = `${a + b} − ${b}`; r = a; } else { q = `${a} × ${b}`; r = a * b; } return NO(q + ' = ?', r); },
  seq: () => { const s = R(10), d = 2 + R(8), a = [0, 1, 2, 3, 4].map(i => s + i * d), h = 1 + R(3), r = a[h]; a[h] = '?'; return NO(a.join(', ') + '\nTushib qolgan son (?) nechta?', r); },
  ow: () => { const [c, d] = SH(CAT), x = P(d); return { q: 'Qaysi so‘z ortiqcha?', a: x, o: SH([...SH(c).slice(0, 3), x]) }; },
  df: () => { const a = SH(FR.concat(AN)).slice(0, 5).map(x => x[0]), p = R(5), b = [...a]; b[p] = P(['⚽', '⭐', '🌸', '🚗', '🎈']); return M(`1-qator: ${a.join(' ')}\n2-qator: ${b.join(' ')}\nQaysi o‘rindagi rasm farq qiladi?`, (p + 1) + '-o‘rin', [1, 2, 3, 4, 5].map(x => x + '-o‘rin'), 5); },
  pat: () => R(2) ? cyc(SH(FR).slice(0, 3).map(x => x[0]), 8) : geo(),
  hm: () => { const a = 5 + R(15), b = 3 + R(12), c = 2 + R(9); const [q, r] = P([[`${a} × ${b} − ${c}`, a * b - c], [`(${a} + ${b}) × ${c}`, (a + b) * c], [`${a * c} ÷ ${c} + ${b}²`, a + b * b], [`${c * 10}% × ${a * 10}`, c * a]]); return NO(q + ' = ?', r); },
  shl: () => cyc(P([['⬆️', '➡️', '⬇️', '⬅️'], ['🔴', '🟡', '🟢'], ['🌑', '🌓', '🌕', '🌗'], ['🔺', '🟦', '⭕']]), 8),
  code: () => { const a = 1 + R(8), b = R(9), c = R(9); return M(`Kod 3 xonali. 1-raqam ${a}. 1- va 2-raqamlar yig‘indisi ${a + b}. 2- va 3-raqamlar yig‘indisi ${b + c}. Kodni toping.`, `${a}${b}${c}`, [`${a}${c}${b}`, `${b}${a}${c}`, `${a}${b}${(c + 1) % 10}`, `${a}${(b + 1) % 10}${c}`, `${a}${(b + 9) % 10}${c}`], 4); },
  str: () => { const n1 = 2 + R(4), n2 = n1 + 2 + R(4), u1 = 1000 + R(5) * 500, u2 = u1 + (R(2) ? 500 : -500); return M(`A do‘kon: ${n1} ta mahsulot ${n1 * u1} so‘m. B do‘kon: ${n2} ta xuddi shunday mahsulot ${n2 * u2} so‘m. Qaysi do‘konda bittasi arzon?`, u1 < u2 ? 'A do‘kon' : 'B do‘kon', ['A do‘kon', 'B do‘kon', 'Farqi yo‘q'], 3); },
  mlg: () => { const x = 2 + R(9), a = 2 + R(6), b = 1 + R(15), t = R(3), q = t == 0 ? `${a}x + ${b} = ${a * x + b}` : t == 1 ? `${a}x − ${b} = ${a * x - b}` : `x² + ${b} = ${x * x + b}`; return NO(`x (musbat) nechaga teng?\n${q}`, x); },
  cip: () => { const w = P(CW), k = 1 + R(5); return M(`Har harf alifboda ${k} ta oldinga surilgan.\nShifr: ${cp(w, k)}\nAsl so‘z qaysi?`, w, CW, 4); },
  nim: () => { const n = P([1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15]); return M(`Stolda ${n} ta cho‘p. Navbat bilan 1–3 tadan olinadi, oxirgisini olgan yutadi. Siz birinchi yurasiz. G‘alaba uchun nechta olasiz?`, n % 4, [1, 2, 3], 3); },
  cub: () => { const n = 3 + R(4), [l, r] = P([['aynan 3 ta yog‘i bo‘yalgan', 8], ['aynan 2 ta yog‘i bo‘yalgan', 12 * (n - 2)], ['aynan 1 ta yog‘i bo‘yalgan', 6 * (n - 2) ** 2], ['hech yog‘i bo‘yalmagan', (n - 2) ** 3]]); return NO(`${n}×${n}×${n} kub tashqaridan bo‘yalib, ${n ** 3} ta kichik kubga kesildi. Nechta kichik kub ${l}?`, r); }
};
GN.det = chain(3); GN.dec = chain(4); GN.sq0 = sqf(0); GN.sq1 = sqf(1);
GN.rid = RID; GN.par = PAR; GN.w1 = wrd(WD1); GN.w2 = wrd(WD2); GN.fl5 = FL(5); GN.fl7 = FL(7);

/* ---------- O'yinlar: [ikonka, nom, qoida, generator|'mem'|'maze', sozlamalar] ---------- */
const MEM = { a: AN.map(x => x[0]), f: FR.map(x => x[0]), m: ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘', '⭐', '🌟'] };
const GM = [[
  ['🎨', 'Ranglarni top', 'Aytilgan rangni tanlang.', GN.col, { t: 30 }],
  ['🔷', 'Shakllarni top', 'Aytilgan shaklni toping.', GN.shp, { t: 30 }],
  ['🐶', 'Hayvonlarni tanish', 'Rasmga mos hayvon nomini tanlang.', GN.ani, { t: 30 }],
  ['🃏', 'Bir xil rasmlarni top', 'Kartalarni oching va bir xil juftlarni toping.', 'mem', { set: MEM.a, peek: 1500 }],
  ['🧩', 'Ortiqcha rasmni top', 'Boshqalardan farq qiladigan rasmni tanlang.', GN.odd, { t: 30 }],
  ['🍎', 'Mevalarni tanish', 'Aytilgan mevani toping.', GN.fru, { t: 30 }],
  ['🐘', 'Katta va kichik', 'So‘ralgan o‘lchamdagisini tanlang.', GN.siz, { t: 30 }],
  ['🔢', 'Sonlarni o‘rganish', 'Rasmlarni sanab, to‘g‘ri sonni tanlang.', GN.cnt, { t: 30 }],
  ['🌑', 'Soyani top', 'Rasmga mos soyani tanlang.', GN.shd, { t: 30, oc: 'sh' }],
  ['🖼️', 'Rasmli jumboq', 'Yetishmayotgan bo‘lakni toping.', GN.pz, { t: 30 }]
], [
  ['➕', 'Matematik misollar', 'Qo‘shish, ayirish, ko‘paytirish misollarini yeching.', GN.ar],
  ['🔢', 'Sonlar ketma-ketligi', 'Tushib qolgan sonni toping.', GN.seq],
  ['🤔', 'Mantiqiy topishmoqlar', 'Javobni aniqlang.', GN.rid],
  ['🧠', 'Xotira sinovi', 'Rasmlar joylashuvini eslab qolib, juftlarini toping.', 'mem', { set: MEM.f, peek: 2500 }],
  ['🔤', 'So‘z tuzish', 'Aralash harflardan so‘z yasang.', GN.w1],
  ['🚫', 'Ortiqcha so‘zni top', 'Mantiqan mos kelmaydigan so‘zni toping.', GN.ow],
  ['🔍', 'Farqlarni top', 'Ikki qatordagi farqni toping.', GN.df],
  ['⚡', 'Tezkor hisob', 'Vaqt tugamasdan misolni yeching.', GN.ar, { t: 7 }],
  ['🧭', 'Labirint', 'Sichqonni 🧀 ga yetkazing (tugmalar yoki klaviatura strelkalari).', 'maze'],
  ['🔁', 'Ketma-ketlikni davom ettir', 'Shakl va sonlar qonuniyatini toping.', GN.pat]
], [
  ['🧪', 'IQ test', 'Turli mantiqiy savollar.', mix(GN.sq0, GN.ow, GN.det, GN.rid), { t: 30 }],
  ['➗', 'Murakkab matematik misollar', 'Misollarni to‘g‘ri yeching.', GN.hm, { t: 30 }],
  ['📈', 'Raqamli ketma-ketlik', 'Qonuniyatni toping.', GN.sq0, { t: 30 }],
  ['🕵️', 'Mantiqiy detektiv', 'Dalillarga qarab kim ekanini aniqlang.', GN.det, { t: 30 }],
  ['📝', 'So‘z topish', 'Harflardan so‘zni tuzing.', GN.w2, { t: 30 }],
  ['🔷', 'Shakllar mantiqi', 'Geometrik qonuniyatni toping.', GN.shl, { t: 25 }],
  ['🏅', 'Xotira chempioni', 'Kartalar joyini eslab, juftlarni toping.', 'mem', { set: MEM.m, peek: 3000 }],
  ['🔐', 'Kodni top', 'Maxfiy raqamli kodni aniqlang.', GN.code, { t: 40 }],
  ['♟️', 'Strategik qaror', 'To‘g‘ri qaror qabul qiling.', GN.str, { t: 40 }],
  ['⏱️', 'Tezkor fikrlash', 'Vaqt chegarasida javob bering.', mix(GN.hm, GN.sq0, GN.ow, GN.det), { t: 10 }]
], [
  ['🎯', 'Professional IQ Challenge', 'Murakkab IQ savollari.', mix(GN.sq1, GN.dec, GN.cip, GN.hm, GN.mlg), { t: 40 }],
  ['📐', 'Murakkab matematik mantiq', 'Tenglamalarni yeching.', GN.mlg, { t: 40 }],
  ['⚖️', 'Deduktiv fikrlash', 'Dalillardan xulosa chiqaring.', GN.dec, { t: 45 }],
  ['🔏', 'Shifrlangan kod', 'Maxfiy kodni yeching.', GN.cip, { t: 45 }],
  ['♞', 'Strategik fikrlash', 'Eng yaxshi yurishni tanlang.', GN.nim, { t: 40 }],
  ['🌀', 'Murakkab sonlar ketma-ketligi', 'Murakkab qonuniyatni toping.', GN.sq1, { t: 40 }],
  ['🧊', 'Fazoviy tafakkur', '3D kubni tasavvur qilib hisoblang.', GN.cub, { t: 50 }],
  ['💾', 'Tezkor xotira', 'Raqamlar qisqa vaqt ko‘rinadi. Eslab qoling!', GN.fl7, { t: 20, fl: 2500 }],
  ['♾️', 'Mantiqiy paradokslar', 'Murakkab mantiqiy savollarni yeching.', GN.par, { t: 60 }],
  ['👑', 'Brain Master', 'Turli yo‘nalishdagi yakuniy sinov.', mix(GN.sq1, GN.dec, GN.cip, GN.mlg, GN.cub, GN.nim, GN.par), { t: 45 }]
]];
const AG = ['3–5 yosh', '6–9 yosh', '10–15 yosh', '16–20 yosh'], AI = ['🧸', '🎒', '🎮', '🎓'];

/* ---------- Ekranlar ---------- */
let G = null, tm = null, selAge;
function show(id) { clearInterval(tm); G = null; document.querySelectorAll('.scr').forEach(s => s.classList.toggle('hid', s.id !== id)); window.scrollTo(0, 0); }
const on = (s, f) => { $(s).onclick = f; };
const ready = () => S.user && S.age >= 0 && S.age <= 3;

function setup() {
  selAge = S.age; $('#uname').value = S.user || ''; $('#err').textContent = '';
  $('#ages').innerHTML = AG.map((a, i) => `<button class="age${i === selAge ? ' sel' : ''}" data-a="${i}"><span class="ico">${AI[i]}</span><b>${a}</b></button>`).join('');
  document.querySelectorAll('.age').forEach(b => b.onclick = () => { selAge = +b.dataset.a; document.querySelectorAll('.age').forEach(x => x.classList.toggle('sel', x === b)); });
  show('setup');
}
function catalog() {
  if (!ready()) return setup();
  document.body.dataset.age = S.age;
  $('#welcome').textContent = `Salom, ${S.user}! AQLNI CHARXLA saytiga xush kelibsan!`;
  $('#games').innerHTML = GM[S.age].map((g, i) => `<button class="gc" data-i="${i}"><span class="ico">${g[0]}</span><b>${i + 1}. ${esc(g[1])}</b></button>`).join('');
  document.querySelectorAll('.gc').forEach(b => b.onclick = () => intro(+b.dataset.i));
  show('catalog');
}
function intro(i) {
  const g = GM[S.age][i]; show('game');
  $('#game').innerHTML = `<div class="card center"><div class="ico">${g[0]}</div><h2>${esc(g[1])}</h2><p>👤 <b>${esc(S.user)}</b></p><p>${esc(g[2])}</p><p>10 ta savol/topshiriq • to‘g‘ri javob uchun 10 ball</p><button class="btn big" id="bBeg">▶ Boshlash</button><button class="btn ghost" id="bBack">⬅ O‘yinlar ro‘yxati</button></div>`;
  on('#bBeg', () => start(i)); on('#bBack', catalog);
}
const hud = () => `<div class="hud"><span>👤 ${esc(S.user)}</span><span id="hn">📋 0/10</span><span id="hs">⭐ 0</span><span id="tm">⏱</span></div>`;
const upd = () => { $('#hn').textContent = `📋 ${G.n}/10`; $('#hs').textContent = `⭐ ${G.sc}`; };

function start(i) {
  const g = GM[S.age][i]; show('game');
  G = { gi: i, g, n: 0, ok: 0, bad: 0, sc: 0, t0: Date.now(), st: {} };
  if (typeof g[3] === 'function') nextQ(); else if (g[3] === 'mem') mem(); else maze();
}
function nextQ() {
  if (G.n >= 10) return finish();
  const cur = G, o = G.g[4] || {}, q = G.g[3](G.n, G.st); G.q = q; G.lock = false;
  $('#game').innerHTML = `<div class="card center">${hud()}<div class="q" id="qq">${esc(q.q)}</div><div class="opts${o.oc ? ' ' + o.oc : ''}" id="op"></div><p class="fb" id="fb"></p></div>`;
  upd();
  q.o.forEach((v, i) => { const b = document.createElement('button'); b.textContent = v; b.dataset.i = i; if (/\p{Extended_Pictographic}/u.test(String(v)) && String(v).length < 5) b.className = 'big'; b.onclick = () => ans(i); $('#op').appendChild(b); });
  const run = () => { let t = o.t || 20; $('#tm').textContent = '⏱ ' + t; tm = setInterval(() => { t--; $('#tm').textContent = '⏱ ' + t; if (t <= 0) ans(null); }, 1000); };
  if (o.fl) { $('#op').classList.add('hid'); setTimeout(() => { if (G !== cur || G.q !== q) return; $('#qq').textContent = 'Qaysi raqamlar edi?'; $('#op').classList.remove('hid'); run(); }, o.fl); } else run();
}
function ans(i) {
  if (!G || G.lock) return; G.lock = true; clearInterval(tm);
  const cur = G, q = G.q, ok = i !== null && q.o[i] === q.a, bs = document.querySelectorAll('#op button');
  if (ok) { G.ok++; G.sc += 10; beep(660); } else { G.bad++; beep(200, .3); }
  bs.forEach((b, k) => { b.disabled = true; if (q.o[k] === q.a) b.classList.add('ok'); else if (k === i) b.classList.add('no'); });
  $('#fb').textContent = ok ? '✅ To‘g‘ri! +10 ball' : `❌ ${i === null ? 'Vaqt tugadi. ' : ''}To‘g‘ri javob: ${q.a}`;
  G.n++; upd();
  setTimeout(() => { if (G === cur) nextQ(); }, ok ? 900 : 2000);
}
function mem() {
  const cur = G, o = G.g[4], cards = SH([...o.set, ...o.set]); let first = null, lock = true, found = 0;
  $('#game').innerHTML = `<div class="card center">${hud()}<p>Kartalarni eslab qoling, so‘ng bir xil juftlarni toping!</p><div class="mem">${cards.map((c, i) => `<button class="mc open" data-i="${i}">${c}</button>`).join('')}</div></div>`;
  upd(); const B = [...document.querySelectorAll('.mc')];
  tm = setInterval(() => { $('#tm').textContent = '⏱ ' + Math.round((Date.now() - G.t0) / 1000); }, 1000);
  setTimeout(() => { if (G !== cur) return; B.forEach(b => b.classList.remove('open')); lock = false; }, o.peek || 1500);
  B.forEach((b, i) => b.onclick = () => {
    if (lock || b.classList.contains('open')) return; b.classList.add('open');
    if (first === null) { first = i; return; }
    const a = first; first = null;
    if (cards[a] === cards[i]) { G.ok++; G.sc += 10; G.n++; found++; B[a].classList.add('done'); b.classList.add('done'); beep(700); upd(); if (found === 10) setTimeout(() => { if (G === cur) finish(); }, 700); }
    else { G.bad++; lock = true; beep(200); setTimeout(() => { B[a].classList.remove('open'); b.classList.remove('open'); lock = false; }, 700); }
  });
}
/* Labirint */
function mkMaze(n) {
  const c = Array.from({ length: n * n }, () => ({ w: [1, 1, 1, 1], v: 0 })), st = [0], D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; c[0].v = 1;
  while (st.length) {
    const i = st[st.length - 1], x = i % n, y = (i / n) | 0, nb = [];
    D.forEach(([dx, dy], d) => { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < n && Y < n && !c[Y * n + X].v) nb.push([d, Y * n + X]); });
    if (!nb.length) { st.pop(); continue; }
    const [d, j] = P(nb); c[i].w[d] = 0; c[j].w[(d + 2) % 4] = 0; c[j].v = 1; st.push(j);
  }
  return c;
}
function maze() {
  G.lv = 0;
  G.nextLvl = () => {
    const g = G; if (g.lv >= 10) return finish();
    const n = 4 + (g.lv >> 1); g.mz = { c: mkMaze(n), n, x: 0, y: 0, done: false }; let t = 30 + n * 5;
    $('#game').innerHTML = `<div class="card center">${hud()}<p>Sichqonni 🧀 ga yetkazing (${g.lv + 1}/10)</p><div class="maze" id="mz" style="grid-template-columns:repeat(${n},1fr)"></div><div class="pad"><button data-d="0">⬆️</button><div><button data-d="3">⬅️</button><button data-d="2">⬇️</button><button data-d="1">➡️</button></div></div></div>`;
    upd(); drawMaze(); document.querySelectorAll('.pad button').forEach(b => b.onclick = () => mv(+b.dataset.d));
    clearInterval(tm); $('#tm').textContent = '⏱ ' + t;
    tm = setInterval(() => { t--; $('#tm').textContent = '⏱ ' + t; if (t <= 0) { g.bad++; g.n++; g.lv++; g.nextLvl(); } }, 1000);
  };
  G.nextLvl();
}
function drawMaze() { const { c, n, x, y } = G.mz; $('#mz').innerHTML = c.map((k, i) => `<i style="border-width:${k.w.map(w => w * 2).join('px ')}px">${i === y * n + x ? '🐭' : i === n * n - 1 ? '🧀' : ''}</i>`).join(''); }
function mv(d) {
  const g = G; if (!g || !g.mz || g.mz.done) return; const m = g.mz;
  if (m.c[m.y * m.n + m.x].w[d]) return;
  m.x += [0, 1, 0, -1][d]; m.y += [-1, 0, 1, 0][d]; drawMaze();
  if (m.x === m.n - 1 && m.y === m.n - 1) { m.done = true; clearInterval(tm); g.ok++; g.sc += 10; g.n++; g.lv++; beep(800); upd(); setTimeout(() => { if (G === g) g.nextLvl(); }, 600); }
}
document.onkeydown = e => { const d = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (d !== undefined && G && G.mz) { e.preventDefault(); mv(d); } };

function finish() {
  clearInterval(tm);
  const tot = G.ok + G.bad, pct = tot ? Math.round(G.ok / tot * 100) : 0, time = Math.round((Date.now() - G.t0) / 1000), gi = G.gi, name = G.g[1], ok = G.ok, bad = G.bad, sc = G.sc;
  S.results.push({ u: S.user, age: S.age, name, sc, ok, bad, pct, time, d: new Date().toLocaleDateString('uz') });
  S.results = S.results.slice(-300); save(); G = null; beep(880, .4);
  const msg = pct >= 90 ? 'Ajoyib natija!' : pct >= 60 ? 'Yaxshi natija, davom et!' : 'Yana urinib ko‘r, albatta yaxshilanadi!';
  $('#game').innerHTML = `<div class="card center"><div class="ico">${pct >= 60 ? '🏆' : '💪'}</div><h2>${pct >= 90 ? 'Barakalla' : 'Rahmat'}, ${esc(S.user)}!</h2><p>Sen ${tot} ta topshiriqdan ${ok} tasiga to‘g‘ri javob berding. ${msg}</p><div class="stats"><div>👤<br><b>${esc(S.user)}</b></div><div>⭐ Ball<br><b>${sc}</b></div><div>✅ To‘g‘ri<br><b>${ok}</b></div><div>❌ Noto‘g‘ri<br><b>${bad}</b></div><div>⏱ Vaqt<br><b>${time} s</b></div><div>📊 Natija<br><b>${pct}%</b></div></div><button class="btn" id="bAgain">↻ Qayta o‘ynash</button><button class="btn ghost" id="bList">📚 O‘yinlar ro‘yxati</button></div>`;
  on('#bAgain', () => start(gi)); on('#bList', catalog);
}
function stats() {
  const mine = S.results.filter(r => r.u === S.user).slice(-10).reverse(), top = [...S.results].sort((a, b) => b.sc - a.sc || a.time - b.time).slice(0, 10);
  const tb = (a, h) => `<div class="tw"><table><tr>${h}</tr>${a.map(r => `<tr><td>${esc(r.u)}</td><td>${esc(r.name)}</td><td>${r.sc}</td><td>${r.pct}%</td><td>${r.time} s</td></tr>`).join('') || '<tr><td colspan="5">Hali natija yo‘q</td></tr>'}</table></div>`;
  const h = '<th>Username</th><th>O‘yin</th><th>Ball</th><th>%</th><th>Vaqt</th>';
  show('stats');
  $('#stats').innerHTML = `<div class="card"><h2>👤 Mening natijalarim</h2>${tb(mine, h)}<h2>🏆 Eng yuqori natijalar</h2>${tb(top, h)}<button class="btn ghost" id="bClr">🗑 Natijalarni tozalash</button></div>`;
  on('#bClr', () => { if (confirm('Barcha natijalar o‘chirilsinmi?')) { S.results = []; save(); stats(); } });
}

/* ---------- Boshqaruv tugmalari ---------- */
function applyPrefs() {
  document.documentElement.dataset.theme = S.theme || 'light';
  $('#bThm').textContent = S.theme === 'dark' ? '☀️' : '🌙';
  $('#bSnd').textContent = S.snd === false ? '🔇' : '🔊';
  if (ready()) document.body.dataset.age = S.age;
}
on('#bHome', e => { e.preventDefault(); show('home'); });
on('#bStart', setup);
on('#bCat', catalog);
on('#bRes', stats);
on('#bThm', () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyPrefs(); });
on('#bSnd', () => { S.snd = S.snd === false; save(); applyPrefs(); beep(600); });
on('#bGo', () => {
  const name = $('#uname').value.trim();
  if (![0, 1, 2, 3].includes(selAge)) { $('#err').textContent = 'Xatolik: iltimos, yosh toifasini tanlang!'; return; }
  if (!name) { $('#err').textContent = 'Xatolik: username kiritilmasdan o‘yinni boshlab bo‘lmaydi!'; return; }
  S.user = name; S.age = selAge; save(); applyPrefs(); catalog();
});
applyPrefs(); show('home');
