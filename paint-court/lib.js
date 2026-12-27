// Paint Court (محكمة الدهانات) carousel template, 1080x1350 slides.
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0b1222}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;direction:rtl;font-family:'IBM Plex Sans Arabic';color:#14213D;
 background:#14213D repeating-linear-gradient(135deg,rgba(255,255,255,.018) 0 2px,transparent 2px 14px);
 background-image:radial-gradient(900px 700px at 50% 35%,#1d2d52,transparent 70%),repeating-linear-gradient(135deg,rgba(255,255,255,.02) 0 2px,transparent 2px 14px)}
.frame{position:absolute;inset:22px;border:1.5px solid rgba(201,160,74,.45);pointer-events:none}
.hdr-l{position:absolute;top:66px;left:60px;direction:ltr;font:600 21px 'IBM Plex Mono';color:#E6C77E;letter-spacing:2px}
.hdr-r{position:absolute;top:50px;right:60px;display:flex;align-items:center;gap:16px}
.hdr-r .t1{font:700 27px 'IBM Plex Sans Arabic';color:#E6C77E;text-align:right}
.hdr-r .t2{font:500 15px 'IBM Plex Mono';color:#C9A04A;letter-spacing:4px;direction:ltr;text-align:right;margin-top:2px}
.ftr-r{position:absolute;bottom:58px;right:60px;font:500 21px 'IBM Plex Sans Arabic';color:#F4EEE2}
.ftr-l{position:absolute;bottom:52px;left:56px;display:flex;gap:6px;align-items:center;direction:ltr}
.ftr-l i{display:block;width:22px;height:30px;opacity:.8}
.ftr-l i.on{width:30px;height:44px;border:3px solid #FBF8F2;border-radius:4px;opacity:1;box-shadow:0 0 0 2px rgba(0,0,0,.3)}
.ftr-l i.k{width:14px;height:22px;background:#C9A04A;margin-right:12px}
.doc{position:absolute;left:60px;right:60px;top:140px;bottom:150px;background:#FBF8F2;
 background-image:repeating-linear-gradient(180deg,transparent 0 51px,rgba(20,33,61,.045) 51px 52px);box-shadow:0 30px 60px rgba(0,0,0,.4)}
.tab{position:absolute;top:118px;right:110px;background:#C9A04A;color:#14213D;font:700 21px 'IBM Plex Sans Arabic';padding:5px 22px 9px;z-index:2}
.p{position:absolute;left:56px;right:56px}
.lbl{position:absolute;top:58px;left:56px;direction:ltr;font:500 17px 'IBM Plex Mono';color:#6E6A60;letter-spacing:2px}
.stamp{display:inline-block;border:3px solid #B3261E;color:#B3261E;font:700 21px 'IBM Plex Sans Arabic';padding:4px 16px;border-radius:5px;transform:rotate(-3deg);background:rgba(251,248,242,.6)}
.dstamp{position:absolute;top:44px;right:56px}
.nm{font:700 100px/1.25 'Aref Ruqaa';color:#14213D}
.dash{border-top:2px dashed rgba(20,33,61,.25)}
.q{font:500 36px/1.65 'IBM Plex Sans Arabic';color:#14213D;border-right:6px solid #C9A04A;padding-right:26px}
.note{position:absolute;left:56px;right:56px;bottom:50px;background:#14213D;color:#F4EEE2;font:500 25px/1.6 'IBM Plex Sans Arabic';padding:22px 30px;border-radius:4px}
.note b{color:#E6C77E;font-weight:700}
.box{background:#fff;border:1.5px solid rgba(20,33,61,.14);border-radius:6px;padding:16px 26px 20px;font:500 26px/2 'IBM Plex Sans Arabic';color:#14213D;box-shadow:0 6px 16px rgba(20,33,61,.06)}
.bh{display:flex;justify-content:space-between;font:600 19px 'IBM Plex Sans Arabic';color:#C9A04A;border-bottom:1px solid rgba(20,33,61,.12);padding-bottom:6px;margin-bottom:6px}
.bh span:last-child{font:500 16px 'IBM Plex Mono';color:#6E6A60;letter-spacing:2px}
.ok{color:#2E7D4F;font-weight:700;margin-left:10px}.no{color:#B3261E;font-weight:700;margin-left:10px}
`;
const pad = n => String(n).padStart(2, '0');
const ok = '<span class="ok">✔</span>', no = '<span class="no">✘</span>';
const IC = {
  user: '<circle cx="50" cy="34" r="16"/><path d="M18 88c4-20 18-30 32-30s28 10 32 30"/>',
  fan: '<path d="M50 88 22 22a40 40 0 0 1 56 0Z"/><path d="M50 88 36 16M50 88V12M50 88l14-72"/><circle cx="50" cy="82" r="5"/>',
  phone: '<rect x="30" y="8" width="40" height="84" rx="8"/><path d="M44 18h12M46 80h8"/>',
  card: '<rect x="18" y="12" width="64" height="76" rx="5"/><rect x="28" y="22" width="44" height="34" rx="2"/><path d="M28 68h30M28 78h20"/>',
  chat: '<path d="M14 20h72v46H44L26 82V66H14Z"/><path d="M30 38h40M30 50h26"/>',
  check: '<path d="M18 52l20 20 44-46"/>',
  roller: '<rect x="22" y="14" width="52" height="24" rx="6" transform="rotate(-30 48 26)"/><path d="M70 30l10 8-26 22v26"/><path d="M48 86h12"/>',
};
const ico = (k, c = '#E6C77E', s = 44) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const emb = (s = 140) => `<svg width="${s}" height="${s}" viewBox="0 0 200 200" fill="none" stroke="#E6C77E" stroke-linecap="round" stroke-linejoin="round">
 <circle cx="100" cy="100" r="94" stroke-width="5"/><circle cx="100" cy="100" r="82" stroke-width="2" opacity=".6"/>
 <path d="M100 48v86" stroke-width="7"/><rect x="88" y="134" width="24" height="18" rx="3" stroke-width="5"/><path d="M92 152q8 18 16 0" stroke-width="5"/>
 <path d="M52 66h96" stroke-width="5"/><circle cx="100" cy="44" r="6" stroke-width="5"/>
 <path d="M60 66 44 104h32ZM140 66l-16 38h32Z" stroke-width="4"/><path d="M42 104q18 16 36 0M122 104q18 16 36 0" stroke-width="5"/></svg>`;

function shell({ cs, n, T, chips, tab, inner, footer = 'اسحب لمتابعة الجلسة ←' }) {
  const ch = chips.map((c, i) => `<i class="${i + 1 === n ? 'on' : ''}" style="background:${c}"></i>`).join('');
  return `<section class="slide">
 <div class="frame"></div>
 <div class="hdr-l">${cs} · ${pad(n)}/${pad(T)}</div>
 <div class="hdr-r">${emb(54)}<div><div class="t1">محكمة الدهانات</div><div class="t2">PAINT COURT · S01</div></div></div>
 ${tab ? `<div class="tab">${tab}</div>` : ''}
 ${inner}
 <div class="ftr-l"><i class="k"></i>${ch}</div>
 <div class="ftr-r">${footer}</div></section>`;
}
const docHead = (stamp, lbl) => `<div class="lbl">${lbl}</div><div class="dstamp"><span class="stamp">${stamp}</span></div>`;
const box = (html, w = 560) => `<div class="box" style="width:${w}px">${html}</div>`;
const boxHead = (a, b) => `<div class="bh"><span>${a}</span><span>${b}</span></div>`;
const sw = (c, a, b, w = 200, h = 140) => `<div style="text-align:center"><div style="width:${w}px;height:${h}px;background:${c};border:8px solid #fff;box-shadow:0 8px 20px rgba(20,33,61,.18)"></div><div style="font:700 22px 'IBM Plex Sans Arabic';margin-top:12px">${a}</div><div style="font:500 16px 'IBM Plex Sans Arabic';color:#6E6A60">${b}</div></div>`;

function witness(C, n, w) {
  return shell({ cs: C.cs, n, T: C.T, chips: C.chips, tab: C.tab, inner: `<div class="doc">
 <div class="lbl">EXHIBIT ${pad(n)}</div>
 <div class="dstamp"><span class="stamp">إفادة الشاهد رقم ${w.num}${w.main ? ' · شاهد رئيسي' : ''}</span></div>
 <div class="p" style="top:105px;display:flex;align-items:center;gap:28px">
  <div style="width:104px;height:104px;border-radius:50%;background:#14213D;border:4px solid #C9A04A;display:grid;place-items:center;flex:none">${ico(w.k, '#E6C77E', 54)}</div>
  <div><div class="nm">${w.name}</div><div style="font:500 26px 'IBM Plex Sans Arabic';color:#6E6A60;margin-top:18px">${w.role}</div></div></div>
 <div class="p dash" style="top:330px"></div>
 <div class="p" style="top:370px;display:flex;justify-content:center">${w.vis}</div>
 <div class="p" style="top:${w.qt || 700}px"><div class="q">${w.q}</div></div>
 <div class="note">${w.note}</div></div>` });
}

function closing(C, n, title, question) {
  return shell({ cs: C.cs, n, T: C.T, chips: C.chips, inner: `
 <div style="position:absolute;top:150px;width:100%;text-align:center"><span class="stamp" style="border-color:#E6C77E;color:#E6C77E;font-size:28px;background:none">رُفعت الجلسة</span></div>
 <div style="position:absolute;top:250px;width:100%;text-align:center">${ico('roller', '#E6C77E', 150)}</div>
 <div style="position:absolute;top:420px;left:470px;width:140px;border-top:3px solid #C9A04A"></div>
 <div style="position:absolute;top:450px;width:100%;text-align:center;font:700 150px/1.2 'Aref Ruqaa';color:#E6C77E">الكلمة لكم</div>
 <div style="position:absolute;top:680px;width:100%;text-align:center;font:700 44px 'IBM Plex Sans Arabic';color:#F4EEE2">${title}</div>
 <div style="position:absolute;top:760px;left:80px;right:80px;text-align:center;font:500 30px/1.5 'IBM Plex Sans Arabic';color:#D9D2C3">${question}</div>
 <div style="position:absolute;top:880px;left:0;right:0;display:flex;justify-content:center;gap:30px">
  <div style="width:370px;height:128px;background:#B3261E;display:grid;place-items:center;font:700 50px 'IBM Plex Sans Arabic';color:#FBF8F2">مسؤول</div>
  <div style="width:370px;height:128px;background:#F4EEE2;display:grid;place-items:center;font:700 50px 'IBM Plex Sans Arabic';color:#14213D">غير مسؤول</div></div>
 <div style="position:absolute;top:1080px;width:100%;text-align:center;font:600 30px 'IBM Plex Sans Arabic';color:#F4EEE2">اكتب حكمك في التعليقات 💬</div>
 <div style="position:absolute;top:1130px;width:100%;text-align:center;font:500 24px 'IBM Plex Sans Arabic';color:#C9A04A">النطق بالحكم في الجلسة القادمة</div>` });
}

function profile(C, n, nextCode, nextName) {
  return shell({ cs: C.cs, n, T: C.T, chips: C.chips, tab: C.tab, footer: 'تابعني لحضور الجلسة القادمة', inner: `<div class="doc">
 <div class="lbl">PRESIDING · S01</div>
 <div class="dstamp"><span class="stamp" style="border-color:#14213D;color:#14213D">رئيس الجلسة</span></div>
 <div style="position:absolute;top:125px;left:575px;width:330px;height:410px;background:#fff;padding:10px 10px 12px;box-shadow:0 14px 30px rgba(20,33,61,.3);transform:rotate(2deg)">
  <img src="assets/photo.png" style="width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block"></div>
 <svg style="position:absolute;top:110px;left:617px;transform:rotate(2deg)" width="30" height="70" viewBox="0 0 30 70" fill="none" stroke="#9aa0a6" stroke-width="4"><path d="M8 60V14a7 7 0 0 1 14 0v40a4 4 0 0 1-8 0V20"/></svg>
 <div style="position:absolute;top:140px;right:430px;text-align:right">
  <div class="nm" style="font-size:96px">سيد نفادي</div>
  <div style="font:600 24px 'IBM Plex Mono';color:#C9A04A;letter-spacing:6px;direction:ltr;text-align:right;margin-top:8px">SAYED NAFADY</div>
  <div style="font:700 31px 'IBM Plex Sans Arabic';margin-top:28px">مسؤول مبيعات الدهانات والتجزئة</div>
  <div style="display:flex;align-items:center;gap:22px;margin-top:22px;justify-content:flex-start">
   <div style="border-right:4px solid #C9A04A;height:84px"></div>
   <div style="font:700 82px/1 'IBM Plex Sans Arabic';direction:ltr">+24</div>
   <div style="font:500 24px/1.4 'IBM Plex Sans Arabic'">سنة في<br>التجزئة والمبيعات</div></div>
  <div style="font:500 23px 'IBM Plex Sans Arabic';color:#6E6A60;margin-top:22px">📍 خبرة في سوق التجزئة السعودي</div></div>
 <div class="p dash" style="top:600px"></div>
 <div class="p" style="top:640px;height:140px;background:#fff;border:1.5px solid rgba(20,33,61,.12);border-radius:4px;display:flex;align-items:center;justify-content:space-between;padding:0 34px">
  <div><div style="font:600 18px 'IBM Plex Mono';color:#6E6A60;letter-spacing:2px;direction:ltr;text-align:right">NEXT · ${nextCode}</div><div style="font:500 24px 'IBM Plex Sans Arabic';color:#6E6A60;margin-top:4px">الجلسة القادمة · المدّعى عليه</div></div>
  <div class="nm" style="font-size:70px">${nextName}</div></div>
 <div class="note" style="text-align:center">🔔 <b>تابعني…</b> واحضر جلسات محكمة الدهانات القادمة</div></div>` });
}

function page(slides) {
  return `<!DOCTYPE html><html lang="ar"><head><meta charset="utf-8"><link rel="stylesheet" href="assets/fonts.css"><style>${CSS}</style></head><body>${slides.join('\n')}</body></html>`;
}
module.exports = { CSS, pad, ok, no, IC, ico, emb, shell, docHead, box, boxHead, sw, witness, closing, profile, page };
