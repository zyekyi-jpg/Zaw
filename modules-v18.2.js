// ===== js/modules-v18.2.js: EPDS Screener, Cry Decoder & Parenting Myths vs Facts =====

const EPDS_QUESTIONS = [
  "၁။ ရယ်စရာကောင်းသော အရာများကို မြင်ရသည့်အခါ အရင်လို ရယ်မောနိုင်ပါသလား?",
  "၂။ ရှေ့လျှောက် ဖြစ်လာမည့် ကိစ္စများကို ပျော်ရွှင်စွာ မျှော်လင့်စောင့်စားနိုင်ပါသလား?",
  "၃။ အဆင်မပြေမှုများ ဖြစ်လာသည့်အခါ မိမိကိုယ်ကို မလိုအပ်ဘဲ အပြစ်တင်မိပါသလား?",
  "၄။ အကြောင်းရင်း မယ်မယ်ရရ မရှိဘဲ စိုးရိမ်ပူပန်စိတ် များနေပါသလား?",
  "၅။ အကြောင်းရင်း မရှိဘဲ ကြောက်ရွံ့ထိတ်လန့်မှု ခံစားရပါသလား?",
  "၆။ အလုပ်တာဝန်များ ပိနေသလို ခံစားရပြီး မနိုင်မနင်း ဖြစ်နေပါသလား?",
  "၇။ စိတ်မချမ်းသာလွန်း၍ အိပ်မပျော်နိုင်အောင် ဖြစ်ရပါသလား?",
  "၈။ ဝမ်းနည်းအားငယ်စိတ် ဖြစ်ပေါ်နေပါသလား?",
  "၉။ စိတ်မချမ်းသာလွန်း၍ ငိုကြွေးမိပါသလား?",
  "၁၀။ မိမိကိုယ်ကို ထိခိုက်နာကျင်အောင် လုပ်လိုစိတ် ပေါ်ပေါက်ဖူးပါသလား?"
];

function renderEPDSQuestions() {
  const box = document.getElementById('epdsQuestionsBox');
  if (!box) return;
  box.innerHTML = EPDS_QUESTIONS.map((q, idx) => `
    <div style="background:var(--bg); padding:8px; border-radius:8px; border:1px solid var(--border);">
      <div style="font-weight:600; margin-bottom:4px;">${q}</div>
      <select data-epds-idx="${idx}" class="form-control epds-select" style="padding:5px 8px; font-size:0.78rem;">
        <option value="0">0 - လုံးဝမဖြစ်ပါ / အရင်အတိုင်းပါပဲ</option>
        <option value="1">1 - တစ်ခါတစ်ရံ အနည်းငယ်သာ</option>
        <option value="2">2 - မကြာခဏ ဖြစ်တတ်ပါသည်</option>
        <option value="3">3 - အချိန်တိုင်းလိုလို အလွန်အမင်း ဖြစ်နေသည်</option>
      </select>
    </div>
  `).join('');
}

function evaluateEPDSScore() {
  const box = document.getElementById('epdsQuestionsBox');
  const selects = box ? Array.from(box.querySelectorAll('.epds-select')) : [];
  let total = 0;
  let q10 = 0;
  selects.forEach((sel, idx) => {
    const val = parseInt(sel.value || '0', 10);
    total += val;
    if (idx === 9) q10 = val;
  });
  const resBox = document.getElementById('epdsResultBox');
  if (!resBox) return;

  if (q10 > 0 || total >= 13) {
    resBox.innerHTML = `<div class="alert-red">🚨 <strong>ရမှတ်: ${total} / 30 မှတ်</strong> — မီးတွင်းစိတ်ကျဝေဒနာ (Postpartum Depression) လက္ခဏာ မြင့်မားနေပါသည်။ တစ်ယောက်တည်း ကြိတ်မခံစားဘဲ ခင်ပွန်း/မိသားစုနှင့် တိုင်ပင်ကာ OG သို့မဟုတ် စိတ်ကျန်းမာရေး ဆရာဝန်နှင့် ပြသဆွေးနွေးပါ။</div>`;
  } else if (total >= 10) {
    resBox.innerHTML = `<div class="alert-yellow">⚠️ <strong>ရမှတ်: ${total} / 30 မှတ်</strong> — စိတ်ပင်ပန်းနွမ်းနယ်မှု (Baby Blues) အနည်းငယ် ရှိနေပါသည်။ အိပ်ရေးဝအောင် အနားယူပြီး ကလေးထိန်းကူရန် မိသားစုအကူအညီ ယူပါ။</div>`;
  } else {
    resBox.innerHTML = `<div class="alert-green">✅ <strong>ရမှတ်: ${total} / 30 မှတ် (ပုံမှန်အခြေအနေ)</strong> — မေမေ၏ စိတ်ကျန်းမာရေး ကောင်းမွန်ပါသည်။ ရေများများသောက်ပြီး အနားယူပါ။</div>`;
  }
}

