// Session 09 · file 04 · العميل المتردد
const { shell, docHead, box, boxHead, sw, witness, closing, profile, emb, ok, no } = require('../lib');
const C = { dir: 'case-04', cs: 'CASE 04 · NO. 09', T: 9, tab: 'ملف القضية 04',
  chips: ['#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9', '#FDA4AF', '#FB7185', '#14213D', '#F43F5E'] };
const S = [];
S.push(shell({ ...C, n: 1, tab: null, inner: `
 <div style="position:absolute;left:0;right:0;top:560px;height:620px;background:radial-gradient(560px 300px at 50% 50%,rgba(56,189,248,.35),transparent 75%)"></div>
 <div style="position:absolute;top:140px;width:100%;text-align:center">${emb(140)}</div>
 <div style="position:absolute;top:300px;width:100%;text-align:center;font:600 24px 'IBM Plex Mono';color:#E6C77E;letter-spacing:8px;direction:ltr">CASE 04</div>
 <div style="position:absolute;top:335px;width:100%;text-align:center;font:600 30px 'IBM Plex Sans Arabic';color:#F4EEE2">المدّعي: البيّاع · المدّعى عليه</div>
 <div style="position:absolute;top:440px;width:100%;text-align:center;font:700 140px/1.2 'Aref Ruqaa';color:#E6C77E;text-shadow:0 10px 40px rgba(0,0,0,.4)">العميل المتردد</div>
 <div style="position:absolute;top:680px;left:0;right:0;display:flex;justify-content:center;gap:34px;align-items:center">
  <div style="text-align:center"><div style="width:330px;height:240px;background:#38BDF8;border:10px solid #FBF8F2;box-shadow:0 20px 40px rgba(0,0,0,.45);transform:rotate(-3deg);display:grid;place-items:center;font:700 38px/1.4 'IBM Plex Sans Arabic';color:#0B2540">40 لون<br>انعرضت عليه</div><div style="margin-top:18px;font:700 26px 'IBM Plex Sans Arabic';color:#F4EEE2">3 زيارات</div></div>
  <div style="font:700 100px 'IBM Plex Sans Arabic';color:#E6C77E;margin-top:-50px">≠</div>
  <div style="text-align:center"><div style="width:330px;height:240px;background:#FB7185;border:10px solid #FBF8F2;box-shadow:0 20px 40px rgba(0,0,0,.45);transform:rotate(3deg);display:grid;place-items:center;font:700 38px/1.4 'IBM Plex Sans Arabic';color:#14213D">ولا قرار<br>واحد</div><div style="margin-top:18px;font:700 26px 'IBM Plex Sans Arabic';color:#F4EEE2">«خلني أفكر»</div></div></div>
 <div style="position:absolute;top:1060px;width:100%;text-align:center;font:500 32px 'IBM Plex Sans Arabic';color:#F4EEE2">موضوع الدعوى: زار المعرض 3 مرات… وما اشترى</div>
 <div style="position:absolute;top:1115px;width:100%;text-align:center;font:600 24px 'IBM Plex Sans Arabic';color:#C9A04A">القضية التاسعة · لا نحكم على الألوان قبل سماع الشهود</div>` }));
S.push(shell({ ...C, n: 2, inner: `<div class="doc">
 ${docHead('صحيفة الدعوى', 'FILED · CASE 04')}
 <div class="p nm" style="top:110px;font-size:96px">وقائع القضية</div>
 <div class="p dash" style="top:260px"></div>
 <div class="p q" style="top:285px;font-size:34px">عميل يبي يدهن صالة بيته. زار المعرض 3 مرات في أسبوعين. كل مرة يطلع بكروت ألوان أكثر ويرسل صورها لأهله على الواتساب. وفي الزيارة الثالثة قال: خلني أفكر… وما رجع.</div>
 <div class="p" style="top:560px;display:flex;justify-content:center;align-items:flex-end;gap:36px">
  ${sw('#BAE6FD', 'الزيارة الأولى', '8 ألوان')}${sw('#38BDF8', 'الزيارة الثانية', '20 لون')}${sw('#FB7185', 'الزيارة الثالثة', '40 لون… وخلني أفكر')}</div>
 <div class="p" style="top:785px;text-align:center;font:600 26px 'IBM Plex Sans Arabic'">قائمة الشهود</div>
 <div class="p" style="top:825px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap">${['العميل', 'مروحة الألوان', 'الواتساب', 'كرت العينة', 'البيّاع'].map(w => `<span style="border:1.5px solid #14213D;border-radius:30px;padding:6px 18px;font:600 22px 'IBM Plex Sans Arabic'">${w}</span>`).join('')}</div>
 <div class="note"><b>فمن المسؤول؟</b> العميل اللي ما قرر؟ أم الطريقة اللي انعرضت بها الألوان؟… اسحب واسمع الشهود.</div></div>` }));
S.push(witness(C, 3, { num: 1, main: 1, k: 'user', name: 'العميل', role: 'زار المعرض 3 مرات',
  vis: box(`${boxHead('في المعرض', 'VISITS')}${ok} جيت وأنا ناوي أشتري<br>${no} كل مرة يعطوني ألوان أكثر<br>${no} ما أحد ساعدني أختار`, 600),
  q: 'كنت أبي أحد يقول لي: هذا اللون يناسب بيتك.',
  note: 'العميل المتردد غالباً <b>محتار</b>… مو بخيل ولا يضيّع وقت.' }));
S.push(witness(C, 4, { num: 2, k: 'fan', name: 'مروحة الألوان', role: 'انفتحت كلها قدامه',
  vis: box(`${boxHead('على الكاونتر', 'COLOR FAN')}${no} آلاف الألوان قدام العميل<br>${no} ما تصفّت على 3 خيارات<br>${no} كل لون يشبه اللي جنبه`, 580),
  q: 'كل ما زادت الألوان… زادت الحيرة.',
  note: 'كثرة الخيارات <b>توقف القرار</b>… ما تسرّعه.' }));
S.push(witness(C, 5, { num: 3, k: 'phone', name: 'الواتساب', role: 'قروب العائلة',
  vis: box(`${boxHead('صور الألوان', 'GROUP CHAT')}${ok} 23 صورة لون انرسلت<br>${no} كل واحد اختار لون غير<br>${no} والصورة مو نفس اللون الحقيقي`, 580),
  q: 'القرار ما كان عنده لحاله… وما أحد سأله مين يقرر.',
  note: 'اعرف <b>مين صاحب القرار</b> من أول زيارة.' }));
S.push(witness(C, 6, { num: 4, k: 'card', name: 'كرت العينة', role: 'صغير على جدار كبير',
  vis: box(`${boxHead('في يد العميل', 'SAMPLE')}${no} مربع لون كم سنتي بس<br>${no} إضاءة المعرض غير إضاءة البيت<br>${no} ما في تجربة على الجدار نفسه`, 580),
  q: 'أنا صغير… وهو يبي يتخيّل صالة كاملة.',
  note: 'تجربة اللون على الجدار <b>تختصر زيارتين.</b>' }));
S.push(witness(C, 7, { num: 5, k: 'chat', name: 'البيّاع', role: 'صبور ومحترم',
  vis: box(`${boxHead('خدمة العميل', 'SERVICE')}${ok} عرض كل اللي عنده<br>${ok} ما ضغط على العميل<br>${no} ما سأل عن المكان والإضاءة<br>${no} ما رشّح 3 ألوان ويرتاح`, 580),
  qt: 760, q: 'سألته وش تبي؟ قال ما أدري… فعطيته كل شي.',
  note: 'سؤالين صح <b>أقوى من 40 لون.</b>' }));
S.push(closing(C, 8, 'العميل المتردد… مسؤول أم غير مسؤول؟', 'وانت… كم لون تعرض على العميل قبل ما يقرر؟'));
S.push(profile(C, 9, 'CASE 04 · VERDICT', 'حكم العميل المتردد'));
module.exports = { dir: C.dir, slides: S };