const CRY_PATTERNS = {
  neh: "🍼 <strong>ဆာလောင်နေခြင်း (Hunger):</strong> နှုတ်ခမ်းသပ်ခြင်း၊ ပါးစပ်ဟ၍ နို့ရှာခြင်း တွဲတွေ့ရတတ်ပါသည်။ ချက်ချင်း နို့တိုက်ပေးပါ။",
  owh: "😴 <strong>အိပ်ချင်နေခြင်း (Sleepy):</strong> အလင်းရောင်နှင့် ဆူညံသံ လျှော့ချပြီး White Noise ဖွင့်ကာ ပုခက်လွှဲ/ပွေ့ချီ သိပ်ပေးပါ။",
  eh: "💨 <strong>လေထိုး / လေတက်လိုခြင်း (Needs Burping):</strong> နို့တိုက်ပြီးစ ဖြစ်တတ်ပါသည်။ ပခုံးပေါ်တင်၍ ကျောလေးကို အောက်မှ အပေါ်သို့ ညင်သာစွာ ပွတ်သပ်လေထုတ်ပေးပါ။",
  eairh: "😣 <strong>ဗိုက်နာ / လေပွခြင်း (Lower Gas / Colic):</strong> ခြေထောက်လေးနှစ်ဖက်ကို စက်ဘီးနင်းသလို ညင်သာစွာ လှုပ်ရှားပေးခြင်း (Bicycle Legs) နှင့် ဝမ်းဗိုက်ကို နာရီလက်တံအတိုင်း နှိပ်နယ်ပေးပါ။",
  heh: "🌡️ <strong>ပူအိုက်ခြင်း သို့မဟုတ် ဒိုက်ပါစိုခြင်း (Discomfort):</strong> ဒိုက်ပါ စို/မစို စစ်ဆေးပါ၊ အဝတ်အစား တင်းကျပ်နေပါက ဖြေလျှော့ပေးပါ။"
};

function decodeBabyCryPattern() {
  const val = document.getElementById('cryPatternSelect')?.value || 'neh';
  const box = document.getElementById('cryDecoderResult');
  if (box) box.innerHTML = CRY_PATTERNS[val] || CRY_PATTERNS.neh;
}

const PARENTING_MYTHS = [
  {
    q: "မွေးကင်းစ ၆ လအောက် ကလေးကို ရေတိုက်သင့်ပါသလား?",
    myth: "❌ အယူအဆမှား: နို့တိုက်ပြီးတိုင်း အာခေါင်ခြောက်မှာစိုးလို့ ရေတိုက်ရမည်။",
    fact: "✅ ဆေးပညာအမှန်: အသက် ၆ လအောက် ကလေးအတွက် မိခင်နို့တွင် ရေဓာတ် ၈၈% ပါဝင်ပြီးဖြစ်၍ ရေလုံးဝ တိုက်ရန် မလိုပါ (ရေတိုက်ပါက ကျောက်ကပ်ဝန်ပိခြင်းနှင့် ဝမ်းလျှောခြင်း ဖြစ်နိုင်သည်)။"
  },
  {
    q: "ကလေး ချက်ကြွေမြန်အောင် ချက်ထဲ ဆေးမှုန့်/နနွင်း/အရက်ပြန် ထည့်ရမလား?",
    myth: "❌ အယူအဆမှား: ချက်မြန်မြန်ခြောက်အောင် အမှုန့်များ သိပ်ထည့်ရမည်။",
    fact: "✅ ဆေးပညာအမှန်: WHO လမ်းညွှန်အရ ချက်တိုင်ကို ခြောက်သွေ့သန့်ရှင်းအောင်သာ ထားရပါမည် (Dry Cord Care)။ မည်သည့်အမှုန့်မှ မထည့်ရပါ။"
  },
  {
    q: "ကလေး အဖျားတက်နေချိန် ချွေးထွက်အောင် စောင်ထူထူ ခြုံပေးရမလား?",
    myth: "❌ အယူအဆမှား: ချမ်းတုန်နေလို့ စောင်ထူထူ အုပ်ထားရမည်။",
    fact: "✅ ဆေးပညာအမှန်: စောင်ထူခြုံပါက ကိုယ်တွင်းအပူ မထွက်နိုင်ဘဲ အဖျားပိုကြီးကာ တက်နိုင်ပါသည်။ အဝတ်ပါးပါး ဝတ်ပေးပြီး ရိုးရိုးရေ (ရေခဲရေမဟုတ်) ဖြင့် ရေပတ်တိုက်ပေးပါ။"
  },
  {
    q: "သွားပေါက်ခါစ ဝမ်းသွားခြင်းသည် သွားဖျားဝမ်း ဖြစ်ပါသလား?",
    myth: "❌ အယူအဆမှား: သွားပေါက်ရင် ဝမ်းလျှောတတ်လို့ ဆေးခန်းပြစရာ မလိုပါ။",
    fact: "✅ ဆေးပညာအမှန်: သွားပေါက်ခြင်းကြောင့် သွားရည်ပိုကျနိုင်သော်လည်း အရည်ဝမ်းသွားခြင်းနှင့် အဖျားကြီးခြင်းသည် ပိုးဝင်ခြင်းကြောင့်သာ ဖြစ်၍ ORS တိုက်ပြီး ဆရာဝန်ပြပါ။"
  }
];

function renderParentingMyths() {
  const box = document.getElementById('parentingMythsList');
  if (!box) return;
  const kw = (document.getElementById('mythSearchInput')?.value || '').trim().toLowerCase();
  const filtered = PARENTING_MYTHS.filter(m => !kw || m.q.toLowerCase().includes(kw) || m.fact.toLowerCase().includes(kw));
  box.innerHTML = filtered.map(m => `
    <div style="background:var(--bg); padding:10px; border-radius:8px; border:1px solid var(--border); line-height:1.5;">
      <div style="font-weight:700; color:var(--primary); margin-bottom:4px;">❓ ${m.q}</div>
      <div style="color:var(--danger); font-size:0.78rem; margin-bottom:2px;">${m.myth}</div>
      <div style="color:#15803d; font-size:0.79rem;">${m.fact}</div>
    </div>
  `).join('');
}

window.addEventListener('DOMContentLoaded', () => {
  renderEPDSQuestions();
  decodeBabyCryPattern();
  renderParentingMyths();
});
