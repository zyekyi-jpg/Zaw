// ===== Myanmar EPI Schedule (WHO SEARO Factsheet 2024) =====
const MYANMAR_VACCINES = [
  { id: 'v_birth', ageMonths: 0, ageLabel: 'မွေးကင်းစ (၂၄ နာရီအတွင်း)', name: 'BCG (တီဘီ) + HepB (အသည်းရောင်ဘီ မွေးစ)' },
  { id: 'v_2m', ageMonths: 2, ageLabel: 'အသက် ၂ လ', name: 'Penta-1 (DTP-Hib-HepB) + OPV-1 + PCV-1 + Rota-1' },
  { id: 'v_4m', ageMonths: 4, ageLabel: 'အသက် ၄ လ', name: 'Penta-2 + OPV-2 + PCV-2 + Rota-2 + IPV-1' },
  { id: 'v_6m', ageMonths: 6, ageLabel: 'အသက် ၆ လ', name: 'Penta-3 + OPV-3 + PCV-3 (+ Vitamin A စတင်နိုင်)' },
  { id: 'v_9m', ageMonths: 9, ageLabel: 'အသက် ၉ လ', name: 'MR-1 (ဝက်သက်-ဂျိုက်သိုး) + JE (ဂျပန်ဦးနှောက်ရောင်)' },
  { id: 'v_18m', ageMonths: 18, ageLabel: 'အသက် ၁ နှစ်ခွဲ (၁၈ လ)', name: 'MR-2 + Penta/DPT Booster' }
];

// Default Emergency Pediatric Hospitals in Myanmar
const DEFAULT_EMERGENCY_HOSPITALS = [
  { id: 'emg_ygh', name: 'ရန်ကုန်ကလေးဆေးရုံကြီး (ဟယ်လ်ပင်လမ်း)', phone: '01222807', isDefault: true },
  { id: 'emg_yankin', name: 'ရန်ကင်းကလေးဆေးရုံကြီး (ရန်ကုန်)', phone: '01542971', isDefault: true },
  { id: 'emg_mdy', name: 'မန္တလေး ခုတင်-၅၅၀ ကလေးဆေးရုံကြီး', phone: '024036051', isDefault: true },
  { id: 'emg_amb', name: 'အရေးပေါ် လူနာတင်ယာဉ် (Myanmar Rescue)', phone: '192', isDefault: true }
];

const MILESTONES_DATA = [
  { id: 'm_2m', age: '၂ လ', text: 'လူကြီးမျက်နှာကိုကြည့်ပြီး ပြန်ပြုံးပြနိုင်ခြင်း၊ အသံလာရာဘက် လှည့်ကြည့်ခြင်း' },
  { id: 'm_4m', age: '၄ လ', text: 'မှောက်လျက်ထားလျှင် ခေါင်းကို ၉၀ ဒီဂရီ မတ်မတ်ထောင်နိုင်ခြင်း၊ အသံထွက်ရယ်မောခြင်း' },
  { id: 'm_6m', age: '၆ လ', text: 'ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်ခြင်း၊ အမှီအတွယ်ဖြင့် ထိုင်နိုင်ခြင်း' },
  { id: 'm_9m', age: '၉ လ', text: 'အကူအညီမပါဘဲ ခါးမတ်မတ်ထိုင်နိုင်ခြင်း၊ လေးဖက်ထောက်သွားခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'm_12m', age: '၁ နှစ်', text: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်နိုင်ခြင်း၊ လက်တွဲ၍ လမ်းလျှောက်နိုင်ခြင်း' },
  { id: 'm_18m', age: '၁ နှစ်ခွဲ', text: 'တစ်ယောက်တည်း လမ်းကောင်းကောင်းလျှောက်နိုင်ခြင်း၊ စကားလုံး ၅–၁၀ လုံးခန့် ပြောနိုင်ခြင်း' },
  { id: 'm_24m', age: '၂ နှစ်', text: 'ပြေးနိုင်ခြင်း၊ ဘောလုံးကန်နိုင်ခြင်း၊ စကားလုံး ၂ လုံးတွဲ (ဥပမာ - ရေသောက်မယ်) ပြောနိုင်ခြင်း' }
];


// Weekly Care & Stimulation Tips by Month/Week
const WEEKLY_CARE_TIPS = [
  { maxW: 4, title: 'မွေးကင်းစ (၁–၄ ပတ်သား) ပြုစုမှု', play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မေမေ/ဖေဖေ မျက်နှာပြပြီး ညင်သာစွာ စကားပြောပေးပါ။', health: 'ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ။ တစ်နေ့ ဆီး ၆ ကြိမ်အထက် သွား/မသွား စစ်ဆေးပါ။' },
  { maxW: 8, title: 'အသက် ၅–၈ ပတ်သား ပြုစုမှု', play: 'အဖြူအမည်း သို့မဟုတ် အရောင်တောက်သော အရုပ်လေးများကို ဘယ်/ညာ ဖြည်းညှင်းစွာ ရွှေ့ပြပြီး မျက်လုံးလိုက်ကြည့်စေပါ။', health: '၂ လပြည့် ကာကွယ်ဆေးထိုးရန် ကြိုတင်ပြင်ဆင်ပါ။ နေ့စဉ် မိနစ်အနည်းငယ် မှောက်လျက် (Tummy Time) လေ့ကျင့်ပေးပါ။' },
  { maxW: 16, title: 'အသက် ၂–၄ လသား ပြုစုမှု', play: 'ခြူသံမြည်သော အရုပ်လေးများ လက်ထဲထည့်ကိုင်စေခြင်း၊ ရယ်မောအောင် ချော့မြှူကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'သွားရည်ကျများလာတတ်ပါသည်။ သန့်ရှင်းသော အဝတ်နုလေးဖြင့် ညင်သာစွာ သုတ်ပေးပါ။' },
  { maxW: 26, title: 'အသက် ၄–၆ လသား ပြုစုမှု', play: 'မှန်ထဲတွင် ကိုယ့်ပုံရိပ်ကိုယ် ပြန်ကြည့်စေခြင်း၊ ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်အောင် အားပေးခြင်း လုပ်ဆောင်ပါ။', health: '၆ လပြည့်လျှင် ဖြည့်စွက်စာ စတင်ကျွေးရန် အာဟာရပြင်ဆင်ပါ။' },
  { maxW: 40, title: 'အသက် ၆–၉ လသား ပြုစုမှု', play: 'မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်းနှင့် အတုံးလေးများ တစ်ခုနှင့်တစ်ခု တီးခေါက်ကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'ကလေး လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ အိမ်တွင်းရှိ ချွန်ထက်သော အရာများနှင့် ပလပ်ပေါက်များကို လုံခြုံအောင် ဖုံးအုပ်ထားပါ။' },
  { maxW: 60, title: 'အသက် ၉–၁၄ လသား ပြုစုမှု', play: 'ပုံပြင်စာအုပ် အထူလေးများ အတူတူဖတ်ပြခြင်း၊ ဘောလုံးအပျော့လေး လှိမ့်ပေးပြီး ပြန်ယူခိုင်းခြင်း ကစားပေးပါ။', health: 'သွားစပေါက်လာပြီဖြစ်၍ နူးညံ့သော ကလေးသွားပွတ်တံဖြင့် သွားသန့်ရှင်းရေး စတင်ပေးပါ။' },
  { maxW: 999, title: 'အသက် ၁ နှစ်ခွဲနှင့် အထက် ပြုစုမှု', play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားသည့် ဘလောက်တုံးလေးများ ဆက်ကစားခြင်း၊ သီချင်းဆိုပြခြင်း ပြုလုပ်ပါ။', health: 'နေ့စဉ် အာဟာရမျှတသော ထမင်းဟင်းနှင့် အသီးအနှံများ ကျွေးမွေးပါ။' }
];

// Wonder Weeks (Developmental Leap Weeks)
const WONDER_WEEKS = [
  { week: 5, title: 'အာရုံခံစားမှုများ ပြောင်းလဲချိန် (Leap 1)', desc: 'ပတ်ဝန်းကျင် အလင်း/အသံများကို ပိုသိလာ၍ ဂျီကျတတ်ပါသည်။ ပွေ့ဖက်နှစ်သိမ့်ပေးပါ။' },
  { week: 8, title: 'ပုံစံများကို မှတ်မိစပြုချိန် (Leap 2)', desc: 'လက်ချောင်းလေးများကို စူးစမ်းလာပြီး မိခင်အနား ပိုကပ်တတ်ပါသည်။' },
  { week: 12, title: 'ချောမွေ့သော လှုပ်ရှားမှုများ (Leap 3)', desc: 'ခေါင်းနှင့် ခြေလက် လှုပ်ရှားမှု ပိုသွက်လာပြီး အိပ်ချိန် အနည်းငယ် ပြောင်းလဲနိုင်ပါသည်။' },
  { week: 19, title: 'အဖြစ်အပျက်များကို ဆက်စပ်သိမြင်ချိန် (Leap 4)', desc: 'အရုပ်လှမ်းယူခြင်း၊ အသံတုပြုခြင်းများ စတင်လာပြီး ညဘက် နိုးတတ်ပါသည်။' },
  { week: 26, title: 'အကွာအဝေးနှင့် ဆက်နွှယ်မှု သိမြင်ချိန် (Leap 5)', desc: 'မေမေ/ဖေဖေ ခွဲခွာသွားမည်ကို စိုးရိမ်စိတ် (Separation Anxiety) စတင်တတ်ပါသည်။' },
  { week: 37, title: 'အမျိုးအစားခွဲခြား သိမြင်ချိန် (Leap 6)', desc: 'အစားအစာနှင့် အရုပ်များကို ခွဲခြားစူးစမ်းလာပြီး စိတ်ဆတ်တတ်ပါသည်။' },
  { week: 46, title: 'အစီအစဉ်တကျ လုပ်ဆောင်တတ်ချိန် (Leap 7)', desc: 'အရာဝတ္ထုများကို နေရာချခြင်း၊ စကားလုံးများ နားလည်စပြုခြင်း ဖြစ်ပေါ်ပါသည်။' }
];

// Comprehensive Age-Based Care Guide (8 Stages: Newborn to 5 Years, Detailed & Bilingual)
const AGE_CARE_GUIDES = [
  {
    minM: 0, maxM: 1,
    title: 'မွေးကင်းစ – ၁ လအထိ (Newborn 0–1 Month)',
    titleEn: 'Newborn (0–1 Month)',
    sleep: 'တစ်နေ့ ၁၅–၁၈ နာရီ (၂–၃ နာရီခြား တစ်ကြိမ် နို့စို့ရန် နိုးတတ်သည်)',
    sleepEn: '15–18 hrs/day (wakes every 2–3 hrs to feed)',
    feed: 'မိခင်နို့ တစ်မျိုးတည်းသာ (Exclusive Breastfeeding) တစ်နေ့ ၈–၁၂ ကြိမ် တိုက်ပါ။ ရေနှင့် အခြားအရည် လုံးဝမတိုက်ရပါ။',
    feedEn: 'Exclusive breastfeeding 8–12 times/day. Do NOT give water or other fluids.',
    play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မျက်လုံးချင်းဆုံ၍ ညင်သာစွာ စကားပြောပေးပါ။ အသားချင်းထိတွေ့မှု (Skin-to-Skin) များများပေးပါ။',
    playEn: 'Make eye contact 8–12 inches away, speak softly, and practice daily Skin-to-Skin contact.',
    safety: 'ပက်လက်အနေအထားဖြင့်သာ အိပ်စက်စေပါ (Back to Sleep)။ ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင် ထားပါ။',
    safetyEn: 'Always place baby on their back to sleep. Keep umbilical cord stump clean and dry.',
    redFlag: 'ကိုယ်အပူချိန် 100.4°F (38°C) အထက်တက်ခြင်း၊ နို့မစို့နိုင်ခြင်း၊ တစ်နေ့ ဆီး ၆ ကြိမ်အောက် နည်းခြင်း ဖြစ်ပါက ဆေးရုံအမြန်ပြပါ။',
    redFlagEn: 'Seek urgent care if temp ≥ 38°C (100.4°F), poor feeding, or fewer than 6 wet diapers/day.'
  },
  {
    minM: 1, maxM: 3,
    title: 'အသက် ၁ လ – ၃ လ (1–3 Months)',
    titleEn: 'Infant (1–3 Months)',
    sleep: 'တစ်နေ့ ၁၄–၁၆ နာရီ (ညဘက် ဆက်တိုက်အိပ်ချိန် ၄–၅ နာရီခန့် စတင်ရရှိလာပါမည်)',
    sleepEn: '14–16 hrs/day (longer 4–5 hr night stretches begin)',
    feed: 'မိခင်နို့ သို့မဟုတ် ဖော်မြူလာနို့ တစ်ကြိမ်လျှင် 90–120 ml ခန့် (တစ်နေ့ ၇–၉ ကြိမ်) တိုက်ကျွေးပါ။ နို့တိုက်ပြီးတိုင်း လေထုတ်ပေးပါ။',
    feedEn: 'Breastmilk or formula 90–120 ml per feed (7–9 times/day). Always burp after feeds.',
    play: 'နေ့စဉ် မှောက်လျက်လေ့ကျင့်ခန်း (Tummy Time) ၃–၅ မိနစ်ခန့် စတင်ပေးပါ။ အရောင်တောက်သော အရုပ်လေးများ ဘယ်/ညာ ရွှေ့ပြကစားပါ။',
    playEn: 'Start supervised Tummy Time 3–5 mins daily; move high-contrast toys side-to-side.',
    safety: 'ကလေးကို ကုတင်/ဆိုဖာပေါ်တွင် တစ်ယောက်တည်း လုံးဝမထားခဲ့ပါနှင့်။ ၂ လပြည့် ကာကွယ်ဆေး မပျက်မကွက် ထိုးနှံပါ။',
    safetyEn: 'Never leave baby unattended on beds/sofas. Complete 2-month immunizations on time.',
    redFlag: 'အသံကျယ်လောင်သော်လည်း တုံ့ပြန်မှုမရှိခြင်း၊ မျက်လုံးချင်း မဆုံခြင်း၊ ကိုယ်လက်ပျော့ခွေလွန်းခြင်း ရှိပါက ဆရာဝန်ပြပါ။',
    redFlagEn: 'Consult a doctor if baby does not respond to loud sounds, avoids eye contact, or feels floppy.'
  },
  {
    minM: 3, maxM: 6,
    title: 'အသက် ၃ လ – ၆ လ (3–6 Months)',
    titleEn: 'Infant (3–6 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၅ နာရီ (နေ့ခင်း ၃ ကြိမ်ခန့် တစ်ရေးအိပ် + ညအိပ်ချိန် ပိုမှန်လာပါမည်)',
    sleepEn: '12–15 hrs/day (3 daytime naps + steadier nighttime sleep)',
    feed: 'မိခင်နို့ တစ်မျိုးတည်းသာ ဆက်တိုက်ပါ (တစ်ကြိမ် 120–180 ml ခန့်)။ ၆ လမပြည့်မီ ဖြည့်စွက်စာ စောမကျွေးသင့်သေးပါ။',
    feedEn: 'Continue exclusive milk feeds (120–180 ml/feed). Wait until 6 months before starting solids.',
    play: 'Tummy Time ကို တစ်နေ့ စုစုပေါင်း မိနစ် ၂၀–၃၀ အထိ တိုးပေးပါ။ ခြူသံမြည်သော အရုပ်များ ကိုင်စေခြင်း၊ ပက်လက်မှ မှောက်လျက် လှိမ့်စေခြင်း လေ့ကျင့်ပါ။',
    playEn: 'Increase Tummy Time to 20–30 mins/day; offer rattles to grasp and encourage rolling over.',
    safety: 'ကလေး စတင်လှိမ့်တတ်ပြီဖြစ်၍ အိပ်ရာဘေး အကာအရံများ စစ်ဆေးပါ။ ပါးစပ်ထဲ ဝင်နိုင်သော အရုပ်အသေးလေးများ ဖယ်ရှားထားပါ။',
    safetyEn: 'Baby can roll over now—use crib rails and remove small objects that pose choking hazards.',
    redFlag: '၄ လကျော်သည်အထိ ခေါင်းမထောင်နိုင်ခြင်း သို့မဟုတ် အရာဝတ္ထုများကို လက်ဖြင့် လှမ်းမကိုင်ခြင်း ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Have baby evaluated if unable to hold head steady by 4 months or not reaching for objects.'
  },
  {
    minM: 6, maxM: 9,
    title: 'အသက် ၆ လ – ၉ လ (6–9 Months)',
    titleEn: 'Crawler Stage (6–9 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ် - မနက်ပိုင်း နှင့် နေ့လယ်ပိုင်း)',
    sleepEn: '12–14 hrs/day (2 consistent naps: morning and afternoon)',
    feed: 'မိခင်နို့အပြင် ဖြည့်စွက်စာ တစ်နေ့ ၂ ကြိမ် စတင်ကျွေးပါ (ဆန်ပြုတ်ပျော့ပျော့၊ ကြက်ဥအနှစ်၊ ရွှေဖရုံသီး၊ ငှက်ပျောသီး၊ အသား/ငါး ကြိတ်ချေ)။ ပျားရည်၊ ဆား၊ သကြား လုံးဝမထည့်ပါနှင့်။',
    feedEn: 'Start solids 2x/day alongside milk (soft rice porridge, egg yolk, pumpkin, mashed meat/fish). No honey, salt, or sugar.',
    play: 'မှီစရာမလိုဘဲ ထိုင်နိုင်အောင် လေ့ကျင့်ပေးပါ။ မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်းနှင့် အတုံးလေးများ ကိုင်ဆော့စေခြင်း ပြုလုပ်ပါ။',
    playEn: 'Practice unsupported sitting, play Peek-a-boo, and offer safe blocks for hand-to-hand transfer.',
    safety: 'လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ ပလပ်ပေါက်အဖုံးများ တပ်ဆင်ပါ၊ ကြမ်းပြင်ပေါ်ရှိ အမှိုက်နှင့် အစေ့အဆန်များ ရှင်းလင်းထားပါ။',
    safetyEn: 'Cover electrical outlets and keep floors free of coins, batteries, and small choking items.',
    redFlag: 'အစားအစာအသစ် ကျွေးပြီး အနီစက်ထွက်ခြင်း၊ နှုတ်ခမ်းရောင်ခြင်း သို့မဟုတ် အဆက်မပြတ် အန်ခြင်း ဖြစ်ပါက ဆေးခန်းပြပါ။',
    redFlagEn: 'Watch for food allergy signs (hives, lip swelling, repeated vomiting) when introducing new foods.'
  },
  {
    minM: 9, maxM: 12,
    title: 'အသက် ၉ လ – ၁၂ လ (9–12 Months)',
    titleEn: 'Cruiser Stage (9–12 Months)',
    sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (ညအိပ်ချိန် ၁၀–၁၁ နာရီ + နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ်)',
    sleepEn: '12–14 hrs/day (10–11 hrs at night + 2 daytime naps)',
    feed: 'ဖြည့်စွက်စာ တစ်နေ့ ၃ ကြိမ် + သရေစာ ၁–၂ ကြိမ် ကျွေးပါ။ လက်ချောင်းလေးများဖြင့် ကိုယ်တိုင်ကိုင်စားနိုင်သော (Finger Foods) အသီးပျော့ပျော့လေးများ ပေးပါ။',
    feedEn: '3 solid meals + 1–2 healthy snacks/day. Introduce soft finger foods to build self-feeding skills.',
    play: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်ခြင်း၊ လက်ခုပ်တီးခြင်း၊ တာ့တာပြခြင်းနှင့် စာအုပ်အထူလေးများ လှန်ကြည့်ခြင်း ကစားပေးပါ။',
    playEn: 'Encourage cruising along furniture, clapping, waving bye-bye, and turning board book pages.',
    safety: 'စားပွဲထောင့်ချွန်များတွင် အကာတပ်ပါ၊ မီးဖိုချောင်နှင့် လှေကားထိပ်များတွင် အကာအရံတံခါး (Safety Gate) တပ်ဆင်ပါ။',
    safetyEn: 'Pad sharp table corners and install safety gates at stairs and kitchen entrances.',
    redFlag: 'နာမည်ခေါ်သော်လည်း လှည့်မကြည့်ခြင်း၊ ကိုယ်အလေးချိန် မတိုးဘဲ လျော့ကျလာခြင်း ရှိပါက ဆရာဝန်နှင့် တိုင်ပင်ပါ။',
    redFlagEn: 'Consult a pediatrician if baby does not respond to their name or shows poor weight gain.'
  },
  {
    minM: 12, maxM: 18,
    title: 'အသက် ၁ နှစ် – ၁ နှစ်ခွဲ (12–18 Months)',
    titleEn: 'Early Toddler (12–18 Months)',
    sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (နေ့ခင်း တစ်ရေးအိပ်ချိန်ကို နေ့လယ်ပိုင်း ၁ ကြိမ်တည်းသို့ ပြောင်းလဲလာပါမည်)',
    sleepEn: '11–14 hrs/day (transitions to 1 afternoon nap of 1.5–2.5 hrs)',
    feed: 'မိသားစု ထမင်းဟင်း (အစပ်နှင့် ဆီလျှော့၍) စားသုံးနိုင်ပါပြီ။ နွားနို့စစ်စစ် (Whole Milk) နှင့် ရေကို ခွက်ဖြင့် စတင်တိုက်ကျွေးပါ။',
    feedEn: 'Family meals (low spice/salt) 3x/day + 2 snacks. Introduce whole cow’s milk and open-cup drinking.',
    play: 'လမ်းစလျှောက်ခြင်း၊ ဘောလုံးလှိမ့်ကစားခြင်း၊ အတုံး ၂–၃ တုံး ထပ်ဆင့်ခြင်းနှင့် ခန္ဓာကိုယ်အစိတ်အပိုင်းများ လက်ညှိုးထိုးပြခြင်း လေ့ကျင့်ပါ။',
    playEn: 'Practice walking, rolling a ball, stacking 2–3 blocks, and naming body parts.',
    safety: 'ရေပုံး၊ ရေကန်များအနီး ကလေးတစ်ယောက်တည်း မထားပါနှင့်။ ဆေးဝါးနှင့် အိမ်သုံးဓာတုပစ္စည်းများကို သော့ခတ်သိမ်းဆည်းပါ။',
    safetyEn: 'Never leave toddlers near water buckets/tubs unattended; lock away all medicines and cleaners.',
    redFlag: '၁၈ လပြည့်သည်အထိ လမ်းမလျှောက်နိုင်သေးခြင်း သို့မဟုတ် အဓိပ္ပာယ်ရှိသော စကားလုံး ၃–၅ လုံးမျှ မပြောနိုင်သေးပါက စစ်ဆေးပါ။',
    redFlagEn: 'Evaluate if not walking independently by 18 months or using fewer than 3–5 meaningful words.'
  },
  {
    minM: 18, maxM: 24,
    title: 'အသက် ၁ နှစ်ခွဲ – ၂ နှစ် (18–24 Months)',
    titleEn: 'Active Toddler (18–24 Months)',
    sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (ညအိပ်ရာဝင်ချိန် ပုံမှန်သတ်မှတ်ပြီး ပုံပြင်ဖတ်ပြ၍ သိပ်ပါ)',
    sleepEn: '11–14 hrs/day (consistent bedtime routine with storybooks)',
    feed: 'အသား၊ ငါး၊ ဥ၊ ပဲ၊ အသီးအရွက် မျှတအောင် ကျွေးပါ။ အချိုရည်နှင့် အသင့်စား မုန့်ထုပ်များ လျှော့ကျွေးပါ။',
    feedEn: 'Balanced diet of protein, veggies, fruits, and grains. Avoid sugary drinks and ultra-processed snacks.',
    play: 'ပြေးလွှားခြင်း၊ ဘောလုံးကန်ခြင်း၊ စာရွက်ပေါ်တွင် ခဲတံဖြင့် ခြစ်ဆွဲခြင်းနှင့် စကားလုံး ၂ လုံးတွဲ (ဥပမာ - "မေမေ ရေ") ပြောတတ်အောင် သင်ပေးပါ။',
    playEn: 'Encourage running, kicking a ball, scribbling with crayons, and combining 2-word phrases.',
    safety: 'ဖုန်း/တီဗီ (Screen Time) ကို တတ်နိုင်သမျှ ရှောင်ကြဉ်ပါ (၂ နှစ်အောက် ကလေးများအတွက် Screen Time မသင့်တော်ပါ)။',
    safetyEn: 'Avoid screen time under age 2; prioritize interactive play and outdoor movement.',
    redFlag: 'အခြားသူများနှင့် မဆက်ဆံဘဲ တစ်ယောက်တည်း နေလွန်းခြင်း၊ စကားလုံး ၂ လုံးတွဲ မပြောနိုင်သေးခြင်း ရှိပါက ဆရာဝန်ပြပါ။',
    redFlagEn: 'Seek developmental check if not using 2-word phrases by age 2 or showing minimal social interaction.'
  },
  {
    minM: 24, maxM: 60,
    title: 'အသက် ၂ နှစ် – ၅ နှစ် (2–5 Years Preschool)',
    titleEn: 'Preschooler (2–5 Years)',
    sleep: 'တစ်နေ့ ၁၀–၁၃ နာရီ (ညဘက် ၁၀–၁၁ နာရီခန့် ကောင်းစွာ အိပ်စက်ရန် လိုအပ်ပါသည်)',
    sleepEn: '10–13 hrs/day (including 10–11 hrs of uninterrupted night sleep)',
    feed: 'မိသားစုနှင့်အတူ ထမင်းဝိုင်းတွင် ကိုယ်တိုင်ဇွန်းဖြင့် စားသုံးစေပါ။ နေ့စဉ် အသီးအရွက်နှင့် ရေလုံလောက်စွာ တိုက်ကျွေးပါ။',
    feedEn: 'Encourage independent eating with a spoon at family mealtimes with plenty of water and veggies.',
    play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားခြင်း၊ ပုံပြင်ပြန်ပြောခိုင်းခြင်း၊ အခြားကလေးများနှင့် အတူတကွ မျှဝေကစားခြင်း (Cooperative Play) လေ့ကျင့်ပါ။',
    playEn: 'Practice sorting colors/shapes, storytelling, tricycles, and cooperative play with peers.',
    safety: 'မနက်/ည ဖလိုရိုက်ပါသော ကလေးသွားတိုက်ဆေး (ပဲစေ့ခန့်) ဖြင့် သွားတိုက်ပေးပါ။ လမ်းဖြတ်ကူးရာတွင် လက်ကိုမြဲမြဲဆွဲထားပါ။',
    safetyEn: 'Brush teeth twice daily with a pea-sized amount of fluoride toothpaste; hold hands near traffic.',
    redFlag: 'စကားပြောရာတွင် မပီသလွန်းခြင်း၊ အမြင်အာရုံ သို့မဟုတ် အကြားအာရုံ အားနည်းသည့် လက္ခဏာများ ရှိပါက စစ်ဆေးပါ။',
    redFlagEn: 'Have speech, vision, or hearing evaluated if speech is unclear to family or child squints/struggles to hear.'
  }
];

// Primary Baby Teeth (20 deciduous teeth)
const UPPER_TEETH = [
  { id: 'ut_r5', label: 'အံ၂' }, { id: 'ut_r4', label: 'အံ၁' }, { id: 'ut_r3', label: 'စွယ်' }, { id: 'ut_r2', label: 'ဘေး' }, { id: 'ut_r1', label: 'ရှေ့' },
  { id: 'ut_l1', label: 'ရှေ့' }, { id: 'ut_l2', label: 'ဘေး' }, { id: 'ut_l3', label: 'စွယ်' }, { id: 'ut_l4', label: 'အံ၁' }, { id: 'ut_l5', label: 'အံ၂' }
];
const LOWER_TEETH = [
  { id: 'lt_r5', label: 'အံ၂' }, { id: 'lt_r4', label: 'အံ၁' }, { id: 'lt_r3', label: 'စွယ်' }, { id: 'lt_r2', label: 'ဘေး' }, { id: 'lt_r1', label: 'ရှေ့' },
  { id: 'lt_l1', label: 'ရှေ့' }, { id: 'lt_l2', label: 'ဘေး' }, { id: 'lt_l3', label: 'စွယ်' }, { id: 'lt_l4', label: 'အံ၁' }, { id: 'lt_l5', label: 'အံ၂' }
];

// WHO 2006 Child Growth Standards (median)
const WHO_WEIGHT_BOY = { 0:3.3,1:4.5,2:5.6,3:6.4,4:7.0,5:7.5,6:7.9,7:8.3,8:8.6,9:8.9,10:9.2,11:9.4,12:9.6,15:10.3,18:10.9,21:11.5,24:12.2 };
const WHO_WEIGHT_GIRL = { 0:3.2,1:4.2,2:5.1,3:5.8,4:6.4,5:6.9,6:7.3,7:7.6,8:7.9,9:8.2,10:8.5,11:8.7,12:8.9,15:9.6,18:10.2,21:10.9,24:11.5 };
const WHO_LENGTH_BOY = { 0:49.9,2:58.4,4:63.9,6:67.6,9:72.0,12:75.7,18:82.3,24:87.8 };
const WHO_LENGTH_GIRL = { 0:49.1,2:57.1,4:62.1,6:65.7,9:70.1,12:74.0,18:80.7,24:86.4 };
const WHO_HEAD_BOY = { 0:34.5,2:39.1,4:41.6,6:43.3,9:45.0,12:46.1,18:47.4,24:48.3 };
const WHO_HEAD_GIRL = { 0:33.9,2:38.3,4:40.7,6:42.2,9:43.8,12:44.9,18:46.2,24:47.2 };

// ===== Permanent Store & Settings =====
let store = JSON.parse(localStorage.getItem('babycare_mm_store')) || {
  activeChildId: null,
  children: [],
  emergencyContacts: [],
  momCareLogs: [],
  momWaterByDate: {},
  lastBackupAt: null,
  settings: { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null }
};
if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
if (!store.emergencyContacts) store.emergencyContacts = [];
if (!store.momCareLogs) store.momCareLogs = [];
if (!store.momWaterByDate) store.momWaterByDate = {};

let tempPhotoBase64 = null;
let milestoneCardImg = null;
let activeGrowthMetric = 'weight';
let activeDailyChartMetric = 'sleep';
let toastTimeoutId = null;

// PIN Lock State
let pinEntryBuffer = '';
let pinSetupMode = false;

// Timers
let nursingTimer = { leftSec: 0, rightSec: 0, activeSide: null, intervalId: null };
let sleepTimer = { startTime: null, elapsedSec: 0, intervalId: null };
let tummyTimer = { startTime: null, elapsedSec: 0, intervalId: null };

// Offline Web Audio White Noise Engine + Auto-Off Timer
let audioCtx = null;
let activeNoiseNode = null;
let activeGainNode = null;
let activeNoiseType = null;
let noiseAutoOffEnd = null;
let noiseAutoOffInterval = null;

function showToast(msg) {
  if (navigator.vibrate) {
    try { navigator.vibrate(35); } catch (e) {}
  }
  const el = document.getElementById('toastBanner');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    el.classList.remove('show');
  }, 2400);
}

function saveStore() {
  try {
    localStorage.setItem('babycare_mm_store', JSON.stringify(store));
  } catch (e) {
    console.warn('localStorage quota reached; relying on IndexedDB mirror storage');
  }
  syncStoreToIDB(store);
}

function getLocalDateStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().split('T')[0];
}

function getLocalDateTimeStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().slice(0, 16);
}

// ===== 4-Digit PIN Lock Logic (SHA-256 Cryptographic Hash) =====
function checkPinOnStartup() {
  if (store.settings.pinHash || (store.settings.pinCode && store.settings.pinCode.length === 4)) {
    pinSetupMode = false;
    pinEntryBuffer = '';
    document.getElementById('pinPromptText').textContent = 'ဂဏန်း ၄ လုံး PIN နံပါတ် ရိုက်ထည့်ပါ';
    document.getElementById('pinErrorMsg').textContent = '';
    updatePinDotsUI();
    document.getElementById('pinLockOverlay').style.display = 'flex';
  }
}

function configurePinLock() {
  closeSettings();
  if (store.settings.pinHash || store.settings.pinCode) {
    if (confirm('PIN Lock ကို ပိတ်ရန် သေချာပါသလား?')) {
      store.settings.pinCode = null;
      store.settings.pinHash = null;
      saveStore();
      applySettingsUI();
      applyV10DisplaySettings();
      showToast('🔓 PIN Lock ပိတ်လိုက်ပါပြီ');
    }
    return;
  }
  pinSetupMode = true;
  pinEntryBuffer = '';
  document.getElementById('pinPromptText').textContent = 'PIN Lock အသစ် (ဂဏန်း ၄ လုံး) သတ်မှတ်ပါ';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
  document.getElementById('pinLockOverlay').style.display = 'flex';
}

function pressPinKey(digit) {
  if (pinEntryBuffer.length >= 4) return;
  pinEntryBuffer += digit;
  updatePinDotsUI();

  if (pinEntryBuffer.length === 4) {
    setTimeout(async () => {
      const enteredHash = await hashPinSHA256(pinEntryBuffer);
      if (pinSetupMode) {
        store.settings.pinHash = enteredHash;
        store.settings.pinCode = null;
        saveStore();
        applySettingsUI();
        applyV10DisplaySettings();
        document.getElementById('pinLockOverlay').style.display = 'none';
        showToast('🔒 SHA-256 Encrypted PIN Lock ဖွင့်ပြီးပါပြီ');
      } else {
        const legacyMatch = store.settings.pinCode && pinEntryBuffer === store.settings.pinCode;
        const hashMatch = store.settings.pinHash && enteredHash === store.settings.pinHash;
        if (hashMatch || legacyMatch) {
          if (legacyMatch) {
            store.settings.pinHash = enteredHash;
            store.settings.pinCode = null;
            saveStore();
          }
          document.getElementById('pinLockOverlay').style.display = 'none';
        } else {
          document.getElementById('pinErrorMsg').textContent = '❌ PIN နံပါတ် မှားယွင်းနေပါသည်';
          pinEntryBuffer = '';
          updatePinDotsUI();
        }
      }
    }, 120);
  }
}

function clearPinInput() {
  pinEntryBuffer = '';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
}

function backspacePinInput() {
  pinEntryBuffer = pinEntryBuffer.slice(0, -1);
  updatePinDotsUI();
}

function updatePinDotsUI() {
  const spans = document.querySelectorAll('#pinDotsDisplay span');
  spans.forEach((sp, idx) => {
    sp.classList.toggle('filled', idx < pinEntryBuffer.length);
  });
}

function applySettingsUI() {
  const s = store.settings;
  document.body.classList.toggle('dark', !!s.dark);
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) darkToggle.checked = !!s.dark;

  const pinBtn = document.getElementById('pinSettingBtn');
  if (pinBtn) {
    pinBtn.textContent = s.pinCode ? 'ဖွင့်ထားသည် (ပိတ်ရန်)' : 'ဖွင့်မည်';
    pinBtn.style.background = s.pinCode ? 'var(--success)' : 'var(--primary)';
  }

  document.getElementById('unitKg')?.classList.toggle('active', s.weightUnit === 'kg');
  document.getElementById('unitLb')?.classList.toggle('active', s.weightUnit === 'lb');
  document.getElementById('unitCm')?.classList.toggle('active', s.lengthUnit === 'cm');
  document.getElementById('unitIn')?.classList.toggle('active', s.lengthUnit === 'in');

  const elW = document.getElementById('lblWeight');
  const elH = document.getElementById('lblHeight');
  const elHd = document.getElementById('lblHead');
  if (elW) elW.textContent = s.weightUnit === 'lb' ? 'ကိုယ်အလေးချိန် (lb)' : 'ကိုယ်အလေးချိန် (kg)';
  if (elH) elH.textContent = s.lengthUnit === 'in' ? 'အရပ်အမြင့် (in)' : 'အရပ်အမြင့် (cm)';
  if (elHd) elHd.textContent = s.lengthUnit === 'in' ? 'ဦးခေါင်းလုံးပတ် (in)' : 'ဦးခေါင်းလုံးပတ် (cm)';

  const backupTxt = document.getElementById('lastBackupStatusText');
  if (backupTxt) {
    backupTxt.textContent = store.lastBackupAt
      ? `နောက်ဆုံး Backup သိမ်းခဲ့သည့်ရက်: ${store.lastBackupAt}`
      : 'Backup မသိမ်းရသေးပါ (မှတ်တမ်းများ အမြဲတမ်း သိမ်းဆည်းထားပါသည်)';
  }
}

function toDisplayWeight(kg) {
  if (kg == null) return '';
  return store.settings.weightUnit === 'lb' ? +(kg * 2.20462).toFixed(2) : +kg.toFixed(2);
}
function fromInputWeight(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.weightUnit === 'lb' ? +(n / 2.20462).toFixed(3) : n;
}
function toDisplayLength(cm) {
  if (cm == null) return '';
  return store.settings.lengthUnit === 'in' ? +(cm / 2.54).toFixed(1) : +cm.toFixed(1);
}
function fromInputLength(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.lengthUnit === 'in' ? +(n * 2.54).toFixed(2) : n;
}
function formatWeight(kg) {
  if (kg == null) return '-';
  return store.settings.weightUnit === 'lb' ? `${toDisplayWeight(kg)} lb` : `${(+kg).toFixed(2)} kg`;
}
function formatLength(cm) {
  if (cm == null) return '-';
  return store.settings.lengthUnit === 'in' ? `${toDisplayLength(cm)} in` : `${(+cm).toFixed(1)} cm`;
}


// ===== Native Android Capacitor Bridge (Notifications, Back Button, StatusBar) =====
function initCapacitorNative() {
  const Cap = window.Capacitor;
  if (!Cap || !Cap.Plugins) return;

  // 1. Android Hardware Back Button Handler
  if (Cap.Plugins.App) {
    Cap.Plugins.App.addListener('backButton', () => {
      const openModal = document.querySelector('.modal.open');
      if (openModal) {
        openModal.classList.remove('open');
      } else {
        Cap.Plugins.App.exitApp();
      }
    });
  }

  // 2. Status Bar Color Sync
  if (Cap.Plugins.StatusBar) {
    try {
      Cap.Plugins.StatusBar.setBackgroundColor({ color: '#0284c7' });
    } catch (e) {}
  }
}

async function requestNativeNotificationPerm() {
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      const res = await Cap.Plugins.LocalNotifications.requestPermissions();
      if (res.display === 'granted') {
        await Cap.Plugins.LocalNotifications.schedule({
          notifications: [{
            id: 1001,
            title: '👶 ရင်သွေးမှတ်တမ်း သတိပေးချက်',
            body: 'Android Notification စနစ် အောင်မြင်စွာ ဖွင့်ပြီးပါပြီ!',
            schedule: { at: new Date(Date.now() + 2000) }
          }]
        });
        showToast('🔔 Android အသံမြည် သတိပေးချက် ဖွင့်ပြီးပါပြီ');
        return;
      }
    } catch (e) {}
  }
  if ('Notification' in window) {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('👶 ရင်သွေးမှတ်တမ်း', { body: 'Browser သတိပေးချက် စနစ် အလုပ်လုပ်နေပါပြီ!' });
      showToast('🔔 သတိပေးချက် စနစ် ဖွင့်ပြီးပါပြီ');
    } else {
      alert('ဖုန်း Settings ထဲတွင် Notification ခွင့်ပြုချက် ဖွင့်ပေးပါ။');
    }
  }
}

async function scheduleNativeReminder(idNum, title, body, triggerDate) {
  if (!triggerDate || triggerDate <= new Date()) return;
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      await Cap.Plugins.LocalNotifications.schedule({
        notifications: [{
          id: idNum,
          title,
          body,
          schedule: { at: triggerDate }
        }]
      });
    } catch (e) {}
  }
}

// ===== Init =====
function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
  initCapacitorNative();
  checkPinOnStartup();
  applySettingsUI();
  applyV10DisplaySettings();

  const today = getLocalDateStr();
  const nowLocal = getLocalDateTimeStr();
  ['gDate', 'mDate', 'fDate', 'jDate', 'docDate', 'expDate'].forEach(id => {
    if (document.getElementById(id)) document.getElementById(id).value = today;
  });
  if (document.getElementById('dTime')) document.getElementById('dTime').value = nowLocal;
  if (document.getElementById('hTime')) document.getElementById('hTime').value = nowLocal;
  if (document.getElementById('todayDateBadge')) document.getElementById('todayDateBadge').textContent = today;

  const savedSleepStart = localStorage.getItem('babycare_active_sleep_start');
  if (savedSleepStart) {
    sleepTimer.startTime = parseInt(savedSleepStart, 10);
    startSleepIntervalUI();
  }

  setInterval(() => {
    renderPredictors();
    renderMedCooldown();
  }, 60000);

  if (store.children.length === 0) {
    renderNoChildWelcomeState();
  } else {
    if (!store.activeChildId) store.activeChildId = store.children[0].id;
    renderAll();
    checkVaccineReminders();
    checkBackupReminder();
    runWeeklyAutoBackupCheck();
  }
  registerRepeatingAlarmActionListeners();
  onDailyTypeChange();
  drawMilestoneCardCanvas();
}

function getActiveChild() {
  return store.children.find(c => c.id === store.activeChildId);
}

function calculateAgeText(dobStr) {
  const dob = new Date(dobStr);
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += 30; }
  if (months < 0) return 'မမွေးဖွားသေးပါ';
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years > 0) return `${years} နှစ် ${remMonths} လ (${days} ရက်)`;
  if (remMonths === 0) return `မွေးကင်းစ (${days} ရက်သား)`;
  return `${remMonths} လ နှင့် ${days} ရက်`;
}

function getAgeInMonths(dobStr, targetDateStr = null) {
  const dob = new Date(dobStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();
  const diffDays = (target - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, +(diffDays / 30.4375).toFixed(1));
}

function getAgeInWeeks(dobStr) {
  const dob = new Date(dobStr);
  const diffDays = (new Date() - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, Math.floor(diffDays / 7));
}

function addMonthsToDate(dobStr, months) {
  const d = new Date(dobStr);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split('T')[0];
}

// ===== Child Photo Upload =====
function handleChildPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 200;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      tempPhotoBase64 = canvas.toDataURL('image/jpeg', 0.8);
      updatePhotoPreviewUI(tempPhotoBase64);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function updatePhotoPreviewUI(photoData) {
  const preview = document.getElementById('cPhotoPreview');
  const placeholder = document.getElementById('cPhotoPlaceholder');
  const removeBtn = document.getElementById('btnRemovePhoto');
  if (photoData) {
    preview.src = photoData;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    removeBtn.style.display = 'inline-block';
  } else {
    preview.src = '';
    preview.style.display = 'none';
    placeholder.style.display = 'flex';
    removeBtn.style.display = 'none';
  }
}

function removeChildPhoto() {
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
}

// ===== Child Management =====
function openChildModal(isFirst = false) {
  document.getElementById('editChildId').value = '';
  document.getElementById('modalTitle').innerText = isFirst ? '👶 ပထမဆုံး ကလေးအချက်အလက် ထည့်သွင်းပါ' : '👶 ကလေးအသစ် ထည့်သွင်းရန်';
  document.getElementById('cName').value = '';
  document.getElementById('cDob').value = getLocalDateStr();
  document.getElementById('cGender').value = 'boy';
  document.getElementById('cBlood').value = 'မသိရသေး';
  document.getElementById('cBirthWeight').value = '';
  document.getElementById('cAllergy').value = '';
  document.getElementById('deleteChildBtn').style.display = 'none';
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
  document.getElementById('childModal').classList.add('open');
}

function editCurrentChild() {
  const child = getActiveChild();
  if (!child) {
    renderNoChildWelcomeState();
    return;
  }
  document.getElementById('editChildId').value = child.id;
  document.getElementById('modalTitle').innerText = '✏️ ကလေးအချက်အလက် ပြင်ဆင်ရန်';
  document.getElementById('cName').value = child.name;
  document.getElementById('cDob').value = child.dob;
  document.getElementById('cGender').value = child.gender;
  document.getElementById('cBlood').value = child.blood;
  document.getElementById('cBirthWeight').value = child.birthWeight || '';
  document.getElementById('cAllergy').value = child.allergy || '';
  document.getElementById('deleteChildBtn').style.display = store.children.length > 1 ? 'block' : 'none';
  tempPhotoBase64 = child.photo || null;
  updatePhotoPreviewUI(tempPhotoBase64);
  document.getElementById('childModal').classList.add('open');
}

function closeChildModal() {
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) renderNoChildWelcomeState();
}

function saveChild() {
  const name = document.getElementById('cName').value.trim();
  const dob = document.getElementById('cDob').value;
  if (!name || !dob) {
    alert('ကလေးအမည်နှင့် မွေးသက္ကရာဇ် မဖြစ်မနေ ဖြည့်စွက်ပါ။');
    return;
  }
  if (new Date(dob) > new Date()) {
    alert('မွေးသက္ကရာဇ်သည် အနာဂတ်ရက် မဖြစ်ရပါ။');
    return;
  }
  const editId = document.getElementById('editChildId').value;
  const gender = document.getElementById('cGender').value;
  const blood = document.getElementById('cBlood').value;
  const birthWeight = parseFloat(document.getElementById('cBirthWeight').value) || null;
  const allergy = document.getElementById('cAllergy').value.trim() || 'မရှိပါ';

  if (editId) {
    const child = store.children.find(c => c.id === editId);
    Object.assign(child, { name, dob, gender, blood, birthWeight, allergy, photo: tempPhotoBase64 });
  } else {
    const newChild = {
      id: 'c_' + Date.now(),
      name, dob, gender, blood, birthWeight, allergy,
      photo: tempPhotoBase64,
      milkStashMl: 0,
      stockItems: [],
      vaccinesDone: {},
      growthLogs: birthWeight ? [{ id: 'g_birth', date: dob, weight: birthWeight, height: null, head: null }] : [],
      dailyLogs: [],
      milestonesDone: {},
      teethErupted: {},
      foodTrials: [],
      doctorVisits: [],
      jaundiceLogs: [],
      memoryNotes: [],
      healthLogs: []
    };
    store.children.push(newChild);
    store.activeChildId = newChild.id;
  }
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  renderAll();
  checkVaccineReminders();
  showToast('✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ');
}

function deleteCurrentChild() {
  if (!confirm('ဤကလေး၏ မှတ်တမ်းအားလုံးကို ဖျက်ပစ်ရန် သေချာပါသလား?')) return;
  store.children = store.children.filter(c => c.id !== store.activeChildId);
  store.activeChildId = store.children[0]?.id || null;
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) renderNoChildWelcomeState();
  else renderAll();
}

function switchChild() {
  store.activeChildId = document.getElementById('childSelect').value;
  saveStore();
  renderAll();
  checkVaccineReminders();
}

function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  btn.classList.add('active');
  if (tabName === 'growth') { renderGrowth(); renderDiaperSizePredictor(); }
  if (tabName === 'daily') renderDaily();
  if (tabName === 'milestones') { renderMilestones(); drawMilestoneCardCanvas(); }
  if (tabName === 'health') { renderHealth(); updateDoseHint(); }
}

// ===== Supply & Stock Tracker (Diaper, Formula, Medicine) =====
function addStockItem() {
  const child = getActiveChild();
  const name = document.getElementById('stkName').value.trim();
  const qty = parseInt(document.getElementById('stkQty').value, 10);
  const unit = document.getElementById('stkUnit').value.trim() || 'ခု';
  const minQty = parseInt(document.getElementById('stkMin').value, 10) || 5;
  if (!name || isNaN(qty)) {
    alert('ပစ္စည်းအမည်နှင့် လက်ကျန်အရေအတွက် ဖြည့်ပါ။');
    return;
  }
  child.stockItems = child.stockItems || [];
  child.stockItems.unshift({ id: 'stk_' + Date.now(), name, qty, unit, minQty });
  saveStore();
  document.getElementById('stkName').value = '';
  document.getElementById('stkQty').value = '';
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderGearInventory();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
  initV17Suite();
  initV18Suite();
  showToast(`📦 ${name} လက်ကျန်စာရင်း ထည့်ပြီးပါပြီ`);
}

function adjustStockQty(id, delta) {
  const child = getActiveChild();
  const item = (child.stockItems || []).find(s => s.id === id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  saveStore();
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderGearInventory();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function deleteStockItem(id) {
  if (!confirm('ဤပစ္စည်းစာရင်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.stockItems = (child.stockItems || []).filter(s => s.id !== id);
  saveStore();
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderGearInventory();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function renderStockItems() {
  const child = getActiveChild();
  if (!child) return;
  const items = child.stockItems || [];
  const lowItems = items.filter(i => i.qty <= i.minQty);

  const alertBanner = document.getElementById('stockAlertBanner');
  if (alertBanner) {
    alertBanner.innerHTML = lowItems.length === 0 ? '' : `
      <div class="reminder-banner" style="background:#fee2e2; border-color:#f87171; color:#991b1b;">
        <strong>📦 လက်ကျန်နည်းနေပြီ (ကြိုဝယ်ရန်):</strong> ${lowItems.map(i => `${i.name} (${i.qty} ${i.unit} သာကျန်)`).join(' · ')}
      </div>`;
  }

  const listEl = document.getElementById('stockItemList');
  if (!listEl) return;
  listEl.innerHTML = items.length === 0 ? '' : items.map(s => {
    const isLow = s.qty <= s.minQty;
    return `
      <div class="list-item" style="align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">${s.name} ${isLow ? '<span class="badge badge-danger">နည်းနေပြီ</span>' : ''}</div>
          <div style="font-size:0.82rem; color:var(--muted);">လက်ကျန်: <strong>${s.qty} ${s.unit}</strong></div>
        </div>
        <div style="display:flex; gap:5px; align-items:center;">
          <button class="btn-sm" style="background:var(--warning);" onclick="adjustStockQty('${s.id}', -1)">-1</button>
          <button class="btn-sm" style="background:var(--success);" onclick="adjustStockQty('${s.id}', 1)">+1</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteStockItem('${s.id}')">✕</button>
        </div>
      </div>`;
  }).join('');
}

// ===== Monthly Photo Milestone Card Generator =====
function handleMilestoneCardPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      milestoneCardImg = img;
      drawMilestoneCardCanvas();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function drawMilestoneCardCanvas() {
  const canvas = document.getElementById('milestoneCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const child = getActiveChild();

  // Gradient Frame Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#e0f2fe');
  grad.addColorStop(0.5, '#fdf2f8');
  grad.addColorStop(1, '#fef3c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Decorative Border
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // Photo Box on Left
  const px = 38, py = 45, pSize = 230;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(px - 6, py - 6, pSize + 12, pSize + 12);

  if (milestoneCardImg) {
    const minSide = Math.min(milestoneCardImg.width, milestoneCardImg.height);
    const sx = (milestoneCardImg.width - minSide) / 2;
    const sy = (milestoneCardImg.height - minSide) / 2;
    ctx.drawImage(milestoneCardImg, sx, sy, minSide, minSide, px, py, pSize, pSize);
  } else {
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(px, py, pSize, pSize);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👶 ဓာတ်ပုံရွေးပါ', px + pSize / 2, py + pSize / 2);
  }

  // Right Side Text Details
  ctx.textAlign = 'left';
  const tx = 295;
  const titleTxt = document.getElementById('mcTitle')?.value.trim() || 'လပြည့် အမှတ်တရ';
  const noteTxt = document.getElementById('mcNote')?.value.trim() || 'ကျန်းမာပျော်ရွှင်စွာ ကြီးပြင်းလာပါပြီ';
  const cName = child ? child.name : 'ရင်သွေးလေး';
  const latestW = (child?.growthLogs || []).filter(g => g.weight != null).slice(-1)[0];
  const latestH = (child?.growthLogs || []).filter(g => g.height != null).slice(-1)[0];

  ctx.fillStyle = '#be185d';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(titleTxt, tx, 80);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`👶 ${cName}`, tx, 120);

  ctx.fillStyle = '#334155';
  ctx.font = '16px sans-serif';
  if (child) ctx.fillText(`🎂 မွေးနေ့: ${child.dob}`, tx, 155);
  if (latestW) ctx.fillText(`⚖️ ကိုယ်အလေးချိန်: ${latestW.weight} kg`, tx, 185);
  if (latestH) ctx.fillText(`📏 အရပ်အမြင့်: ${latestH.height} cm`, tx, 215);

  // Bottom Note Box
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(38, 305, W - 76, 75);
  ctx.fillStyle = '#0369a1';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`✨ ${noteTxt}`, 54, 348);
}

function downloadMilestoneCard() {
  drawMilestoneCardCanvas();
  const canvas = document.getElementById('milestoneCardCanvas');
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `milestone-card-${getLocalDateStr()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('📸 Milestone Card ပုံ သိမ်းဆည်းပြီးပါပြီ');
}

// ===== Mom Care & Postpartum Check-in =====
function addMomWaterGlass() {
  const today = getLocalDateStr();
  store.momWaterByDate[today] = (store.momWaterByDate[today] || 0) + 1;
  saveStore();
  renderMomCare();
  showToast(`💧 မေမေ ရေ ${store.momWaterByDate[today]} ခွက်မြောက် သောက်ပြီးပါပြီ`);
}

function saveMomCheckin() {
  const mood = document.getElementById('momMood').value;
  const note = document.getElementById('momNote').value.trim();
  store.momCareLogs.unshift({
    id: 'mom_' + Date.now(),
    time: getLocalDateTimeStr().replace('T', ' '),
    mood,
    note
  });
  saveStore();
  document.getElementById('momNote').value = '';
  renderMomCare();
  showToast('🌸 မိခင်ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteMomCheckin(id) {
  store.momCareLogs = (store.momCareLogs || []).filter(m => m.id !== id);
  saveStore();
  renderMomCare();
}

function renderMomCare() {
  const today = getLocalDateStr();
  const count = store.momWaterByDate[today] || 0;
  const waterEl = document.getElementById('momWaterCountDisplay');
  if (waterEl) waterEl.textContent = `${count} / 8 ခွက်`;

  const listEl = document.getElementById('momCheckinList');
  if (!listEl) return;
  const logs = store.momCareLogs || [];
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 10).map(m => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${m.mood} · <span style="color:var(--muted); font-size:0.78rem;">${m.time}</span></div>
        ${m.note ? `<div style="font-size:0.82rem; color:var(--muted);">${m.note}</div>` : ''}
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMomCheckin('${m.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== Emergency Hospital & Doctor Directory =====
function addEmergencyContact() {
  const name = document.getElementById('emgName').value.trim();
  const phone = document.getElementById('emgPhone').value.trim();
  if (!name || !phone) {
    alert('ဆရာဝန်/ဆေးရုံအမည်နှင့် ဖုန်းနံပါတ် ဖြည့်ပါ။');
    return;
  }
  store.emergencyContacts.unshift({ id: 'emg_' + Date.now(), name, phone, isDefault: false });
  saveStore();
  document.getElementById('emgName').value = '';
  document.getElementById('emgPhone').value = '';
  renderEmergencyContacts();
  showToast('🚑 အရေးပေါ် ဖုန်းနံပါတ် ထည့်ပြီးပါပြီ');
}

function deleteEmergencyContact(id) {
  store.emergencyContacts = (store.emergencyContacts || []).filter(c => c.id !== id);
  saveStore();
  renderEmergencyContacts();
}

function renderEmergencyContacts() {
  const listEl = document.getElementById('emergencyContactList');
  if (!listEl) return;
  const allContacts = [...(store.emergencyContacts || []), ...DEFAULT_EMERGENCY_HOSPITALS];
  listEl.innerHTML = allContacts.map(c => `
    <div class="list-item" style="align-items:center;">
      <div>
        <div style="font-weight:700; font-size:0.88rem;">${c.name}</div>
        <div style="font-size:0.82rem; color:var(--muted);">📞 ${c.phone}</div>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <a href="tel:${c.phone}" class="call-btn">📞 ဖုန်းခေါ်ရန်</a>
        ${!c.isDefault ? `<button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteEmergencyContact('${c.id}')">ဖျက်</button>` : ''}
      </div>
    </div>`).join('');
}

// ===== Global Search & Age-Based Care Guide Modals =====
function openSearchModal() {
  document.getElementById('globalSearchInput').value = '';
  document.getElementById('globalSearchResults').innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
  document.getElementById('searchModal').classList.add('open');
  setTimeout(() => document.getElementById('globalSearchInput').focus(), 100);
}
function closeSearchModal() {
  document.getElementById('searchModal').classList.remove('open');
}

function runGlobalSearch() {
  const q = document.getElementById('globalSearchInput').value.trim().toLowerCase();
  const resEl = document.getElementById('globalSearchResults');
  if (!q) {
    resEl.innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
    return;
  }
  const child = getActiveChild();
  if (!child) return;

  let results = [];
  (child.dailyLogs || []).forEach(d => {
    if ((d.type + ' ' + d.detail + ' ' + d.time).toLowerCase().includes(q)) {
      results.push({ tag: '🍼 နေ့စဉ်', title: `${d.type} (${d.time})`, sub: d.detail });
    }
  });
  (child.healthLogs || []).forEach(h => {
    if ((h.med + ' ' + (h.displayTemp || '') + ' ' + h.time).toLowerCase().includes(q)) {
      results.push({ tag: '💊 ဆေး/အဖျား', title: `${h.time} ${h.displayTemp || ''}`, sub: h.med });
    }
  });
  (child.foodTrials || []).forEach(f => {
    if ((f.name + ' ' + f.note + ' ' + f.date).toLowerCase().includes(q)) {
      results.push({ tag: '🥣 အစားအစာ', title: `${f.name} (${f.date})`, sub: f.note || f.reaction });
    }
  });
  (child.doctorVisits || []).forEach(v => {
    if ((v.docName + ' ' + v.diag + ' ' + v.date).toLowerCase().includes(q)) {
      results.push({ tag: '🩺 ဆေးခန်း', title: `${v.date} · ${v.docName}`, sub: v.diag });
    }
  });
  (child.memoryNotes || []).forEach(m => {
    if ((m.note + ' ' + m.date).toLowerCase().includes(q)) {
      results.push({ tag: '📝 အမှတ်တရ', title: m.date, sub: m.note });
    }
  });

  resEl.innerHTML = results.length === 0
    ? `<div class="empty-state"><p>"${q}" နှင့် ကိုက်ညီသော မှတ်တမ်း မတွေ့ပါ</p></div>`
    : results.map(r => `
      <div class="list-item">
        <div>
          <span class="badge badge-info">${r.tag}</span>
          <strong style="font-size:0.86rem; margin-left:4px;">${r.title}</strong>
          <div style="font-size:0.82rem; color:var(--muted); margin-top:2px;">${r.sub || '-'}</div>
        </div>
      </div>`).join('');
}

function openGuideModal() {
  const child = getActiveChild();
  const ageM = child ? getAgeInMonths(child.dob) : 0;
  const isEn = store.settings?.lang === 'en';
  const container = document.getElementById('ageGuideContent');
  container.innerHTML = AGE_CARE_GUIDES.map(g => {
    const isCurrent = ageM >= g.minM && ageM < g.maxM;
    const title = isEn ? g.titleEn : g.title;
    const sleep = isEn ? g.sleepEn : g.sleep;
    const feed = isEn ? g.feedEn : g.feed;
    const play = isEn ? g.playEn : g.play;
    const safety = isEn ? g.safetyEn : g.safety;
    const redFlag = isEn ? g.redFlagEn : g.redFlag;
    return `
      <div class="guide-card ${isCurrent ? 'current-age' : ''}" style="margin-bottom:10px;">
        <div style="font-weight:700; color:var(--primary); margin-bottom:6px; font-size:0.92rem;">
          ${title} ${isCurrent ? `<span class="badge badge-success">${isEn ? 'Current Age' : 'လက်ရှိအသက်အရွယ်'}</span>` : ''}
        </div>
        <div><strong>😴 ${isEn ? 'Sleep' : 'အိပ်စက်ချိန်'}:</strong> ${sleep}</div>
        <div style="margin-top:4px;"><strong>🍼 ${isEn ? 'Nutrition' : 'အာဟာရနှင့် အစားအစာ'}:</strong> ${feed}</div>
        <div style="margin-top:4px;"><strong>🧸 ${isEn ? 'Play & Stimulation' : 'ကစားနည်းနှင့် ဖွံ့ဖြိုးမှု'}:</strong> ${play}</div>
        <div style="margin-top:4px;"><strong>🛡️ ${isEn ? 'Safety & Hygiene' : 'ဘေးကင်းရေးနှင့် ကျန်းမာရေး'}:</strong> ${safety}</div>
        <div style="margin-top:5px; padding:5px 8px; border-radius:6px; background:rgba(239,68,68,0.12); color:var(--danger); font-size:0.8rem;">
          <strong>🚨 ${isEn ? 'When to See a Doctor' : 'ဆရာဝန် အမြန်ပြသင့်သည့် လက္ခဏာ'}:</strong> ${redFlag}
        </div>
      </div>`;
  }).join('');
  document.getElementById('guideModal').classList.add('open');
}
function closeGuideModal() {
  document.getElementById('guideModal').classList.remove('open');
}


function renderWeeklyCareTip(child) {
  const el = document.getElementById('weeklyCareTipCard');
  if (!el || !child) return;
  const ageW = getAgeInWeeks(child.dob);
  const tip = WEEKLY_CARE_TIPS.find(t => ageW <= t.maxW) || WEEKLY_CARE_TIPS[WEEKLY_CARE_TIPS.length - 1];
  el.innerHTML = `
    <div class="weekly-tip-card">
      <div style="font-weight:700; margin-bottom:3px;">💡 ${tip.title} (အသက် ${ageW} ပတ်)</div>
      <div><strong>🧸 ကစားနည်း:</strong> ${tip.play}</div>
      <div style="margin-top:2px;"><strong>🩺 ကျန်းမာရေး:</strong> ${tip.health}</div>
    </div>`;
}

// ===== Wonder Weeks, Doctor Follow-up & Backup Reminders =====
function renderWonderWeeksBanner(child) {
  const el = document.getElementById('wonderWeekBanner');
  if (!el || !child) return;
  const ageWeeks = getAgeInWeeks(child.dob);
  const activeLeap = WONDER_WEEKS.find(w => Math.abs(w.week - ageWeeks) <= 1);
  if (!activeLeap) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = `
    <div class="wonder-banner">
      <strong>🧠 Wonder Week အသိပေးချက် (အသက် ${ageWeeks} ပတ်):</strong> ${activeLeap.title}<br>
      <span style="font-size:0.8rem;">${activeLeap.desc}</span>
    </div>`;
}

function renderDoctorFollowupBanner(child) {
  const el = document.getElementById('doctorFollowupBanner');
  if (!el || !child) return;
  const today = getLocalDateStr();
  const upcoming = (child.doctorVisits || []).filter(v => v.followup && v.followup >= today);
  if (upcoming.length === 0) {
    el.innerHTML = '';
    return;
  }
  upcoming.sort((a, b) => new Date(a.followup) - new Date(b.followup));
  const nextV = upcoming[0];
  el.innerHTML = `
    <div class="reminder-banner" style="background:var(--primary-light); border-color:var(--primary); color:var(--text);">
      <strong>🩺 ဆေးခန်းပြန်ပြရမည့် ရက်ချိန်း:</strong> ${nextV.followup} (${nextV.docName || 'ဆေးခန်း'})
    </div>`;
}

function checkBackupReminder() {
  const banner = document.getElementById('backupReminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  const totalRecords = (child?.dailyLogs?.length || 0) + (child?.growthLogs?.length || 0) + (child?.healthLogs?.length || 0);
  if (totalRecords < 5) {
    banner.innerHTML = '';
    return;
  }
  const lastB = store.lastBackupAt ? new Date(store.lastBackupAt) : null;
  const daysSince = lastB ? (Date.now() - lastB.getTime()) / (1000 * 60 * 60 * 24) : 999;
  if (daysSince >= 7) {
    banner.innerHTML = `
      <div class="reminder-banner" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span>💾 မှတ်တမ်းများ စိတ်ချရစေရန် Backup သိမ်းထားပါ။</span>
        <button class="btn-sm" style="background:var(--warning); color:white;" onclick="openSettings()">Backup သိမ်းမည်</button>
      </div>`;
  } else {
    banner.innerHTML = '';
  }
}

// ===== Render All =====
function renderAll() {
  applySettingsUI();
  applyV10DisplaySettings();
  const select = document.getElementById('childSelect');
  select.innerHTML = store.children.map(c =>
    `<option value="${c.id}" ${c.id === store.activeChildId ? 'selected' : ''}>${c.gender === 'boy' ? '👦' : '👧'} ${c.name}</option>`
  ).join('');

  const child = getActiveChild();
  if (!child) return;
  if (typeof renderMicronutrientLogs === 'function') renderMicronutrientLogs();

  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone[v.id]);
  const nextVacText = nextVac
    ? `${nextVac.ageLabel} (${addMonthsToDate(child.dob, nextVac.ageMonths)})`
    : 'ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ ✅';

  const avatarHtml = child.photo
    ? `<img src="${child.photo}" class="avatar-img" alt="${child.name}" />`
    : `<div class="avatar-fallback">${child.gender === 'boy' ? '👦' : '👧'}</div>`;

  document.getElementById('profileSummaryCard').innerHTML = `
    <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
      ${avatarHtml}
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-size:1.12rem; font-weight:700;">${child.name}</div>
          <span class="badge badge-info">သွေး: ${child.blood}</span>
        </div>
        <div style="font-size:0.83rem; color:var(--muted);">အသက် - ${calculateAgeText(child.dob)}</div>
        <div style="font-size:0.78rem; color:var(--muted);">မွေးနေ့ - ${child.dob}</div>
      </div>
    </div>
    <div style="font-size:0.82rem; background:var(--bg); padding:8px 10px; border-radius:10px; border:1px solid var(--border);">
      <div><strong>💉 နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> <span style="color:var(--primary); font-weight:700;">${nextVacText}</span></div>
      <div style="margin-top:2px;"><strong>⚠️ ဓာတ်မတည့်မှု:</strong> ${child.allergy}</div>
    </div>
  `;

  renderWonderWeeksBanner(child);
  renderWeeklyCareTip(child);
  renderDoctorFollowupBanner(child);
  renderDaily();
  renderVaccines();
  renderGrowth();
  renderMilestones();
  renderHealth();
  updateDoseHint();
}

// ===== Last Breast Side Indicator =====
function updateLastBreastIndicator() {
  const el = document.getElementById('lastBreastHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.dailyLogs || []).filter(l => l.type === 'မိခင်နို့တိုက်');
  if (logs.length === 0) {
    el.textContent = '🤱 ပထမဆုံး အကြိမ် နို့တိုက်မှတ်တမ်း စတင်နိုင်ပါသည်';
    return;
  }
  const latest = logs[0];
  const det = latest.detail || '';
  const hasLeft = det.includes('ဘယ်');
  const hasRight = det.includes('ညာ');
  if (hasLeft && !hasRight) {
    el.textContent = `👈 နောက်ဆုံးတိုက်ခဲ့သည်: ဘယ်ဘက် (${latest.time.slice(11,16)}) → ဒီတစ်ခါ ညာဘက် တိုက်ရန် အကြံပြုပါသည်`;
  } else if (hasRight && !hasLeft) {
    el.textContent = `👉 နောက်ဆုံးတိုက်ခဲ့သည်: ညာဘက် (${latest.time.slice(11,16)}) → ဒီတစ်ခါ ဘယ်ဘက် တိုက်ရန် အကြံပြုပါသည်`;
  } else {
    el.textContent = `🤱 နောက်ဆုံးနို့တိုက်ချိန်: ${latest.time.slice(11,16)} (${det})`;
  }
}

// ===== Smart Predictors: Next Feeding & SweetSpot Nap =====
function getRecommendedWakeWindowMin(ageMonths) {
  if (ageMonths < 1) return 50;
  if (ageMonths < 2) return 60;
  if (ageMonths < 3) return 80;
  if (ageMonths < 5) return 105;
  if (ageMonths < 7) return 135;
  if (ageMonths < 10) return 180;
  if (ageMonths < 15) return 210;
  return 270;
}

function renderPredictors() {
  const child = getActiveChild();
  if (!child) return;

  const feedEl = document.getElementById('nextFeedingBanner');
  if (feedEl) {
    const feedLogs = (child.dailyLogs || []).filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
    if (feedLogs.length === 0) {
      feedEl.className = 'feeding-countdown-card';
      feedEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">🍼 နောက်ဆုံးနို့တိုက်ချိန်</div>
        <div style="font-size:0.86rem; font-weight:700; margin-top:2px;">မှတ်တမ်းမရှိသေးပါ</div>
      `;
    } else {
      const sorted = feedLogs.slice().sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      const lastDate = new Date(sorted[0].time.replace(' ', 'T'));
      const diffMin = Math.max(0, Math.floor((Date.now() - lastDate.getTime()) / 60000));
      const hrs = Math.floor(diffMin / 60);
      const mins = diffMin % 60;
      const isOverdue = hrs >= 3;
      feedEl.className = isOverdue ? 'feeding-countdown-card overdue' : 'feeding-countdown-card';
      feedEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">${isOverdue ? '⏰ နို့တိုက်ချိန်တန်ပြီ' : '🍼 နို့တိုက်ပြီးချိန်'}</div>
        <div style="font-size:0.9rem; font-weight:700; margin-top:2px;">${hrs > 0 ? `${hrs}နာရီ ` : ''}${mins}မိနစ် ကြာပြီ</div>
        <div style="font-size:0.72rem; color:var(--muted);">နောက်ဆုံး: ${sorted[0].time.slice(11, 16)}</div>
      `;
    }
  }

  const napEl = document.getElementById('sweetSpotNapBanner');
  if (napEl) {
    const wakeLogs = (child.dailyLogs || []).filter(l => l.type === 'နိုးထချိန်' || l.type === 'အိပ်ချိန်');
    const ageM = getAgeInMonths(child.dob);
    const wakeWinMin = getRecommendedWakeWindowMin(ageM);

    if (wakeLogs.length === 0) {
      napEl.className = 'nap-predictor-card';
      napEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">😴 SweetSpot အိပ်ချိန်</div>
        <div style="font-size:0.86rem; font-weight:700; margin-top:2px;">~${wakeWinMin} မိနစ်ခြား သိပ်ပါ</div>
        <div style="font-size:0.72rem; color:var(--muted);">နိုးထချိန် မှတ်ထားပါ</div>
      `;
    } else {
      const sorted = wakeLogs.slice().sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      const lastWakeDate = new Date(sorted[0].time.replace(' ', 'T'));
      const nextNapDate = new Date(lastWakeDate.getTime() + wakeWinMin * 60000);
      const minsLeft = Math.round((nextNapDate.getTime() - Date.now()) / 60000);
      const nextTimeStr = `${String(nextNapDate.getHours()).padStart(2, '0')}:${String(nextNapDate.getMinutes()).padStart(2, '0')}`;
      const isNapTime = minsLeft <= 10;

      napEl.className = isNapTime ? 'nap-predictor-card nap-now' : 'nap-predictor-card';
      napEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">${isNapTime ? '🌙 ပြန်သိပ်သင့်ချိန်!' : '😴 SweetSpot အိပ်ချိန်'}</div>
        <div style="font-size:0.9rem; font-weight:700; margin-top:2px;">${nextTimeStr} ဝန်းကျင်</div>
        <div style="font-size:0.72rem; color:var(--muted);">${minsLeft > 0 ? `နောက် ${minsLeft} မိနစ်အတွင်း` : 'အိပ်ချိန်ရောက်နေပါပြီ'}</div>
      `;
    }
  }
}

// ===== One-Tap Instant Log with Toast & Vibration =====
function instantLog(type, detailText) {
  const child = getActiveChild();
  if (!child) return;
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  const isTwinBatch = document.getElementById('twinBatchCheckbox')?.checked && store.children.length > 1;
  const targets = isTwinBatch ? store.children : [child];
  targets.forEach((tChild, idx) => {
    tChild.dailyLogs.unshift({
      id: 'd_' + (Date.now() + idx),
      type,
      time: nowStr,
      detail: detailText,
      rawDetail: detailText
    });
  });
  saveStore();
  renderDaily();
  showToast(`✅ ${type} မှတ်တမ်းဝင်သွားပါပြီ (${nowStr.slice(11, 16)})`);
}

// ===== Timers: Nursing, Sleep, Tummy Time, Pumping & White Noise =====
function switchTimerMode(mode) {
  const map = {
    nursing: ['btnTimerNursing', 'nursingTimerBox'],
    sleep: ['btnTimerSleep', 'sleepTimerBox'],
    tummy: ['btnTimerTummy', 'tummyTimerBox'],
    pump: ['btnTimerPump', 'pumpTimerBox'],
    noise: ['btnTimerNoise', 'noiseTimerBox']
  };
  Object.keys(map).forEach(m => {
    document.getElementById(map[m][0])?.classList.toggle('active', mode === m);
    const box = document.getElementById(map[m][1]);
    if (box) box.style.display = mode === m ? 'block' : 'none';
  });
  if (mode === 'pump') updateMilkStashUI();
  if (mode === 'nursing') updateLastBreastIndicator();
}

function formatMMSS(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function toggleNursingSide(side) {
  if (nursingTimer.activeSide === side) {
    clearInterval(nursingTimer.intervalId);
    nursingTimer.activeSide = null;
    updateNursingTimerUI();
    return;
  }
  clearInterval(nursingTimer.intervalId);
  nursingTimer.activeSide = side;
  nursingTimer.intervalId = setInterval(() => {
    if (nursingTimer.activeSide === 'left') nursingTimer.leftSec++;
    if (nursingTimer.activeSide === 'right') nursingTimer.rightSec++;
    updateNursingTimerUI();
  }, 1000);
  updateNursingTimerUI();
}

function updateNursingTimerUI() {
  document.getElementById('leftTimerDisplay').textContent = formatMMSS(nursingTimer.leftSec);
  document.getElementById('rightTimerDisplay').textContent = formatMMSS(nursingTimer.rightSec);
  const btnL = document.getElementById('btnLeftTimer');
  const btnR = document.getElementById('btnRightTimer');
  btnL.classList.toggle('running', nursingTimer.activeSide === 'left');
  btnR.classList.toggle('running', nursingTimer.activeSide === 'right');
  document.getElementById('leftTimerState').textContent = nursingTimer.activeSide === 'left' ? '⏸ ရပ်မည်' : '▶ စတင်';
  document.getElementById('rightTimerState').textContent = nursingTimer.activeSide === 'right' ? '⏸ ရပ်မည်' : '▶ စတင်';
}

function resetNursingTimer() {
  clearInterval(nursingTimer.intervalId);
  nursingTimer = { leftSec: 0, rightSec: 0, activeSide: null, intervalId: null };
  updateNursingTimerUI();
}

function saveNursingTimer() {
  if (nursingTimer.leftSec === 0 && nursingTimer.rightSec === 0) {
    alert('ဘယ်ဘက် သို့မဟုတ် ညာဘက် ခလုတ်ကို နှိပ်ပြီး အချိန်အရင်မှတ်ပါ။');
    return;
  }
  const child = getActiveChild();
  const lMin = Math.max(1, Math.round(nursingTimer.leftSec / 60));
  const rMin = Math.max(1, Math.round(nursingTimer.rightSec / 60));
  let parts = [];
  if (nursingTimer.leftSec > 0) parts.push(`ဘယ် ${lMin} မိနစ် (${formatMMSS(nursingTimer.leftSec)})`);
  if (nursingTimer.rightSec > 0) parts.push(`ညာ ${rMin} မိနစ် (${formatMMSS(nursingTimer.rightSec)})`);

  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'မိခင်နို့တိုက်',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: parts.join(' + '),
    durationMin: Math.round((nursingTimer.leftSec + nursingTimer.rightSec) / 60)
  });
  saveStore();
  resetNursingTimer();
  renderDaily();
  showToast('🤱 နို့တိုက်ချိန် မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function toggleSleepTimer() {
  if (!sleepTimer.startTime) {
    sleepTimer.startTime = Date.now();
    localStorage.setItem('babycare_active_sleep_start', String(sleepTimer.startTime));
    startSleepIntervalUI();
    showToast('😴 အိပ်စက်ချိန် စတင်မှတ်သားနေပါပြီ');
  }
}

function startSleepIntervalUI() {
  document.getElementById('btnToggleSleep').style.display = 'none';
  document.getElementById('btnSaveSleep').style.display = 'block';
  document.getElementById('sleepStatusText').textContent = '🌙 ကလေး အိပ်ပျော်နေပါသည်...';
  const tick = () => {
    const sec = Math.floor((Date.now() - sleepTimer.startTime) / 1000);
    sleepTimer.elapsedSec = sec;
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    document.getElementById('sleepTimerDisplay').textContent = `${h}:${m}:${s}`;
  };
  tick();
  clearInterval(sleepTimer.intervalId);
  sleepTimer.intervalId = setInterval(tick, 1000);
}

function saveSleepTimer() {
  if (!sleepTimer.startTime) return;
  clearInterval(sleepTimer.intervalId);
  const totalMin = Math.max(1, Math.round((Date.now() - sleepTimer.startTime) / 60000));
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const durText = hrs > 0 ? `${hrs} နာရီ ${mins} မိနစ်` : `${mins} မိနစ်`;

  const child = getActiveChild();
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'အိပ်ချိန်',
    time: nowStr,
    detail: `ကြာချိန် - ${durText} (နိုးထချိန်)`,
    sleepMin: totalMin
  });
  saveStore();

  localStorage.removeItem('babycare_active_sleep_start');
  sleepTimer = { startTime: null, elapsedSec: 0, intervalId: null };
  document.getElementById('sleepTimerDisplay').textContent = '00:00:00';
  document.getElementById('sleepStatusText').textContent = 'အိပ်ချိန် စတင်မှတ်သားရန် ခလုတ်နှိပ်ပါ';
  document.getElementById('btnToggleSleep').style.display = 'block';
  document.getElementById('btnSaveSleep').style.display = 'none';
  renderDaily();
  showToast(`😴 အိပ်ချိန် (${durText}) သိမ်းပြီးပါပြီ`);
}

// Tummy Time Timer
function toggleTummyTimer() {
  const btn = document.getElementById('btnToggleTummy');
  if (tummyTimer.intervalId) {
    clearInterval(tummyTimer.intervalId);
    tummyTimer.intervalId = null;
    btn.textContent = '▶ ဆက်လုပ်မည်';
    return;
  }
  btn.textContent = '⏸ ခဏရပ်မည်';
  tummyTimer.intervalId = setInterval(() => {
    tummyTimer.elapsedSec++;
    document.getElementById('tummyTimerDisplay').textContent = formatMMSS(tummyTimer.elapsedSec);
  }, 1000);
}

function saveTummyTimer() {
  if (tummyTimer.elapsedSec === 0) {
    alert('Tummy Time စတင်မည် ခလုတ်ကို အရင်နှိပ်ပါ။');
    return;
  }
  clearInterval(tummyTimer.intervalId);
  const mins = Math.max(1, Math.round(tummyTimer.elapsedSec / 60));
  const child = getActiveChild();
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'Tummy Time',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: `ကြာချိန် ${mins} မိနစ် (${formatMMSS(tummyTimer.elapsedSec)})`,
    tummyMin: mins
  });
  saveStore();
  tummyTimer = { startTime: null, elapsedSec: 0, intervalId: null };
  document.getElementById('tummyTimerDisplay').textContent = '00:00';
  document.getElementById('btnToggleTummy').textContent = '▶ စတင်မည်';
  renderDaily();
  showToast(`🤸 Tummy Time (${mins} မိနစ်) သိမ်းပြီးပါပြီ`);
}

// Pumping & Milk Stash
function updateMilkStashUI() {
  const child = getActiveChild();
  const el = document.getElementById('milkStashDisplay');
  if (el && child) el.textContent = `${child.milkStashMl || 0} ml`;
}

function savePumpingLog() {
  const child = getActiveChild();
  const lMl = parseFloat(document.getElementById('pumpLeftMl').value) || 0;
  const rMl = parseFloat(document.getElementById('pumpRightMl').value) || 0;
  const total = lMl + rMl;
  if (total <= 0) {
    alert('ဘယ်ဘက် သို့မဟုတ် ညာဘက် နို့ညှစ်ပမာဏ (ml) ဖြည့်ပါ။');
    return;
  }
  const addStash = document.getElementById('pumpAddToStash').checked;
  if (addStash) {
    child.milkStashMl = (child.milkStashMl || 0) + total;
  }
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'နို့ညှစ်မှတ်တမ်း',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: `စုစုပေါင်း ${total} ml (ဘယ် ${lMl}ml + ညာ ${rMl}ml)${addStash ? ' · Stash ထဲသိမ်းပြီး' : ''}`
  });
  saveStore();
  document.getElementById('pumpLeftMl').value = '';
  document.getElementById('pumpRightMl').value = '';
  updateMilkStashUI();
  renderDaily();
  showToast(`🧴 နို့ညှစ်မှတ်တမ်း (${total} ml) သိမ်းပြီးပါပြီ`);
}

function useStashMilk() {
  const child = getActiveChild();
  if (!child || (child.milkStashMl || 0) <= 0) {
    alert('ရေခဲသေတ္တာထဲတွင် နို့ဘူးလက်ကျန် မရှိပါ။');
    return;
  }
  const usedStr = prompt(`လက်ကျန် ${child.milkStashMl} ml ထဲမှ ဘယ်နှစ် ml တိုက်မလဲ?`, '90');
  const used = parseFloat(usedStr);
  if (isNaN(used) || used <= 0) return;
  child.milkStashMl = Math.max(0, child.milkStashMl - used);
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'နို့ဘူးတိုက်',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: `Stash နို့ဘူး ${used} ml တိုက်ပြီး`,
    bottleMl: used
  });
  saveStore();
  updateMilkStashUI();
  renderDaily();
  showToast(`🍼 Stash နို့ဘူး (${used} ml) မှတ်တမ်းသွင်းပြီးပါပြီ`);
}

// Offline White Noise Player + Sleep Timer
function updateNoiseAutoOffTimer() {
  clearInterval(noiseAutoOffInterval);
  const cdEl = document.getElementById('noiseCountdownText');
  const mins = parseInt(document.getElementById('noiseSleepDuration')?.value || '0', 10);
  if (!activeNoiseType || mins <= 0) {
    noiseAutoOffEnd = null;
    if (cdEl) cdEl.textContent = '';
    return;
  }
  noiseAutoOffEnd = Date.now() + mins * 60000;
  const tick = () => {
    const remSec = Math.max(0, Math.round((noiseAutoOffEnd - Date.now()) / 1000));
    if (remSec <= 0) {
      stopWhiteNoise();
      showToast('⏲️ သတ်မှတ်ချိန်ပြည့်၍ ချော့သိပ်အသံစက် ပိတ်လိုက်ပါပြီ');
      return;
    }
    const m = String(Math.floor(remSec / 60)).padStart(2, '0');
    const s = String(remSec % 60).padStart(2, '0');
    if (cdEl) cdEl.textContent = `(${m}:${s} ကျန်)`;
  };
  tick();
  noiseAutoOffInterval = setInterval(tick, 1000);
}

function toggleWhiteNoise(type) {
  if (activeNoiseType === type) {
    stopWhiteNoise();
    return;
  }
  stopWhiteNoise();
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    const bufferSize = 2 * audioCtx.sampleRate;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    const lullabyNotes = [261.63, 329.63, 392.00, 329.63, 349.23, 440.00, 392.00, 261.63];
    const lullabyDur = 4 * audioCtx.sampleRate;
    const finalBuf = type === 'lullaby' ? audioCtx.createBuffer(1, lullabyDur, audioCtx.sampleRate) : buffer;
    const targetData = finalBuf.getChannelData(0);

    for (let i = 0; i < targetData.length; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'rain' || type === 'shhh') {
        targetData[i] = white * 0.5;
      } else if (type === 'ocean') {
        targetData[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = targetData[i];
        targetData[i] *= 2.5 * (0.6 + 0.4 * Math.sin(i / (audioCtx.sampleRate * 0.8)));
      } else if (type === 'heart') {
        const beatPos = (i % Math.floor(audioCtx.sampleRate * 0.85)) / audioCtx.sampleRate;
        const thump = (beatPos < 0.08 || (beatPos > 0.16 && beatPos < 0.24)) ? Math.sin(beatPos * 180) * 0.8 : 0;
        targetData[i] = thump + white * 0.03;
      } else if (type === 'lullaby') {
        const stepLen = Math.floor(lullabyDur / lullabyNotes.length);
        const noteIdx = Math.min(lullabyNotes.length - 1, Math.floor(i / stepLen));
        const localPos = (i % stepLen) / stepLen;
        const env = Math.sin(Math.PI * localPos) * Math.exp(-localPos * 1.4);
        const freq = lullabyNotes[noteIdx];
        targetData[i] = (Math.sin(2 * Math.PI * freq * (i / audioCtx.sampleRate)) * 0.45 +
                         Math.sin(2 * Math.PI * freq * 2 * (i / audioCtx.sampleRate)) * 0.1) * env;
      }
    }

    const source = audioCtx.createBufferSource();
    source.buffer = finalBuf;
    source.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = type === 'lullaby' ? 2400 : (type === 'shhh' ? 1800 : (type === 'rain' ? 950 : 400));

    const gainNode = audioCtx.createGain();
    gainNode.gain.value = parseFloat(document.getElementById('noiseVolume')?.value || 0.35);

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start();

    activeNoiseNode = source;
    activeGainNode = gainNode;
    activeNoiseType = type;
    document.querySelectorAll('.noise-btn').forEach(b => b.classList.remove('playing'));
    document.getElementById('noise-' + type)?.classList.add('playing');
    updateNoiseAutoOffTimer();
  } catch (e) {
    alert('အသံစက် ဖွင့်မရပါ။ ဖုန်းအသံ ဖွင့်ထားခြင်း ရှိ/မရှိ စစ်ဆေးပါ။');
  }
}

function updateNoiseVolume() {
  if (activeGainNode) {
    activeGainNode.gain.value = parseFloat(document.getElementById('noiseVolume').value);
  }
}

function stopWhiteNoise() {
  clearInterval(noiseAutoOffInterval);
  noiseAutoOffEnd = null;
  const cdEl = document.getElementById('noiseCountdownText');
  if (cdEl) cdEl.textContent = '';

  if (activeNoiseNode) {
    try { activeNoiseNode.stop(); } catch (e) {}
    activeNoiseNode = null;
  }
  if (audioCtx) {
    try { audioCtx.close(); } catch (e) {}
    audioCtx = null;
  }
  activeNoiseType = null;
  document.querySelectorAll('.noise-btn').forEach(b => b.classList.remove('playing'));
}

// ===== 24-Hour Visual Timeline Grid =====
function render24hTimeline(logs, dateStr) {
  const container = document.getElementById('timeline24hGrid');
  if (!container) return;
  const dayLogs = logs.filter(l => l.time.startsWith(dateStr));

  let cellsHtml = '';
  for (let h = 0; h < 24; h++) {
    const hh = String(h).padStart(2, '0');
    const hourLogs = dayLogs.filter(l => l.time.slice(11, 13) === hh);
    const hasFeed = hourLogs.some(l => l.type.includes('နို့'));
    const hasSleep = hourLogs.some(l => l.type.includes('အိပ်') || l.type.includes('နိုး'));
    const hasDiaper = hourLogs.some(l => l.type.includes('ဆီး/ဝမ်း'));

    cellsHtml += `
      <div class="t24-cell">
        <div>${hh}</div>
        <div class="t24-dots">
          ${hasFeed ? '<span class="t24-dot dot-feed"></span>' : ''}
          ${hasSleep ? '<span class="t24-dot dot-sleep"></span>' : ''}
          ${hasDiaper ? '<span class="t24-dot dot-diaper"></span>' : ''}
        </div>
      </div>`;
  }
  container.innerHTML = cellsHtml;
}

// ===== Daily Care, Hydration Target, Day/Night Sleep & Permanent Storage =====
function quickPreset(type) {
  cancelEditDaily();
  const sel = document.getElementById('dType');
  sel.value = type;
  document.getElementById('dTime').value = getLocalDateTimeStr();
  onDailyTypeChange();
  document.getElementById('dDetail').focus();
}

function onDailyTypeChange() {
  const type = document.getElementById('dType')?.value;
  const sideGroup = document.getElementById('breastSideGroup');
  const diaperGroup = document.getElementById('diaperTypeGroup');
  const detailLabel = document.getElementById('dDetailLabel');
  if (!sideGroup) return;

  sideGroup.style.display = type === 'မိခင်နို့တိုက်' ? 'block' : 'none';
  if (diaperGroup) diaperGroup.style.display = type === 'ဆီး/ဝမ်း' ? 'block' : 'none';
  onDiaperKindChange();

  if (detailLabel) {
    if (type === 'မိခင်နို့တိုက်') detailLabel.textContent = 'ကြာချိန် (မိနစ်)';
    else if (type === 'နို့ဘူးတိုက်') detailLabel.textContent = 'ပမာဏ (ml)';
    else if (type === 'အိပ်ချိန်') detailLabel.textContent = 'ကြာချိန် (ဥပမာ - 90 မိနစ် သို့မဟုတ် 2 နာရီ)';
    else if (type === 'ဆီး/ဝမ်း') detailLabel.textContent = 'ထပ်ဆောင်း မှတ်ချက်';
    else detailLabel.textContent = 'အသေးစိတ်';
  }
}

function onDiaperKindChange() {
  const kind = document.getElementById('dDiaperKind')?.value || '';
  const colorWrap = document.getElementById('diaperColorWrap');
  if (colorWrap) {
    colorWrap.style.display = kind.includes('ဝမ်း') ? 'block' : 'none';
  }
}

function editDailyLog(id) {
  const child = getActiveChild();
  const log = child.dailyLogs.find(d => d.id === id);
  if (!log) return;

  document.getElementById('editDailyId').value = log.id;
  document.getElementById('dailyFormTitle').textContent = '✏️ မှတ်တမ်း ပြင်ဆင်ရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'inline-block';
  document.getElementById('saveDailyBtn').textContent = 'ပြင်ဆင်ချက် သိမ်းမည်';
  document.getElementById('dType').value = log.type;
  document.getElementById('dTime').value = log.time.replace(' ', 'T').slice(0, 16);
  onDailyTypeChange();
  document.getElementById('dDetail').value = log.rawDetail || log.detail || '';
  document.getElementById('dailyFormCard').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditDaily() {
  document.getElementById('editDailyId').value = '';
  document.getElementById('dailyFormTitle').textContent = '🍼 အသေးစိတ် မှတ်တမ်းသွင်းရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'none';
  document.getElementById('saveDailyBtn').textContent = 'မှတ်တမ်းထည့်မည်';
  document.getElementById('dDetail').value = '';
}

function addDailyLog() {
  const child = getActiveChild();
  const editId = document.getElementById('editDailyId').value;
  const type = document.getElementById('dType').value;
  const time = document.getElementById('dTime').value.replace('T', ' ');
  const rawDetail = document.getElementById('dDetail').value.trim();
  let detail = rawDetail;
  const side = document.getElementById('dSide')?.value || '';
  const diaperKind = document.getElementById('dDiaperKind')?.value || '';
  const diaperColor = document.getElementById('dDiaperColor')?.value || '';

  if (!time) {
    alert('အချိန်ကို ရွေးချယ်ပါ။');
    return;
  }

  let sleepMin = 0;
  let bottleMl = 0;
  if (type === 'မိခင်နို့တိုက်' && side && !editId) {
    detail = `${side} — ${detail || ''}`.trim();
  } else if (type === 'ဆီး/ဝမ်း' && !editId) {
    const colorPart = diaperKind.includes('ဝမ်း') ? ` (${diaperColor})` : '';
    detail = `${diaperKind}${colorPart}${detail ? ' — ' + detail : ''}`;
  } else if (type === 'နို့ဘူးတိုက်') {
    const m = detail.match(/(\d+(\.\d+)?)/);
    if (m) bottleMl = parseFloat(m[1]);
  } else if (type === 'အိပ်ချိန်') {
    const hMatch = detail.match(/(\d+)\s*(နာရီ|h|hr)/i);
    const mMatch = detail.match(/(\d+)\s*(မိနစ်|m|min)/i);
    if (hMatch) sleepMin += parseInt(hMatch[1], 10) * 60;
    if (mMatch) sleepMin += parseInt(mMatch[1], 10);
    if (!hMatch && !mMatch) {
      const num = parseFloat(detail);
      if (!isNaN(num)) sleepMin = num <= 12 ? Math.round(num * 60) : Math.round(num);
    }
  }

  if (editId) {
    const idx = child.dailyLogs.findIndex(d => d.id === editId);
    if (idx !== -1) {
      child.dailyLogs[idx] = { ...child.dailyLogs[idx], type, time, detail, rawDetail, sleepMin, bottleMl };
    }
    cancelEditDaily();
    showToast('✅ မှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
  } else {
    const isTwinBatch = document.getElementById('twinBatchCheckbox')?.checked && store.children.length > 1;
    const targets = isTwinBatch ? store.children : [child];
    targets.forEach((tChild, idx) => {
      tChild.dailyLogs.unshift({ id: 'd_' + (Date.now() + idx), type, time, detail, rawDetail, sleepMin, bottleMl });
      tChild.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
    });
    document.getElementById('dDetail').value = '';
    showToast(isTwinBatch
      ? `👯 ကလေး ${targets.length} ဦးလုံးအတွက် ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`
      : `✅ ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`);
  }

  child.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
  saveStore();
  renderDaily();
}

function deleteDaily(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.dailyLogs = child.dailyLogs.filter(d => d.id !== id);
  saveStore();
  renderDaily();
  showToast('🗑️ မှတ်တမ်း ဖျက်ပြီးပါပြီ');
}

function clearDailyDateFilter() {
  const el = document.getElementById('dailyFilterDate');
  if (el) el.value = '';
  renderDaily();
}

function renderDaily() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.dailyLogs || [];
  const today = getLocalDateStr();
  const yestObj = new Date();
  yestObj.setDate(yestObj.getDate() - 1);
  const yesterday = getLocalDateStr(yestObj);

  const filterDate = document.getElementById('dailyFilterDate')?.value || '';
  const targetDateForGrid = filterDate || today;

  renderPredictors();
  updateLastBreastIndicator();
  render24hTimeline(logs, targetDateForGrid);
  renderStockItems();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderGearInventory();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();

  const todayLogs = logs.filter(l => l.time.startsWith(today));
  const yestLogs = logs.filter(l => l.time.startsWith(yesterday));

  const milkLogs = todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const yestMilkCount = yestLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
  const totalMl = milkLogs.reduce((acc, l) => acc + (l.bottleMl || 0), 0);

  // Daily Hydration & Milk Target Progress
  const hydBox = document.getElementById('hydrationTargetBox');
  if (hydBox) {
    const wLogs = (child.growthLogs || []).filter(g => g.weight != null);
    const latestW = wLogs.length ? wLogs[wLogs.length - 1].weight : (child.birthWeight || 4.0);
    const targetMl = Math.min(950, Math.round(latestW * 150));
    const estTotalMl = totalMl + (todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်').length * 80);
    const pct = Math.min(100, Math.round((estTotalMl / targetMl) * 100));
    hydBox.innerHTML = `
      <div class="hydration-bar-wrap">
        <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700;">
          <span>💧 တစ်နေ့တာ နို့/ရေဓာတ် ပန်းတိုင် (${latestW} kg အရ)</span>
          <span style="color:var(--primary);">~${estTotalMl} / ${targetMl} ml (${pct}%)</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>`;
  }

  // Sleep & Day vs Night Sleep Analytics
  const sleepLogs = todayLogs.filter(l => l.type === 'အိပ်ချိန်');
  const totalSleepMin = sleepLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const yestSleepMin = yestLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const sH = Math.floor(totalSleepMin / 60);
  const sM = totalSleepMin % 60;

  let daySleepMin = 0, nightSleepMin = 0;
  sleepLogs.forEach(s => {
    const hr = parseInt(s.time.slice(11, 13), 10);
    if (hr >= 7 && hr < 19) daySleepMin += (s.sleepMin || 0);
    else nightSleepMin += (s.sleepMin || 0);
  });
  const dnBox = document.getElementById('dayNightSleepBox');
  if (dnBox) {
    dnBox.innerHTML = `
      <div class="day-night-box">
        <span>☀️ <strong>နေ့ခင်းအိပ် (Naps):</strong> ${(daySleepMin / 60).toFixed(1)} နာရီ</span>
        <span>🌙 <strong>ညဘက်အိပ် (Night):</strong> ${(nightSleepMin / 60).toFixed(1)} နာရီ</span>
      </div>`;
  }

  const diaperLogs = todayLogs.filter(l => l.type === 'ဆီး/ဝမ်း');
  const wetCount = diaperLogs.filter(l => l.detail.includes('ဆီး')).length;
  const dirtyCount = diaperLogs.filter(l => l.detail.includes('ဝမ်း')).length;
  const yestWetCount = yestLogs.filter(l => l.type === 'ဆီး/ဝမ်း' && l.detail.includes('ဆီး')).length;

  const solidLogs = todayLogs.filter(l => l.type === 'ဖြည့်စွက်စာ');

  const glanceEl = document.getElementById('todayGlanceGrid');
  if (glanceEl) {
    glanceEl.innerHTML = `
      <div class="glance-item glance-pink">
        <div class="glance-label">🍼 နို့တိုက်အကြိမ်</div>
        <div class="glance-val">${milkLogs.length} ကြိမ်</div>
        <div class="glance-sub">${totalMl > 0 ? `${totalMl} ml · ` : ''}မနေ့က ${yestMilkCount} ကြိမ်</div>
      </div>
      <div class="glance-item glance-purple">
        <div class="glance-label">😴 အိပ်ချိန်စုစုပေါင်း</div>
        <div class="glance-val">${totalSleepMin > 0 ? `${sH}နာရီ ${sM}မိနစ်` : `${sleepLogs.length} ကြိမ်`}</div>
        <div class="glance-sub">မနေ့က ${(yestSleepMin / 60).toFixed(1)} နာရီ</div>
      </div>
      <div class="glance-item glance-amber">
        <div class="glance-label">🧷 ဆီး / ဝမ်း</div>
        <div class="glance-val">${diaperLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဆီး ${wetCount} (မနေ့က ${yestWetCount}) · ဝမ်း ${dirtyCount}</div>
      </div>
      <div class="glance-item glance-green">
        <div class="glance-label">🥣 ဖြည့်စွက်စာ</div>
        <div class="glance-val">${solidLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဒီနေ့ ကျွေးပြီး</div>
      </div>
    `;
  }

  const insightEl = document.getElementById('dailyInsightBox');
  if (insightEl) {
    const currentHour = new Date().getHours();
    if (currentHour >= 14 && yestWetCount >= 4 && wetCount <= 1) {
      insightEl.innerHTML = `<div class="reminder-banner" style="margin-bottom:0;">💧 <strong>သတိပြုရန်:</strong> ဒီနေ့ ဆီးသွားသည့်အကြိမ်ရေ ယမန်နေ့ထက် နည်းနေပါသည်။ ကလေး ရေဓာတ်ပြည့်ဝစေရန် နို့/ရေ ပိုတိုက်ပေးပါ။</div>`;
    } else {
      insightEl.innerHTML = '';
    }
  }

  const totalCountEl = document.getElementById('totalDailyCount');
  if (totalCountEl) totalCountEl.textContent = logs.length;

  const visibleLogs = filterDate ? logs.filter(l => l.time.startsWith(filterDate)) : logs;

  document.getElementById('dailyList').innerHTML = visibleLogs.length === 0
    ? `<div class="empty-state"><div class="icon">🍼</div><p>${filterDate ? filterDate + ' ရက်စွဲတွင် မှတ်တမ်းမရှိပါ' : 'နေ့စဉ် မှတ်တမ်း မရှိသေးပါ'}</p></div>`
    : visibleLogs.map(d => `
      <div class="list-item">
        <div style="flex:1;">
          <div style="font-weight:700; font-size:0.9rem;">${d.type} · <span style="color:var(--primary);">${d.time}</span></div>
          <div style="font-size:0.85rem; color:var(--muted);">${d.detail || '-'}</div>
        </div>
        <div style="display:flex; gap:4px;">
          <button class="btn-sm" style="background:var(--primary-light); color:var(--primary);" onclick="editDailyLog('${d.id}')">ပြင်</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDaily('${d.id}')">ဖျက်</button>
        </div>
      </div>`).join('');

  drawSleepChart(logs);
}


function switchDailyChartMetric(metric) {
  activeDailyChartMetric = metric;
  document.getElementById('dChartTabSleep')?.classList.toggle('active', metric === 'sleep');
  document.getElementById('dChartTabFeed')?.classList.toggle('active', metric === 'feed');
  document.getElementById('dChartTabDiaper')?.classList.toggle('active', metric === 'diaper');
  renderDaily();
}

function drawSleepChart(logs) {
  const canvas = document.getElementById('sleepChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const metric = activeDailyChartMetric || 'sleep';
  const barColor = metric === 'sleep'
    ? (isDark ? '#a78bfa' : '#7c3aed')
    : metric === 'feed'
      ? (isDark ? '#f472b6' : '#ec4899')
      : (isDark ? '#fbbf24' : '#f59e0b');
  const unitSuffix = metric === 'sleep' ? 'h' : 'x';
  const rangeVal = document.getElementById('sleepChartRange')?.value || '7';

  const getMetricValue = (filteredLogs) => {
    if (metric === 'sleep') {
      const mins = filteredLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((a, l) => a + (l.sleepMin || 0), 0);
      return +(mins / 60).toFixed(1);
    } else if (metric === 'feed') {
      return filteredLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
    } else {
      return filteredLogs.filter(l => l.type === 'ဆီး/ဝမ်း').length;
    }
  };

  let buckets = [];
  if (rangeVal === 'all') {
    const monthKeys = [...new Set(logs.map(l => l.time.slice(0, 7)))].sort();
    buckets = monthKeys.length > 0
      ? monthKeys.map(m => ({ label: m.slice(2), val: getMetricValue(logs.filter(l => l.time.startsWith(m))) }))
      : [{ label: getLocalDateStr().slice(2, 7), val: 0 }];
  } else {
    const numDays = parseInt(rangeVal, 10) || 7;
    for (let i = numDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getLocalDateStr(d);
      const label = numDays <= 14 ? key.slice(5) : key.slice(8);
      buckets.push({ label, val: getMetricValue(logs.filter(l => l.time.startsWith(key))) });
    }
  }

  const avgVal = buckets.length ? (buckets.reduce((s, b) => s + b.val, 0) / buckets.length).toFixed(1) : 0;
  const sumEl = document.getElementById('dailyChartSummaryText');
  if (sumEl) {
    const labelMap = { sleep: 'ပျမ်းမျှ အိပ်ချိန်', feed: 'ပျမ်းမျှ နို့တိုက်အကြိမ်', diaper: 'ပျမ်းမျှ ဆီး/ဝမ်း အကြိမ်' };
    sumEl.textContent = `📊 ${labelMap[metric]}: ${avgVal}${unitSuffix} / ရက်`;
  }

  const maxV = Math.max(metric === 'sleep' ? 12 : 8, ...buckets.map(d => d.val));
  const padL = 28, padR = 14, padT = 22, padB = 26;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const slotW = chartW / buckets.length;
  const barW = Math.max(4, slotW * 0.55);

  ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(padL, padT + chartH);
  ctx.lineTo(padL + chartW, padT + chartH);
  ctx.stroke();

  buckets.forEach((d, i) => {
    const x = padL + i * slotW + (slotW - barW) / 2;
    const bh = (d.val / maxV) * chartH;
    const y = padT + chartH - bh;

    ctx.fillStyle = barColor;
    ctx.fillRect(x, y, barW, bh);

    ctx.fillStyle = textColor;
    ctx.font = buckets.length > 15 ? '8px sans-serif' : '10px sans-serif';
    ctx.textAlign = 'center';
    if (buckets.length <= 15 || i % 2 === 0) {
      ctx.fillText(d.label, x + barW / 2, H - 8);
    }
    if (d.val > 0 && buckets.length <= 15) {
      ctx.fillText(`${d.val}${unitSuffix}`, x + barW / 2, y - 4);
    }
  });
}

// ===== 1. Vaccines =====
function renderVaccines() {
  const child = getActiveChild();
  if (!child) return;
  let doneCount = 0;
  const html = MYANMAR_VACCINES.map(v => {
    const isDone = !!child.vaccinesDone[v.id];
    if (isDone) doneCount++;
    const dueDate = addMonthsToDate(child.dob, v.ageMonths);
    const isOverdue = !isDone && new Date(dueDate) < new Date();
    const isSoon = !isDone && !isOverdue && (new Date(dueDate) - new Date()) / (1000*60*60*24) <= 14;
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${isDone ? 'checked' : ''} onchange="toggleVaccine('${v.id}')" />
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${v.ageLabel}</div>
            <div style="font-size:0.82rem; color:var(--muted);">${v.name}</div>
            <div style="font-size:0.8rem; margin-top:2px;">
              ${isDone
                ? `<span class="badge badge-success">✅ ထိုးပြီး ${child.vaccinesDone[v.id]}</span>`
                : isOverdue
                  ? `<span class="badge badge-danger">⏰ ကျော်လွန် - ${dueDate}</span>`
                  : isSoon
                    ? `<span class="badge badge-warning">📅 မကြာမီ - ${dueDate}</span>`
                    : `<span class="badge badge-info">📅 ${dueDate}</span>`}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
  document.getElementById('vaccineList').innerHTML = html;
  document.getElementById('vacProgressBadge').textContent = `${doneCount}/${MYANMAR_VACCINES.length}`;
}

function toggleVaccine(vacId) {
  const child = getActiveChild();
  if (child.vaccinesDone[vacId]) delete child.vaccinesDone[vacId];
  else child.vaccinesDone[vacId] = getLocalDateStr();
  saveStore();
  renderAll();
  checkVaccineReminders();
  showToast('💉 ကာကွယ်ဆေးမှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
}

function checkVaccineReminders() {
  const banner = document.getElementById('reminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  if (!child) { banner.innerHTML = ''; return; }

  const dueSoon = MYANMAR_VACCINES.filter(v => {
    if (child.vaccinesDone[v.id]) return false;
    const due = new Date(addMonthsToDate(child.dob, v.ageMonths));
    return (due - new Date()) / (1000 * 60 * 60 * 24) <= 14;
  });

  if (dueSoon.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const items = dueSoon.map(v => {
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const overdue = new Date(due) < new Date();
    return `${overdue ? '⚠️ ကျော်လွန်' : '📅'} ${v.ageLabel} (${due})`;
  }).join(' · ');
  banner.innerHTML = `<div class="reminder-banner"><strong>ကာကွယ်ဆေး သတိပေးချက်:</strong> ${items}</div>`;
}

// ===== 2. Growth (Weight, Height & Head Size Charts) =====
function switchGrowthChartMetric(metric) {
  activeGrowthMetric = metric;
  document.getElementById('gChartTabWeight').classList.toggle('active', metric === 'weight');
  document.getElementById('gChartTabHeight').classList.toggle('active', metric === 'height');
  document.getElementById('gChartTabHead').classList.toggle('active', metric === 'head');
  renderGrowth();
}

function addGrowth() {
  const child = getActiveChild();
  const date = document.getElementById('gDate').value;
  const weight = fromInputWeight(document.getElementById('gWeight').value);
  const height = fromInputLength(document.getElementById('gHeight').value);
  const head = fromInputLength(document.getElementById('gHead').value);

  if (!date || (weight == null && height == null && head == null)) {
    alert('ရက်စွဲနှင့် တိုင်းတာချက် အနည်းဆုံး တစ်ခု ထည့်သွင်းပါ။');
    return;
  }
  child.growthLogs.push({ id: 'g_' + Date.now(), date, weight, height, head });
  child.growthLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveStore();
  document.getElementById('gWeight').value = '';
  document.getElementById('gHeight').value = '';
  document.getElementById('gHead').value = '';
  renderGrowth();
  updateDoseHint();
  showToast('📏 ကြီးထွားမှု မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteGrowth(id) {
  if (!confirm('ဤတိုင်းတာမှု မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.growthLogs = child.growthLogs.filter(g => g.id !== id);
  saveStore();
  renderGrowth();
  updateDoseHint();
}

function getClosestRef(table, ageM) {
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let closest = keys[0], minDiff = Math.abs(ageM - closest);
  for (const k of keys) {
    const d = Math.abs(ageM - k);
    if (d < minDiff) { minDiff = d; closest = k; }
  }
  return { age: closest, value: table[closest] };
}

function evaluateWHO(child, logs) {
  const latestWithWeight = logs.slice().reverse().find(l => l.weight != null);
  if (!latestWithWeight) {
    return `<div class="empty-state"><div class="icon">📏</div><p>WHO စံနှုန်းစစ်ဆေးရန် ကိုယ်အလေးချိန် ထည့်သွင်းပါ</p></div>`;
  }
  const ageM = getAgeInMonths(child.dob, latestWithWeight.date);
  const isBoy = child.gender === 'boy';
  const wRef = getClosestRef(isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL, ageM);
  const expected = wRef.value;

  const lmsRes = computeWhoZScoreAndPercentile(child.gender, ageM, latestWithWeight.weight);
  let statusHtml = '';
  if (lmsRes.z < -2) {
    statusHtml = `<span class="badge badge-danger">⚠️ ကိုယ်အလေးချိန် နည်းနေသည် (Z-Score: ${lmsRes.z} | ${lmsRes.percentile}th Percentile)</span>`;
  } else if (lmsRes.z > 2) {
    statusHtml = `<span class="badge badge-warning">⚠️ ကိုယ်အလေးချိန် များနေသည် (Z-Score: +${lmsRes.z} | ${lmsRes.percentile}th Percentile)</span>`;
  } else {
    statusHtml = `<span class="badge badge-success">✅ ပုံမှန်ကြီးထွားမှု (Z-Score: ${lmsRes.z >= 0 ? '+' + lmsRes.z : lmsRes.z} | WHO ${lmsRes.percentile}th Percentile)</span>`;
  }

  const latestHeight = logs.slice().reverse().find(l => l.height != null);
  const latestHead = logs.slice().reverse().find(l => l.head != null);
  let extra = '';
  if (latestHeight) {
    const hRef = getClosestRef(isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL, getAgeInMonths(child.dob, latestHeight.date));
    extra += `<div style="margin-top:4px;">အရပ်: <strong>${formatLength(latestHeight.height)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hRef.value)} @ ${hRef.age} လ)</div>`;
  }
  if (latestHead) {
    const hdRef = getClosestRef(isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL, getAgeInMonths(child.dob, latestHead.date));
    extra += `<div style="margin-top:4px;">ဦးခေါင်းလုံးပတ်: <strong>${formatLength(latestHead.head)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hdRef.value)} @ ${hdRef.age} လ)</div>`;
  }

  return `
    <div style="background:var(--bg); padding:10px; border-radius:10px; font-size:0.85rem;">
      <div>${statusHtml}</div>
      <div style="margin-top:5px;">နောက်ဆုံးတိုင်းတာချက် (${latestWithWeight.date}) — အသက် ~${ageM.toFixed(1)} လ</div>
      <div>ကိုယ်အလေးချိန်: <strong>${formatWeight(latestWithWeight.weight)}</strong> | WHO ပျမ်းမျှ (${wRef.age} လ): <strong>${formatWeight(expected)}</strong></div>
      ${extra}
    </div>`;
}

function renderGrowth() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.growthLogs || [];
  document.getElementById('whoAssessment').innerHTML = evaluateWHO(child, logs);

  document.getElementById('growthList').innerHTML = logs.length === 0
    ? `<div class="empty-state"><div class="icon">📊</div><p>တိုင်းတာမှု မှတ်တမ်း မရှိသေးပါ</p></div>`
    : logs.slice().reverse().map(g => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">📅 ${g.date} (အသက် ${getAgeInMonths(child.dob, g.date)} လ)</div>
          <div style="font-size:0.85rem;">
            ${g.weight != null ? `⚖️ ${formatWeight(g.weight)}` : ''}
            ${g.height != null ? ` | 📏 ${formatLength(g.height)}` : ''}
            ${g.head != null ? ` | 🗣️ ${formatLength(g.head)}` : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteGrowth('${g.id}')">ဖျက်</button>
      </div>`).join('');

  drawGrowthCanvas(logs, child);
}

function drawGrowthCanvas(logs, child) {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const axisColor = isDark ? '#475569' : '#cbd5e1';
  const lineColor = activeGrowthMetric === 'weight' ? '#0284c7' : (activeGrowthMetric === 'height' ? '#16a34a' : '#8b5cf6');
  const pointColor = '#ec4899';
  const refColor = isDark ? '#64748b' : '#94a3b8';

  const validLogs = logs.filter(l => l[activeGrowthMetric] != null);
  if (validLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '13px sans-serif';
    ctx.fillText('ဂရပ်ပြသရန် တိုင်းတာမှု မှတ်တမ်းထည့်ပါ', 55, H / 2);
    return;
  }

  const pad = 36;
  const w = W - pad * 2;
  const h = H - pad * 2;
  const vals = validLogs.map(l => l[activeGrowthMetric]);
  const margin = activeGrowthMetric === 'weight' ? 1.5 : 4;
  const minV = Math.max(0, Math.floor(Math.min(...vals) - margin));
  const maxV = Math.ceil(Math.max(...vals) + margin);

  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(pad, pad + h);
  ctx.lineTo(pad + w, pad + h);
  ctx.stroke();

  if (child) {
    const isBoy = child.gender === 'boy';
    const table = activeGrowthMetric === 'weight'
      ? (isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL)
      : activeGrowthMetric === 'height'
        ? (isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL)
        : (isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL);

    ctx.strokeStyle = refColor;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    validLogs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
      const y = pad + h - ((ref - minV) / (maxV - minV || 1)) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    ctx.fillStyle = pointColor;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '11px sans-serif';
    const labelStr = activeGrowthMetric === 'weight'
      ? formatWeight(l.weight).replace(' ', '')
      : formatLength(l[activeGrowthMetric]).replace(' ', '');
    ctx.fillText(labelStr, x - 16, y - 8);
  });
}

// ===== 4. Milestones, Baby Teeth Chart & Solid Food Allergy =====
function toggleTooth(toothId) {
  const child = getActiveChild();
  if (!child) return;
  child.teethErupted = child.teethErupted || {};
  if (child.teethErupted[toothId]) {
    delete child.teethErupted[toothId];
    showToast('🦷 သွားမှတ်တမ်း ဖြုတ်လိုက်ပါပြီ');
  } else {
    child.teethErupted[toothId] = getLocalDateStr();
    showToast('🦷 သွားအသစ် စပေါက်ကြောင်း မှတ်သားပြီးပါပြီ');
  }
  saveStore();
  renderMilestones();
}

function renderBabyTeethChart(child) {
  const container = document.getElementById('babyTeethChart');
  const badge = document.getElementById('teethCountBadge');
  if (!container) return;
  const erupted = child.teethErupted || {};
  const count = Object.keys(erupted).length;
  if (badge) badge.textContent = `${count}/20 ချောင်း`;

  const renderRow = (list) => list.map(t => {
    const dateStr = erupted[t.id];
    return `
      <button type="button" class="tooth-btn ${dateStr ? 'erupted' : ''}" onclick="toggleTooth('${t.id}')" title="${dateStr || 'မပေါက်သေးပါ'}">
        <span>${dateStr ? '🦷' : '○'}</span>
        <span>${t.label}</span>
      </button>`;
  }).join('');

  container.innerHTML = `
    <div class="teeth-arch-label">▲ အပေါ်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
    <div class="teeth-row">${renderRow(UPPER_TEETH)}</div>
    <div class="teeth-row">${renderRow(LOWER_TEETH)}</div>
    <div class="teeth-arch-label">▼ အောက်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
  `;
}

function renderMilestones() {
  const child = getActiveChild();
  if (!child) return;

  renderBabyTeethChart(child);

  document.getElementById('milestoneList').innerHTML = MILESTONES_DATA.map(m => {
    const done = !!child.milestonesDone[m.id];
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${done ? 'checked' : ''} onchange="toggleMilestone('${m.id}')" />
          <div>
            <div style="font-weight:700;">${m.age}</div>
            <div style="font-size:0.85rem; color:var(--muted);">${m.text}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  const foods = child.foodTrials || [];
  document.getElementById('foodTrialList').innerHTML = foods.length === 0 ? '' : foods.map(f => {
    const badge = f.reaction === 'allergy'
      ? `<span class="badge badge-danger">🚨 ဓာတ်မတည့်ပါ</span>`
      : f.reaction === 'mild'
        ? `<span class="badge badge-warning">⚠️ အနည်းငယ်မတည့်</span>`
        : `<span class="badge badge-success">✅ အဆင်ပြေ</span>`;
    return `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">🥣 ${f.name} · ${badge}</div>
          <div style="font-size:0.8rem; color:var(--muted);">${f.date}${f.note ? ' — ' + f.note : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteFoodTrial('${f.id}')">ဖျက်</button>
      </div>`;
  }).join('');

  document.getElementById('memoryList').innerHTML = (child.memoryNotes || []).map(n => `
    <div class="list-item">
      <div><strong>✨ ${n.date}:</strong> ${n.note}</div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMemory('${n.id}')">ဖျက်</button>
    </div>`).join('') || '';
}

function toggleMilestone(id) {
  const child = getActiveChild();
  if (child.milestonesDone[id]) delete child.milestonesDone[id];
  else child.milestonesDone[id] = true;
  saveStore();
  renderMilestones();
  showToast('🌟 ဖွံ့ဖြိုးမှု မှတ်တိုင် သိမ်းပြီးပါပြီ');
}

function addFoodTrial() {
  const child = getActiveChild();
  const date = document.getElementById('fDate').value;
  const name = document.getElementById('fName').value.trim();
  const reaction = document.getElementById('fReaction').value;
  const note = document.getElementById('fNote').value.trim();
  if (!date || !name) {
    alert('ရက်စွဲနှင့် အစားအစာအမည် ဖြည့်ပါ။');
    return;
  }
  child.foodTrials = child.foodTrials || [];
  child.foodTrials.unshift({ id: 'ft_' + Date.now(), date, name, reaction, note });
  saveStore();
  document.getElementById('fName').value = '';
  document.getElementById('fNote').value = '';
  renderMilestones();
  showToast('🥣 ဖြည့်စွက်စာ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteFoodTrial(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.foodTrials = (child.foodTrials || []).filter(f => f.id !== id);
  saveStore();
  renderMilestones();
}

function addMemoryNote() {
  const child = getActiveChild();
  const date = document.getElementById('mDate').value;
  const note = document.getElementById('mNote').value.trim();
  if (!date || !note) {
    alert('နေ့စွဲနှင့် အကြောင်းအရာ ဖြည့်ပါ။');
    return;
  }
  child.memoryNotes = child.memoryNotes || [];
  child.memoryNotes.unshift({ id: 'mem_' + Date.now(), date, note });
  saveStore();
  document.getElementById('mNote').value = '';
  renderMilestones();
  showToast('📝 အမှတ်တရ မှတ်စု သိမ်းပြီးပါပြီ');
}

function deleteMemory(id) {
  if (!confirm('ဤအမှတ်တရ မှတ်စုကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.memoryNotes = (child.memoryNotes || []).filter(n => n.id !== id);
  saveStore();
  renderMilestones();
}

// ===== 5. Health, Doctor Visits, Medication Cooldown & Jaundice =====
function addDoctorVisit() {
  const child = getActiveChild();
  const date = document.getElementById('docDate').value;
  const docName = document.getElementById('docName').value.trim();
  const diag = document.getElementById('docDiag').value.trim();
  const followup = document.getElementById('docFollowup').value;
  if (!date || (!docName && !diag)) {
    alert('ရက်စွဲနှင့် ဆရာဝန်အမည် သို့မဟုတ် ရောဂါမှတ်ချက် ဖြည့်ပါ။');
    return;
  }
  child.doctorVisits = child.doctorVisits || [];
  child.doctorVisits.unshift({ id: 'doc_' + Date.now(), date, docName, diag, followup });
  saveStore();
  document.getElementById('docName').value = '';
  document.getElementById('docDiag').value = '';
  document.getElementById('docFollowup').value = '';
  renderHealth();
  renderDoctorFollowupBanner(child);
  showToast('🩺 ဆေးခန်းမှတ်တမ်း သိမ်းပြီးပါပြီ');
}

function deleteDoctorVisit(id) {
  if (!confirm('ဤဆေးခန်းမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.doctorVisits = (child.doctorVisits || []).filter(v => v.id !== id);
  saveStore();
  renderHealth();
  renderDoctorFollowupBanner(child);
}

function renderMedCooldown() {
  const banner = document.getElementById('medCooldownBanner');
  if (!banner) return;
  const child = getActiveChild();
  const medLogs = (child?.healthLogs || []).filter(h => h.cooldownHrs && h.cooldownHrs > 0 && h.med);
  if (medLogs.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const latest = medLogs[0];
  const givenDate = new Date(latest.time.replace(' ', 'T'));
  const nextDoseDate = new Date(givenDate.getTime() + latest.cooldownHrs * 3600000);
  const diffMin = Math.round((nextDoseDate.getTime() - Date.now()) / 60000);
  const nextTimeStr = `${String(nextDoseDate.getHours()).padStart(2, '0')}:${String(nextDoseDate.getMinutes()).padStart(2, '0')}`;

  if (diffMin > 0) {
    const h = Math.floor(diffMin / 60);
    const m = diffMin % 60;
    banner.innerHTML = `
      <div class="cooldown-card">
        <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">⏳ သောက်ဆေး Cooldown စောင့်ကြည့်ချက်</div>
        <div style="font-size:0.92rem; font-weight:700; margin-top:2px;">နောက်တစ်ကြိမ် ဆေးတိုက်ရန် ${h > 0 ? `${h} နာရီ ` : ''}${m} မိနစ် လိုပါသေးသည် (${nextTimeStr} မှတိုက်ရန်)</div>
        <div style="font-size:0.78rem; color:var(--muted);">နောက်ဆုံးတိုက်ခဲ့သည့်ဆေး: ${latest.med} (${latest.time.slice(11, 16)})</div>
      </div>`;
  } else {
    banner.innerHTML = `
      <div class="cooldown-card ready">
        <div style="font-size:0.82rem; font-weight:700; color:var(--success);">✅ ဆေးတိုက်ရန် သတ်မှတ်အချိန် (${latest.cooldownHrs} နာရီ) ပြည့်ပါပြီ</div>
        <div style="font-size:0.8rem; color:var(--muted);">လိုအပ်ပါက (${latest.med}) ထပ်မံတိုက်ကျွေးနိုင်ပါပြီ</div>
      </div>`;
  }
}

function addJaundiceLog() {
  const child = getActiveChild();
  const date = document.getElementById('jDate').value;
  const level = document.getElementById('jLevel').value;
  const note = document.getElementById('jNote').value.trim();
  if (!date) {
    alert('စစ်ဆေးသည့် ရက်စွဲ ရွေးပါ။');
    return;
  }
  child.jaundiceLogs = child.jaundiceLogs || [];
  child.jaundiceLogs.unshift({ id: 'j_' + Date.now(), date, level, note });
  saveStore();
  document.getElementById('jNote').value = '';
  renderHealth();
  showToast('☀️ အသားဝါ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteJaundice(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.jaundiceLogs = (child.jaundiceLogs || []).filter(j => j.id !== id);
  saveStore();
  renderHealth();
}

function addHealthLog() {
  const child = getActiveChild();
  const time = document.getElementById('hTime').value.replace('T', ' ');
  let tempVal = parseFloat(document.getElementById('hTemp').value);
  const unit = (document.getElementById('hTempUnit') || { value: 'C' }).value;
  const med = document.getElementById('hMed').value.trim();
  const cooldownHrs = parseInt(document.getElementById('hCooldownHrs')?.value || '0', 10);

  if ((!tempVal && tempVal !== 0) && !med) {
    alert('ကိုယ်အပူချိန် သို့မဟုတ် ဆေးမှတ်တမ်း တစ်ခုခုဖြည့်ပါ။');
    return;
  }
  let tempF = null, tempC = null, displayTemp = null;
  if (!isNaN(tempVal)) {
    if (unit === 'C') {
      tempC = tempVal;
      tempF = +(tempVal * 9 / 5 + 32).toFixed(1);
      displayTemp = `${tempVal}°C (${tempF}°F)`;
    } else {
      tempF = tempVal;
      tempC = +((tempVal - 32) * 5 / 9).toFixed(1);
      displayTemp = `${tempVal}°F (${tempC}°C)`;
    }
  }
  child.healthLogs.unshift({ id: 'h_' + Date.now(), time, temp: tempF, tempC, unit, displayTemp, med, cooldownHrs });
  saveStore();
  document.getElementById('hTemp').value = '';
  document.getElementById('hMed').value = '';
  renderHealth();
  if (cooldownHrs > 0 && med) { scheduleNativeReminder(Date.now() % 100000, '💊 ဆေးတိုက်ချိန်တန်ပါပြီ', `${child.name} အတွက် ${med} တိုက်ကျွေးရန် အချိန်ရောက်ပါပြီ`, new Date(Date.now() + cooldownHrs * 3600000)); }
  showToast('💊 ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteHealth(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.healthLogs = child.healthLogs.filter(h => h.id !== id);
  saveStore();
  renderHealth();
}

function renderHealth() {
  const child = getActiveChild();
  if (!child) return;

  renderMedCooldown();
  renderMomCare();
  renderEmergencyContacts();

  const docs = child.doctorVisits || [];
  const docEl = document.getElementById('doctorVisitList');
  if (docEl) {
    docEl.innerHTML = docs.length === 0 ? '' : docs.map(v => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">🩺 ${v.date} · ${v.docName || 'ဆေးခန်း'}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${v.diag || '-'} ${v.followup ? `· <span class="badge badge-info">ပြန်ပြရန်: ${v.followup}</span>` : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDoctorVisit('${v.id}')">ဖျက်</button>
      </div>`).join('');
  }

  const jLogs = child.jaundiceLogs || [];
  const jEl = document.getElementById('jaundiceList');
  if (jEl) {
    jEl.innerHTML = jLogs.length === 0 ? '' : jLogs.map(j => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">☀️ ${j.date} · ${j.level}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${j.note || '-'}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteJaundice('${j.id}')">ဖျက်</button>
      </div>`).join('');
  }

  document.getElementById('healthList').innerHTML = (child.healthLogs || []).length === 0
    ? `<div class="empty-state"><div class="icon">🤒</div><p>နေမကောင်းမှတ်တမ်း မရှိသေးပါ</p></div>`
    : (child.healthLogs || []).map(h => {
      const highFever = (h.temp && parseFloat(h.temp) >= 100.4) || (h.tempC && parseFloat(h.tempC) >= 38.0);
      const tempShow = h.displayTemp || (h.temp ? `${h.temp}°F` : '');
      return `
        <div class="list-item">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">
              🕒 ${h.time}
              ${tempShow ? `<span class="badge ${highFever ? 'badge-danger' : 'badge-warning'}">🌡️ ${tempShow}</span>` : ''}
            </div>
            <div style="font-size:0.86rem; margin-top:2px;">${h.med || '-'} ${h.cooldownHrs ? `(${h.cooldownHrs} နာရီခြား)` : ''}</div>
          </div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteHealth('${h.id}')">ဖျက်</button>
        </div>`;
    }).join('');
  drawFeverChart(child?.healthLogs || []);
}

function drawFeverChart(logs) {
  const canvas = document.getElementById('feverChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const tempLogs = logs.filter(l => l.temp != null || l.tempC != null).slice(0, 12).reverse();
  if (tempLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '12px sans-serif';
    ctx.fillText('ကိုယ်အပူချိန် မှတ်တမ်းထည့်ပါက အတက်အကျ ဂရပ်ပြသပါမည်', 32, H / 2);
    return;
  }
  const vals = tempLogs.map(l => l.tempC != null ? l.tempC : +((l.temp - 32) * 5 / 9).toFixed(1));
  const minV = Math.min(36.0, Math.floor(Math.min(...vals) - 0.5));
  const maxV = Math.max(39.5, Math.ceil(Math.max(...vals) + 0.5));
  const padL = 34, padR = 18, padT = 22, padB = 24;
  const cW = W - padL - padR, cH = H - padT - padB;

  const y38 = padT + cH - ((38.0 - minV) / (maxV - minV || 1)) * cH;
  ctx.strokeStyle = '#ef4444';
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(padL, y38); ctx.lineTo(padL + cW, y38); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ef4444'; ctx.font = '9px sans-serif'; ctx.fillText('38°C အဖျား', padL + 4, y38 - 3);

  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5; ctx.beginPath();
  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    ctx.fillStyle = vals[i] >= 38.0 ? '#dc2626' : '#16a34a';
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${vals[i]}°`, x, y - 7);
    ctx.fillStyle = textColor;
    ctx.fillText(l.time.slice(11, 16), x, H - 7);
  });
}

function updateDoseHint() {
  const el = document.getElementById('doseHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.growthLogs || []).filter(l => l.weight != null);
  const latest = logs[logs.length - 1];
  if (!latest || !latest.weight) {
    el.textContent = 'ကိုယ်အလေးချိန် မှတ်တမ်းထည့်ပါ';
    return;
  }
  const w = latest.weight;
  const low = (w * 10).toFixed(0);
  const high = (w * 15).toFixed(0);
  const mlLow = ((w * 10) / 120 * 5).toFixed(1);
  const mlHigh = ((w * 15) / 120 * 5).toFixed(1);
  el.innerHTML = `<strong>${formatWeight(w)}</strong> → ခန့်မှန်း ${low}–${high} mg (120mg/5ml ဆေးရည် ${mlLow}–${mlHigh} ml) တစ်ကြိမ်`;
}

// ===== 6. Doctor Report, CSV Export & Direct Share =====
function buildReportHTML(child) {
  const vacRows = MYANMAR_VACCINES.map(v => `
    <tr>
      <td>${v.ageLabel}</td>
      <td>${v.name}</td>
      <td>${child.vaccinesDone[v.id] ? '✅ ထိုးပြီး (' + child.vaccinesDone[v.id] + ')' : '⏳ မထိုးရသေး'}</td>
    </tr>`).join('');

  const growthRows = (child.growthLogs || []).map(g => `
    <tr>
      <td>${g.date}</td>
      <td>${g.weight != null ? g.weight + ' kg' : '-'}</td>
      <td>${g.height != null ? g.height + ' cm' : '-'}</td>
      <td>${g.head != null ? g.head + ' cm' : '-'}</td>
    </tr>`).join('');

  const foodRows = (child.foodTrials || []).map(f => `
    <tr>
      <td>${f.date}</td>
      <td>${f.name}</td>
      <td>${f.reaction === 'allergy' ? '🚨 ဓာတ်မတည့်' : (f.reaction === 'mild' ? '⚠️ အနည်းငယ်မတည့်' : '✅ အဆင်ပြေ')}</td>
    </tr>`).join('');

  const healthRows = (child.healthLogs || []).map(h => `
    <tr>
      <td>${h.time}</td>
      <td>${h.displayTemp || (h.temp ? h.temp + '°F' : '-')}</td>
      <td>${h.med || '-'}</td>
    </tr>`).join('');

  const teethCount = Object.keys(child.teethErupted || {}).length;

  return `
    <h2 style="color:#0284c7; margin-bottom:6px;">👶 ရင်သွေးမှတ်တမ်း - ဆရာဝန်ပြသရန် အကျဉ်းချုပ်</h2>
    <p><strong>အမည်:</strong> ${child.name} | <strong>ကျား/မ:</strong> ${child.gender === 'boy' ? 'သား' : 'သမီး'} | <strong>မွေးနေ့:</strong> ${child.dob} (${calculateAgeText(child.dob)})</p>
    <p style="margin-bottom:10px;"><strong>သွေးအုပ်စု:</strong> ${child.blood} | <strong>မွေးစ ကိုယ်အလေးချိန်:</strong> ${child.birthWeight || '-'} kg | <strong>သွားပေါက်:</strong> ${teethCount}/20 ချောင်း | <strong>ဓာတ်မတည့်မှု:</strong> ${child.allergy}</p>

    <h4>၁။ ကာကွယ်ဆေးထိုး မှတ်တမ်း (မြန်မာ EPI)</h4>
    <table><tr><th>အသက်</th><th>ကာကွယ်ဆေး</th><th>အခြေအနေ</th></tr>${vacRows}</table>

    <h4>၂။ ကြီးထွားမှု တိုင်းတာချက် မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>ကိုယ်အလေးချိန်</th><th>အရပ်</th><th>ဦးခေါင်းလုံးပတ်</th></tr>${growthRows || '<tr><td colspan="4">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>💊 ပဋိဇီဝဆေး (Antibiotic) သင်တန်းမှတ်တမ်း</h4>
    <table><tr><th>ဆေးအမည်</th><th>စတင်ရက်</th><th>တိုးတက်မှု</th></tr>${
      (child.abxCourses || []).map(c => {
        const done = Object.values(c.checkedDays || {}).filter(Boolean).length;
        return `<tr><td>${c.name}</td><td>${c.startDate}</td><td>${done}/${c.days} ရက် သောက်ပြီး</td></tr>`;
      }).join('') || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'
    }</table>

    <h4>၃။ ဖြည့်စွက်စာနှင့် ဓာတ်မတည့်မှု မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>အစားအစာ</th><th>အခြေအနေ</th></tr>${foodRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>၄။ အဖျားနှင့် ဆေးတိုက်မှတ်တမ်း</h4>
    <table><tr><th>အချိန်</th><th>ကိုယ်အပူချိန်</th><th>ဆေး / လက္ခဏာ</th></tr>${healthRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>
  `;
}

function buildPlainSummaryText(child) {
  const doneVacs = MYANMAR_VACCINES.filter(v => child.vaccinesDone[v.id]).map(v => `${v.ageLabel} (${child.vaccinesDone[v.id]})`).join(', ') || 'မရှိသေး';
  const latestG = (child.growthLogs || []).slice(-1)[0];
  const gText = latestG ? `${latestG.date}: ${latestG.weight || '-'}kg / ${latestG.height || '-'}cm` : 'မရှိသေး';
  const allergies = (child.foodTrials || []).filter(f => f.reaction !== 'ok').map(f => f.name).join(', ') || child.allergy;
  return `👶 ရင်သွေးမှတ်တမ်း - ${child.name}
မွေးနေ့: ${child.dob} (${calculateAgeText(child.dob)})
သွေးအုပ်စု: ${child.blood} | ဓာတ်မတည့်မှု: ${allergies}
💉 ထိုးပြီးကာကွယ်ဆေး: ${doneVacs}
📏 နောက်ဆုံးကြီးထွားမှု: ${gText}`;
}

function openReportModal() {
  const child = getActiveChild();
  if (!child) return;
  document.getElementById('reportPreviewContent').innerHTML = buildReportHTML(child);
  document.getElementById('reportModal').classList.add('open');
}

function closeReportModal() {
  document.getElementById('reportModal').classList.remove('open');
}

async function shareReport() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.share) {
    try {
      await navigator.share({ title: `${child.name} - ကျန်းမာရေးမှတ်တမ်း`, text });
      return;
    } catch (e) {}
  }
  copyReportText();
}

function triggerAndroidSafeDownload(contentStr, mimeType, fileName) {
  const encoded = encodeURIComponent(contentStr);
  const dataUri = `data:${mimeType};charset=utf-8,${encoded}`;
  const a = document.createElement('a');
  a.href = dataUri;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function downloadReportFile() {
  const child = getActiveChild();
  if (!child) return;
  const fullHtml = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${child.name} - ကျန်းမာရေးမှတ်တမ်း</title>
  <style>body{font-family:'Pyidaungsu',sans-serif;padding:20px;color:#1e293b}table{width:100%;border-collapse:collapse;margin:8px 0 16px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:7px;text-align:left}th{background:#f1f5f9}</style>
  </head><body>${buildReportHTML(child)}</body></html>`;
  triggerAndroidSafeDownload(fullHtml, 'text/html', `${child.name}-report-${getLocalDateStr()}.html`);
  alert('အစီရင်ခံစာ HTML ဖိုင်သိမ်းဆည်းပြီးပါပြီ (Downloads ဖိုဒါထဲတွင် ကြည့်နိုင်ပါသည်)။');
}

function exportCSVReport() {
  const child = getActiveChild();
  if (!child) return;
  let rows = [['Category', 'Date/Time', 'Item/Type', 'Details']];
  (child.dailyLogs || []).forEach(d => rows.push(['Daily', d.time, d.type, d.detail || '']));
  (child.growthLogs || []).forEach(g => rows.push(['Growth', g.date, 'Measurement', `Weight:${g.weight || ''}kg Height:${g.height || ''}cm Head:${g.head || ''}cm`]));
  (child.healthLogs || []).forEach(h => rows.push(['Health', h.time, h.displayTemp || '', h.med || '']));
  (child.foodTrials || []).forEach(f => rows.push(['Food', f.date, f.name, `${f.reaction} ${f.note || ''}`]));
  (child.doctorVisits || []).forEach(v => rows.push(['DoctorVisit', v.date, v.docName || '', `${v.diag || ''} Followup:${v.followup || ''}`]));

  const csvContent = '\uFEFF' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  triggerAndroidSafeDownload(csvContent, 'text/csv', `${child.name}-records-${getLocalDateStr()}.csv`);
  showToast('📊 Excel (.CSV) ဖိုင် ထုတ်ယူပြီးပါပြီ');
}

function copyReportText() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။');
  }
}

// ===== Settings & Backup =====
function openSettings() {
  applySettingsUI();
  applyV10DisplaySettings();
  document.getElementById('settingsModal').classList.add('open');
}
function closeSettings() {
  document.getElementById('settingsModal').classList.remove('open');
}

function toggleDarkMode() {
  store.settings.dark = document.getElementById('darkToggle').checked;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
  renderDaily();
}

function setWeightUnit(unit) {
  store.settings.weightUnit = unit;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
  updateDoseHint();
}
function setLengthUnit(unit) {
  store.settings.lengthUnit = unit;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  renderGrowth();
}

function markBackupDone() {
  store.lastBackupAt = getLocalDateStr();
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  checkBackupReminder();
}

async function shareBackup() {
  const dataStr = JSON.stringify(store);
  if (navigator.share) {
    try {
      await navigator.share({ title: `BabyCare Backup (${getLocalDateStr()})`, text: dataStr });
      markBackupDone();
      return;
    } catch (e) {}
  }
  copyBackupText();
}

function exportBackup() {
  const dataStr = JSON.stringify(store, null, 2);
  triggerAndroidSafeDownload(dataStr, 'application/json', `babycare-backup-${getLocalDateStr()}.json`);
  markBackupDone();
  alert('Backup ဖိုင် သိမ်းဆည်းရန် လုပ်ဆောင်ပြီးပါပြီ။');
}

function copyBackupText() {
  const dataStr = JSON.stringify(store);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(dataStr)
      .then(() => {
        markBackupDone();
        alert('Backup ကုဒ်အားလုံးကို Copy ကူးပြီးပါပြီ။ Notes သို့မဟုတ် Saved Messages ထဲတွင် Paste ချပြီး သိမ်းထားနိုင်ပါသည်။');
      })
      .catch(() => fallbackCopyText(dataStr));
  } else {
    fallbackCopyText(dataStr);
  }
}

function fallbackCopyText(str) {
  const box = document.getElementById('pasteBackupBox');
  const ta = document.getElementById('backupTextarea');
  box.style.display = 'block';
  ta.value = str;
  ta.select();
  document.execCommand('copy');
  markBackupDone();
  alert('Backup ကုဒ်ကို အောက်ပါအကွက်ထဲတွင် ပြသထားပြီး Copy ကူးပြီးပါပြီ။');
}

function togglePasteBackupBox() {
  const box = document.getElementById('pasteBackupBox');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
  if (box.style.display === 'block') {
    document.getElementById('backupTextarea').value = '';
    document.getElementById('backupTextarea').focus();
  }
}

function applyImportedStore(data) {
  if (!data || !data.children || !Array.isArray(data.children)) {
    alert('Backup ဖိုင်ပုံစံ မမှန်ကန်ပါ။');
    return;
  }
  if (!confirm('လက်ရှိ မှတ်တမ်းအားလုံးကို Backup ဒေတာဖြင့် အစားထိုးမည်။ သေချာပါသလား?')) return;
  store = data;
  if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
  if (!store.emergencyContacts) store.emergencyContacts = [];
  if (!store.momCareLogs) store.momCareLogs = [];
  if (!store.momWaterByDate) store.momWaterByDate = {};
  if (!store.activeChildId && store.children.length) store.activeChildId = store.children[0].id;
  saveStore();
  applySettingsUI();
  applyV10DisplaySettings();
  closeSettings();
  if (store.children.length === 0) renderNoChildWelcomeState();
  else renderAll();
  alert('ဒေတာ ပြန်သွင်းခြင်း အောင်မြင်ပါပြီ ✅');
}

function importBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      applyImportedStore(JSON.parse(e.target.result));
    } catch (err) {
      alert('ဖိုင် ဖတ်မရပါ။ မှန်ကန်သော JSON Backup ဖိုင် ဟုတ်/မဟုတ် စစ်ဆေးပါ။');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function importBackupFromText() {
  const raw = document.getElementById('backupTextarea').value.trim();
  if (!raw) {
    alert('Backup JSON စာသားကို အရင် Paste ချပါ။');
    return;
  }
  try {
    applyImportedStore(JSON.parse(raw));
  } catch (err) {
    alert('ကုဒ်ပုံစံ မမှန်ကန်ပါ။ စာသား အစအဆုံး အပြည့်အစုံ ပါ/မပါ ပြန်စစ်ပါ။');
  }
}


// ===== Baby Expense & Budget Tracker =====
function addExpenseLog() {
  const child = getActiveChild();
  if (!child) return;
  const category = document.getElementById('expCat').value;
  const amount = parseFloat(document.getElementById('expAmount').value);
  const date = document.getElementById('expDate').value || getLocalDateStr();
  const note = document.getElementById('expNote').value.trim();

  if (isNaN(amount) || amount <= 0) {
    alert('ကုန်ကျငွေ ပမာဏ မှန်ကန်စွာ ဖြည့်ပါ။');
    return;
  }
  child.expenseLogs = child.expenseLogs || [];
  child.expenseLogs.unshift({ id: 'exp_' + Date.now(), date, category, amount, note });
  saveStore();
  document.getElementById('expAmount').value = '';
  document.getElementById('expNote').value = '';
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderGearInventory();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
  showToast(`💰 အသုံးစရိတ် (${amount.toLocaleString()} ကျပ်) သိမ်းပြီးပါပြီ`);
}

function deleteExpenseLog(id) {
  if (!confirm('ဤအသုံးစရိတ် မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.expenseLogs = (child.expenseLogs || []).filter(e => e.id !== id);
  saveStore();
  renderExpenses();
  renderParentShiftAndTwinBox();
  renderBreastmilkStash();
  renderSafetyChecklist();
  renderAntibioticCourses();
  evaluateSymptomGuide();
  renderTwinComparisonAndRoutine();
  renderGearInventory();
  renderRecipeStoryLibrary();
  calculateSafeMedDose();
  renderMonthlyCalendar();
  renderScheduledAlarms();
  refreshTargetedSuite();
}

function renderExpenses() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.expenseLogs || [];
  const thisMonth = getLocalDateStr().slice(0, 7);
  const monthLogs = logs.filter(e => e.date.startsWith(thisMonth));
  const monthTotal = monthLogs.reduce((s, e) => s + (e.amount || 0), 0);

  const badge = document.getElementById('monthlyExpenseBadge');
  if (badge) badge.textContent = `ဒီလ: ${monthTotal.toLocaleString()} ကျပ်`;

  const catTotals = {};
  monthLogs.forEach(e => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });
  const breakBox = document.getElementById('expenseBreakdownBox');
  if (breakBox) {
    const keys = Object.keys(catTotals);
    breakBox.innerHTML = keys.length === 0 ? '' : `<div class="expense-summary-pills">${keys.map(k => `<span class="exp-pill">${k}: ${catTotals[k].toLocaleString()} ကျပ်</span>`).join('')}</div>`;
  }

  const listEl = document.getElementById('expenseList');
  if (!listEl) return;
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 15).map(e => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${e.category} · <span style="color:var(--primary);">${e.amount.toLocaleString()} ကျပ်</span></div>
        <div style="font-size:0.78rem; color:var(--muted);">${e.date}${e.note ? ' — ' + e.note : ''}</div>
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteExpenseLog('${e.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== .ICS Calendar Export for Vaccines & Doctor Follow-ups =====
function exportVaccinesToICS() {
  const child = getActiveChild();
  if (!child) return;
  let lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YinthwayHmatTan//Myanmar BabyCare v5//MY',
    'CALSCALE:GREGORIAN'
  ];

  const formatICSDate = (dateStr) => dateStr.replace(/-/g, '');

  MYANMAR_VACCINES.forEach(v => {
    if (child.vaccinesDone[v.id]) return;
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const dt = formatICSDate(due);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${child.id}-${v.id}@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:💉 ${child.name} - ကာကွယ်ဆေးထိုးရန် (${v.ageLabel})`,
      `DESCRIPTION:${v.name} ထိုးရမည့်ရက်စွဲ ဖြစ်ပါသည်။`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:မနက်ဖြန် ကာကွယ်ဆေးထိုးရန် ရှိပါသည်',
      'END:VALARM',
      'END:VEVENT'
    );
  });

  (child.doctorVisits || []).forEach(doc => {
    if (!doc.followup) return;
    const dt = formatICSDate(doc.followup);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${doc.id}-followup@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:🩺 ${child.name} - ဆေးခန်းပြန်ပြရန် (${doc.docName || 'ဆေးခန်း'})`,
      `DESCRIPTION:${doc.diag || 'ဆရာဝန် ရက်ချိန်း'}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerAndroidSafeDownload(lines.join('\r\n'), 'text/calendar', `${child.name}-vaccines-calendar.ics`);
  showToast('📅 ပြက္ခဒိန် (.ICS) ဖိုင် ထုတ်ပြီးပါပြီ! ဖွင့်ပြီး Calendar ထဲ Save ပါ');
}

// ===== Smart Family Sync (Merge Father & Mother Logs without overwriting) =====
function mergeArraysById(existingArr = [], incomingArr = []) {
  const map = new Map();
  existingArr.forEach(item => { if (item && item.id) map.set(item.id, item); });
  incomingArr.forEach(item => { if (item && item.id && !map.has(item.id)) map.set(item.id, item); });
  return Array.from(map.values());
}

function mergeFamilyStore(incoming) {
  if (!incoming || !incoming.children || !Array.isArray(incoming.children)) {
    alert('Backup ဖိုင်ပုံစံ မမှန်ကန်ပါ။');
    return;
  }
  let addedLogsCount = 0;

  incoming.children.forEach(incChild => {
    let localChild = store.children.find(c =>
      c.id === incChild.id || (c.name === incChild.name && c.dob === incChild.dob)
    );
    if (!localChild) {
      store.children.push(incChild);
      addedLogsCount += (incChild.dailyLogs?.length || 0);
    } else {
      const prevDaily = localChild.dailyLogs?.length || 0;
      localChild.dailyLogs = mergeArraysById(localChild.dailyLogs, incChild.dailyLogs)
        .sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      addedLogsCount += Math.max(0, localChild.dailyLogs.length - prevDaily);

      localChild.growthLogs = mergeArraysById(localChild.growthLogs, incChild.growthLogs)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      localChild.healthLogs = mergeArraysById(localChild.healthLogs, incChild.healthLogs);
      localChild.foodTrials = mergeArraysById(localChild.foodTrials, incChild.foodTrials);
      localChild.doctorVisits = mergeArraysById(localChild.doctorVisits, incChild.doctorVisits);
      localChild.jaundiceLogs = mergeArraysById(localChild.jaundiceLogs, incChild.jaundiceLogs);
      localChild.memoryNotes = mergeArraysById(localChild.memoryNotes, incChild.memoryNotes);
      localChild.expenseLogs = mergeArraysById(localChild.expenseLogs, incChild.expenseLogs);
      localChild.stockItems = mergeArraysById(localChild.stockItems, incChild.stockItems);
      localChild.vaccinesDone = { ...(localChild.vaccinesDone || {}), ...(incChild.vaccinesDone || {}) };
      localChild.milestonesDone = { ...(localChild.milestonesDone || {}), ...(incChild.milestonesDone || {}) };
      localChild.teethErupted = { ...(localChild.teethErupted || {}), ...(incChild.teethErupted || {}) };
    }
  });

  store.emergencyContacts = mergeArraysById(store.emergencyContacts, incoming.emergencyContacts);
  store.momCareLogs = mergeArraysById(store.momCareLogs, incoming.momCareLogs);

  saveStore();
  closeSettings();
  renderAll();
  alert(`👨‍👩‍👧 မိသားစု မှတ်တမ်း ပေါင်းစည်းခြင်း အောင်မြင်ပါပြီ! (မှတ်တမ်းအသစ် ${addedLogsCount} ခု ထပ်တိုးပေါင်းထည့်ပြီးပါပြီ)`);
}

function mergeFamilyBackupFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      mergeFamilyStore(JSON.parse(e.target.result));
    } catch (err) {
      alert('ဖိုင် ဖတ်မရပါ။ မှန်ကန်သော JSON Backup ဖိုင် ဟုတ်/မဟုတ် စစ်ဆေးပါ။');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function mergeFamilyBackupFromText() {
  const raw = document.getElementById('backupTextarea').value.trim();
  if (!raw) {
    alert('Backup JSON စာသားကို အရင် Paste ချပါ။');
    return;
  }
  try {
    mergeFamilyStore(JSON.parse(raw));
  } catch (err) {
    alert('ကုဒ်ပုံစံ မမှန်ကန်ပါ။');
  }
}


// ===== Voice-to-Log Quick Entry (Burmese & English Speech Recognition) =====
function parseSpokenLogText(spokenRaw) {
  const txt = spokenRaw.trim();
  const lower = txt.toLowerCase();
  const numMatch = txt.match(/(\d+(\.\d+)?)/);
  const numVal = numMatch ? parseFloat(numMatch[1]) : null;

  if (lower.includes('နို့ဘူး') || lower.includes('မီလီ') || lower.includes('ml') || lower.includes('bottle')) {
    const ml = numVal || 90;
    return { type: 'နို့ဘူးတိုက်', detail: `${ml} ml (အသံမှတ်တမ်း)`, bottleMl: ml };
  }
  if (lower.includes('မိခင်နို့') || lower.includes('နို့တိုက်') || lower.includes('breast') || lower.includes('nurse')) {
    const side = lower.includes('ဘယ်') ? 'ဘယ်' : (lower.includes('ညာ') ? 'ညာ' : 'နှစ်ဘက်');
    const mins = numVal ? `${numVal} မိနစ်` : 'အမြန်မှတ်တမ်း';
    return { type: 'မိခင်နို့တိုက်', detail: `${side} — ${mins} (အသံမှတ်တမ်း)`, bottleMl: 0 };
  }
  if (lower.includes('ဝမ်း') || lower.includes('poop') || lower.includes('dirty')) {
    return { type: 'ဆီး/ဝမ်း', detail: 'ဝမ်း (Dirty) (အဝါရောင် (ပုံမှန်)) (အသံမှတ်တမ်း)', bottleMl: 0 };
  }
  if (lower.includes('ဆီး') || lower.includes('pee') || lower.includes('wet')) {
    return { type: 'ဆီး/ဝမ်း', detail: 'ဆီး (Wet) (အသံမှတ်တမ်း)', bottleMl: 0 };
  }
  if (lower.includes('နိုး') || lower.includes('wake')) {
    return { type: 'နိုးထချိန်', detail: 'ကလေး အိပ်ရာနိုးပြီ (အသံမှတ်တမ်း)', bottleMl: 0 };
  }
  if (lower.includes('အိပ်') || lower.includes('sleep')) {
    const sleepMin = numVal ? (numVal <= 12 ? Math.round(numVal * 60) : Math.round(numVal)) : 60;
    return { type: 'အိပ်ချိန်', detail: `ကြာချိန် - ${sleepMin} မိနစ် (အသံမှတ်တမ်း)`, sleepMin };
  }
  if (lower.includes('ဖြည့်စွက်စာ') || lower.includes('ထမင်း') || lower.includes('ဆန်ပြုတ်') || lower.includes('food')) {
    return { type: 'ဖြည့်စွက်စာ', detail: `${txt} (အသံမှတ်တမ်း)`, bottleMl: 0 };
  }
  return { type: 'မိခင်နို့တိုက်', detail: `${txt} (အသံမှတ်တမ်း)`, bottleMl: 0 };
}

async function startVoiceQuickLog() {
  const banner = document.getElementById('voiceStatusBanner');
  const btn = document.getElementById('voiceLogBtn');
  const CapSpeech = window.Capacitor?.Plugins?.SpeechRecognition;

  if (CapSpeech) {
    try {
      const perm = await CapSpeech.requestPermissions();
      if (perm?.speechRecognition === 'granted' || perm?.granted) {
        btn?.classList.add('voice-listening');
        if (banner) {
          banner.style.display = 'block';
          banner.textContent = '🎙️ Android Native Mic နားထောင်နေပါသည်... (ဥပမာ - "နို့ဘူး 90 ml"၊ "ဆီးသွားပြီ")';
        }
        const res = await CapSpeech.start({
          language: 'my-MM',
          maxResults: 1,
          prompt: 'ရင်သွေးမှတ်တမ်း ပြောပါ (ဥပမာ - နို့ဘူး 90 ml)',
          partialResults: false,
          popup: true
        });
        btn?.classList.remove('voice-listening');
        const transcript = res?.matches?.[0];
        if (transcript) {
          const parsed = parseSpokenLogText(transcript);
          saveVoiceParsedEntry(parsed, transcript);
        }
        return;
      }
    } catch (e) {
      btn?.classList.remove('voice-listening');
    }
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    const manualSpoken = prompt('အသံစနစ် မပံ့ပိုးပါသဖြင့် စာရိုက်ထည့်ပါ (ဥပမာ - နို့ဘူး 90 ml သို့မဟုတ် ဆီးသွားပြီ):');
    if (manualSpoken && manualSpoken.trim()) {
      const parsed = parseSpokenLogText(manualSpoken);
      saveVoiceParsedEntry(parsed, manualSpoken);
    }
    return;
  }

  const recognition = new SpeechRec();
  recognition.lang = 'my-MM';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  btn?.classList.add('voice-listening');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = '🎙️ နားထောင်နေပါသည်... (ဥပမာ - "နို့ဘူး ၉၀ မီလီ"၊ "ဆီးသွားပြီ"၊ "အိပ်ပြီ")';
  }

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const parsed = parseSpokenLogText(transcript);
    saveVoiceParsedEntry(parsed, transcript);
  };

  recognition.onerror = () => {
    if (banner) banner.textContent = '⚠️ အသံမဖမ်းမိပါ။ ထပ်မံကြိုးစားကြည့်ပါ။';
    btn?.classList.remove('voice-listening');
  };

  recognition.onend = () => {
    btn?.classList.remove('voice-listening');
  };

  try {
    recognition.start();
  } catch (e) {
    btn?.classList.remove('voice-listening');
  }
}

function saveVoiceParsedEntry(parsed, rawText) {
  const child = getActiveChild();
  if (!child) return;
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: parsed.type,
    time: nowStr,
    detail: parsed.detail,
    rawDetail: rawText,
    sleepMin: parsed.sleepMin || 0,
    bottleMl: parsed.bottleMl || 0
  });
  saveStore();
  renderDaily();
  const banner = document.getElementById('voiceStatusBanner');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = `✅ မှတ်တမ်းသွင်းပြီး: "${rawText}" → ${parsed.type}`;
  }
  showToast(`🎙️ ${parsed.type} မှတ်တမ်းသွင်းပြီးပါပြီ`);
}

// ===== Offline QR Code & Compact Family Sync =====
let qrCameraStream = null;
let qrScanTimer = null;

function buildCompactSyncPayload() {
  const child = getActiveChild();
  if (!child) return '{}';
  const compact = {
    v: 6,
    c: {
      id: child.id,
      name: child.name,
      dob: child.dob,
      gender: child.gender,
      blood: child.blood,
      allergy: child.allergy,
      dailyLogs: (child.dailyLogs || []).slice(0, 15),
      growthLogs: (child.growthLogs || []).slice(-5),
      healthLogs: (child.healthLogs || []).slice(0, 5),
      vaccinesDone: child.vaccinesDone || {}
    }
  };
  return 'BC6:' + JSON.stringify(compact);
}

// Deterministic 2D Matrix QR-style Encoder for Offline Visual Transfer

// ===== Pure-JS Standard QR Code Generator (Version 1-18, Error Correction L) =====
const QRGen = (function() {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Array(data.length + ecLen).fill(0);
    for (let i = 0; i < data.length; i++) res[i] = data[i];
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
      }
    }
    return res.slice(data.length);
  }

  const VERSIONS = [
    [1, 26, 7, 1, []], [2, 44, 10, 1, [6, 18]], [3, 70, 15, 1, [6, 22]],
    [4, 100, 20, 1, [6, 26]], [5, 134, 26, 1, [6, 30]], [6, 172, 18, 2, [6, 34]],
    [7, 196, 20, 2, [6, 22, 38]], [8, 242, 24, 2, [6, 24, 42]], [9, 292, 30, 2, [6, 26, 46]],
    [10, 346, 18, 4, [6, 28, 50]], [11, 404, 20, 4, [6, 30, 54]], [12, 466, 24, 4, [6, 32, 58]],
    [13, 532, 26, 4, [6, 34, 62]], [14, 581, 30, 4, [6, 26, 46, 66]], [15, 655, 22, 6, [6, 26, 48, 70]],
    [16, 733, 24, 6, [6, 26, 50, 74]], [17, 815, 28, 6, [6, 30, 54, 78]], [18, 901, 30, 6, [6, 30, 56, 82]]
  ];

  function encode(text) {
    const bytes = new TextEncoder().encode(text);
    let chosen = VERSIONS[VERSIONS.length - 1];
    for (const v of VERSIONS) {
      const dataCap = v[1] - v[2] * v[3];
      const headerBytes = v[0] <= 9 ? 2 : 3;
      if (bytes.length + headerBytes <= dataCap) { chosen = v; break; }
    }
    const [ver, totalCw, ecPerBlock, numBlocks, align] = chosen;
    const dataCap = totalCw - ecPerBlock * numBlocks;
    const maxBytes = dataCap - (ver <= 9 ? 2 : 3);
    const payload = bytes.slice(0, maxBytes);

    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(payload.length, ver <= 9 ? 8 : 16);
    for (const b of payload) pushBits(b, 8);
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCw.push(b);
    }
    const pads = [0xec, 0x11];
    let pIdx = 0;
    while (dataCw.length < dataCap) { dataCw.push(pads[pIdx % 2]); pIdx++; }

    const shortBlocks = numBlocks - (dataCap % numBlocks);
    const shortLen = Math.floor(dataCap / numBlocks);
    const blocks = [], ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < numBlocks; b++) {
      const bLen = shortLen + (b >= shortBlocks ? 1 : 0);
      const slice = dataCw.slice(offset, offset + bLen);
      offset += bLen;
      blocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }

    const finalCw = [];
    const maxBlockLen = shortLen + (shortBlocks < numBlocks ? 1 : 0);
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < numBlocks; b++) if (i < blocks[b].length) finalCw.push(blocks[b][i]);
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < numBlocks; b++) finalCw.push(ecBlocks[b][i]);
    }

    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setFunc = (r, c, dark) => {
      if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = dark ? 1 : -1; isFunc[r][c] = 1; }
    };
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          setFunc(r0 + dr, c0 + dc, inOuter && (onBorder || inInner));
        }
      }
    };
    drawFinder(0, 0); drawFinder(0, size - 7); drawFinder(size - 7, 0);
    for (let i = 0; i < align.length; i++) {
      for (let j = 0; j < align.length; j++) {
        const r = align[i], c = align[j];
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) setFunc(r + dr, c + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
        }
      }
    }
    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }
    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) { if (!isFunc[8][i]) setFunc(8, i, false); if (!isFunc[i][8]) setFunc(i, 8, false); }
    for (let i = 0; i < 8; i++) { if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false); if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false); }
    if (ver >= 7) {
      let rem = ver;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >> i) & 1) === 1;
        const r = Math.floor(i / 3), c = size - 11 + (i % 3);
        setFunc(r, c, bit); setFunc(c, r, bit);
      }
    }
    const allBits = [];
    for (const cw of finalCw) for (let b = 7; b >= 0; b--) allBits.push((cw >> b) & 1);
    let bitIdx = 0, upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            const rawBit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            mod[r][c] = (rawBit ^ (((r + c) % 2 === 0) ? 1 : 0)) ? 1 : -1;
          }
        }
      }
      upward = !upward;
    }
    const fmt = 0x77c4;
    for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmt >> i) & 1) === 1);
    setFunc(8, 7, ((fmt >> 6) & 1) === 1); setFunc(8, 8, ((fmt >> 7) & 1) === 1); setFunc(7, 8, ((fmt >> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmt >> i) & 1) === 1);
    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((fmt >> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((fmt >> i) & 1) === 1);
    return { size, mod };
  }
  return { encode };
})();

function drawDeterministicMatrixQR(canvas, text) {
  const ctx = canvas.getContext('2d');
  const { size, mod } = QRGen.encode(text);
  const quiet = 4;
  const total = size + quiet * 2;
  const scale = Math.floor(canvas.width / total) || 4;
  const realPx = total * scale;
  canvas.width = realPx;
  canvas.height = realPx;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, realPx, realPx);
  ctx.fillStyle = '#0f172a';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (mod[r][c] === 1) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
    }
  }
}
function openQrSyncModal() {
  closeSettings();
  const payload = buildCompactSyncPayload();
  const canvas = document.getElementById('familyQrCanvas');
  if (canvas) drawDeterministicMatrixQR(canvas, payload);
  const infoEl = document.getElementById('qrPayloadInfo');
  if (infoEl) infoEl.textContent = `လတ်တလော မှတ်တမ်းအနှစ်ချုပ် (${payload.length} bytes) အဆင်သင့်ဖြစ်ပါပြီ`;
  document.getElementById('qrScanStatus').textContent = '';
  document.getElementById('qrSyncModal').classList.add('open');
}

function closeQrSyncModal() {
  if (qrScanTimer) { clearInterval(qrScanTimer); qrScanTimer = null; }
  if (qrCameraStream) {
    qrCameraStream.getTracks().forEach(t => t.stop());
    qrCameraStream = null;
  }
  const vid = document.getElementById('qrVideoPreview');
  if (vid) vid.style.display = 'none';
  document.getElementById('qrSyncModal').classList.remove('open');
}

function copyCompactSyncCode() {
  const payload = buildCompactSyncPayload();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(payload).then(() => showToast('📋 Sync ကုဒ် Copy ကူးပြီးပါပြီ'));
  } else {
    prompt('အောက်ပါ Sync ကုဒ်ကို Copy ကူးပါ-', payload);
  }
}

async function scanQrWithCamera() {
  const statusEl = document.getElementById('qrScanStatus');
  const video = document.getElementById('qrVideoPreview');

  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
    const pasted = prompt('တစ်ဖက်ဖုန်းမှ Copy ကူးထားသော Sync ကုဒ် (BC6:...) သို့မဟုတ် JSON ကို Paste ချပါ-');
    if (pasted) processIncomingSyncText(pasted);
    return;
  }

  try {
    qrCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = qrCameraStream;
    video.style.display = 'block';
    await video.play();
    statusEl.textContent = '📷 တစ်ဖက်ဖုန်း၏ QR Code ကို ကင်မရာရှေ့တွင် ပြပါ...';

    const detector = new BarcodeDetector({ formats: ['qr_code'] });
    qrScanTimer = setInterval(async () => {
      try {
        const barcodes = await detector.detect(video);
        if (barcodes && barcodes.length > 0) {
          const rawVal = barcodes[0].rawValue;
          closeQrSyncModal();
          processIncomingSyncText(rawVal);
        }
      } catch (e) {}
    }, 500);
  } catch (err) {
    statusEl.textContent = '⚠️ ကင်မရာ ဖွင့်ခွင့်မရပါ။ Sync ကုဒ် Copy/Paste ဖြင့် အသုံးပြုပါ။';
  }
}

function processIncomingSyncText(rawText) {
  const cleaned = rawText.trim();
  try {
    if (cleaned.startsWith('BC6:')) {
      const obj = JSON.parse(cleaned.slice(4));
      if (obj && obj.c) {
        mergeFamilyStore({ children: [obj.c] });
        return;
      }
    }
    mergeFamilyStore(JSON.parse(cleaned));
  } catch (e) {
    alert('Sync ကုဒ် ပုံစံ မမှန်ကန်ပါ။');
  }
}


// ===== Bilingual MY / EN Dictionary & Language Switcher (v10.0) =====
const I18N_DICT = {
  my: {
    appTitle: '👶 ရင်သွေးမှတ်တမ်း',
    btnSearch: '🔍 ရှာရန်',
    btnGuide: '📚 လမ်းညွှန်',
    btnAddChild: '+ ကလေး',
    btnReport: '📄 အစီရင်ခံစာ',
    navDaily: 'နေ့စဉ်မှတ်',
    navVaccines: 'ကာကွယ်ဆေး',
    navGrowth: 'ကြီးထွားမှု',
    navMilestones: 'ဖွံ့ဖြိုးမှု',
    navHealth: 'ကျန်းမာရေး',
    parentNoteTitle: '📌 မိဘအချင်းချင်း မှာကြားချက် (Parent Shift Note)',
    btnShareStatus: '📤 အခြေအနေပို့မည်',
    btnSave: 'သိမ်းမည်',
    twinBatchLabel: '👯 အမြွှာ / ကလေးအားလုံးအတွက် တစ်ပြိုင်နက် မှတ်တမ်းသွင်းမည် (Twin Batch Mode)',
    formulaCalcTitle: '🍼 နို့မှုန့်ဖျော်စပ်မှု တွက်ချက်စက် & မိခင်နို့လက်ကျန်',
    lblTargetWater: 'တိုက်လိုသည့် ရေပမာဏ (ml)',
    lblScoopRatio: '၁ ဇွန်းလျှင် ရေအချိုး',
    bmStashTitle: '🧊 ညှစ်သိမ်းထားသော မိခင်နို့ရည် လက်ကျန် (Breastmilk Stash)',
    safetyCheckTitle: '🛡️ အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးမှု',
    symptomCheckerTitle: '🩺 လက္ခဏာ အမြန်စစ်ဆေးလမ်းညွှန် (Symptom & Poop Color Guide)',
    lblDarkMode: '🌙 အမှောင်မုဒ် (Dark Mode)',
    lblRedMode: '🔴 ညသန်းခေါင် အနီရောင်အလင်းမုဒ် (Red-Light Mode)',
    lblFontSize: '🔠 စာလုံးအရွယ်အစား (Font Size)',
    lblLanguage: '🌐 ဘာသာစကား (Language)',
    btnClose: 'ပိတ်မည်'
  },
  en: {
    appTitle: '👶 BabyCare Tracker',
    btnSearch: '🔍 Search',
    btnGuide: '📚 Care Guide',
    btnAddChild: '+ Child',
    btnReport: '📄 Report',
    navDaily: 'Daily Log',
    navVaccines: 'Vaccines',
    navGrowth: 'Growth',
    navMilestones: 'Milestones',
    navHealth: 'Health',
    parentNoteTitle: '📌 Parent Shift Handover Note',
    btnShareStatus: '📤 Share Status',
    btnSave: 'Save',
    twinBatchLabel: '👯 Log simultaneously for all children / twins (Batch Mode)',
    formulaCalcTitle: '🍼 Formula Mixing Calculator & Breastmilk Stash',
    lblTargetWater: 'Target Water Amount (ml)',
    lblScoopRatio: 'Water-to-Scoop Ratio',
    bmStashTitle: '🧊 Expressed Breastmilk Stash Inventory',
    safetyCheckTitle: '🛡️ Home Baby-Proofing Safety Checklist',
    symptomCheckerTitle: '🩺 Symptom & Baby Poop Color Guide',
    lblDarkMode: '🌙 Dark Mode',
    lblRedMode: '🔴 Midnight Red-Light Night Mode',
    lblFontSize: '🔠 Font Size',
    lblLanguage: '🌐 Language',
    btnClose: 'Close'
  }
};

function setAppLanguage(lang) {
  store.settings.lang = lang;
  saveStore();
  applyLanguageUI();
  renderAll();
  showToast(lang === 'en' ? '🌐 Switched to English' : '🌐 မြန်မာဘာသာသို့ ပြောင်းလဲပြီးပါပြီ');
}

function toggleAppLanguage() {
  const next = (store.settings?.lang === 'en') ? 'my' : 'en';
  setAppLanguage(next);
}

function applyLanguageUI() {
  const lang = store.settings?.lang || 'my';
  const dict = I18N_DICT[lang] || I18N_DICT.my;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const topBtn = document.getElementById('langSwitchBtn');
  if (topBtn) topBtn.textContent = lang === 'en' ? '🌐 မြန်မာ' : '🌐 EN';
  document.getElementById('langMyBtn')?.classList.toggle('active', lang === 'my');
  document.getElementById('langEnBtn')?.classList.toggle('active', lang === 'en');
  applyDeepBilingualDOM(lang);
}

function toggleRedNightMode() {
  store.settings.redNight = document.getElementById('redNightToggle').checked;
  if (store.settings.redNight) {
    store.settings.dark = false;
  }
  saveStore();
  applyV10DisplaySettings();
}

function setAppFontSize(sz) {
  store.settings.fontSize = sz;
  saveStore();
  applyV10DisplaySettings();
}

function applyV10DisplaySettings() {
  const isRed = !!store.settings?.redNight;
  document.body.classList.toggle('red-night', isRed);
  if (isRed) document.body.classList.remove('dark');
  const redTog = document.getElementById('redNightToggle');
  if (redTog) redTog.checked = isRed;

  const isLarge = store.settings?.fontSize === 'large';
  document.documentElement.classList.toggle('font-large', isLarge);
  document.getElementById('fontNormalBtn')?.classList.toggle('active', !isLarge);
  document.getElementById('fontLargeBtn')?.classList.toggle('active', isLarge);
  applyLanguageUI();
}

function saveParentShiftNote() {
  const txt = document.getElementById('parentShiftInput')?.value.trim() || '';
  store.parentShiftNote = txt;
  saveStore();
  showToast('📌 မိဘအချင်းချင်း မှာကြားချက် သိမ်းပြီးပါပြီ');
}

function renderParentShiftAndTwinBox() {
  const inp = document.getElementById('parentShiftInput');
  if (inp && store.parentShiftNote != null) inp.value = store.parentShiftNote;
  const twinBox = document.getElementById('twinBatchToggleBox');
  if (twinBox) twinBox.style.display = store.children.length > 1 ? 'block' : 'none';
}

async function shareQuickStatusCard() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.dailyLogs || [];
  const lastFeed = logs.find(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const lastDiaper = logs.find(l => l.type === 'ဆီး/ဝမ်း');
  const lastSleep = logs.find(l => l.type === 'အိပ်ချိန်' || l.type === 'နိုးထချိန်');

  const lines = [
    `👶 ${child.name} - လက်ရှိအခြေအနေ အနှစ်ချုပ်`,
    `🍼 နောက်ဆုံးနို့တိုက်ချိန်: ${lastFeed ? `${lastFeed.time.slice(11, 16)} (${lastFeed.detail})` : 'မှတ်တမ်းမရှိသေး'}`,
    `🧷 နောက်ဆုံး ဆီး/ဝမ်း: ${lastDiaper ? `${lastDiaper.time.slice(11, 16)} (${lastDiaper.detail})` : 'မှတ်တမ်းမရှိသေး'}`,
    `🌙 အိပ်စက်မှု: ${lastSleep ? `${lastSleep.time.slice(11, 16)} (${lastSleep.type})` : 'မှတ်တမ်းမရှိသေး'}`,
    store.parentShiftNote ? `📌 မှာကြားချက်: ${store.parentShiftNote}` : ''
  ].filter(Boolean).join('\n');

  if (navigator.share) {
    try { await navigator.share({ title: `${child.name} Status`, text: lines }); return; } catch (e) {}
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(lines).then(() => showToast('📤 ကလေးအခြေအနေ စာသား Copy ကူးပြီးပါပြီ'));
  } else {
    alert(lines);
  }
}

function calculateFormulaScoops() {
  const water = parseFloat(document.getElementById('calcWaterMl')?.value) || 0;
  const ratio = parseFloat(document.getElementById('calcScoopRatio')?.value) || 30;
  const scoops = +(water / ratio).toFixed(2);
  const resEl = document.getElementById('formulaCalcResult');
  if (resEl) {
    resEl.textContent = `🥄 နို့မှုန့် ${scoops} ဇွန်း တိတိ ခပ်ထည့်ပါ (ရေ ${water} ml အတွက်)`;
  }
}

function addBreastmilkStash() {
  const ml = parseFloat(document.getElementById('bmStashMl')?.value);
  const loc = document.getElementById('bmStashLoc')?.value || 'fridge';
  if (isNaN(ml) || ml <= 0) {
    alert('မိခင်နို့ ပမာဏ (ml) မှန်ကန်စွာ ဖြည့်ပါ။');
    return;
  }
  const child = getActiveChild();
  if (!child) return;
  const now = new Date();
  const exp = new Date(now);
  if (loc === 'fridge') exp.setDate(exp.getDate() + 4);
  else exp.setMonth(exp.getMonth() + 6);

  child.bmStash = child.bmStash || [];
  child.bmStash.unshift({
    id: 'bm_' + Date.now(),
    ml,
    loc,
    storedDate: getLocalDateStr(now),
    expiryDate: getLocalDateStr(exp)
  });
  saveStore();
  document.getElementById('bmStashMl').value = '';
  renderBreastmilkStash();
  showToast('🧊 မိခင်နို့ရည် လက်ကျန်စာရင်း သိမ်းပြီးပါပြီ');
}

function deleteBreastmilkStash(id) {
  const child = getActiveChild();
  if (!child) return;
  child.bmStash = (child.bmStash || []).filter(b => b.id !== id);
  saveStore();
  renderBreastmilkStash();
}

function renderBreastmilkStash() {
  const child = getActiveChild();
  const listEl = document.getElementById('bmStashList');
  if (!listEl || !child) return;
  const stash = child.bmStash || [];
  const today = getLocalDateStr();
  listEl.innerHTML = stash.length === 0 ? '' : stash.map(b => {
    const expired = b.expiryDate < today;
    return `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.85rem;">${b.loc === 'freezer' ? '🧊 အခဲခန်း' : '❄️ အအေးခန်း'} · ${b.ml} ml</div>
          <div style="font-size:0.76rem; color:${expired ? 'var(--danger)' : 'var(--muted)'};">
            သိမ်းရက်: ${b.storedDate} | ကုန်ဆုံးရက်: ${b.expiryDate} ${expired ? '⚠️ သက်တမ်းကုန်ပြီ' : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteBreastmilkStash('${b.id}')">သုံးပြီး/ဖျက်</button>
      </div>`;
  }).join('');
}

const BABY_SAFETY_ITEMS = [
  { id: 'sf_outlet', text: '🔌 လျှပ်စစ်ပလပ်ပေါက်များတွင် ဘေးကင်းရေးအဖုံး (Outlet Covers) တပ်ဆင်ပြီး', textEn: '🔌 Electrical outlet covers installed on all accessible sockets' },
  { id: 'sf_corner', text: '🪑 စားပွဲနှင့် ဗီရိုထောင့်ချွန်များတွင် အကာအရံ (Corner Guards) တပ်ဆင်ပြီး', textEn: '🪑 Soft corner guards attached to sharp tables and cabinets' },
  { id: 'sf_meds', text: '💊 ဆေးဝါးများနှင့် ဓာတုသန့်ရှင်းရေးဆေးရည်များကို အမြင့်/သော့ခတ် သိမ်းဆည်းပြီး', textEn: '💊 Medicines and household cleaners locked away out of reach' },
  { id: 'sf_small', text: '🪙 ကြမ်းပြင်ပေါ်တွင် ငွေအကြွေစေ့၊ ဓာတ်ခဲအသေးနှင့် မျိုချနိုင်သောအရာများ မရှိစေရန် ရှင်းလင်းပြီး', textEn: '🪙 Floors cleared of coins, button batteries, and choking hazards' },
  { id: 'sf_crib', text: '🛏️ ကလေးအိပ်ရာထဲတွင် ခေါင်းအုံးအထူ၊ စောင်အပိုနှင့် အရုပ်အပျော့များ ဖယ်ရှားပြီး', textEn: '🛏️ Crib kept clear of thick pillows, loose blankets, and plush toys' },
  { id: 'sf_water', text: '🪣 ရေချိုးခန်းနှင့် ရေပုံးများကို အဖုံးပိတ်ထားပြီး ကလေးတစ်ဦးတည်း မဝင်နိုင်အောင် ကာကွယ်ပြီး', textEn: '🪣 Bathroom doors shut and water buckets/tubs covered or emptied' },
  { id: 'sf_stairs', text: '🚪 လှေကားထိပ်နှင့် မီးဖိုချောင်အဝင်တွင် ဘေးကင်းရေးတံခါး (Safety Gate) တပ်ဆင်ပြီး', textEn: '🚪 Safety gates secured at staircases and kitchen entrances' },
  { id: 'sf_cord', text: '🪢 လိုက်ကာကြိုးနှင့် အားသွင်းကြိုးရှည်များ ကလေးလက်လှမ်းမမီအောင် စုစည်းထားပြီး', textEn: '🪢 Blind cords and charging cables tied up out of baby’s reach' }
];

function toggleSafetyItem(id) {
  store.safetyChecklist = store.safetyChecklist || {};
  store.safetyChecklist[id] = !store.safetyChecklist[id];
  saveStore();
  renderSafetyChecklist();
}

function renderSafetyChecklist() {
  const box = document.getElementById('safetyChecklistContainer');
  if (!box) return;
  const checkedMap = store.safetyChecklist || {};
  const doneCount = BABY_SAFETY_ITEMS.filter(i => checkedMap[i.id]).length;
  const badge = document.getElementById('safetyScoreBadge');
  if (badge) badge.textContent = `${doneCount}/${BABY_SAFETY_ITEMS.length}`;

  box.innerHTML = BABY_SAFETY_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:7px 0; border-bottom:1px solid var(--border); font-size:0.83rem; cursor:pointer;">
      <input type="checkbox" ${checkedMap[item.id] ? 'checked' : ''} onchange="toggleSafetyItem('${item.id}')" style="margin-top:3px;" />
      <span style="${checkedMap[item.id] ? 'text-decoration:line-through; color:var(--muted);' : ''}">${(store.settings?.lang === 'en' ? item.textEn : item.text)}</span>
    </label>
  `).join('');
}

function evaluateSymptomGuide() {
  const symp = document.getElementById('sympType')?.value || 'fever';
  const sev = document.getElementById('sympSeverity')?.value || 'mild';
  const box = document.getElementById('symptomAdviceBox');
  if (!box) return;
  const isEn = store.settings?.lang === 'en';

  if (sev === 'severe') {
    box.className = 'alert-red';
    box.innerHTML = isEn
      ? '<strong>🚨 Seek Immediate Hospital/Emergency Care:</strong> Rapid breathing, extreme lethargy/hard to wake, or no wet diaper for 6+ hours are red-flag emergency signs.'
      : '<strong>🚨 အရေးပေါ် ဆေးရုံ/ဆေးခန်း အမြန်ပြသပါ:</strong> အသက်ရှူမြန်ခြင်း၊ မှိန်းလွန်းခြင်း သို့မဟုတ် ၆ နာရီအတွင်း ဆီးမသွားခြင်းသည် အန္တရာယ်လက္ခဏာ ဖြစ်ပါသည်။';
    return;
  }
  const adviceMap = {
    fever: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Monitor at Home:</strong> Dress in light clothing and offer frequent breastmilk/fluids. If temp exceeds 100.4°F (38°C), doctor-approved Paracetamol may be given. (Seek immediate care if under 3 months old.)'
        : '✅ <strong>အိမ်တွင် စောင့်ကြည့်နိုင်သည်:</strong> အဝတ်ပါးပါးဝတ်ပေးပါ၊ ရေ/နို့ များများတိုက်ပါ။ 100.4°F (38°C) ကျော်ပါက ဆရာဝန်ညွှန်ကြားသည့် ပါရာစီတမော တိုက်နိုင်ပါသည်။ (၃ လအောက် ကိုယ်ပူပါက ချက်ချင်းဆေးခန်းပြပါ)')
      : (isEn
        ? '⚠️ <strong>Consult a Pediatrician:</strong> Persistent fever lasting over 24 hours should be evaluated by a doctor.'
        : '⚠️ <strong>ဆေးခန်းပြသရန် အကြံပြုသည်:</strong> အဖျား ၂၄ နာရီကျော် ဆက်တိုက်ရှိနေပါက ဆရာဝန်နှင့် ပြသစစ်ဆေးပါ။'),
    diarrhea: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Give Oral Rehydration Salts (ORS):</strong> Offer ORS solution and frequent breastmilk after every loose stool.'
        : '✅ <strong>ဓာတ်ဆားရည် (ORS) တိုက်ပါ:</strong> ဝမ်းတစ်ကြိမ်သွားတိုင်း ORS ဓာတ်ဆားရည်နှင့် မိခင်နို့ ဖြည့်တိုက်ပါ။')
      : (isEn
        ? '⚠️ <strong>See a Doctor Promptly:</strong> Blood/mucus in stool or signs of dehydration (dry lips, crying without tears) require urgent medical care.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> ဝမ်းထဲ သွေး/အချွဲပါခြင်း သို့မဟုတ် နှုတ်ခမ်းခြောက် ရေဓာတ်ခန်းခြောက်လာပါက အမြန်ပြသပါ။'),
    cough: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Clear Nasal Passages:</strong> Use sterile saline nasal drops and gentle suction. (Never give honey to babies under 1 year old.)'
        : '✅ <strong>နှာခေါင်းသန့်ရှင်းပေးပါ:</strong> Normal Saline နှာခေါင်းအစက်ချဆေး သုံးပေးပါ။ (၁ နှစ်အောက် ပျားရည် လုံးဝမတိုက်ရပါ)')
      : (isEn
        ? '⚠️ <strong>See a Doctor:</strong> Chest retractions (ribs pulling in while breathing) or wheezing require medical evaluation.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> ချောင်းဆိုးရင်း ရင်ဘတ်ချိုင့်ဝင်အောင် ရှူပါက ဆရာဝန်ပြပါ။'),
    vomit: sev === 'mild'
      ? (isEn
        ? '✅ <strong>Small, Frequent Feeds:</strong> Offer smaller amounts of milk/fluids more frequently rather than large feeds.'
        : '✅ <strong>နည်းနည်းချင်း မကြာခဏ တိုက်ပါ:</strong> နို့ကို တစ်ခါတည်း အများကြီးမတိုက်ဘဲ နည်းနည်းချင်းစီ အကြိမ်ရေခွဲတိုက်ပါ။')
      : (isEn
        ? '⚠️ <strong>Seek Medical Care:</strong> Green/bilious vomiting or inability to keep any fluids down requires immediate attention.'
        : '⚠️ <strong>ဆေးခန်းပြသပါ:</strong> အစိမ်းရောင်/အဝါရင့်ရောင် အန်ခြင်း သို့မဟုတ် ရေလုံးဝမဝင်ခြင်း ဖြစ်ပါက အမြန်ပြသပါ။')
  };
  box.className = sev === 'mild' ? 'alert-green' : 'alert-red';
  box.innerHTML = adviceMap[symp] || '';
}

function showPoopGuide(color) {
  const box = document.getElementById('poopColorAdviceBox');
  if (!box) return;
  const isEn = store.settings?.lang === 'en';
  const info = {
    yellow: isEn
      ? '<div class="alert-green"><strong>🟡 Mustard Yellow (Normal):</strong> Healthy, standard stool color for breastfed and formula-fed babies.</div>'
      : '<div class="alert-green"><strong>🟡 အဝါရောင် (ပုံမှန်):</strong> မိခင်နို့နှင့် ဖော်မြူလာနို့စို့ကလေးများတွင် အဖြစ်များဆုံး ကျန်းမာရေးကောင်းမွန်သည့် ဝမ်းအရောင် ဖြစ်ပါသည်။</div>',
    green: isEn
      ? '<div class="alert-green"><strong>🟢 Green (Usually Normal):</strong> Commonly caused by iron-fortified formula or high foremilk intake.</div>'
      : '<div class="alert-green"><strong>🟢 အစိမ်းရောင် (ပုံမှန်ဖြစ်တတ်သည်):</strong> သံဓာတ်ပါသော နို့မှုန့်သောက်ခြင်း သို့မဟုတ် ရှေ့နို့ (Foremilk) အသောက်များခြင်းကြောင့် ဖြစ်တတ်ပါသည်။</div>',
    black: isEn
      ? '<div class="alert-red"><strong>⚫ Black:</strong> Normal in the first 2–3 days after birth (Meconium), but if seen later, consult a doctor.</div>'
      : '<div class="alert-red"><strong>⚫ အနက်ရောင်:</strong> မွေးပြီး ပထမ ၂–၃ ရက်အတွင်း ငယ်ချေး (Meconium) ဖြစ်ပါက ပုံမှန်ဖြစ်သော်လည်း နောက်ပိုင်းရက်များတွင် အနက်ရောင်သွားပါက ဆရာဝန်ပြသပါ။</div>',
    pale: isEn
      ? '<div class="alert-red"><strong>⚪ Pale / Chalky White (Warning):</strong> May indicate a liver or bile duct issue—take a photo and see a pediatrician urgently.</div>'
      : '<div class="alert-red"><strong>⚪ အဖြူဖျော့ / မြေဖြူရောင် (အရေးကြီး):</strong> သည်းခြေလမ်းကြောင်းဆိုင်ရာ ပြဿနာ ဖြစ်နိုင်သောကြောင့် ဓာတ်ပုံရိုက်ပြီး ကလေးအထူးကုဆရာဝန်ထံ အမြန်ပြသပါ။</div>',
    red: isEn
      ? '<div class="alert-red"><strong>🔴 Red / Bloody (Warning):</strong> Could indicate intestinal irritation or cow’s milk protein allergy—seek medical evaluation promptly.</div>'
      : '<div class="alert-red"><strong>🔴 အနီရောင် / သွေးပါခြင်း (အရေးကြီး):</strong> အူလမ်းကြောင်း ထိခိုက်ခြင်း သို့မဟုတ် နို့ဓာတ်မတည့်ခြင်း ဖြစ်နိုင်သဖြင့် ဆေးရုံ/ဆေးခန်း အမြန်ပြသပါ။</div>'
  };
  box.innerHTML = info[color] || '';
}

function startAntibioticCourse() {
  const name = document.getElementById('abxName')?.value.trim();
  const days = parseInt(document.getElementById('abxDays')?.value, 10) || 5;
  if (!name) {
    alert('ပိုးသတ်ဆေး အမည် ဖြည့်ပါ။');
    return;
  }
  const child = getActiveChild();
  if (!child) return;
  child.abxCourses = child.abxCourses || [];
  child.abxCourses.unshift({
    id: 'abx_' + Date.now(),
    name,
    days,
    startDate: getLocalDateStr(),
    checkedDays: {}
  });
  saveStore();
  document.getElementById('abxName').value = '';
  renderAntibioticCourses();
  showToast('💊 ပိုးသတ်ဆေး သင်တန်းစာရင်း စတင်ပြီးပါပြီ');
}

function toggleAbxDay(courseId, dayNum) {
  const child = getActiveChild();
  if (!child) return;
  const course = (child.abxCourses || []).find(c => c.id === courseId);
  if (!course) return;
  course.checkedDays[dayNum] = !course.checkedDays[dayNum];
  saveStore();
  renderAntibioticCourses();
}

function deleteAbxCourse(courseId) {
  const child = getActiveChild();
  if (!child) return;
  child.abxCourses = (child.abxCourses || []).filter(c => c.id !== courseId);
  saveStore();
  renderAntibioticCourses();
}

function renderAntibioticCourses() {
  const child = getActiveChild();
  const box = document.getElementById('abxCourseContainer');
  if (!box || !child) return;
  const courses = child.abxCourses || [];
  box.innerHTML = courses.length === 0 ? '' : courses.map(c => {
    const doneCount = Object.values(c.checkedDays || {}).filter(Boolean).length;
    let btns = '';
    for (let d = 1; d <= c.days; d++) {
      const ok = !!(c.checkedDays && c.checkedDays[d]);
      btns += `<button type="button" class="btn-sm" style="background:${ok ? 'var(--success)' : 'var(--bg)'}; color:${ok ? 'white' : 'var(--text)'}; border:1px solid var(--border);" onclick="toggleAbxDay('${c.id}', ${d})">Day ${d} ${ok ? '✓' : ''}</button>`;
    }
    return `
      <div class="list-item" style="flex-direction:column; gap:6px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-weight:700; font-size:0.86rem;">💊 ${c.name} (${doneCount}/${c.days} ရက်)</div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteAbxCourse('${c.id}')">ဖျက်</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:5px;">${btns}</div>
      </div>`;
  }).join('');
}

function loadSampleDemoData() {
  if (!confirm('နမူနာ ကလေးမှတ်တမ်း (Demo Data) ထည့်သွင်းစမ်းသပ်မည်လား?')) return;
  const dobDate = new Date();
  dobDate.setMonth(dobDate.getMonth() - 4);
  const dobStr = getLocalDateStr(dobDate);
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  const demoChild = {
    id: 'demo_' + Date.now(),
    name: 'မောင်မင်းခန့် (Demo)',
    dob: dobStr,
    gender: 'boy',
    blood: 'O+',
    allergy: 'မရှိပါ',
    photo: null,
    vaccinesDone: { v_birth_bcg: true, v_birth_hepb: true, v_2m_penta: true, v_2m_opv: true },
    dailyLogs: [
      { id: 'dl_1', type: 'နို့ဘူးတိုက်', time: nowStr, detail: '120 ml', bottleMl: 120, sleepMin: 0 },
      { id: 'dl_2', type: 'အိပ်ချိန်', time: nowStr, detail: 'ကြာချိန် - 95 မိနစ်', sleepMin: 95, bottleMl: 0 },
      { id: 'dl_3', type: 'ဆီး/ဝမ်း', time: nowStr, detail: 'ဆီး (Wet)', sleepMin: 0, bottleMl: 0 }
    ],
    growthLogs: [
      { id: 'gr_1', date: dobStr, weight: 3.3, height: 50.0, head: 34.5 },
      { id: 'gr_2', date: getLocalDateStr(), weight: 6.9, height: 63.8, head: 41.5 }
    ],
    milestonesDone: { ms_1: true, ms_2: true, ms_3: true },
    teethErupted: {},
    stockItems: [{ id: 'st_1', name: 'Merries Diaper (M)', qty: 32, minQty: 10 }],
    foodTrials: [],
    doctorVisits: [],
    jaundiceLogs: [],
    memoryNotes: [{ id: 'mem_1', date: getLocalDateStr(), note: 'ပထမဆုံး အသံထွက်ရယ်မောပြီ 😊' }],
    healthLogs: [{ id: 'hl_1', time: nowStr, temp: 98.4, tempC: 36.9, symptom: 'ပုံမှန်စစ်ဆေး', med: '', dose: '', cooldownHrs: 0 }],
    expenseLogs: [{ id: 'ex_1', date: getLocalDateStr(), category: '🧷 ဒိုက်ပါ / အသုံးအဆောင်', amount: 28000, note: 'Merries M 1ထုပ်' }]
  };
  store.children.push(demoChild);
  store.activeChildId = demoChild.id;
  saveStore();
  closeSettings();
  renderAll();
  showToast('🧪 နမူနာဒေတာ ထည့်သွင်းပြီးပါပြီ');
}


// ===== Full Bilingual MY <-> EN Translation Map (v10.1) =====
const MY_TO_EN_PHRASES = {
  'ကိုယ်ဝန်ဆောင်': 'Pregnancy',
  '📅 လအလိုက် မှတ်တမ်း ပြက္ခဒိန် (Activity Calendar)': '📅 Monthly Activity & Health Calendar',
  '⏰ နို့တိုက်ချိန် & ဆေးတိုက်ချိန် အသံမြည် သတိပေးစက် (Native Alarm)': '⏰ Native Feed & Medicine Alarm Scheduler',
  'သတိပေးမည့် အကြောင်းအရာ': 'Reminder Title',
  'နောက်ထပ် ဘယ်နှစ်မိနစ်/နာရီကြာလျှင်': 'Trigger After Delay',
  '🔔 သတိပေးချက် ချိန်ထားမည်': '🔔 Schedule Alarm',
  '🔊 အသံစမ်းသပ်မည်': '🔊 Test Sound',
  '🤰 ကိုယ်ဝန်ဆောင် ရက်သတ္တပတ် & မီးဖွားမည့်ရက် တွက်ချက်စက် (EDD)': '🤰 Pregnancy Week & Due Date Calculator (EDD)',
  'နောက်ဆုံး ရာသီလာသည့် ပထမဆုံးရက် (LMP)': 'Last Menstrual Period (LMP)',
  'ခန့်မှန်း မီးဖွားမည့်ရက် (EDD)': 'Estimated Due Date (EDD)',
  '🎉 ကလေးမွေးဖွားပြီးပါပြီ (Baby Profile သို့ ပြောင်းမည်)': '🎉 Baby is Born! (Convert to Baby Profile)',
  '👣 သန္ဓေသားလှုပ်ရှားမှု (Kick Counter) & ဗိုက်နာချိန် တိုင်းတာစက်': '👣 Fetal Kick Counter & Labor Contraction Timer',
  '🩺 ကိုယ်ဝန်ဆောင် ဗိုက်အပ်မှတ်တမ်း & မေးခိုင်ကာကွယ်ဆေး (ANC & TT)': '🩺 Prenatal Checkups & Tetanus Toxoid (ANC & TT)',
  '+ ဗိုက်အပ်မှတ်တမ်း သိမ်းမည်': '+ Save Prenatal Checkup',
  '🎒 မီးဖွားရန် ဆေးရုံတက် အိတ်ပြင်ဆင်မှု စာရင်း (Hospital Bag Checklist)': '🎒 Hospital Delivery Bag Checklist',
  '👯 ကလေးများ ကြီးထွားမှု & နေ့စဉ်လုပ်ငန်းဆောင်တာ နှိုင်းယှဉ်ဇယား': '👯 Children Growth & Daily Routine Comparison',
  '📦 မောင်နှမ အမွေဆက်ခံ အသုံးအဆောင် စာရင်း (Gear & Hand-Me-Downs)': '📦 Sibling Hand-Me-Down & Baby Gear Inventory',
  'ပစ္စည်းအမည် (အဝတ်/ပုခက်/လှည်း)': 'Item Name (Clothes/Crib/Stroller)',
  'သိမ်းဆည်းထားသည့်နေရာ / သေတ္တာ': 'Storage Location / Box',
  '+ အသုံးအဆောင် စာရင်းသွင်းမည်': '+ Add Gear Item',
  '🥣 ဖြည့်စွက်စာ ချက်ပြုတ်နည်းများ & အိပ်ရာဝင်ပုံပြင်တိုများ': '🥣 Baby Food Recipes & Bedtime Stories',
  '🥣 ဖြည့်စွက်စာ မီနူး (6-24M)': '🥣 Baby Food Recipes (6-24M)',
  '📖 အိပ်ရာဝင် ပုံပြင်တိုများ': '📖 Bedtime Stories',
  '⚖️ ကိုယ်အလေးချိန်အလိုက် အဖျားပျောက်ဆေး ပမာဏ တွက်ချက်စက်': '⚖️ Weight-Based Fever Medicine Dose Calculator',
  'ကလေး ကိုယ်အလေးချိန် (kg)': 'Child Weight (kg)',
  'ဆေးအမျိုးအစား (Paracetamol)': 'Medication Strength (Paracetamol)',
  '👶 ရင်သွေးမှတ်တမ်း': '👶 BabyCare Tracker',
  '🔍 ရှာရန်': '🔍 Search',
  '📚 လမ်းညွှန်': '📚 Care Guide',
  '+ ကလေး': '+ Child',
  '📄 အစီရင်ခံစာ': '📄 Report',
  'နေ့စဉ်မှတ်': 'Daily Log',
  'ကာကွယ်ဆေး': 'Vaccines',
  'ကြီးထွားမှု': 'Growth',
  'ဖွံ့ဖြိုးမှု': 'Milestones',
  'ကျန်းမာရေး': 'Health',
  '📌 မိဘအချင်းချင်း မှာကြားချက် (Parent Shift Note)': '📌 Parent Shift Handover Note',
  '📤 အခြေအနေပို့မည်': '📤 Share Status',
  'သိမ်းမည်': 'Save',
  '👯 အမြွှာ / ကလေးအားလုံးအတွက် တစ်ပြိုင်နက် မှတ်တမ်းသွင်းမည် (Twin Batch Mode)': '👯 Log simultaneously for all children / twins (Batch Mode)',
  '⚡ တစ်ချက်နှိပ် အမြန်မှတ်တမ်း (One-Tap Quick Log)': '⚡ One-Tap Quick Log',
  '⏱️ အချိန်မှတ်စက်များ & အိပ်မွေ့ချအသံ (Timers & White Noise)': '⏱️ Timers & White Noise',
  '📝 နေ့စဉ်မှတ်တမ်း အသေးစိတ်ထည့်ရန်': '📝 Detailed Daily Log Entry',
  'မှတ်တမ်းသိမ်းမည်': 'Save Log',
  '📊 နေ့စဉ် အကျဉ်းချုပ် နှင့် ၇ ရက်စာ ဂရပ်': '📊 Daily Summary & 7-Day Trend',
  '📋 ယနေ့ နှင့် မှတ်တမ်းဟောင်းများ': '📋 Today & Past Logs',
  '🍼 နို့မှုန့်ဖျော်စပ်မှု တွက်ချက်စက် & မိခင်နို့လက်ကျန်': '🍼 Formula Mixing Calculator & Breastmilk Stash',
  'တိုက်လိုသည့် ရေပမာဏ (ml)': 'Target Water Amount (ml)',
  '၁ ဇွန်းလျှင် ရေအချိုး': 'Water-to-Scoop Ratio',
  '🧊 ညှစ်သိမ်းထားသော မိခင်နို့ရည် လက်ကျန် (Breastmilk Stash)': '🧊 Expressed Breastmilk Stash Inventory',
  '+ မိခင်နို့ထုပ် စာရင်းသွင်းမည်': '+ Add Breastmilk Bag',
  '💰 ကလေးအသုံးစရိတ် နှင့် လစဉ်ဘတ်ဂျက်': '💰 Baby Expenses & Monthly Budget',
  '💉 မြန်မာနိုင်ငံ ကာကွယ်ဆေးထိုး ဇယား (EPI)': '💉 Myanmar Immunization Schedule (EPI)',
  '📈 ကြီးထွားမှု တိုင်းတာချက် အသစ်ထည့်ရန်': '📈 Add New Growth Measurement',
  '📊 WHO စံနှုန်း နှိုင်းယှဉ်ချက် & ကြီးထွားမှု ဂရပ်': '📊 WHO Growth Comparison & Chart',
  '📋 တိုင်းတာမှု မှတ်တမ်းဟောင်းများ': '📋 Past Growth Measurements',
  '🌟 အသက်အရွယ်အလိုက် ဖွံ့ဖြိုးမှု မှတ်တိုင်များ (Milestones)': '🌟 Developmental Milestones by Age',
  '🦷 ကလေးငယ်သွား ပေါက်ရောက်မှု ဇယား (Primary Teeth Chart)': '🦷 Baby Primary Teeth Eruption Chart',
  '📸 လစဉ် အမှတ်တရ ကတ်ပြား ထုတ်ရန် (Monthly Milestone Card)': '📸 Monthly Milestone Photo Card Generator',
  '🥣 ဖြည့်စွက်စာ စမ်းသပ်ကျွေးမှု မှတ်တမ်း (Solid Food & Allergy Tracker)': '🥣 Solid Food & Allergy Introduction Tracker',
  '🎒 အသုံးအဆောင် ပစ္စည်းလက်ကျန် (Diaper & Milk Stock)': '🎒 Baby Supplies & Diaper Inventory',
  '📔 အမှတ်တရ မှတ်စုစာအုပ် (Memory Journal)': '📔 Baby Memory & First Words Journal',
  '🛡️ အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးမှု': '🛡️ Home Baby-Proofing Safety Checklist',
  '🩺 ကိုယ်အပူချိန် နှင့် ဆေးတိုက်မှတ်တမ်း': '🩺 Fever & Medication Log',
  '🟡 မွေးကင်းစ အသားဝါ စောင့်ကြည့်မှတ်တမ်း (Jaundice Tracker)': '🟡 Newborn Jaundice Tracker',
  '👩‍🍼 မိခင်ကျန်းမာရေး နှင့် ရေသောက်မှတ်တမ်း (Postpartum Mom Care)': '👩‍🍼 Postpartum Mom Care & Hydration',
  '🏥 ဆရာဝန်ပြသမှု နှင့် ရက်ချိန်းမှတ်တမ်း (Doctor Visits)': '🏥 Pediatrician Visits & Appointments',
  '📞 အရေးပေါ် ဆက်သွယ်ရန် ဖုန်းနံပါတ်များ': '📞 Emergency & Doctor Contacts',
  '🚨 ဆေးရုံ/ဆေးခန်း အမြန်ပြသင့်သည့် အန္တရာယ်လက္ခဏာများ': '🚨 Emergency Warning Signs (Seek Immediate Care)',
  '🩺 လက္ခဏာ အမြန်စစ်ဆေးလမ်းညွှန် (Symptom & Poop Color Guide)': '🩺 Offline Symptom & Poop Color Guide',
  '💊 ပဋိဇီဝဆေး (Antibiotic) သင်တန်းပြည့် မှတ်တမ်း': '💊 Antibiotic Course Completion Tracker',
  '+ ဆေးသင်တန်း အသစ်စတင်မည်': '+ Start Antibiotic Course',
  '⚙️ ဆက်တင်များ နှင့် ဒေတာလုံခြုံရေး': '⚙️ Settings & Data Backup',
  '🌙 အမှောင်မုဒ် (Dark Mode)': '🌙 Dark Mode',
  '🔴 ညသန်းခေါင် အနီရောင်အလင်းမုဒ် (Red-Light Mode)': '🔴 Midnight Red-Light Night Mode',
  '🔠 စာလုံးအရွယ်အစား (Font Size)': '🔠 Font Size',
  '🌐 ဘာသာစကား (Language)': '🌐 Language',
  'ပိတ်မည်': 'Close',
  'အမျိုးအစား': 'Activity Type',
  'အချိန်': 'Date & Time',
  'မှတ်ချက် / ပမာဏ': 'Notes / Amount',
  'ရက်စွဲ': 'Date',
  'ကိုယ်အလေးချိန်': 'Weight',
  'အရပ်အမြင့်': 'Height / Length',
  'ဦးခေါင်းလုံးပတ်': 'Head Circumference',
  'ဆေးအမည်': 'Medication Name',
  'သောက်ရမည့် ရက်ပေါင်း': 'Course Duration (Days)',
  'ပမာဏ (ml)': 'Volume (ml)',
  'သိမ်းဆည်းသည့်နေရာ': 'Storage Location',
  'လက်ရှိ ဖြစ်ပေါ်နေသည့် လက္ခဏာ': 'Current Symptom',
  'ကလေးအခြေအနေ': 'Child Condition'
};

function applyDeepBilingualDOM(lang) {
  const isEn = lang === 'en';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    const parentTag = node.parentElement ? node.parentElement.tagName : '';
    if (parentTag === 'SCRIPT' || parentTag === 'STYLE') continue;
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (!node._origText) {
      node._origText = trimmed;
    }
    const orig = node._origText;
    if (isEn) {
      if (MY_TO_EN_PHRASES[orig]) {
        node.nodeValue = raw.replace(trimmed, MY_TO_EN_PHRASES[orig]);
      }
    } else {
      if (trimmed !== orig) {
        node.nodeValue = raw.replace(trimmed, orig);
      }
    }
  }
}


// ===== v11.0: Twin Comparison Table & Smart 7-Day Routine Builder =====
function renderTwinComparisonAndRoutine() {
  const child = getActiveChild();
  const isEn = store.settings?.lang === 'en';
  const compBox = document.getElementById('twinComparisonTableBox');
  if (compBox) {
    if (store.children.length <= 1) {
      compBox.innerHTML = `<div style="font-size:0.8rem; color:var(--muted);">${isEn ? 'Add 2 or more children to view side-by-side growth & feeding comparison.' : 'ကလေး ၂ ဦးနှင့်အထက် ရှိပါက ကြီးထွားမှုနှင့် နို့သောက်နှုန်း နှိုင်းယှဉ်ဇယားကို ဤနေရာတွင် ပြသပေးပါမည်။'}</div>`;
    } else {
      const today = getLocalDateStr();
      const rows = store.children.map(c => {
        const lastG = (c.growthLogs || []).slice(-1)[0];
        const todayLogs = (c.dailyLogs || []).filter(l => l.time.startsWith(today));
        const feeds = todayLogs.filter(l => l.type.includes('နို့')).length;
        const sleepM = todayLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
        return `<tr>
          <td><strong>${c.name}</strong></td>
          <td>${lastG && lastG.weight != null ? formatWeight(lastG.weight) : '-'}</td>
          <td>${feeds} ${isEn ? 'feeds' : 'ကြိမ်'}</td>
          <td>${(sleepM / 60).toFixed(1)} hr</td>
        </tr>`;
      }).join('');
      compBox.innerHTML = `<table style="width:100%; border-collapse:collapse; font-size:0.8rem;">
        <tr style="background:var(--primary-light);">
          <th style="padding:5px; text-align:left;">${isEn ? 'Child' : 'ကလေးအမည်'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Weight' : 'ကိုယ်အလေးချိန်'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Today Feeds' : 'ယနေ့နို့'}</th>
          <th style="padding:5px; text-align:left;">${isEn ? 'Today Sleep' : 'ယနေ့အိပ်ချိန်'}</th>
        </tr>${rows}
      </table>`;
    }
  }

  const routBox = document.getElementById('smartRoutineBox');
  if (routBox && child) {
    const logs = child.dailyLogs || [];
    const feedLogs = logs.filter(l => l.type.includes('နို့')).slice(0, 14);
    let avgGapHrs = 3.0;
    if (feedLogs.length >= 2) {
      let totalDiff = 0, cnt = 0;
      for (let i = 0; i < feedLogs.length - 1; i++) {
        const t1 = new Date(feedLogs[i].time.replace(' ', 'T')).getTime();
        const t2 = new Date(feedLogs[i+1].time.replace(' ', 'T')).getTime();
        const diffH = (t1 - t2) / 3600000;
        if (diffH > 0.5 && diffH < 8) { totalDiff += diffH; cnt++; }
      }
      if (cnt > 0) avgGapHrs = +(totalDiff / cnt).toFixed(1);
    }
    const ageM = getAgeInMonths(child.dob);
    const wakeWin = ageM < 3 ? '1 – 1.5 hrs' : (ageM < 6 ? '1.5 – 2.5 hrs' : (ageM < 12 ? '2.5 – 3.5 hrs' : '4 – 5 hrs'));
    routBox.innerHTML = isEn
      ? `<strong>⏰ Suggested Schedule for ${child.name}:</strong> Feed every <strong>~${avgGapHrs} hrs</strong> based on recent logs. Recommended awake window between naps: <strong>${wakeWin}</strong>.`
      : `<strong>⏰ ${child.name} အတွက် အကြံပြု အချိန်ဇယား:</strong> လွန်ခဲ့သော ရက်များ၏ မှတ်တမ်းအရ ပျမ်းမျှ <strong>${avgGapHrs} နာရီခြား</strong> တစ်ကြိမ် နို့တိုက်သင့်ပြီး၊ တစ်ရေးအိပ်ချိန် တစ်ခုနှင့်တစ်ခုကြား နိုးနေချိန် (Awake Window) <strong>${wakeWin}</strong> ခန့် ထားသင့်ပါသည်။`;
  }
}

// ===== v11.0: Hand-Me-Down & Baby Gear Inventory =====
function addGearInventory() {
  const name = document.getElementById('gearName')?.value.trim();
  const loc = document.getElementById('gearLoc')?.value.trim();
  if (!name) { alert('ပစ္စည်းအမည် ဖြည့်ပါ။'); return; }
  store.gearInventory = store.gearInventory || [];
  store.gearInventory.unshift({ id: 'grinv_' + Date.now(), name, loc: loc || '-' });
  saveStore();
  document.getElementById('gearName').value = '';
  document.getElementById('gearLoc').value = '';
  renderGearInventory();
  showToast('📦 အသုံးအဆောင် စာရင်းသိမ်းပြီးပါပြီ');
}

function deleteGearInventory(id) {
  store.gearInventory = (store.gearInventory || []).filter(g => g.id !== id);
  saveStore();
  renderGearInventory();
}

function renderGearInventory() {
  const box = document.getElementById('gearInventoryList');
  if (!box) return;
  const list = store.gearInventory || [];
  box.innerHTML = list.length === 0 ? '' : list.map(g => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.85rem;">📦 ${g.name}</div>
        <div style="font-size:0.76rem; color:var(--muted);">📍 သိမ်းဆည်းနေရာ: ${g.loc}</div>
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteGearInventory('${g.id}')">ဖျက်</button>
    </div>
  `).join('');
}

// ===== v11.0: 6-24M Baby Food Recipes & Bedtime Stories Library =====
let activeLibraryTab = 'recipes';
const BABY_RECIPES_DATA = [
  { age: '6–8 လ (6–8M)', title: 'ရွှေဖရုံသီးနှင့် ဆန်ပြုတ်ပျော့ (Pumpkin Rice Puree)', desc: 'ဆန်နို့ဆီဗူး ၁/၄ ခွက်ကို ရေဖြင့် နူးအိအောင်ပြုတ်ပြီး ပြုတ်ပြီးသား ရွှေဖရုံသီး ၂ တုံးနှင့် ရောကြိတ်ကျွေးပါ။ ဆား/သကြား မထည့်ရ။' },
  { age: '8–10 လ (8–10M)', title: 'ကြက်ဥအနှစ်နှင့် အာလူးထောင်း (Egg Yolk & Potato Mash)', desc: 'ကျက်အောင်ပြုတ်ထားသော ကြက်ဥအနှစ် တစ်ဝက်နှင့် ပြုတ်ပြီးသား အာလူးကို မိခင်နို့ (သို့) ရေနွေးအနည်းငယ်ဖြင့် ချေကျွေးပါ။' },
  { age: '10–12 လ (10–12M)', title: 'ငါးအသားလွှာနှင့် ဟင်းနုနွယ် ထမင်းပျော့ (Fish & Spinach Soft Rice)', desc: 'အရိုးစင်အောင်နွှင်ထားသော ငါးပြုတ်၊ ဟင်းနုနွယ်ရွက်နုပ်နုပ်စင်းနှင့် ထမင်းပျော့ကို သံလွင်ဆီ ၂ စက်ခန့်ထည့်၍ ကျွေးပါ။' },
  { age: '12–24 လ (12–24M)', title: 'ကြက်သားနှင့် မုန်လာဥနီ ခေါက်ဆွဲပြုတ် (Chicken Carrot Noodle Soup)', desc: 'ကြက်သားနုပ်နုပ်စင်း၊ မုန်လာဥနီအတုံးသေးလေးများနှင့် ဂျုံခေါက်ဆွဲပျော့ပျော့ကို အချိုမှုန့်မပါဘဲ ပြုတ်ကျွေးပါ။' }
];
const BEDTIME_STORIES_DATA = [
  { title: '🐰 လမင်းကြီးဆီ သွားလည်တဲ့ ယုန်ဖြူလေး', body: 'ညရောက်တော့ ကောင်းကင်ပေါ်က လမင်းကြီးက ငွေရောင်အလင်းလေးတွေ ဖြာချပေးတယ်။ ယုန်ဖြူလေးဟာ ကြယ်ပွင့်လေးတွေကို ရေတွက်ရင်း အိပ်ရာထဲမှာ နွေးနွေးထွေးထွေး အိပ်မောကျသွားပါတော့တယ်။' },
  { title: '🐻 ပျားရည်အိုးလေး ရှာတွေ့တဲ့ ဝက်ဝံညိုလေး', body: 'တောအုပ်လေးထဲမှာ ဝက်ဝံညိုလေးဟာ မေမေဝက်ဝံကြီးနဲ့အတူ လမ်းလျှောက်ရင်း ပန်းပွင့်လေးတွေကို နှုတ်ဆက်တယ်။ နေဝင်သွားတဲ့အခါ မေမေ့ရင်ခွင်ထဲမှာ အေးချမ်းစွာ အိပ်စက်သွားပါတယ်။' },
  { title: '🐬 ပင်လယ်ပြာထဲက လင်းပိုင်လေး', body: 'လှိုင်းလုံးလေးတွေ တငြိမ့်ငြိမ့် လှုပ်ခတ်နေတဲ့ ပင်လယ်ပြာကြီးထဲမှာ လင်းပိုင်လေးဟာ ရေသူမလေးရဲ့ သီချင်းသံကို နားထောင်ရင်း မျက်လုံးလေးမှိတ်ပြီး အိပ်ပျော်သွားပါတော့တယ်။' }
];

function switchLibraryTab(tab) {
  activeLibraryTab = tab;
  const rBtn = document.getElementById('btnShowRecipes');
  const sBtn = document.getElementById('btnShowStories');
  if (rBtn && sBtn) {
    rBtn.style.background = tab === 'recipes' ? 'var(--primary)' : 'var(--bg)';
    rBtn.style.color = tab === 'recipes' ? 'white' : 'var(--text)';
    sBtn.style.background = tab === 'stories' ? 'var(--primary)' : 'var(--bg)';
    sBtn.style.color = tab === 'stories' ? 'white' : 'var(--text)';
  }
  renderRecipeStoryLibrary();
}

function renderRecipeStoryLibrary() {
  const box = document.getElementById('recipeStoryContainer');
  if (!box) return;
  if (activeLibraryTab === 'recipes') {
    box.innerHTML = BABY_RECIPES_DATA.map(r => `
      <div class="guide-card" style="margin-bottom:7px;">
        <div style="font-weight:700; color:var(--primary);">${r.age} · ${r.title}</div>
        <div style="margin-top:3px;">${r.desc}</div>
      </div>
    `).join('');
  } else {
    box.innerHTML = BEDTIME_STORIES_DATA.map(s => `
      <div class="guide-card" style="margin-bottom:7px;">
        <div style="font-weight:700; color:var(--secondary);">${s.title}</div>
        <div style="margin-top:3px; line-height:1.55;">${s.body}</div>
      </div>
    `).join('');
  }
}

// ===== v11.0: Weight-Based Paracetamol Safe Dose Calculator =====
function calculateSafeMedDose() {
  const wInput = document.getElementById('doseWeightKg');
  const child = getActiveChild();
  if (wInput && !wInput.value && child && child.growthLogs && child.growthLogs.length > 0) {
    const lastW = child.growthLogs.slice().reverse().find(g => g.weight != null);
    if (lastW) wInput.value = lastW.weight;
  }
  const box = document.getElementById('safeDoseResultBox');
  if (!box) return;
  const ageM = child ? getAgeInMonths(child.dob) : 6;
  if (child && ageM < 3) {
    box.innerHTML = '<div class="alert-red">🚨 <strong>အသက် ၃ လအောက် အရေးကြီးသတိပေးချက်:</strong> အသက် ၃ လအောက် ကလေးငယ်များကို ဆရာဝန်ညွှန်ကြားချက်မပါဘဲ အဖျားကျဆေး လုံးဝမတိုက်ရပါ။ ကိုယ်ပူပါက ဆေးရုံ/ဆရာဝန် ချက်ချင်းပြပါ။</div>';
    return;
  }
  const kg = parseFloat(wInput?.value) || 0;
  if (kg <= 0) {
    box.innerHTML = 'ကိုယ်အလေးချိန် (3 kg – 45 kg) ထည့်သွင်းပါက စံနှုန်း Paracetamol ဆေးပမာဏနှင့် ၂၄ နာရီ အများဆုံးတိုက်ခွင့်ကို တွက်ချက်ပေးပါမည်။';
    return;
  }
  if (kg < 3 || kg > 45) {
    box.innerHTML = '<div class="alert-red">⚠️ ကိုယ်အလေးချိန် တန်ဖိုး မှားယွင်းနေနိုင်ပါသည် (3 kg မှ 45 kg အတွင်းသာ ထည့်သွင်းပါ)။</div>';
    return;
  }
  const strength = parseFloat(document.getElementById('doseMedType')?.value) || 120;
  const minMg = +(kg * 10).toFixed(0);
  const maxMg = +(kg * 15).toFixed(0);
  const max24hMg = +(kg * 60).toFixed(0);
  const unitVol = strength === 100 ? 1 : 5;
  const minMl = +((minMg / strength) * unitVol).toFixed(1);
  const maxMl = +((maxMg / strength) * unitVol).toFixed(1);
  const max24hMl = +((max24hMg / strength) * unitVol).toFixed(1);
  box.innerHTML = `💊 <strong>တစ်ကြိမ်တိုက်ရန် စံနှုန်းပမာဏ (${kg} kg အတွက်):</strong> <strong>${minMl} ml မှ ${maxMl} ml</strong> (${minMg}–${maxMg} mg)<br>⏳ <strong>အကြိမ်ရေ:</strong> ၄ မှ ၆ နာရီခြား တစ်ကြိမ် (၂၄ နာရီအတွင်း အများဆုံး ၄ ကြိမ် / စုစုပေါင်း <strong>${max24hMl} ml [${max24hMg} mg]</strong> ထက် မကျော်ရပါ)။<br><em style="color:var(--danger);">⚠️ ဆေးမတိုက်မီ ဆရာဝန်နှင့် အမြဲတိုင်ပင်အတည်ပြုပါ။</em>`;
}
function changeCalendarMonth(delta) {
  calendarCursorDate = new Date(calendarCursorDate.getFullYear(), calendarCursorDate.getMonth() + delta, 1);
  renderMonthlyCalendar();
}

function selectCalendarDay(dateStr) {
  selectedCalendarDayStr = dateStr;
  renderMonthlyCalendar();
}

function renderMonthlyCalendar() {
  const grid = document.getElementById('monthlyCalendarGrid');
  const label = document.getElementById('calendarMonthLabel');
  const detailBox = document.getElementById('calendarDayDetailBox');
  const child = getActiveChild();
  if (!grid || !child) return;

  const year = calendarCursorDate.getFullYear();
  const month = calendarCursorDate.getMonth();
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (label) label.textContent = `${monthNamesEn[month]} ${year}`;

  const firstDayWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getLocalDateStr();

  const dayFlags = {};
  const addFlag = (dStr, key) => {
    if (!dStr) return;
    const pureDate = dStr.slice(0, 10);
    dayFlags[pureDate] = dayFlags[pureDate] || { daily: 0, health: 0, vg: 0 };
    dayFlags[pureDate][key]++;
  };
  (child.dailyLogs || []).forEach(d => addFlag(d.time, 'daily'));
  (child.healthLogs || []).forEach(h => addFlag(h.time, 'health'));
  (child.doctorVisits || []).forEach(v => addFlag(v.date, 'health'));
  Object.values(child.vaccinesDone || {}).forEach(vd => addFlag(vd, 'vg'));
  (child.growthLogs || []).forEach(g => addFlag(g.date, 'vg'));

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let html = '<div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:3px; text-align:center; font-size:0.72rem;">';
  weekdays.forEach(w => { html += `<div style="font-weight:700; color:var(--muted); padding:3px 0;">${w}</div>`; });
  for (let empty = 0; empty < firstDayWeekday; empty++) html += '<div></div>';
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const fl = dayFlags[dateStr] || { daily: 0, health: 0, vg: 0 };
    const isSel = dateStr === selectedCalendarDayStr;
    const isToday = dateStr === todayStr;
    const bg = isSel ? 'var(--primary)' : (isToday ? 'var(--primary-light)' : 'var(--bg)');
    const fg = isSel ? 'white' : 'var(--text)';
    const dots = [
      fl.daily ? '<span style="color:#0284c7;">●</span>' : '',
      fl.health ? '<span style="color:#ef4444;">●</span>' : '',
      fl.vg ? '<span style="color:#10b981;">●</span>' : ''
    ].join('');
    html += `<button type="button" onclick="selectCalendarDay('${dateStr}')" style="background:${bg}; color:${fg}; border:1px solid ${isToday ? 'var(--primary)' : 'var(--border)'}; border-radius:8px; padding:4px 2px; cursor:pointer; display:flex; flex-direction:column; align-items:center; min-height:38px;">
      <span style="font-weight:700; font-size:0.76rem;">${day}</span>
      <span style="font-size:0.55rem; line-height:1;">${dots || '&nbsp;'}</span>
    </button>`;
  }
  html += '</div>';
  grid.innerHTML = html;

  if (detailBox && selectedCalendarDayStr) {
    const dLogs = (child.dailyLogs || []).filter(d => d.time.startsWith(selectedCalendarDayStr));
    const hLogs = (child.healthLogs || []).filter(h => h.time.startsWith(selectedCalendarDayStr));
    const gLogs = (child.growthLogs || []).filter(g => g.date === selectedCalendarDayStr);
    const totalItems = dLogs.length + hLogs.length + gLogs.length;
    if (totalItems === 0) {
      detailBox.innerHTML = `<div style="font-size:0.78rem; color:var(--muted); background:var(--bg); padding:7px 10px; border-radius:8px;">📅 <strong>${selectedCalendarDayStr}</strong> — မှတ်တမ်းမရှိသေးပါ</div>`;
    } else {
      const items = [
        ...dLogs.map(d => `• ${d.time.slice(11,16)} ${d.type} ${d.detail ? '(' + d.detail + ')' : ''}`),
        ...hLogs.map(h => `• 🩺 ${h.time.slice(11,16)} ကိုယ်အပူချိန် ${h.displayTemp || h.temp || ''} ${h.med ? '/ ' + h.med : ''}`),
        ...gLogs.map(g => `• 📈 ကြီးထွားမှု: ${g.weight ? g.weight + 'kg ' : ''}${g.height ? g.height + 'cm' : ''}`)
      ];
      detailBox.innerHTML = `<div class="alert-green" style="font-size:0.78rem;"><strong>📅 ${selectedCalendarDayStr} (${totalItems} ခု):</strong><br>${items.join('<br>')}</div>`;
    }
  }
}

// ===== v14.0: Native Feed & Medicine Alarm Scheduler =====
function scheduleCustomFeedMedAlarm() {
  const titleInput = document.getElementById('customAlarmTitle');
  const mins = parseInt(document.getElementById('customAlarmMinutes')?.value || '180', 10);
  const isRepeating = !!document.getElementById('alarmRepeatCheck')?.checked;
  const child = getActiveChild();
  const titleText = titleInput?.value.trim() || `${child ? child.name : 'ရင်သွေး'} - နို့တိုက်/ဆေးတိုက်ချိန်`;
  const triggerAt = new Date(Date.now() + mins * 60000);
  const alarmId = Math.floor(2000 + (Date.now() % 7000));

  scheduleRepeatingNativeReminder(alarmId, `⏰ ${titleText}`, `သတ်မှတ်ထားသော အချိန် (${mins} မိနစ်) ပြည့်ပါပြီ။`, triggerAt, mins, isRepeating);

  store.customAlarms = store.customAlarms || [];
  store.customAlarms.unshift({
    id: 'alm_' + Date.now(),
    notifId: alarmId,
    title: titleText,
    triggerAtIso: triggerAt.toISOString(),
    mins,
    repeating: isRepeating,
    doneCount: 0
  });
  saveStore();
  if (titleInput) titleInput.value = '';
  renderScheduledAlarms();
  showToast(`🔔 ${triggerAt.toTimeString().slice(0,5)} တွင် ${isRepeating ? 'Repeating ' : ''}သတိပေးရန် ချိန်ထားပြီးပါပြီ`);
}

function markAlarmDone(id) {
  const alm = (store.customAlarms || []).find(a => a.id === id);
  if (!alm) return;
  alm.doneCount = (alm.doneCount || 0) + 1;
  const child = getActiveChild();
  if (child) {
    child.dailyLogs = child.dailyLogs || [];
    child.dailyLogs.unshift({
      id: 'd_' + Date.now(),
      type: alm.title.includes('ဆေး') ? 'ဆေးတိုက်ပြီး' : 'မိခင်နို့တိုက်',
      time: getNowDateTimeStr(),
      detail: `✅ Alarm Done: ${alm.title}`
    });
  }
  if (alm.repeating) {
    const nextAt = new Date(Date.now() + alm.mins * 60000);
    alm.triggerAtIso = nextAt.toISOString();
    scheduleRepeatingNativeReminder(alm.notifId, `⏰ ${alm.title}`, `နောက်တစ်ကြိမ် (${alm.mins} မိနစ်) ပြည့်ပါပြီ။`, nextAt, alm.mins, true);
    showToast(`✅ တိုက်ပြီးမှတ်သားပြီး! နောက်တစ်ကြိမ် ${nextAt.toTimeString().slice(0,5)} သို့ ရွှေ့ထားပါသည်`);
  } else {
    store.customAlarms = store.customAlarms.filter(a => a.id !== id);
    showToast('✅ တိုက်ပြီးမှတ်တမ်း သွင်းပြီးပါပြီ');
  }
  saveStore();
  renderScheduledAlarms();
  if (child) renderDailyLogs();
}

function snoozeScheduledAlarm(id, snoozeMins = 10) {
  const alm = (store.customAlarms || []).find(a => a.id === id);
  if (!alm) return;
  const snoozeAt = new Date(Date.now() + snoozeMins * 60000);
  alm.triggerAtIso = snoozeAt.toISOString();
  scheduleRepeatingNativeReminder(alm.notifId, `⏰ [Snooze] ${alm.title}`, `${snoozeMins} မိနစ် Snooze ပြည့်ပါပြီ။`, snoozeAt, alm.mins, alm.repeating);
  saveStore();
  renderScheduledAlarms();
  showToast(`💤 ${snoozeMins} မိနစ် Snooze လုပ်ထားပါသည် (${snoozeAt.toTimeString().slice(0,5)})`);
}

function deleteScheduledAlarm(id) {
  store.customAlarms = (store.customAlarms || []).filter(a => a.id !== id);
  saveStore();
  renderScheduledAlarms();
}

function renderScheduledAlarms() {
  const box = document.getElementById('scheduledAlarmsList');
  if (!box) return;
  const now = Date.now();
  const list = (store.customAlarms || []).filter(a => a.repeating || new Date(a.triggerAtIso).getTime() > now - 7200000);
  box.innerHTML = list.length === 0 ? '' : list.map(a => {
    const dt = new Date(a.triggerAtIso);
    const isDue = dt.getTime() <= now;
    return `<div class="list-item" style="flex-direction:column; align-items:stretch; gap:6px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.84rem;">${isDue ? '🔔' : '⏰'} ${a.title} ${a.repeating ? '<span class="badge badge-info">🔁 Repeat</span>' : ''}</div>
          <div style="font-size:0.74rem; color:var(--muted);">သတိပေးချိန်: <strong>${dt.toTimeString().slice(0, 5)}</strong> (${a.mins} မိနစ်ခြား)${a.doneCount ? ` | တိုက်ပြီး: ${a.doneCount} ကြိမ်` : ''}</div>
        </div>
        <button type="button" class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteScheduledAlarm('${a.id}')">ဖျက်</button>
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" class="btn-sm" style="flex:1; background:var(--success); color:white; font-weight:700;" onclick="markAlarmDone('${a.id}')">✅ တိုက်ပြီး (Done)</button>
        <button type="button" class="btn-sm btn-outline" style="flex:1;" onclick="snoozeScheduledAlarm('${a.id}', 10)">💤 10m Snooze</button>
      </div>
    </div>`;
  }).join('');
}

// ===== v14.0: Full Pregnancy Care Suite =====
const BABY_SIZE_BY_WEEK = [
  { maxW: 6, icon: '🌱', mm: 'နှမ်းစေ့ / ပဲစေ့အရွယ် (Poppy / Sweet Pea)', en: 'Sweet Pea size' },
  { maxW: 9, icon: '🍇', mm: 'စပျစ်သီးလုံး အရွယ် (Grape)', en: 'Grape size' },
  { maxW: 12, icon: '🍋', mm: 'သံပရာသီး အရွယ် (Lime)', en: 'Lime size' },
  { maxW: 16, icon: '🥑', mm: 'ထောပတ်သီး အရွယ် (Avocado)', en: 'Avocado size' },
  { maxW: 20, icon: '🍌', mm: 'ငှက်ပျောသီး အရွယ် (Banana)', en: 'Banana size' },
  { maxW: 24, icon: '🌽', mm: 'ပြောင်းဖူးတစ်ဖူး အရွယ် (Ear of Corn)', en: 'Ear of Corn size' },
  { maxW: 28, icon: '🍆', mm: 'ခရမ်းသီးကြီး အရွယ် (Eggplant)', en: 'Eggplant size' },
  { maxW: 32, icon: '🥥', mm: 'အုန်းသီးတစ်လုံး အရွယ် (Coconut)', en: 'Coconut size' },
  { maxW: 36, icon: '🍍', mm: 'နာနတ်သီး အရွယ် (Pineapple)', en: 'Pineapple size' },
  { maxW: 42, icon: '🍉', mm: 'ဖရဲသီးကြီး အရွယ် (Watermelon)', en: 'Watermelon size' }
];

const HOSPITAL_BAG_ITEMS = [
  { id: 'hb_1', text: '📄 ဗိုက်အပ်စာအုပ်၊ Ultrasound မှတ်တမ်း၊ သွေးစစ်ချက်နှင့် မှတ်ပုံတင်', textEn: '📄 Prenatal record book, ultrasound reports, lab results & ID' },
  { id: 'hb_2', text: '👶 မွေးကင်းစ ကလေးအင်္ကျီ၊ ဦးထုပ်၊ လက်အိတ်၊ ခြေအိတ် (၃–၄ စုံ)', textEn: '👶 Newborn outfits, hats, mittens & socks (3–4 sets)' },
  { id: 'hb_3', text: '🧷 Newborn Diaper (သေးသေး) ၁ ထုပ် နှင့် ရေစိုတစ်ရှူး (Wet Wipes)', textEn: '🧷 Pack of Newborn diapers & gentle baby wipes' },
  { id: 'hb_4', text: '🧣 ကလေးပတ်စောင် (Swaddle) နှင့် နူးညံ့သော မျက်နှာသုတ်ပဝါ', textEn: '🧣 Soft swaddle blankets & baby washcloths' },
  { id: 'hb_5', text: '👚 မိခင်ဝတ်ရန် ရှေ့ကြယ်သီးပါ နို့တိုက်အင်္ကျီ နှင့် ထဘီ/ဘောင်းဘီ', textEn: '👚 Front-opening nursing gowns/shirts for mom' },
  { id: 'hb_6', text: '🩹 မီးဖွားပြီးသုံး လစဉ်သုံးပစ္စည်း (Maternity Pads) နှင့် တစ်ကိုယ်ရေသုံးပစ္စည်း', textEn: '🩹 Heavy-duty maternity pads & personal toiletries' },
  { id: 'hb_7', text: '🔌 ဖုန်းအားသွင်းကြိုး၊ Power Bank နှင့် အရေးပေါ် အသုံးစရိတ်', textEn: '🔌 Phone charger, power bank & emergency cash' }
];

function ensurePregnancyStore() {
  store.pregnancy = store.pregnancy || {
    lmpDate: '',
    eddDate: '',
    kicks: 0,
    kickStartIso: null,
    contractions: [],
    vaccines: { tt1: false, tt2: false },
    ancLogs: [],
    hospitalBag: {}
  };
  store.pregnancy.vaccines = store.pregnancy.vaccines || { tt1: false, tt2: false };
  store.pregnancy.ancLogs = store.pregnancy.ancLogs || [];
  store.pregnancy.hospitalBag = store.pregnancy.hospitalBag || {};
  store.pregnancy.contractions = store.pregnancy.contractions || [];
}

function savePregnancyDates(changedField) {
  ensurePregnancyStore();
  const lmpEl = document.getElementById('pregLmpDate');
  const eddEl = document.getElementById('pregEddDate');
  if (changedField === 'lmp' && lmpEl?.value) {
    store.pregnancy.lmpDate = lmpEl.value;
    const d = new Date(lmpEl.value + 'T00:00:00');
    d.setDate(d.getDate() + 280);
    const eddStr = d.toISOString().slice(0, 10);
    store.pregnancy.eddDate = eddStr;
    if (eddEl) eddEl.value = eddStr;
  } else if (changedField === 'edd' && eddEl?.value) {
    store.pregnancy.eddDate = eddEl.value;
    const d = new Date(eddEl.value + 'T00:00:00');
    d.setDate(d.getDate() - 280);
    const lmpStr = d.toISOString().slice(0, 10);
    store.pregnancy.lmpDate = lmpStr;
    if (lmpEl) lmpEl.value = lmpStr;
  }
  saveStore();
  refreshTargetedSuite();
  showToast('🤰 ကိုယ်ဝန်ဆောင် ရက်စွဲ တွက်ချက်ပြီးပါပြီ');
}

function convertPregnancyToBornBaby() {
  ensurePregnancyStore();
  const name = prompt('မွေးဖွားလာသော ရင်သွေးလေး၏ အမည်ကို ရိုက်ထည့်ပါ-', 'ရင်သွေးလေး');
  if (!name) return;
  const gender = confirm('သားလေး ဖြစ်ပါသလား? (OK = သားလေး / Cancel = သမီးလေး)') ? 'boy' : 'girl';
  const today = getLocalDateStr();
  const newChild = createDefaultChild(name.trim(), gender, today, '', 'O', 'မရှိပါ');
  store.children.push(newChild);
  store.activeChildId = newChild.id;
  saveStore();
  renderAll();
  const dailyNav = document.querySelector('.nav-item');
  if (dailyNav) switchTab('daily', dailyNav);
  showToast(`🎉 ${name.trim()} အတွက် Baby Profile အသစ် ဖန်တီးပြီးပါပြီ!`);
}

let contractionStartMs = null;
let contractionIntervalHandle = null;

function recordBabyKick() {
  ensurePregnancyStore();
  if (!store.pregnancy.kickStartIso || store.pregnancy.kicks === 0) store.pregnancy.kickStartIso = new Date().toISOString();
  store.pregnancy.kicks += 1;
  saveStore();
  refreshTargetedSuite();
  if (store.pregnancy.kicks === 10) showToast('🎉 ကလေးကန်ချက် ၁၀ ကြိမ် ပြည့်ပါပြီ! သန္ဓေသား ကျန်းမာပါသည်');
}

function resetBabyKicks() {
  ensurePregnancyStore();
  store.pregnancy.kicks = 0;
  store.pregnancy.kickStartIso = null;
  saveStore();
  refreshTargetedSuite();
}

function toggleContractionTimer() {
  const btn = document.getElementById('contractionToggleBtn');
  if (!contractionStartMs) {
    contractionStartMs = Date.now();
    if (btn) { btn.textContent = '⏹ ဗိုက်နာရပ်တန့် (Save)'; btn.style.background = '#0f172a'; }
    contractionIntervalHandle = setInterval(() => {
      const sec = Math.floor((Date.now() - contractionStartMs) / 1000);
      const disp = document.getElementById('contractionTimerDisplay');
      if (disp) disp.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }, 500);
  } else {
    clearInterval(contractionIntervalHandle);
    const durSec = Math.max(1, Math.floor((Date.now() - contractionStartMs) / 1000));
    const startIso = new Date(contractionStartMs).toISOString();
    contractionStartMs = null;
    if (btn) { btn.textContent = '▶ ဗိုက်နာစတင်'; btn.style.background = 'var(--danger)'; }
    const disp = document.getElementById('contractionTimerDisplay');
    if (disp) disp.textContent = '00:00';
    ensurePregnancyStore();
    store.pregnancy.contractions.unshift({ id: 'ctr_' + Date.now(), startIso, durSec });
    store.pregnancy.contractions = store.pregnancy.contractions.slice(0, 15);
    saveStore();
    refreshTargetedSuite();
    showToast(`⏱️ ဗိုက်နာကြာချိန် ${durSec} စက္ကန့် မှတ်သားပြီးပါပြီ`);
  }
}

function togglePrenatalVaccine(key) {
  ensurePregnancyStore();
  const el = document.getElementById(key === 'tt1' ? 'pregTT1' : 'pregTT2');
  store.pregnancy.vaccines[key] = !!el?.checked;
  saveStore();
  showToast('💉 မေးခိုင်ကာကွယ်ဆေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function addPrenatalLog() {
  ensurePregnancyStore();
  const date = document.getElementById('ancDate')?.value || getLocalDateStr();
  const weight = document.getElementById('ancWeight')?.value.trim();
  const bp = document.getElementById('ancBp')?.value.trim();
  const note = document.getElementById('ancNote')?.value.trim();
  if (!weight && !bp && !note) { alert('ကိုယ်အလေးချိန်၊ သွေးပေါင်ချိန် သို့မဟုတ် မှတ်ချက် တစ်ခုခု ဖြည့်ပါ။'); return; }
  store.pregnancy.ancLogs.unshift({ id: 'anc_' + Date.now(), date, weight, bp, note });
  saveStore();
  if (document.getElementById('ancWeight')) document.getElementById('ancWeight').value = '';
  if (document.getElementById('ancBp')) document.getElementById('ancBp').value = '';
  if (document.getElementById('ancNote')) document.getElementById('ancNote').value = '';
  refreshTargetedSuite();
  showToast('🩺 ဗိုက်အပ်မှတ်တမ်း သိမ်းပြီးပါပြီ');
}

function deletePrenatalLog(id) {
  ensurePregnancyStore();
  store.pregnancy.ancLogs = store.pregnancy.ancLogs.filter(a => a.id !== id);
  saveStore();
  refreshTargetedSuite();
}

function toggleHospitalBagItem(id) {
  ensurePregnancyStore();
  store.pregnancy.hospitalBag[id] = !store.pregnancy.hospitalBag[id];
  saveStore();
  refreshTargetedSuite();
}

function renderPregnancySuite() {
  ensurePregnancyStore();
  const preg = store.pregnancy;
  const isEn = store.settings?.lang === 'en';

  const lmpEl = document.getElementById('pregLmpDate');
  const eddEl = document.getElementById('pregEddDate');
  const ancDateEl = document.getElementById('ancDate');
  if (lmpEl && preg.lmpDate) lmpEl.value = preg.lmpDate;
  if (eddEl && preg.eddDate) eddEl.value = preg.eddDate;
  if (ancDateEl && !ancDateEl.value) ancDateEl.value = getLocalDateStr();

  const hero = document.getElementById('pregnancyStatusHero');
  if (hero) {
    if (!preg.lmpDate && !preg.eddDate) {
      hero.innerHTML = isEn
        ? 'Enter your <strong>Last Menstrual Period (LMP)</strong> or <strong>Estimated Due Date (EDD)</strong> above to track your pregnancy week and baby size.'
        : 'အထက်ပါ အကွက်တွင် <strong>နောက်ဆုံးရာသီလာသည့်ရက် (LMP)</strong> သို့မဟုတ် <strong>ခန့်မှန်းမီးဖွားရက် (EDD)</strong> ကို ထည့်သွင်းပါက ကိုယ်ဝန်ရက်သတ္တပတ်နှင့် သန္ဓေသားအရွယ်အစားကို တွက်ချက်ပြသပေးပါမည်။';
    } else {
      const lmpMs = new Date(preg.lmpDate + 'T00:00:00').getTime();
      const eddMs = new Date(preg.eddDate + 'T00:00:00').getTime();
      const nowMs = Date.now();
      const totalDays = Math.max(0, Math.floor((nowMs - lmpMs) / 86400000));
      const weeks = Math.floor(totalDays / 7);
      const remDays = totalDays % 7;
      const daysLeft = Math.max(0, Math.ceil((eddMs - nowMs) / 86400000));
      const trimester = weeks < 14 ? (isEn ? '1st Trimester' : 'ပထမ ၃ လပတ်') : (weeks < 28 ? (isEn ? '2nd Trimester' : 'ဒုတိယ ၃ လပတ်') : (isEn ? '3rd Trimester' : 'တတိယ ၃ လပတ်'));
      const fruit = BABY_SIZE_BY_WEEK.find(f => weeks <= f.maxW) || BABY_SIZE_BY_WEEK[BABY_SIZE_BY_WEEK.length - 1];
      hero.innerHTML = isEn
        ? `<div style="font-size:0.9rem;"><strong>Week ${weeks} + ${remDays} Days</strong> (${trimester}) · <strong>${daysLeft} days</strong> until Due Date</div>
           <div style="margin-top:4px;">${fruit.icon} Baby is about the size of a <strong>${fruit.en}</strong>!</div>`
        : `<div style="font-size:0.9rem;"><strong>ကိုယ်ဝန် ${weeks} ပတ် နှင့် ${remDays} ရက်</strong> (${trimester}) · မီးဖွားရန် <strong>${daysLeft} ရက်</strong> ခန့်လိုပါသည်</div>
           <div style="margin-top:4px;">${fruit.icon} သန္ဓေသားအရွယ်အစား: <strong>${fruit.mm}</strong> ခန့် ရှိနေပါပြီ။</div>`;
    }
  }

  const kDisp = document.getElementById('kickCountDisplay');
  const kWin = document.getElementById('kickWindowText');
  if (kDisp) kDisp.textContent = `${preg.kicks || 0} ${isEn ? 'kicks' : 'ကြိမ်'}`;
  if (kWin) {
    kWin.textContent = (preg.kickStartIso && preg.kicks > 0)
      ? `${isEn ? 'Started' : 'စတင်ချိန်'} ${new Date(preg.kickStartIso).toTimeString().slice(0, 5)} (${preg.kicks}/10)`
      : (isEn ? 'Count 10 kicks within 2 hrs' : '၂ နာရီအတွင်း ၁၀ ကြိမ်ပြည့်ရန် မှတ်ပါ');
  }
  const cList = document.getElementById('contractionHistoryList');
  if (cList) {
    const arr = preg.contractions || [];
    cList.innerHTML = arr.slice(0, 6).map((c, idx) => {
      const gapText = (idx + 1 < arr.length) ? ` · ${Math.round((new Date(c.startIso) - new Date(arr[idx + 1].startIso)) / 60000)} ${isEn ? 'min apart' : 'မိနစ်ခြား'}` : '';
      return `<div class="list-item" style="padding:5px 0;"><span>⏱️ <strong>${new Date(c.startIso).toTimeString().slice(0, 5)}</strong> — ${isEn ? 'Duration' : 'ကြာချိန်'} <strong>${c.durSec}s</strong>${gapText}</span></div>`;
    }).join('');
  }

  const tt1El = document.getElementById('pregTT1');
  const tt2El = document.getElementById('pregTT2');
  if (tt1El) tt1El.checked = !!preg.vaccines.tt1;
  if (tt2El) tt2El.checked = !!preg.vaccines.tt2;

  const ancBox = document.getElementById('prenatalLogsList');
  if (ancBox) {
    ancBox.innerHTML = (preg.ancLogs || []).map(a => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.84rem;">📅 ${a.date} ${a.weight ? '· ⚖️ ' + a.weight + ' kg' : ''} ${a.bp ? '· 🩺 BP ' + a.bp : ''}</div>
          ${a.note ? `<div style="font-size:0.78rem; color:var(--muted);">${a.note}</div>` : ''}
        </div>
        <button type="button" class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deletePrenatalLog('${a.id}')">ဖျက်</button>
      </div>
    `).join('');
  }

  const hbBox = document.getElementById('hospitalBagChecklistBox');
  const hbProg = document.getElementById('hospitalBagProgress');
  if (hbBox) {
    let doneCount = 0;
    hbBox.innerHTML = HOSPITAL_BAG_ITEMS.map(item => {
      const checked = !!preg.hospitalBag[item.id];
      if (checked) doneCount++;
      return `<label style="display:flex; align-items:flex-start; gap:8px; padding:6px 0; border-bottom:1px solid var(--border); font-size:0.82rem; cursor:pointer;">
        <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleHospitalBagItem('${item.id}')" style="margin-top:3px;" />
        <span style="${checked ? 'text-decoration:line-through; color:var(--muted);' : ''}">${isEn ? item.textEn : item.text}</span>
      </label>`;
    }).join('');
    if (hbProg) {
      hbProg.textContent = isEn
        ? `Prepared: ${doneCount} / ${HOSPITAL_BAG_ITEMS.length} items ready`
        : `ပြင်ဆင်ပြီးစီးမှု: ${doneCount} / ${HOSPITAL_BAG_ITEMS.length} မျိုး အဆင်သင့်ဖြစ်ပါပြီ`;
    }
  }
}


// ===== v15.0: Warm Edition — Last-Breast Side Memory, Auto Night Mode, Nursing Lamp, Photo Timeline, Trimester Diet, Print PDF & Care Encyclopedia =====
function updateLastNursingSideBadge() {
  const badge = document.getElementById('lastNursingSideBadge');
  const child = getActiveChild();
  if (!badge || !child) return;
  const isEn = store.settings?.lang === 'en';
  const lastFeed = (child.dailyLogs || []).find(d => d.type === 'မိခင်နို့တိုက်' && d.detail && (d.detail.includes('ဘယ်') || d.detail.includes('ညာ') || d.detail.includes('Left') || d.detail.includes('Right')));
  if (!lastFeed) {
    badge.textContent = isEn ? '🤱 Tip: Start timer to automatically track Left/Right side.' : '🤱 အကြံပြုချက်: ဘယ်/ညာ ရင်သား တိုက်ခဲ့သည့်ဘက်ကို အလိုအလျောက် မှတ်သားပေးပါမည်။';
    return;
  }
  const wasLeft = lastFeed.detail.includes('ဘယ်') || lastFeed.detail.includes('Left');
  const nextSide = wasLeft ? (isEn ? 'Right Side (ညာဘက်)' : 'ညာဘက် (Right)') : (isEn ? 'Left Side (ဘယ်ဘက်)' : 'ဘယ်ဘက် (Left)');
  const prevSide = wasLeft ? (isEn ? 'Left Side' : 'ဘယ်ဘက်') : (isEn ? 'Right Side' : 'ညာဘက်');
  badge.innerHTML = isEn
    ? `🤱 Last fed on <strong>${prevSide}</strong> (${lastFeed.time.slice(11,16)}) → Suggested next: <strong>${nextSide}</strong>`
    : `🤱 နောက်ဆုံးတိုက်ခဲ့သည်မှာ <strong>${prevSide}</strong> (${lastFeed.time.slice(11,16)}) → နောက်တစ်ကြိမ် <strong>${nextSide}</strong> မှ စတိုက်ပါ`;
}

function toggleNursingLamp() {
  const ov = document.getElementById('nursingLampOverlay');
  if (!ov) return;
  const isOpen = ov.style.display === 'flex';
  ov.style.display = isOpen ? 'none' : 'flex';
  ov.style.opacity = '1';
}

function adjustLampBrightness(val) {
  const ov = document.getElementById('nursingLampOverlay');
  if (ov) ov.style.opacity = Math.max(0.25, parseInt(val, 10) / 100);
}

function toggleAutoNightSetting() {
  store.settings = store.settings || {};
  store.settings.autoNightAfter10PM = !!document.getElementById('autoNightModeToggle')?.checked;
  saveStore();
  checkAutoNightMode();
  showToast(store.settings.autoNightAfter10PM ? '🌙 ည ၁၀ နာရီကျော် Auto Dark Mode ဖွင့်ပြီးပါပြီ' : '☀️ Auto Dark Mode ပိတ်လိုက်ပါပြီ');
}

function checkAutoNightMode() {
  const cb = document.getElementById('autoNightModeToggle');
  if (cb) cb.checked = !!store.settings?.autoNightAfter10PM;
  if (store.settings?.autoNightAfter10PM) {
    const hr = new Date().getHours();
    if (hr >= 22 || hr < 6) {
      document.body.classList.add('dark-mode');
    }
  }
}

const TRIMESTER_DIET_DATA = {
  1: {
    eat: '🥬 <strong>စားသင့်သည်များ (၁–၃ လ):</strong> ဖောလစ်အက်ဆစ် (Folic Acid) ကြွယ်ဝသော ဟင်းနုနွယ်၊ ကန်စွန်းရွက်၊ ပဲအမျိုးမျိုး၊ ကြက်ဥ၊ ငှက်ပျောသီးနှင့် ပျို့အန်သက်သာစေရန် ဂျင်းပြုတ်ရည် နွေးနွေး။',
    avoid: '🚫 <strong>ရှောင်ကြဉ်ရန်:</strong> မကျက်တကျက် အသား/ငါး/ကြက်ဥ၊ အရက်/ဘီယာ၊ ကဖင်းဓာတ်များသော ကော်ဖီအပြင်းစား နှင့် သင်္ဘောသီးအစိမ်း/နာနတ်သီး အလွန်အကျွံစားခြင်း။'
  },
  2: {
    eat: '🐟 <strong>စားသင့်သည်များ (၄–၆ လ):</strong> သံဓာတ်နှင့် ကယ်လ်စီယမ် ကြွယ်ဝသော ငါးကြီးဆီ/ငါးသလောက်/ငါးကြင်း၊ နွားနို့၊ တို့ဟူး၊ အစိမ်းရင့်ရောင် ဟင်းသီးဟင်းရွက်နှင့် အခွံမာသီးများ။',
    avoid: '🚫 <strong>ရှောင်ကြဉ်ရန်:</strong> အငန်ဓာတ်လွန်ကဲသော ငါးပိ/ငံပြာရည် အစိမ်းများ (သွေးတိုးကာကွယ်ရန်) နှင့် အချိုမှုန့်/ဆိုးဆေးပါ အသင့်စားမုန့်များ။'
  },
  3: {
    eat: '🥑 <strong>စားသင့်သည်များ (၇–၉ လ):</strong> ဦးနှောက်ဖွံ့ဖြိုးမှုအတွက် Omega-3 ပါသော ငါး၊ ထောပတ်သီး၊ အမျှင်ဓာတ်များသော ဆန်လုံးညို၊ အုတ်ဂျုံနှင့် ရေများများ (တစ်နေ့ ၈–၁၀ ခွက်)။',
    avoid: '🚫 <strong>ရှောင်ကြဉ်ရန်:</strong> ရင်ပူခြင်း သက်သာစေရန် အဆီအအိမ့်များလွန်းသော အစားအစာများနှင့် ညအိပ်ရာဝင်ခါနီး အစာအများကြီး စားခြင်း။'
  }
};

function renderTrimesterDiet(triNum = 1) {
  const box = document.getElementById('trimesterDietContent');
  if (!box) return;
  [1, 2, 3].forEach(n => {
    const b = document.getElementById('btnTri' + n);
    if (b) {
      b.style.background = n === triNum ? 'var(--primary)' : 'var(--bg)';
      b.style.color = n === triNum ? 'white' : 'var(--text)';
    }
  });
  const d = TRIMESTER_DIET_DATA[triNum] || TRIMESTER_DIET_DATA[1];
  box.innerHTML = `<div class="alert-green" style="margin-bottom:6px;">${d.eat}</div><div class="alert-red">${d.avoid}</div>`;
}

const CARE_ENCYCLOPEDIA_DATA = {
  jaundice: {
    cls: 'alert-amber',
    html: '<strong>🟡 မွေးကင်းစ အသားဝါခြင်း (Newborn Jaundice):</strong><br>• မွေးပြီး ၂–၃ ရက်အတွင်း မျက်နှာနှင့် မျက်လုံးဖြူ အနည်းငယ်ဝါတတ်ပါသည်။<br>• <strong>ပြုစုနည်း:</strong> မိခင်နို့ကို ၂ နာရီခြားတစ်ခါ ဝဝတိုက်ပေးပါ (ဆီး/ဝမ်းမှတစ်ဆင့် အဝါဓာတ် ထွက်သွားစေရန်)။<br>• <strong>ဆေးရုံပြရန်:</strong> မွေးပြီး ၂၄ နာရီအတွင်း ချက်ချင်းဝါလျှင် (သို့) ခြေဖဝါး/လက်ဖဝါးအထိ ဝါလာပြီး နို့မစို့တော့လျှင် ချက်ချင်းဆေးရုံပြပါ။'
  },
  cord: {
    cls: 'alert-green',
    html: '<strong>🩹 ချက်ကြိုး ထိန်းသိမ်းစောင့်ရှောက်မှု (Umbilical Cord Care):</strong><br>• ချက်ကြိုးသည် ပုံမှန်အားဖြင့် မွေးပြီး ၇–၁၄ ရက်အတွင်း အလိုအလျောက် ကြွေကျပါသည်။<br>• <strong>ပြုစုနည်း:</strong> အမြဲတမ်း သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ။ ဒိုက်ပါဝတ်လျှင် ချက်တိုင်အောက်ဘက်သို့ ခေါက်ဝတ်ပေးပါ။<br>• <strong>ရှောင်ရန်:</strong> ချက်တိုင်ပေါ်သို့ နနွင်းမှုန့်၊ ဆေးရွက်ကြီး၊ ပရုတ်ဆီ သို့မဟုတ် မည်သည့်အမှုန့်မျှ မသိပ်ပါနှင့်။ အနံ့နံခြင်း/ပြည်ထွက်ခြင်းရှိလျှင် ဆရာဝန်ပြပါ။'
  },
  colic: {
    cls: 'alert-green',
    html: '<strong>😢 လေနာခြင်းနှင့် ညနေပိုင်း ငိုခြင်း (Colic & Soothing):</strong><br>• အသက် ၂ ပတ်မှ ၃ လအတွင်း ညနေပိုင်းတွင် အကြောင်းရင်းမရှိ ငိုတတ်ပါသည်။<br>• <strong>ချော့မြှူနည်း (5 S Method):</strong> (၁) အနှီးနွေးနွေးလေးဖြင့် လုံခြုံစွာထုပ်ပါ (Swaddle)၊ (၂) ဘေးတစောင်းလေး ပွေ့ချီပါ၊ (၃) နားနားတွင် ရှူး...ရှူး ဟု ညင်သာစွာ အသံပြုပါ၊ (၄) ဖြည်းညှင်းစွာ လွှဲပေးပါ၊ (၅) နို့တိုက်ပြီးတိုင်း ကျောလေးပုတ်၍ လေထုတ်ပေးပါ (Burping)။'
  },
  postpartum: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင်စောင့်ရှောက်မှု (Postpartum Care):</strong><br>• <strong>အာဟာရ:</strong> မီးဖွားပြီးစ မိခင်သည် အသား၊ ငါး၊ ကြက်ဥ၊ ဟင်းသီးဟင်းရွက် စုံလင်စွာ စားသုံးရပါမည် (အစားအသောက် အလွန်အကျွံ ရှောင်ခြင်းကြောင့် မိခင်အားနည်းခြင်းနှင့် နို့ထွက်နည်းခြင်း ဖြစ်တတ်ပါသည်)။<br>• <strong>စိတ်ကျန်းမာရေး:</strong> မီးဖွားပြီး ၂ ပတ်ကျော်သည်အထိ အလွန်အမင်း ဝမ်းနည်းငိုကြွေးခြင်း၊ အိပ်မပျော်ခြင်း (Postpartum Depression) ရှိပါက မိသားစုနှင့် ဆရာဝန်ထံ တိုင်ပင်ပါ။'
  },
  danger: {
    cls: 'alert-red',
    html: '<strong>🚨 မွေးကင်းစ ကလေး အရေးပေါ် အန္တရာယ်လက္ခဏာများ (ချက်ချင်း ဆေးရုံသွားပါ):</strong><br>• ကိုယ်အပူချိန် <strong>100.4°F (38°C) အထက်</strong> တက်ခြင်း သို့မဟုတ် ကိုယ်အေးစက်နေခြင်း။<br>• အသက်ရှူမြန်ခြင်း (တစ်မိနစ် အကြိမ် ၆၀ အထက်) သို့မဟုတ် ရင်ဘတ်ချိုင့်ဝင်၍ အသက်ရှူရခက်ခြင်း။<br>• နို့လုံးဝမစို့နိုင်ခြင်း၊ တိုက်သမျှ အန်ထုတ်ခြင်း၊ မှိန်းလွန်းခြင်း သို့မဟုတ် တက်ခြင်း။'
  }
};

function renderCareGuideTopic(key = 'jaundice') {
  const box = document.getElementById('careGuideTopicBox');
  if (!box) return;
  ['jaundice', 'cord', 'colic', 'postpartum', 'danger'].forEach(k => {
    const b = document.getElementById('cgBtn_' + k);
    if (b) {
      b.style.background = k === key ? 'var(--secondary)' : 'var(--bg)';
      b.style.color = k === key ? 'white' : 'var(--text)';
    }
  });
  const item = CARE_ENCYCLOPEDIA_DATA[key] || CARE_ENCYCLOPEDIA_DATA.jaundice;
  box.innerHTML = `<div class="${item.cls}">${item.html}</div>`;
}

function handlePhotoJournalUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const caption = document.getElementById('pjCaption')?.value.trim() || 'အမှတ်တရ ဓာတ်ပုံ';
  const dateStr = document.getElementById('pjDate')?.value || getLocalDateStr();
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxW = 480;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.72);

      store.photoJournal = store.photoJournal || [];
      store.photoJournal.unshift({ id: 'pj_' + Date.now(), caption, date: dateStr, img: dataUrl });
      store.photoJournal = store.photoJournal.slice(0, 24);
      saveStore();
      if (document.getElementById('pjCaption')) document.getElementById('pjCaption').value = '';
      renderPhotoJournal();
  initV16Suite();
      showToast('🖼️ အမှတ်တရ ဓာတ်ပုံ သိမ်းဆည်းပြီးပါပြီ');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  ev.target.value = '';
}

function deletePhotoJournalItem(id) {
  store.photoJournal = (store.photoJournal || []).filter(p => p.id !== id);
  saveStore();
  renderPhotoJournal();
  initV16Suite();
}

function renderPhotoJournal() {
  const box = document.getElementById('photoJournalGallery');
  const dateInput = document.getElementById('pjDate');
  if (dateInput && !dateInput.value) dateInput.value = getLocalDateStr();
  if (!box) return;
  const arr = store.photoJournal || [];
  box.innerHTML = arr.length === 0 ? '' : arr.map(p => `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; overflow:hidden; position:relative;">
      <img src="${p.img}" alt="${p.caption}" style="width:100%; height:130px; object-fit:cover; display:block;" />
      <div style="padding:6px 8px;">
        <div style="font-weight:700; font-size:0.78rem;">${p.caption}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
          <span style="font-size:0.7rem; color:var(--muted);">📅 ${p.date}</span>
          <button type="button" onclick="deletePhotoJournalItem('${p.id}')" style="background:none; border:none; color:var(--danger); font-size:0.72rem; cursor:pointer;">ဖျက်</button>
        </div>
      </div>
    </div>
  `).join('');
}

function printDoctorReportPDF() {
  const child = getActiveChild();
  if (!child) return;
  const html = buildReportHTML(child);
  const w = window.open('', '_blank');
  if (w) {
    w.document.write(`<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${child.name} - Doctor Report</title>
      <style>body{font-family:'Pyidaungsu',sans-serif;padding:24px;color:#0f172a;line-height:1.5;}table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:12px;}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;}th{background:#f1f5f9;}@media print{button{display:none;}}</style>
      </head><body>${html}<script>window.onload=function(){window.print();};</script></body></html>`);
    w.document.close();
  } else {
    window.print();
  }
}


// ===== v16.0 COMPLETE SUITE: Voice Log, Wake-Window, Milk Stash, Caregiver Card, Post-Vaccine Watcher, Diaper Size, Expanded Encyclopedia, Medical Vault, Clinic Directory, Contraction Timer & Family Sync =====
Object.assign(CARE_ENCYCLOPEDIA_DATA, {
  poop: {
    cls: 'alert-amber',
    html: '<strong>💩 ကလေး ဝမ်းအရောင် ခွဲခြမ်းစိတ်ဖြာ ဇယား (Poop Color Decoder):</strong><br>• <strong>မီးခိုးစိမ်း/အမည်းပျစ်ပျစ် (Meconium):</strong> မွေးပြီး ပထမ ၂–၃ ရက်အတွင်း ပုံမှန်ဖြစ်သည်။<br>• <strong>အဝါရောင် အစေ့လေးများပါဝမ်း:</strong> မိခင်နို့စို့ကလေးများ၏ အကောင်းဆုံး ပုံမှန်ဝမ်းဖြစ်သည်။<br>• <strong>အစိမ်းရောင်ဝမ်း:</strong> နို့ဦးရည် (Foremilk) အသောက်များခြင်း သို့မဟုတ် သံဓာတ်ဆေးကြောင့် ဖြစ်တတ်သည် (ပုံမှန်)။<br>• <strong>🚨 ဆရာဝန်ချက်ချင်းပြရန်:</strong> မြေဖြူရောင်/အဖြူရောင်ဖျော့ဖျော့ဝမ်း၊ အနီရောင်သွေးစပါဝမ်း သို့မဟုတ် ကတ္တရာစေးလို မည်းနက်ဝမ်း (မွေးပြီး ၄ ရက်နောက်ပိုင်း)။'
  },
  fontanelle: {
    cls: 'alert-green',
    html: '<strong>👶 မွေးကင်းစ ငယ်ထိပ် & ဦးခေါင်းပုံစံ ထိန်းသိမ်းနည်း:</strong><br>• <strong>ငယ်ထိပ်ပျော့ (Anterior Fontanelle):</strong> ပုံမှန်အားဖြင့် အသက် ၉ လမှ ၁၈ လအတွင်း တဖြည်းဖြည်း ပိတ်သွားပါသည်။<br>• <strong>ခေါင်းပြားမသွားစေရန်:</strong> ကလေးနိုးနေချိန်တွင် နေ့စဉ် မှောက်လျက် (Tummy Time) ကစားပေးခြင်းနှင့် အိပ်စက်ချိန်တွင် ဦးခေါင်းဘယ်/ညာ တစ်လှည့်စီ စောင်းပေးခြင်း ပြုလုပ်ပါ။<br>• <strong>🚨 သတိပြုရန်:</strong> ငယ်ထိပ် အလွန်ချိုင့်ဝင်နေလျှင် ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာဖြစ်ပြီး၊ ကလေးမငိုဘဲ ငယ်ထိပ်ဖောင်းကြွတင်းမာနေလျှင် ဆရာဝန်ချက်ချင်းပြပါ။'
  },
  recipes: {
    cls: 'alert-green',
    html: '<strong>🥣 အသက် ၆ လမှ ၂ နှစ် မြန်မာ့ဖြည့်စွက်စာ ချက်နည်းများ:</strong><br>• <strong>၆–၇ လ (အနှစ်ပျော့):</strong> ဆန်ပြုတ်ကျဲကျဲထဲသို့ ပြုတ်ပြီးကြိတ်ချေထားသော ရွှေဖရုံသီး (သို့) ကန်စွန်းဥနှင့် မိခင်နို့/ဆီစစ်စစ် ၂ စက် ရောကျွေးပါ (ဆား/အချိုမှုန့် လုံးဝမထည့်ပါနှင့်)။<br>• <strong>၈–၁၀ လ (အသား/ငါး စတင်ခြင်း):</strong> အရိုးနွှင်ပြီး ကြေညက်အောင်ချေထားသော ငါးမြစ်ချင်း/ငါးကြင်းအသားလွှာ၊ ကြက်ဥအနှစ်ကျက်ကျက် နှင့် ဟင်းနုနွယ်ရွက်နုပ်နုပ်စဉ်း ဆန်ပြုတ်။<br>• <strong>၁ နှစ်အထက် (မိသားစုထမင်းပျော့):</strong> ထမင်းပျော့ပျော့၊ ပဲနီလေးပြုတ်၊ ကြက်သားနုပ်နုပ်စဉ်းနှင့် အသီးအနှံ အတုံးသေးလေးများ ကိုယ်တိုင်ကိုင်စားစေပါ (Finger Foods)။'
  },
  choking: {
    cls: 'alert-red',
    html: '<strong>🚑 ကလေး နို့သီး/အစာနင် ရှေးဦးသူနာပြုစုနည်း (Infant Choking First Aid):</strong><br>• ကလေး အသံမထွက်နိုင်ဘဲ မျက်နှာပြာနှမ်းလာပါက ချက်ချင်းလုပ်ဆောင်ပါ—<br>• <strong>အဆင့် (၁) ကျောပုတ်ခြင်း (5 Back Blows):</strong> ကလေးကို မိမိလက်ဖျံပေါ်တွင် မှောက်လျက် (ဦးခေါင်းကို ကိုယ်ထည်ထက် အနည်းငယ်နှိမ့်၍) တင်ပြီး လက်ဖနောင့်ဖြင့် ပခုံးရိုးနှစ်ခုကြားကို ၅ ချက် ခပ်ဆတ်ဆတ် ပုတ်ပေးပါ။<br>• <strong>အဆင့် (၂) ရင်ဘတ်ဖိခြင်း (5 Chest Thrusts):</strong> မထွက်သေးပါက ပက်လက်လှန်ပြီး ရင်ညွန့်ရိုးအလယ်တည့်တည့်ကို လက်ညှိုးနှင့်လက်ခလယ် ၂ ချောင်းဖြင့် ၅ ချက် ဖိပေးပါ။ ပစ္စည်းထွက်လာသည်အထိ တစ်လှည့်စီ လုပ်ဆောင်ပါ။'
  },
  weather: {
    cls: 'alert-amber',
    html: '<strong>🌤️ ရာသီဥတုအလိုက် ကလေးအဝတ်အစား ဝတ်ဆင်ပေးနည်း:</strong><br>• <strong>နွေရာသီ (အပူချိန် 30°C အထက်):</strong> ချည်သားပါးပါး လက်တို ၁ ထပ်သာ ဝတ်ပေးပါ။ လည်ပင်းနှင့် ကျောကုန်းကို စမ်းကြည့်၍ ချွေးစေးထွက်နေပါက အဝတ်လျှော့ဝတ်ပေးပါ (မိတ်ဖုနှင့် အပူရှပ်ခြင်း ကာကွယ်ရန်)။<br>• <strong>မိုးရာသီ & ဆောင်းရာသီ:</strong> လူကြီးဝတ်ထားသည့် အလွှာအရေအတွက်ထက် <strong>၁ ထပ် ပိုဝတ်ပေးပါ (Adult + 1 Layer Rule)</strong>။ ခြေအိတ်ပါးပါး စွပ်ပေးထားပါ။'
  },
  skin: {
    cls: 'alert-green',
    html: '<strong>🧴 မွေးကင်းစ အရေပြား & ဒိုက်ပါလောင်ခြင်း ဂရုစိုက်နည်း:</strong><br>• <strong>ဒိုက်ပါလောင်ခြင်း (Diaper Rash):</strong> ဒိုက်ပါလဲတိုင်း ရေနွေးနွေးနှင့် ဂွမ်းစဖြင့် သန့်စင်ပြီး ခြောက်အောင်သုတ်ကာ Zinc Oxide ပါသော Barrier Cream လိမ်းပေးပါ။ တစ်နေ့ ၁၅ မိနစ်ခန့် ဒိုက်ပါချွတ်၍ လေသလပ်ခံပါ။<br>• <strong>နို့ပွေး/ဦးရေပြားအဖတ်လန်ခြင်း (Cradle Cap):</strong> ရေမချိုးမီ အုန်းဆီစစ်စစ် အနည်းငယ် လိမ်းထားပြီး ၁၅ မိနစ်အကြာတွင် ဘီးနုနုလေးဖြင့် ညင်သာစွာ ဖြီးချပေးပါ။'
  },
  ors: {
    cls: 'alert-amber',
    html: '<strong>💧 ဝမ်းလျှောချိန် ဓာတ်ဆားဖျော်နည်း & ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာ:</strong><br>• <strong>ORS ဖျော်စပ်နည်း အမှန်:</strong> ဓာတ်ဆားထုပ် အညွှန်းပါအတိုင်း ရေကျက်အေး (ဥပမာ 1 Liter သို့မဟုတ် 200ml) အတိအကျဖြင့်သာ ဖျော်ပါ။ ဖျော်ပြီး ၂၄ နာရီကျော်လျှင် သွန်ပစ်ပါ။<br>• <strong>🚨 ရေဓာတ်ခန်းခြောက်ခြင်း လက္ခဏာ:</strong> ငိုသော်လည်း မျက်ရည်မထွက်ခြင်း၊ နှုတ်ခမ်းနှင့် လျှာခြောက်သွေ့ခြင်း၊ ငယ်ထိပ်ချိုင့်ဝင်ခြင်း၊ ၆ နာရီအတွင်း ဆီးလုံးဝမသွားခြင်း ဖြစ်ပါက ဆေးရုံချက်ချင်းပြပါ။'
  },
  safety: {
    cls: 'alert-green',
    html: '<strong>🏠 အိမ်တွင်း ကလေးဘေးကင်းလုံခြုံရေး စစ်ဆေးချက် (Baby-Proofing):</strong><br>• ကလေးအိပ်ရာထဲတွင် ခေါင်းအုံးအပျော့ကြီးများ၊ စောင်ထူကြီးများနှင့် အရုပ်များ မထားပါနှင့် (အသက်ရှူကျပ်ခြင်း ကာကွယ်ရန်)။<br>• လေးဖက်ထောက်သွားချိန်မှစ၍ လျှပ်စစ်ပလပ်ပေါက်များကို အဖုံးပိတ်ထားပါ၊ ရေပုံးများထဲ ရေအပြည့်မထည့်ထားပါနှင့်၊ ဆေးဝါးနှင့် ခြင်ဆေးဘူးများကို ကလေးလက်လှမ်းမမီရာ အမြင့်တွင် သိမ်းပါ။'
  },
  latch: {
    cls: 'alert-green',
    html: '<strong>🤱 မိခင်နို့စို့ပုံ မှန်ကန်ရေး & နို့ထွက်ကောင်းစေရန် (Latch & Supply):</strong><br>• <strong>မှန်ကန်သော နို့စို့ပုံ (Good Latch):</strong> ကလေးပါးစပ် ကျယ်ကျယ်ဟပြီး နို့သီးခေါင်းသာမက နို့သီးခေါင်းပတ်လည် အမည်းဝိုင်း (Areola) အောက်ပိုင်းကိုပါ ငုံမိရပါမည်။ မေမေ့နို့သီးခေါင်း နာကျင်ခြင်း မရှိရပါ။<br>• <strong>နို့ထွက်ကောင်းစေရန်:</strong> နို့များများညှစ်/တိုက်ပေးခြင်း (Supply & Demand)၊ ရေတစ်နေ့ ၈–၁၀ ခွက်သောက်ခြင်း၊ ဟင်းချိုရည်ပူပူ၊ ပဲဟင်းရည်နှင့် စိတ်ဖိစီးမှု လျှော့ချခြင်းတို့ ပြုလုပ်ပါ။'
  }
});

// 1. Smart Wake-Window & Next Feeding Predictor
function updateWakeWindowPredictor() {
  const box = document.getElementById('wakeWindowPredictorBox');
  const child = getActiveChild();
  if (!box || !child) return;
  const ageM = getChildAgeMonths(child.dob);
  let wakeMins = 60;
  if (ageM < 1) wakeMins = 45;
  else if (ageM < 3) wakeMins = 75;
  else if (ageM < 6) wakeMins = 110;
  else if (ageM < 9) wakeMins = 150;
  else if (ageM < 12) wakeMins = 195;
  else wakeMins = 270;

  const logs = child.dailyLogs || [];
  const lastSleep = logs.find(l => l.type === 'အိပ်ချိန်');
  const lastFeed = logs.find(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဗူးတိုက်');

  let parts = [`⏰ <strong>အသက်အလိုက် နိုးနေနိုင်ချိန် (Wake Window):</strong> ~${Math.round(wakeMins/60*10)/10} နာရီ`];
  if (lastFeed && lastFeed.time) {
    const fDate = new Date(lastFeed.time.replace(' ', 'T'));
    if (!isNaN(fDate)) {
      const nextF = new Date(fDate.getTime() + (ageM < 3 ? 2.5 : 3.5) * 3600000);
      parts.push(`🍼 နောက်တစ်ကြိမ် နို့တိုက်ရန်ခန့်မှန်းချိန်: <strong>${String(nextF.getHours()).padStart(2,'0')}:${String(nextF.getMinutes()).padStart(2,'0')}</strong>`);
    }
  }
  if (lastSleep && lastSleep.time) {
    const sDate = new Date(lastSleep.time.replace(' ', 'T'));
    if (!isNaN(sDate)) {
      const nextNap = new Date(sDate.getTime() + wakeMins * 60000);
      parts.push(`😴 ပြန်အိပ်ချင်မည့်အချိန်: <strong>${String(nextNap.getHours()).padStart(2,'0')}:${String(nextNap.getMinutes()).padStart(2,'0')}</strong>`);
    }
  }
  box.innerHTML = parts.join(' &nbsp;|&nbsp; ');
}

// (Unified into primary startVoiceQuickLog handler)

function parseAndSaveVoiceLog(text) {
  const child = getActiveChild();
  if (!child) return;
  let type = 'အခြားမှတ်တမ်း';
  if (/နို့|milk|feed|breast/i.test(text)) type = /ဗူး|bottle|formula/i.test(text) ? 'နို့ဗူးတိုက်' : 'မိခင်နို့တိုက်';
  else if (/အိပ်|sleep|nap/i.test(text)) type = 'အိပ်ချိန်';
  else if (/ဆီး|ဝမ်း|diaper|poop|pee/i.test(text)) type = 'ဒိုက်ပါလဲ';
  else if (/ဆေး|med|temp|အပူ/i.test(text)) type = 'ဆေးတိုက်';

  child.dailyLogs = child.dailyLogs || [];
  child.dailyLogs.unshift({
    id: 'dl_' + Date.now(),
    type,
    detail: `🎙️ ${text}`,
    time: getNowDateTimeStr()
  });
  saveStore();
  renderDaily();
  updateLastNursingSideBadge();
  updateWakeWindowPredictor();
  showToast(`✅ အသံမှတ်တမ်း (${type}) သိမ်းပြီးပါပြီ`);
}

// 3. Breastmilk Pumping & Freezer Stash Expiry Tracker
function addMilkStashItem() {
  const amt = document.getElementById('bmStashAmount')?.value.trim();
  const storage = document.getElementById('bmStashStorage')?.value || 'fridge';
  const timeVal = document.getElementById('bmStashTime')?.value || getNowDateTimeStr();
  if (!amt) { showToast('⚠️ ပမာဏ ရိုက်ထည့်ပါ'); return; }

  const startDt = new Date(timeVal.replace(' ', 'T'));
  const hoursMap = { room: 4, fridge: 96, freezer: 4320 };
  const labelMap = { room: 'အခန်းအပူချိန် (၄ နာရီ)', fridge: 'ရေခဲသေတ္တာအောက်ထပ် (၄ ရက်)', freezer: 'ခဲခန်း (၆ လ)' };
  const expDt = new Date((isNaN(startDt) ? Date.now() : startDt.getTime()) + (hoursMap[storage] || 96) * 3600000);
  const expStr = `${expDt.getFullYear()}-${String(expDt.getMonth()+1).padStart(2,'0')}-${String(expDt.getDate()).padStart(2,'0')} ${String(expDt.getHours()).padStart(2,'0')}:${String(expDt.getMinutes()).padStart(2,'0')}`;

  store.milkStash = store.milkStash || [];
  store.milkStash.unshift({ id: 'ms_' + Date.now(), amt, storageLabel: labelMap[storage], expStr, expMs: expDt.getTime() });
  saveStore();
  if (document.getElementById('bmStashAmount')) document.getElementById('bmStashAmount').value = '';
  renderMilkStashList();
  showToast('🧊 နို့ရည်သိမ်းဆည်းမှု မှတ်တမ်းတင်ပြီးပါပြီ');
}

function deleteMilkStashItem(id) {
  store.milkStash = (store.milkStash || []).filter(m => m.id !== id);
  saveStore();
  renderMilkStashList();
}

function renderMilkStashList() {
  const box = document.getElementById('milkStashList');
  const timeIn = document.getElementById('bmStashTime');
  if (timeIn && !timeIn.value) timeIn.value = getNowDateTimeStr();
  if (!box) return;
  const now = Date.now();
  box.innerHTML = (store.milkStash || []).map(m => {
    const expired = m.expMs && m.expMs < now;
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; margin-bottom:5px; border-radius:8px; background:${expired ? '#fee2e2' : 'var(--bg)'}; border:1px solid var(--border); font-size:0.78rem;">
      <div>
        <strong>🍼 ${m.amt}</strong> • ${m.storageLabel}<br>
        <span style="color:${expired ? 'var(--danger)' : 'var(--success)'}; font-weight:600;">${expired ? '⚠️ သက်တမ်းကုန်ဆုံးပြီ' : '⏳ သက်တမ်းကုန်မည့်အချိန်'}: ${m.expStr}</span>
      </div>
      <button type="button" onclick="deleteMilkStashItem('${m.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>`;
  }).join('');
}

// 4. Caregiver / Babysitter Quick-Rule Card
function saveCaregiverRules() {
  store.caregiverRules = {
    formulaRatio: document.getElementById('cgFormulaRatio')?.value.trim() || '',
    allergies: document.getElementById('cgAllergies')?.value.trim() || '',
    emergencyNote: document.getElementById('cgEmergencyNote')?.value.trim() || ''
  };
  saveStore();
  showToast('👵 ကလေးထိန်း စည်းကမ်းချက် ကတ်ပြား သိမ်းဆည်းပြီးပါပြီ');
}

function renderCaregiverRules() {
  const r = store.caregiverRules || {};
  if (document.getElementById('cgFormulaRatio')) document.getElementById('cgFormulaRatio').value = r.formulaRatio || '';
  if (document.getElementById('cgAllergies')) document.getElementById('cgAllergies').value = r.allergies || '';
  if (document.getElementById('cgEmergencyNote')) document.getElementById('cgEmergencyNote').value = r.emergencyNote || '';
}

// 5. Post-Vaccine Symptom & Fever Watcher
function addPostVaccineLog() {
  const child = getActiveChild();
  if (!child) return;
  const vacName = document.getElementById('pvVacName')?.value.trim() || 'ကာကွယ်ဆေး';
  const tempF = parseFloat(document.getElementById('pvTempF')?.value || '0');
  const symptom = document.getElementById('pvSymptom')?.value || '';
  child.postVaccineLogs = child.postVaccineLogs || [];
  child.postVaccineLogs.unshift({ id: 'pv_' + Date.now(), vacName, tempF, symptom, time: getNowDateTimeStr() });
  saveStore();
  renderPostVaccineLogs();
  if (tempF >= 101 || symptom.includes('101°F')) {
    showToast('🚨 အဖျား 101°F အထက်ရှိပါက ဆရာဝန်နှင့် ချက်ချင်းတိုင်ပင်ပါ!');
  } else {
    showToast('🌡️ ဆေးထိုးပြီး လက္ခဏာ မှတ်တမ်းတင်ပြီးပါပြီ');
  }
}

function renderPostVaccineLogs() {
  const box = document.getElementById('postVaccineLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.postVaccineLogs || []).slice(0, 8).map(l => `
    <div style="padding:6px 8px; margin-bottom:4px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <strong>💉 ${l.vacName}</strong> (${l.time}) — ${l.tempF ? `<strong>${l.tempF}°F</strong> • ` : ''}${l.symptom}
    </div>
  `).join('');
}

// 6. Smart Diaper & Clothes Size Predictor
function renderDiaperSizePredictor() {
  const box = document.getElementById('diaperSizePredictorBox');
  const child = getActiveChild();
  if (!box || !child) return;
  const recs = child.growthRecords || [];
  const latestW = recs.length ? parseFloat(recs[recs.length - 1].weightKg) : 0;
  if (!latestW) {
    box.innerHTML = '📏 အပေါ်တွင် ကိုယ်အလေးချိန် (kg) တစ်ကြိမ် ထည့်သွင်းလိုက်ပါက ဒိုက်ပါဆိုဒ် (NB/S/M/L/XL) နှင့် တစ်နေ့ကုန်ကျနိုင်ခြေကို အလိုအလျောက် တွက်ချက်ပေးပါမည်။';
    return;
  }
  let size = 'NB (Newborn)', perDay = '8–10 ခု', clothes = '0–3 Months (56–62 cm)';
  if (latestW >= 12) { size = 'XL (12–17 kg)'; perDay = '4–5 ခု'; clothes = '18–24 Months (86–92 cm)'; }
  else if (latestW >= 9) { size = 'L (9–14 kg)'; perDay = '5–6 ခု'; clothes = '12–18 Months (80–86 cm)'; }
  else if (latestW >= 6) { size = 'M (6–11 kg)'; perDay = '6–7 ခု'; clothes = '6–12 Months (68–80 cm)'; }
  else if (latestW >= 4) { size = 'S (4–8 kg)'; perDay = '7–8 ခု'; clothes = '3–6 Months (62–68 cm)'; }

  box.innerHTML = `<div class="alert-green">
    • လက်ရှိ ကိုယ်အလေးချိန်: <strong>${latestW} kg</strong><br>
    • သင့်တော်သော ဒိုက်ပါဆိုဒ်: <strong>${size}</strong> (တစ်နေ့ ပျမ်းမျှ <strong>${perDay}</strong> ကုန်နိုင်သည်)<br>
    • ခန့်မှန်း အဝတ်အစားဆိုဒ်: <strong>${clothes}</strong>
  </div>`;
}

// 7. Medical Vault (Prescription & Ultrasound Photo Storage)
function handleMedicalVaultUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  const title = document.getElementById('mvTitle')?.value.trim() || 'ဆေးစာရွက်မှတ်တမ်း';
  const dateStr = document.getElementById('mvDate')?.value || getLocalDateStr();
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const scale = Math.min(1, 560 / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      store.medicalVault = store.medicalVault || [];
      store.medicalVault.unshift({ id: 'mv_' + Date.now(), title, date: dateStr, img: canvas.toDataURL('image/jpeg', 0.75) });
      store.medicalVault = store.medicalVault.slice(0, 20);
      saveStore();
      if (document.getElementById('mvTitle')) document.getElementById('mvTitle').value = '';
      renderMedicalVault();
      showToast('🗂️ ဆေးစာရွက်ဓာတ်ပုံ သိမ်းဆည်းပြီးပါပြီ');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  ev.target.value = '';
}

function deleteMedicalVaultItem(id) {
  store.medicalVault = (store.medicalVault || []).filter(m => m.id !== id);
  saveStore();
  renderMedicalVault();
}

function renderMedicalVault() {
  const box = document.getElementById('medicalVaultList');
  const dIn = document.getElementById('mvDate');
  if (dIn && !dIn.value) dIn.value = getLocalDateStr();
  if (!box) return;
  box.innerHTML = (store.medicalVault || []).map(m => `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:8px; overflow:hidden;">
      <img src="${m.img}" alt="${m.title}" style="width:100%; height:110px; object-fit:cover; display:block;" />
      <div style="padding:5px 7px;">
        <div style="font-weight:700; font-size:0.75rem;">${m.title}</div>
        <div style="display:flex; justify-content:space-between; font-size:0.68rem; color:var(--muted);">
          <span>${m.date}</span>
          <button type="button" onclick="deleteMedicalVaultItem('${m.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">ဖျက်</button>
        </div>
      </div>
    </div>
  `).join('');
}

// 8. Pediatrician & OG Clinic Directory
function addDoctorDirectoryEntry() {
  const name = document.getElementById('docDirName')?.value.trim();
  const phone = document.getElementById('docDirPhone')?.value.trim();
  const note = document.getElementById('docDirNote')?.value.trim();
  if (!name) { showToast('⚠️ ဆရာဝန်/ဆေးခန်းအမည် ထည့်ပါ'); return; }
  store.doctorDirectory = store.doctorDirectory || [];
  store.doctorDirectory.unshift({ id: 'doc_' + Date.now(), name, phone, note });
  saveStore();
  if (document.getElementById('docDirName')) document.getElementById('docDirName').value = '';
  if (document.getElementById('docDirPhone')) document.getElementById('docDirPhone').value = '';
  if (document.getElementById('docDirNote')) document.getElementById('docDirNote').value = '';
  renderDoctorDirectory();
  showToast('🩺 ဆေးခန်းလိပ်စာ သိမ်းဆည်းပြီးပါပြီ');
}

function deleteDoctorDirectoryEntry(id) {
  store.doctorDirectory = (store.doctorDirectory || []).filter(d => d.id !== id);
  saveStore();
  renderDoctorDirectory();
}

function renderDoctorDirectory() {
  const box = document.getElementById('doctorDirectoryList');
  if (!box) return;
  box.innerHTML = (store.doctorDirectory || []).map(d => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; margin-bottom:5px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <div>
        <strong>🩺 ${d.name}</strong> ${d.note ? `<span style="color:var(--muted);">(${d.note})</span>` : ''}<br>
        ${d.phone ? `<a href="tel:${d.phone}" style="color:var(--primary); font-weight:700; text-decoration:none;">📞 ${d.phone}</a>` : ''}
      </div>
      <button type="button" onclick="deleteDoctorDirectoryEntry('${d.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>
  `).join('');
}

// 9. Contraction Timer & 5-1-1 Labor Readiness Tracker
let laborContractionRunning = false;
let laborContractionStartMs = 0;
let laborContractionInterval = null;

function toggleLaborContractionTimer() {
  const btn = document.getElementById('btnToggleContraction');
  const disp = document.getElementById('contractionLiveDisplay');
  if (!laborContractionRunning) {
    laborContractionRunning = true;
    laborContractionStartMs = Date.now();
    if (btn) { btn.textContent = '⏹️ ဗိုက်နာရပ်သွားပြီ (Stop)'; btn.style.background = 'var(--success)'; }
    laborContractionInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - laborContractionStartMs) / 1000);
      if (disp) disp.textContent = `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
    }, 500);
  } else {
    laborContractionRunning = false;
    clearInterval(laborContractionInterval);
    const durSec = Math.max(1, Math.floor((Date.now() - laborContractionStartMs) / 1000));
    if (btn) { btn.textContent = '▶️ ဗိုက်စနာပြီ (Start)'; btn.style.background = 'var(--danger)'; }
    if (disp) disp.textContent = '00:00';
    store.contractions = store.contractions || [];
    const prev = store.contractions[0];
    const intervalMin = prev ? Math.round((laborContractionStartMs - prev.startMs) / 60000) : null;
    store.contractions.unshift({ id: 'ct_' + Date.now(), startMs: laborContractionStartMs, timeStr: getNowDateTimeStr().slice(11,16), durSec, intervalMin });
    store.contractions = store.contractions.slice(0, 20);
    saveStore();
    renderContractionLogs();
  }
}

function renderContractionLogs() {
  const box = document.getElementById('contractionLogList');
  const banner = document.getElementById('contractionAlertBanner');
  if (!box) return;
  const list = store.contractions || [];
  if (banner) {
    const recent = list.slice(0, 3);
    const is511 = recent.length >= 3 && recent.every(c => c.durSec >= 55 && c.intervalMin !== null && c.intervalMin <= 6);
    banner.innerHTML = is511
      ? '<div class="alert-red">🚨 <strong>5-1-1 Rule သတိပေးချက်:</strong> ၅ မိနစ်ခြားတစ်ခါ ~၁ မိနစ်ခန့် ဆက်တိုက်ဗိုက်နာနေပါပြီ — ဆေးရုံသွားရန် အချိန်တန်ပါပြီ!</div>'
      : '<div class="alert-green">💡 <strong>5-1-1 Rule:</strong> ၅ မိနစ်ခြားတစ်ခါ၊ တစ်ခါနာလျှင် ၁ မိနစ်ကြာပြီး ၁ နာရီဆက်တိုက်နာပါက ဆေးရုံသွားပါ။</div>';
  }
  box.innerHTML = list.map(c => `
    <div style="display:flex; justify-content:space-between; padding:5px 8px; border-bottom:1px solid var(--border); font-size:0.78rem;">
      <span>🕒 ${c.timeStr}</span>
      <span>ကြာချိန်: <strong>${c.durSec} စက္ကန့်</strong></span>
      <span>ခြားချိန်: <strong>${c.intervalMin !== null ? c.intervalMin + ' မိနစ်' : 'ပထမအကြိမ်'}</strong></span>
    </div>
  `).join('');
}

// 10. Real-Time Family Cloud Sync (6-Digit Family Code + Optional Firebase RTDB URL)
function generateFamilySyncCode() {
  const code = 'FAM-' + Math.floor(100000 + Math.random() * 900000);
  const inp = document.getElementById('familySyncCodeInput');
  if (inp) inp.value = code;
  store.familySync = store.familySync || {};
  store.familySync.code = code;
  saveStore();
  showToast('☁️ Family Code အသစ်ထုတ်ပြီးပါပြီ: ' + code);
}

async function pushFamilyCloudSync() {
  const code = document.getElementById('familySyncCodeInput')?.value.trim();
  const baseUrl = document.getElementById('familySyncEndpointInput')?.value.trim().replace(/\/$/, '');
  if (!code) { showToast('⚠️ Family Code ရိုက်ထည့်ပါ'); return; }
  store.familySync = { code, baseUrl };
  saveStore();
  if (!baseUrl) {
    showToast('ℹ️ Firebase RTDB URL ထည့်ထားပါက အင်တာနက်မှတစ်ဆင့် Auto Sync တင်ပေးပါမည် (Offline တွင် JSON/QR Sync သုံးနိုင်ပါသည်)');
    return;
  }
  try {
    const res = await fetch(`${baseUrl}/babycare_sync/${encodeURIComponent(code)}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ updatedAt: Date.now(), children: store.children, milkStash: store.milkStash, caregiverRules: store.caregiverRules })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    showToast('☁️ မိသားစု မှတ်တမ်းများ Cloud ပေါ်သို့ တင်ပြီးပါပြီ');
  } catch (e) {
    showToast('⚠️ Cloud Sync မအောင်မြင်ပါ: အင်တာနက် သို့မဟုတ် URL စစ်ဆေးပါ');
  }
}

async function pullFamilyCloudSync() {
  const code = document.getElementById('familySyncCodeInput')?.value.trim();
  const baseUrl = document.getElementById('familySyncEndpointInput')?.value.trim().replace(/\/$/, '');
  if (!code || !baseUrl) { showToast('⚠️ Family Code နှင့် Firebase RTDB URL ထည့်ပါ'); return; }
  store.familySync = { code, baseUrl };
  saveStore();
  try {
    const res = await fetch(`${baseUrl}/babycare_sync/${encodeURIComponent(code)}.json`);
    const data = await res.json();
    if (data && data.children) {
      store.children = data.children;
      if (data.milkStash) store.milkStash = data.milkStash;
      if (data.caregiverRules) store.caregiverRules = data.caregiverRules;
      saveStore();
      renderAll();
      showToast('☁️ မိသားစု မှတ်တမ်းများ အသစ်ဆွဲယူပြီးပါပြီ');
    } else {
      showToast('⚠️ ဤ Family Code ဖြင့် သိမ်းထားသော ဒေတာ မတွေ့သေးပါ');
    }
  } catch (e) {
    showToast('⚠️ Cloud Sync ဆွဲယူ၍ မရပါ');
  }
}

function initV16Suite() {
  if (store.familySync) {
    if (document.getElementById('familySyncCodeInput')) document.getElementById('familySyncCodeInput').value = store.familySync.code || '';
    if (document.getElementById('familySyncEndpointInput')) document.getElementById('familySyncEndpointInput').value = store.familySync.baseUrl || '';
  }
  updateWakeWindowPredictor();
  renderMilkStashList();
  renderCaregiverRules();
  renderPostVaccineLogs();
  renderDiaperSizePredictor();
  renderMedicalVault();
  renderDoctorDirectory();
  renderContractionLogs();
}


// ===== v17.0 ULTIMATE LIFETIME EDITION: User-Choice Welcome Onboarding, Twins Switcher, Night-Shift Duty, Shopping List, Vaccine Countdown, Health Passport PDF, Sibling Compare, Interactive Teething, Potty Stars, Early Screening, Time Capsule, Safety Lookup, Tantrum Tracker, Kegel Timer, Official ID Vault & Go-Bag =====

function renderNoChildWelcomeState() {
  const select = document.getElementById('childSelect');
  if (select) {
    select.innerHTML = '<option value="">-- ကိုယ်ဝန်ဆောင် / ကလေး ရွေးချယ်ရန် --</option>';
  }
  const card = document.getElementById('profileSummaryCard');
  if (!card) return;
  card.innerHTML = `
    <div style="text-align:center; padding:8px 4px;">
      <div style="font-size:2.2rem; margin-bottom:4px;">🤱👶</div>
      <h3 style="color:var(--primary); margin-bottom:4px; font-size:1.05rem;">ရင်သွေးမှတ်တမ်း မှ ကြိုဆိုပါသည်</h3>
      <p style="font-size:0.8rem; color:var(--muted); margin-bottom:12px;">
        မိမိအသုံးပြုလိုသည့် ပုံစံကို စိတ်ကြိုက်ရွေးချယ်နိုင်ပါသည် (နောက်မှလည်း အချိန်မရွေး ပြောင်းလဲထည့်သွင်းနိုင်ပါသည်)။
      </p>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
        <button type="button" class="btn" style="padding:10px 8px; font-size:0.82rem; background:var(--primary);" onclick="openChildModal(false)">
          👶 ကလေးအချက်အလက် ထည့်မည်
        </button>
        <button type="button" class="btn" style="padding:10px 8px; font-size:0.82rem; background:#ec4899;" onclick="startPregnancyOnlyMode()">
          🤰 ကိုယ်ဝန်ဆောင် မုဒ်ဖြင့် စမည်
        </button>
      </div>
      <button type="button" class="btn btn-outline" style="width:100%; padding:8px; font-size:0.8rem;" onclick="startGuestDemoMode()">
        👀 အချက်အလက် မထည့်သေးဘဲ လမ်းညွှန်များ အရင်ကြည့်မည်
      </button>
    </div>
  `;
}

function startPregnancyOnlyMode() {
  const pregBtn = document.querySelector('.nav-item[onclick*="pregnancy"]');
  if (pregBtn) switchTab('pregnancy', pregBtn);
  showToast('🤰 ကိုယ်ဝန်ဆောင် စောင့်ရှောက်မှု မုဒ်သို့ ပြောင်းလဲပြီးပါပြီ');
}

function startGuestDemoMode() {
  showToast('📚 လမ်းညွှန်များနှင့် မှတ်တမ်းစနစ်များကို လွတ်လပ်စွာ ကြည့်ရှုနိုင်ပါပြီ (လိုအပ်မှ + ကလေး နှိပ်၍ ထည့်ပါ)');
}

Object.assign(CARE_ENCYCLOPEDIA_DATA, {
  tantrum: {
    cls: 'alert-amber',
    html: '<strong>😤 ဂျီကျငိုယိုခြင်း (Tantrums) ကို ငြိမ်းချမ်းစွာ ကိုင်တွယ်နည်း:</strong><br>• အသက် ၁ နှစ်ခွဲ–၃ နှစ်အတွင်း ကလေးများသည် စကားဖြင့် အပြည့်အဝ မပြောနိုင်သေး၍ ငိုယိုဆန္ဒပြတတ်ပါသည်။<br>• <strong>ပြုစုနည်း:</strong> (၁) မိဘက အရင် စိတ်တည်ငြိမ်အောင်ထားပါ၊ (၂) <em>"သားလေး ကစားချင်သေးလို့ စိတ်ဆိုးနေတာ မေမေသိတယ်"</em> ဟု စိတ်ခံစားမှုကို အသိအမှတ်ပြုပေးပါ၊ (၃) အန္တရာယ်ရှိသော အရာမှလွဲ၍ အာရုံလွှဲပေးပါ (ရိုက်နှက်ခြင်း မပြုပါနှင့်)။'
  },
  dental: {
    cls: 'alert-green',
    html: '<strong>🪥 ကလေး သွားတိုက်လေ့ကျင့်ခြင်း & သွားပိုးစားခြင်း ကာကွယ်နည်း:</strong><br>• ပထမဆုံး သွားစပေါက်သည်နှင့် နူးညံ့သော သွားပွတ်တံဖြင့် တစ်နေ့ ၂ ကြိမ် တိုက်ပေးပါ။<br>• <strong>သွားတိုက်ဆေး ပမာဏ:</strong> အသက် ၃ နှစ်အောက်တွင် <strong>ဆန်စေ့တစ်စေ့ခန့် (Smear)</strong> သာသုံးပြီး၊ ၃ နှစ်အထက်တွင် <strong>ပဲစေ့တစ်စေ့ခန့် (Pea-sized)</strong> သုံးပါ။<br>• <strong>ရှောင်ရန်:</strong> ညဘက် နို့ဗူးစို့ရင်း အိပ်ပျော်ခြင်း (Bottle Tooth Decay) ကို ရှောင်ကြဉ်ပြီး နို့သောက်ပြီးတိုင်း ရေအနည်းငယ် တိုက်ပေးပါ။'
  },
  burns: {
    cls: 'alert-red',
    html: '<strong>🩹 မတော်တဆ ထိခိုက်ဒဏ်ရာ & အပူလောင် ရှေးဦးသူနာပြု:</strong><br>• <strong>အပူလောင်ခြင်း:</strong> အပူလောင်သည့်နေရာကို <strong>ရေအေး (ပုံမှန်ရေဘုံဘိုင်ရေ) ဖြင့် မိနစ် ၁၅–၂၀ ကြာ</strong> လောင်းချပါ။ <strong>သွားတိုက်ဆေး၊ ငံပြာရည်၊ ဆီ၊ ရေခဲတုံး လုံးဝမလိမ်းပါနှင့်။</strong><br>• <strong>ဦးခေါင်းထိခိုက်မိခြင်း:</strong> ချော်လဲပြီးနောက် အန်ခြင်း၊ မှိန်းလွန်းခြင်း၊ မျက်စိသူငယ်အိမ် မညီခြင်း ရှိပါက ဆေးရုံချက်ချင်းပြပါ။'
  },
  avoid1y: {
    cls: 'alert-red',
    html: '<strong>🍯 အသက် ၁ နှစ်အောက် ကလေးငယ်များ လုံးဝမကျွေးရမည့် အစားအစာများ:</strong><br>• <strong>ပျားရည် (Honey):</strong> <em>Infant Botulism</em> ခေါ် ပြင်းထန်အဆိပ်သင့်ရောဂါ ဖြစ်စေနိုင်၍ ၁ နှစ်အောက် လုံးဝမတိုက်ရပါ။<br>• <strong>နွားနို့စစ်စစ် (Cow Milk):</strong> ကလေးကျောက်ကပ်နှင့် အစာအိမ်အတွက် ဝန်ပိစေ၍ ၁ နှစ်ပြည့်မှသာ တိုက်ပါ။<br>• <strong>ဆား၊ သကြား နှင့် အစေ့အဆန် အလုံးလိုက်:</strong> မြေပဲစေ့၊ စပျစ်သီးအလုံးလိုက်၊ သကြားလုံးများသည် လေပြွန်ထဲ နင်စေနိုင်ပါသည်။'
  },
  fp: {
    cls: 'alert-green',
    html: '<strong>🌸 မီးဖွားပြီးစ မိခင် သားဆက်ခြားနည်းလမ်းများ (Postpartum Family Planning):</strong><br>• <strong>WHO အကြံပြုချက်:</strong> မိခင်နှင့် ရင်သွေး ကျန်းမာရေးအတွက် နောက်ထပ်ကိုယ်ဝန်ကို အနည်းဆုံး <strong>၁၈ လမှ ၂၄ လ</strong> ခြားသင့်ပါသည်။<br>• <strong>နို့တိုက်မိခင်နှင့် သင့်တော်သော နည်းလမ်းများ:</strong> လက်မောင်းအရေပြားအောက်ထည့် သားဆက်ခြားပစ္စည်း (Implant)၊ သားအိမ်တွင်းထည့်ပစ္စည်း (IUD)၊ ၃ လခံထိုးဆေး (DMPA - မွေးပြီး ၆ ပတ်နောက်ပိုင်း) နှင့် Progestin သီးသန့် သောက်ဆေးများ (အီစထရိုဂျင်ပါသော ဆေးများသည် နို့ထွက်နည်းစေနိုင်၍ ရှောင်ပါ)။'
  },
  aircon: {
    cls: 'alert-amber',
    html: '<strong>❄️ ကလေးအခန်း Aircon & ပန်ကာ ဘေးကင်းစွာ အသုံးပြုနည်း:</strong><br>• အခန်းအပူချိန်ကို <strong>25°C – 26°C</strong> ဝန်းကျင်တွင် ထားပါ (အလွန်အေးလွန်းခြင်း မဖြစ်ပါစေနှင့်)။<br>• Aircon လေတိုက်ရိုက် ကလေးမျက်နှာနှင့် ကိုယ်ပေါ် မကျအောင် လေလမ်းကြောင်း (Swing) ကို အပေါ်သို့ ချိန်ထားပါ။ ၂ ပတ်တစ်ကြိမ် Aircon Filter ဆေးကြောပါ။'
  },
  medsafe: {
    cls: 'alert-red',
    html: '<strong>💊 ကလေးဆေးတိုက်နည်း အမှန် & ရှောင်ရန်အမှားများ:</strong><br>• မီးဖိုချောင်သုံး လက်ဖက်ရည်ဇွန်းအစား ဆေးဘူးပါ စကေးတိုင်း Dropper / Syringe ဖြင့်သာ တိုက်ပါ။<br>• ငိုနေချိန် လည်ချောင်းထဲ တည့်တည့်မညှစ်ဘဲ ပါးစောင်အတွင်းဘက်မှ ဖြည်းညှင်းစွာ တိုက်ပါ။<br>• အသက် ၁၆ နှစ်အောက် ကလေးများကို <strong>Aspirin</strong> လုံးဝမတိုက်ရပါ (Reye Syndrome အန္တရာယ်ရှိသည်)။'
  },
  weaning: {
    cls: 'alert-green',
    html: '<strong>🍼 မိခင်နို့ဖြတ်ခြင်း (Gentle Weaning) အဆင့်ဆင့်:</strong><br>• ရုတ်တရက် နို့ဖြတ်ခြင်းအစား ၂–၃ ပတ်အတွင်း တစ်နေ့လျှင် နို့တိုက်သည့် အကြိမ်ရေ ၁ ကြိမ်စီ လျှော့ချ၍ ဖြည်းဖြည်းချင်း ဖြတ်ပါ။<br>• မေမေ့ရင်သား တင်းမာနာကျင်ပါက ရေနွေးအိတ်ကပ်ပြီး နို့အနည်းငယ် ညှစ်ထုတ်ပေးပါ (နို့ခဲရောင်ရမ်းခြင်း Mastitis မဖြစ်စေရန်)။'
  }
});

function renderTwinsQuickSwitcher() {
  const bar = document.getElementById('twinsQuickSwitcherBar');
  const box = document.getElementById('twinsQuickBtns');
  if (!bar || !box) return;
  if ((store.children || []).length < 2) {
    bar.style.display = 'none';
    return;
  }
  bar.style.display = 'block';
  box.innerHTML = store.children.map(c => {
    const active = c.id === store.activeChildId;
    return `<button type="button" class="btn-sm" style="background:${active ? 'var(--primary)' : 'white'}; color:${active ? 'white' : 'var(--text)'}; border:1px solid var(--primary); font-weight:700;" onclick="quickSwitchTwin('${c.id}')">${c.gender === 'boy' ? '👦' : '👧'} ${c.name}</button>`;
  }).join('');
}

function quickSwitchTwin(childId) {
  store.activeChildId = childId;
  saveStore();
  renderAll();
  showToast('👶 ပြောင်းလဲရွေးချယ်ပြီးပါပြီ');
}

function saveNightShiftSchedule() {
  store.nightShift = {
    s1: document.getElementById('nsShift1')?.value.trim() || '',
    s2: document.getElementById('nsShift2')?.value.trim() || ''
  };
  saveStore();
  renderNightShiftSchedule();
  showToast('🌙 ညစောင့်အလှည့်ဇယား သိမ်းဆည်းပြီးပါပြီ');
}

function renderNightShiftSchedule() {
  const ns = store.nightShift || {};
  if (document.getElementById('nsShift1')) document.getElementById('nsShift1').value = ns.s1 || '';
  if (document.getElementById('nsShift2')) document.getElementById('nsShift2').value = ns.s2 || '';
  const box = document.getElementById('nightShiftStatusBox');
  if (box) {
    const hr = new Date().getHours();
    const activeTxt = (hr >= 22 || hr < 2) ? (ns.s1 || 'ပထမအလှည့်') : (hr >= 2 && hr < 6) ? (ns.s2 || 'ဒုတိယအလှည့်') : 'နေ့ပိုင်း ပုံမှန်စောင့်ရှောက်ချိန်';
    box.innerHTML = (ns.s1 || ns.s2) ? `🕒 လက်ရှိအချိန် အလှည့်ကျသူ: <strong>${activeTxt}</strong>` : '';
  }
}

function addBabyShoppingItem() {
  const name = document.getElementById('shopItemName')?.value.trim();
  const qty = document.getElementById('shopItemQty')?.value.trim() || '၁ ခု';
  const cost = parseInt(document.getElementById('shopItemCost')?.value || '0', 10) || 0;
  if (!name) { showToast('⚠️ ပစ္စည်းအမည် ထည့်ပါ'); return; }
  store.shoppingList = store.shoppingList || [];
  store.shoppingList.unshift({ id: 'sh_' + Date.now(), name, qty, cost, bought: false });
  saveStore();
  if (document.getElementById('shopItemName')) document.getElementById('shopItemName').value = '';
  if (document.getElementById('shopItemQty')) document.getElementById('shopItemQty').value = '';
  if (document.getElementById('shopItemCost')) document.getElementById('shopItemCost').value = '';
  renderBabyShoppingList();
}

function toggleShoppingBought(id) {
  const item = (store.shoppingList || []).find(i => i.id === id);
  if (item) { item.bought = !item.bought; saveStore(); renderBabyShoppingList(); }
}

function deleteShoppingItem(id) {
  store.shoppingList = (store.shoppingList || []).filter(i => i.id !== id);
  saveStore();
  renderBabyShoppingList();
}

function renderBabyShoppingList() {
  const box = document.getElementById('babyShoppingList');
  const totEl = document.getElementById('babyShoppingTotal');
  if (!box) return;
  const list = store.shoppingList || [];
  let total = 0;
  box.innerHTML = list.map(i => {
    total += i.cost || 0;
    return `<div style="display:flex; justify-content:space-between; align-items:center; padding:5px 8px; margin-bottom:4px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:0.78rem;">
      <label style="display:flex; align-items:center; gap:6px; text-decoration:${i.bought ? 'line-through' : 'none'}; opacity:${i.bought ? '0.6' : '1'}; cursor:pointer;">
        <input type="checkbox" ${i.bought ? 'checked' : ''} onchange="toggleShoppingBought('${i.id}')" />
        <span><strong>${i.name}</strong> (${i.qty}) ${i.cost ? `- ${i.cost.toLocaleString()} Ks` : ''}</span>
      </label>
      <button type="button" onclick="deleteShoppingItem('${i.id}')" style="background:none; border:none; color:var(--danger); cursor:pointer;">✕</button>
    </div>`;
  }).join('');
  if (totEl) totEl.textContent = list.length ? `💰 စုစုပေါင်း ခန့်မှန်းကုန်ကျစရိတ်: ${total.toLocaleString()} ကျပ်` : '';
}

async function shareShoppingList() {
  const list = (store.shoppingList || []).filter(i => !i.bought);
  if (!list.length) { showToast('🛒 ဝယ်ယူရန်စာရင်း မရှိသေးပါ'); return; }
  const txt = '🛒 ကလေးအသုံးအဆောင် ဝယ်ယူရန်စာရင်း:\n' + list.map((i, idx) => `${idx+1}. ${i.name} (${i.qty})${i.cost ? ' - ' + i.cost.toLocaleString() + ' Ks' : ''}`).join('\n');
  if (navigator.share) {
    try { await navigator.share({ title: 'Baby Shopping List', text: txt }); return; } catch(e) {}
  }
  navigator.clipboard?.writeText(txt);
  showToast('📋 ဝယ်ရန်စာရင်း Copy ကူးပြီးပါပြီ');
}

function renderVaccineCountdown() {
  const box = document.getElementById('vaccineCountdownBox');
  const child = getActiveChild();
  if (!box || !child) return;
  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone?.[v.id]);
  if (!nextVac) {
    box.innerHTML = '🎉 ကလေးအသက်အလိုက် ထိုးရမည့် ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ!';
    return;
  }
  const dueStr = addMonthsToDate(child.dob, nextVac.ageMonths);
  const diffDays = Math.ceil((new Date(dueStr) - new Date()) / 86400000);
  const dayText = diffDays > 0 ? `နောက်ထပ် <strong>${diffDays} ရက်</strong> အကြာ` : diffDays === 0 ? '<strong>ယနေ့</strong>' : `<strong>${Math.abs(diffDays)} ရက် ကျော်လွန်နေပါသည်</strong>`;
  box.innerHTML = `⏳ <strong>နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> ${nextVac.ageLabel} — ${nextVac.name}<br>📅 ရက်စွဲ: <strong>${dueStr}</strong> (${dayText}) • <em>ကြိုတင်ပြင်ဆင်ရန်: ကာကွယ်ဆေးမှတ်တမ်းစာအုပ်နှင့် ချောင်ချိသောအဝတ်အစား ယူသွားပါ။</em>`;
}

function printPreschoolHealthPassport() {
  const child = getActiveChild();
  if (!child) { showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ'); return; }
  const vacRows = MYANMAR_VACCINES.map(v => `<tr><td>${v.ageLabel}</td><td>${v.name}</td><td>${child.vaccinesDone?.[v.id] ? '✅ ထိုးပြီး (' + child.vaccinesDone[v.id] + ')' : '⏳ မထိုးရသေး'}</td></tr>`).join('');
  const html = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>Preschool Health Passport - ${child.name}</title>
    <style>body{font-family:'Pyidaungsu',sans-serif;padding:24px;color:#0f172a;line-height:1.5;}h2{color:#0e7490;border-bottom:2px solid #0e7490;padding-bottom:6px;}table{width:100%;border-collapse:collapse;margin-top:10px;font-size:12px;}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;}th{background:#f1f5f9;}</style>
    </head><body>
    <h2>🎓 မူကြို & ကျောင်းအပ်ရန် ကျန်းမာရေးလက်မှတ် (Health Passport)</h2>
    <p><strong>အမည်:</strong> ${child.name} | <strong>မွေးသက္ကရာဇ်:</strong> ${child.dob} (${calculateAgeText(child.dob)})<br>
    <strong>သွေးအမျိုးအစား:</strong> ${child.blood || 'မသိရသေး'} | <strong>ဓာတ်မတည့်မှု:</strong> ${child.allergy || 'မရှိပါ'}<br>
    <strong>အရေးပေါ် ဆက်သွယ်ရန်:</strong> ${store.caregiverRules?.emergencyNote || 'မိဘဖုန်းနံပါတ်'}</p>
    <h3>💉 ကာကွယ်ဆေးထိုးပြီးကြောင်း မှတ်တမ်း</h3>
    <table><thead><tr><th>အသက်</th><th>ကာကွယ်ဆေးအမည်</th><th>အခြေအနေ</th></tr></thead><tbody>${vacRows}</tbody></table>
    <script>window.onload=function(){window.print();};</script></body></html>`;
  const w = window.open('', '_blank');
  if (w) { w.document.write(html); w.document.close(); }
}

function renderSiblingComparison() {
  const box = document.getElementById('siblingComparisonBox');
  if (!box) return;
  if ((store.children || []).length < 2) {
    box.innerHTML = 'ℹ️ ကလေး ၂ ဦးနှင့်အထက် ထည့်သွင်းထားပါက မွေးချင်းမောင်နှမများ၏ မွေးစကိုယ်အလေးချိန်၊ လက်ရှိကိုယ်အလေးချိန်နှင့် ဖွံ့ဖြိုးမှုမှတ်တမ်းများကို ဘေးချင်းယှဉ်၍ ပြသပေးပါမည်။';
    return;
  }
  box.innerHTML = `<table style="width:100%; border-collapse:collapse; font-size:0.78rem;">
    <tr style="background:var(--bg);"><th style="padding:5px; border:1px solid var(--border);">အမည်</th><th style="padding:5px; border:1px solid var(--border);">အသက်</th><th style="padding:5px; border:1px solid var(--border);">နောက်ဆုံး အလေးချိန်</th><th style="padding:5px; border:1px solid var(--border);">ဖွံ့ဖြိုးမှု</th></tr>
    ${store.children.map(c => {
      const g = c.growthRecords || [];
      const w = g.length ? g[g.length - 1].weightKg + ' kg' : (c.birthWeight ? c.birthWeight + ' kg (မွေးစ)' : '-');
      const mCount = Object.keys(c.milestonesDone || {}).length;
      return `<tr><td style="padding:5px; border:1px solid var(--border);"><strong>${c.name}</strong></td><td style="padding:5px; border:1px solid var(--border);">${calculateAgeText(c.dob)}</td><td style="padding:5px; border:1px solid var(--border);">${w}</td><td style="padding:5px; border:1px solid var(--border);">${mCount} ခုပြီး</td></tr>`;
    }).join('')}
  </table>`;
}

const PRIMARY_TEETH_20 = [
  'အပေါ် ညာ အံဆုံး၂', 'အပေါ် ညာ အံဆုံး၁', 'အပေါ် ညာ အစွယ်', 'အပေါ် ညာ ရှေ့ဘေး', 'အပေါ် ညာ ရှေ့သွား',
  'အပေါ် ဘယ် ရှေ့သွား', 'အပေါ် ဘယ် ရှေ့ဘေး', 'အပေါ် ဘယ် အစွယ်', 'အပေါ် ဘယ် အံဆုံး၁', 'အပေါ် ဘယ် အံဆုံး၂',
  'အောက် ညာ အံဆုံး၂', 'အောက် ညာ အံဆုံး၁', 'အောက် ညာ အစွယ်', 'အောက် ညာ ရှေ့ဘေး', 'အောက် ညာ ရှေ့သွား',
  'အောက် ဘယ် ရှေ့သွား', 'အောက် ဘယ် ရှေ့ဘေး', 'အောက် ဘယ် အစွယ်', 'အောက် ဘယ် အံဆုံး၁', 'အောက် ဘယ် အံဆုံး၂'
];

function togglePrimaryTooth(idx) {
  const child = getActiveChild();
  if (!child) return;
  child.primaryTeethMap = child.primaryTeethMap || {};
  if (child.primaryTeethMap[idx]) {
    delete child.primaryTeethMap[idx];
  } else {
    child.primaryTeethMap[idx] = getLocalDateStr();
  }
  saveStore();
  renderInteractiveTeethingChart();
}

function renderInteractiveTeethingChart() {
  const grid = document.getElementById('interactiveTeethingGrid');
  const child = getActiveChild();
  if (!grid || !child) return;
  const map = child.primaryTeethMap || {};
  grid.innerHTML = PRIMARY_TEETH_20.map((label, i) => {
    const dt = map[i];
    return `<button type="button" onclick="togglePrimaryTooth(${i})" style="padding:6px 4px; border-radius:8px; border:1px solid ${dt ? 'var(--primary)' : 'var(--border)'}; background:${dt ? 'var(--primary-light)' : 'var(--bg)'}; font-size:0.66rem; line-height:1.25; cursor:pointer; color:var(--text);">
      <div style="font-size:0.95rem;">${dt ? '🦷' : '▫️'}</div>
      <div style="font-weight:700;">${label}</div>
      ${dt ? `<div style="color:var(--primary); font-size:0.6rem;">${dt.slice(5)}</div>` : ''}
    </button>`;
  }).join('');
}

function logPottyEvent(status) {
  const child = getActiveChild();
  if (!child) return;
  child.pottyLogs = child.pottyLogs || [];
  child.pottyLogs.unshift({ id: 'pt_' + Date.now(), status, time: getNowDateTimeStr() });
  saveStore();
  renderPottyTracker();
  showToast(status === 'success' ? '⭐ အိမ်သာတက် အောင်မြင်! ကြယ် ၁ ပွင့် ရရှိပါပြီ' : '💧 မှတ်တမ်းတင်ပြီးပါပြီ (အားမလျှော့ပါနှင့်)');
}

function renderPottyTracker() {
  const badge = document.getElementById('pottyStarsBadge');
  const box = document.getElementById('pottyLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  const logs = child.pottyLogs || [];
  const stars = logs.filter(l => l.status === 'success').length;
  if (badge) badge.textContent = `⭐ ${stars} ကြယ်`;
  box.innerHTML = logs.slice(0, 10).map(l => `
    <div style="padding:4px 8px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between;">
      <span>${l.status === 'success' ? '⭐ အောင်မြင်သည်' : '💧 မတော်တဆ စိုသွား'}</span>
      <span style="color:var(--muted);">${l.time}</span>
    </div>
  `).join('');
}

const EARLY_SCREENING_ITEMS = [
  { id: 'es_9m', label: '၉ လ: နာမည်ခေါ်လျှင် လှည့်ကြည့်ခြင်း၊ မျက်လုံးချင်းဆုံ၍ ပြုံးပြခြင်း' },
  { id: 'es_12m', label: '၁၂ လ: တာ့တာပြခြင်း၊ လက်ညှိုးထိုးပြခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'es_18m', label: '၁၈ လ: စကားလုံး အနည်းဆုံး ၆–၁၀ လုံး ပြောနိုင်ခြင်း၊ လူကြီးခိုင်းတာ နားလည်ခြင်း' },
  { id: 'es_24m', label: '၂၄ လ: စကားလုံး ၂ လုံးတွဲ (ဥပမာ- ရေပေး) ပြောနိုင်ခြင်း၊ ကလေးချင်း စိတ်ဝင်စားခြင်း' }
];

function toggleEarlyScreening(id) {
  const child = getActiveChild();
  if (!child) return;
  child.earlyScreening = child.earlyScreening || {};
  child.earlyScreening[id] = !child.earlyScreening[id];
  saveStore();
  renderEarlyScreening();
}

function renderEarlyScreening() {
  const box = document.getElementById('earlyScreeningList');
  const child = getActiveChild();
  if (!box || !child) return;
  const done = child.earlyScreening || {};
  box.innerHTML = EARLY_SCREENING_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:6px 0; border-bottom:1px solid var(--border); cursor:pointer;">
      <input type="checkbox" ${done[item.id] ? 'checked' : ''} onchange="toggleEarlyScreening('${item.id}')" style="margin-top:3px;" />
      <span>${item.label}</span>
    </label>
  `).join('');
}

function saveBirthdayTimeCapsule() {
  const child = getActiveChild();
  if (!child) return;
  const ageLabel = document.getElementById('tcAgeLabel')?.value.trim();
  const favs = document.getElementById('tcFavorites')?.value.trim();
  const letter = document.getElementById('tcLetter')?.value.trim();
  if (!ageLabel && !letter) { showToast('⚠️ မွေးနေ့ခေါင်းစဉ် သို့မဟုတ် စာလွှာ ရေးပါ'); return; }
  child.timeCapsules = child.timeCapsules || [];
  child.timeCapsules.unshift({ id: 'tc_' + Date.now(), ageLabel: ageLabel || 'မွေးနေ့ အမှတ်တရ', favs, letter, date: getLocalDateStr() });
  saveStore();
  if (document.getElementById('tcAgeLabel')) document.getElementById('tcAgeLabel').value = '';
  if (document.getElementById('tcFavorites')) document.getElementById('tcFavorites').value = '';
  if (document.getElementById('tcLetter')) document.getElementById('tcLetter').value = '';
  renderBirthdayTimeCapsules();
  showToast('💌 မွေးနေ့ အချိန်သေတ္တာ စာလွှာ သိမ်းဆည်းပြီးပါပြီ');
}

function renderBirthdayTimeCapsules() {
  const box = document.getElementById('timeCapsuleList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.timeCapsules || []).map(t => `
    <div style="padding:8px 10px; margin-bottom:6px; border-radius:8px; background:#fdf2f8; border:1px solid #fbcfe8; font-size:0.78rem;">
      <div style="font-weight:700; color:#be185d;">🎂 ${t.ageLabel} (${t.date})</div>
      ${t.favs ? `<div style="margin-top:2px;">🌟 အကြိုက်ဆုံးများ: ${t.favs}</div>` : ''}
      ${t.letter ? `<div style="margin-top:4px; font-style:italic;">"${t.letter}"</div>` : ''}
    </div>
  `).join('');
}

function runSafetyLookup() {
  const q = (document.getElementById('safetyLookupInput')?.value || '').trim().toLowerCase();
  const box = document.getElementById('safetyLookupResults');
  if (!box) return;
  if (!q) { box.innerHTML = ''; return; }
  const matches = Object.entries(CARE_ENCYCLOPEDIA_DATA).filter(([k, v]) => v.html.toLowerCase().includes(q));
  box.innerHTML = matches.length
    ? matches.slice(0, 3).map(([k, v]) => `<div class="${v.cls}" style="margin-bottom:6px;">${v.html}</div>`).join('')
    : '<div class="alert-amber">🔎 ရှာဖွေမှုနှင့် ကိုက်ညီသော အချက်အလက် မတွေ့ပါ (ဥပမာ - ပျားရည်၊ အဖျား၊ ဝမ်း၊ ချက်ကြိုး၊ သွား၊ Aircon ဟု ရိုက်ရှာပါ)။</div>';
}

function addTantrumLog() {
  const child = getActiveChild();
  if (!child) return;
  const trigger = document.getElementById('tantrumTrigger')?.value || '';
  const note = document.getElementById('tantrumNote')?.value.trim() || '';
  child.tantrumLogs = child.tantrumLogs || [];
  child.tantrumLogs.unshift({ id: 'tn_' + Date.now(), trigger, note, time: getNowDateTimeStr() });
  saveStore();
  if (document.getElementById('tantrumNote')) document.getElementById('tantrumNote').value = '';
  renderTantrumLogs();
  showToast('📝 မှတ်တမ်းသွင်းပြီးပါပြီ');
}

function renderTantrumLogs() {
  const box = document.getElementById('tantrumLogList');
  const child = getActiveChild();
  if (!box || !child) return;
  box.innerHTML = (child.tantrumLogs || []).slice(0, 8).map(t => `
    <div style="padding:5px 8px; border-bottom:1px solid var(--border);">
      <strong>${t.trigger}</strong> <span style="color:var(--muted);">(${t.time})</span>${t.note ? ` — ${t.note}` : ''}
    </div>
  `).join('');
}

let kegelInterval = null;
let kegelSec = 0;
function toggleKegelTimer() {
  const btn = document.getElementById('btnKegelTimer');
  const txt = document.getElementById('kegelStatusText');
  if (kegelInterval) {
    clearInterval(kegelInterval);
    kegelInterval = null;
    if (btn) btn.textContent = '▶️ စတင်မည်';
    if (txt) txt.textContent = 'လေ့ကျင့်ခန်း ရပ်နားထားပါသည်';
    return;
  }
  kegelSec = 0;
  if (btn) btn.textContent = '⏹️ ရပ်မည်';
  kegelInterval = setInterval(() => {
    kegelSec++;
    const phase = kegelSec % 10;
    if (txt) {
      txt.textContent = phase < 5
        ? `💪 ညှစ်ထားပါ (Squeeze): ${5 - phase} စက္ကန့် (အကြိမ် ${Math.floor(kegelSec/10)+1}/10)`
        : `😌 ဖြေလျှော့ပါ (Relax): ${10 - phase} စက္ကန့်`;
    }
    if (kegelSec >= 100) {
      clearInterval(kegelInterval);
      kegelInterval = null;
      if (btn) btn.textContent = '▶️ စတင်မည်';
      if (txt) txt.textContent = '🎉 ၁၀ ကြိမ် ပြည့်မြောက်ပါပြီ!';
      showToast('🎉 Kegel လေ့ကျင့်ခန်း ၁၀ ကြိမ် ပြီးဆုံးပါပြီ');
    }
  }, 1000);
}

function saveOfficialIdVault() {
  store.officialIdVault = {
    regNo: document.getElementById('idBirthRegNo')?.value.trim() || '',
    hospital: document.getElementById('idBirthHospital')?.value.trim() || '',
    nrc: document.getElementById('idParentNrc')?.value.trim() || ''
  };
  saveStore();
  showToast('🪪 ကိုယ်ရေးအချက်အလက် ကတ်ပြား သိမ်းဆည်းပြီးပါပြီ');
}

function renderOfficialIdVault() {
  const v = store.officialIdVault || {};
  if (document.getElementById('idBirthRegNo')) document.getElementById('idBirthRegNo').value = v.regNo || '';
  if (document.getElementById('idBirthHospital')) document.getElementById('idBirthHospital').value = v.hospital || '';
  if (document.getElementById('idParentNrc')) document.getElementById('idParentNrc').value = v.nrc || '';
}

function copyOfficialIdVault() {
  const child = getActiveChild();
  const v = store.officialIdVault || {};
  const txt = `👶 အမည်: ${child?.name || '-'} | မွေးသက္ကရာဇ်: ${child?.dob || '-'}
🪪 မွေးစာရင်းအမှတ်: ${v.regNo || '-'}
🏥 မွေးဖွားသည့်ဆေးရုံ: ${v.hospital || '-'}
👨‍👩‍👧 မိဘ NRC: ${v.nrc || '-'}`;
  navigator.clipboard?.writeText(txt);
  showToast('📋 ကိုယ်ရေးအချက်အလက် Copy ကူးပြီးပါပြီ');
}

const TRAVEL_GOBAG_ITEMS = [
  { id: 'gb_docs', label: 'ကာကွယ်ဆေးစာအုပ်၊ OG မှတ်တမ်းစာအုပ်နှင့် မိဘမှတ်ပုံတင်' },
  { id: 'gb_meds', label: 'ပါရာစီတမော အရည်၊ ဒီဂျစ်တယ် သာမိုမီတာ၊ ဓာတ်ဆားထုပ် (ORS)၊ ပလာစတာ' },
  { id: 'gb_feed', label: 'နို့ဗူး၊ နို့မှုန့်ဘူးခွဲ၊ ရေနွေးဓာတ်ဘူးနှင့် ရေကျက်အေးသန့်' },
  { id: 'gb_diaper', label: 'ဒိုက်ပါ အပို ၆–၈ ခု၊ Wet Tissue၊ အမှိုက်အိတ်သေးနှင့် ဒိုက်ပါလောင်ခရင်မ်' },
  { id: 'gb_clothes', label: 'အဝတ်အစား အပို ၃ စုံ၊ အနှီးစောင်ပါး၊ ဦးထုပ်နှင့် ခြေအိတ်' }
];

function toggleTravelGoBag(id) {
  store.travelGoBag = store.travelGoBag || {};
  store.travelGoBag[id] = !store.travelGoBag[id];
  saveStore();
  renderTravelGoBag();
}

function renderTravelGoBag() {
  const box = document.getElementById('travelGoBagBox');
  if (!box) return;
  const done = store.travelGoBag || {};
  box.innerHTML = TRAVEL_GOBAG_ITEMS.map(item => `
    <label style="display:flex; align-items:flex-start; gap:8px; padding:5px 0; border-bottom:1px solid var(--border); cursor:pointer;">
      <input type="checkbox" ${done[item.id] ? 'checked' : ''} onchange="toggleTravelGoBag('${item.id}')" style="margin-top:3px;" />
      <span style="text-decoration:${done[item.id] ? 'line-through' : 'none'}; opacity:${done[item.id] ? '0.65' : '1'};">${item.label}</span>
    </label>
  `).join('');
}

function initV17Suite() {
  renderTwinsQuickSwitcher();
  renderNightShiftSchedule();
  renderBabyShoppingList();
  renderVaccineCountdown();
  renderSiblingComparison();
  renderInteractiveTeethingChart();
  renderPottyTracker();
  renderEarlyScreening();
  renderBirthdayTimeCapsules();
  renderTantrumLogs();
  renderOfficialIdVault();
  renderTravelGoBag();
}


// ===== v18.0 CORE ENGINE: Missing Helpers, IndexedDB Unlimited Storage, SHA-256 PIN, WHO LMS Z-Score/Percentile, Dynamic Vaccines, 7/30-Day Clinical PDF & Weekly Auto-Backup =====

function getNowDateTimeStr() {
  return getLocalDateTimeStr().replace('T', ' ');
}

function getChildAgeMonths(dobStr, refDateStr = null) {
  return getAgeInMonths(dobStr, refDateStr);
}

function createDefaultChild(name, gender, dob, birthWeight = null, blood = 'မသိရသေး', allergy = 'မရှိပါ') {
  return {
    id: 'c_' + Date.now(),
    name,
    gender,
    dob,
    birthWeight: birthWeight ? parseFloat(birthWeight) : null,
    blood,
    allergy,
    photo: null,
    dailyLogs: [],
    growthLogs: [],
    healthLogs: [],
    vaccinesDone: {},
    milestonesDone: {},
    foodTrials: [],
    memoryNotes: [],
    doctorVisits: [],
    jaundiceLogs: [],
    stockItems: [],
    expenseLogs: [],
    bmStash: [],
    abxCourses: [],
    teethErupted: {},
    primaryTeethMap: {},
    pottyLogs: [],
    earlyScreening: {},
    timeCapsules: [],
    tantrumLogs: [],
    postVaccineLogs: []
  };
}

const IDB_NAME = 'YinthwayDB_v18';
const IDB_STORE = 'kv_store';

function openYinthwayIDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = () => resolve(null);
  });
}

async function syncStoreToIDB(dataObj) {
  const db = await openYinthwayIDB();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(dataObj, 'main_store');
  } catch (e) {}
}

async function hydrateFromIDBIfNeeded() {
  const db = await openYinthwayIDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get('main_store');
    req.onsuccess = () => {
      if (req.result && (!store.children || store.children.length === 0) && req.result.children?.length > 0) {
        store = req.result;
        if (store.children.length > 0) renderAll();
      }
      resolve();
    };
    req.onerror = () => resolve();
  });
}

async function hashPinSHA256(pin) {
  if (!window.crypto || !crypto.subtle) return 'fallback_' + pin;
  const bytes = new TextEncoder().encode('yinthway_v18_salt_' + pin);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const WHO_WEIGHT_LMS = {
  boy: {
    0:[0.3487,3.3464,0.14602], 1:[0.2297,4.4709,0.13395], 2:[0.1970,5.5675,0.12385],
    3:[0.1738,6.3762,0.11727], 4:[0.1553,7.0023,0.11316], 5:[0.1395,7.5105,0.11080],
    6:[0.1257,7.9340,0.10958], 9:[0.0918,8.9014,0.10981], 12:[0.0647,9.6479,0.11177],
    18:[0.0235,10.9422,0.11590], 24:[-0.0087,12.1515,0.11942]
  },
  girl: {
    0:[0.3809,3.2322,0.14171], 1:[0.1714,4.1873,0.13724], 2:[0.0962,5.1282,0.13000],
    3:[0.0402,5.8458,0.12619], 4:[-0.0050,6.4237,0.12402], 5:[-0.0430,6.8985,0.12274],
    6:[-0.0756,7.2970,0.12204], 9:[-0.1525,8.2254,0.12174], 12:[-0.2098,8.9481,0.12268],
    18:[-0.2913,10.2266,0.12554], 24:[-0.3481,11.4775,0.12867]
  }
};

function computeWhoZScoreAndPercentile(gender, ageMonths, weightKg) {
  const table = gender === 'girl' ? WHO_WEIGHT_LMS.girl : WHO_WEIGHT_LMS.boy;
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let nearest = keys[0];
  for (const k of keys) if (Math.abs(k - ageMonths) < Math.abs(nearest - ageMonths)) nearest = k;
  const [L, M, S] = table[nearest];
  const z = (Math.pow(weightKg / M, L) - 1) / (L * S);
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  const percentile = Math.round((z > 0 ? 1 - p : p) * 100);
  return { z: +z.toFixed(2), percentile: Math.max(1, Math.min(99, percentile)), median: M };
}

async function loadDynamicVaccines() {
  try {
    const res = await fetch('vaccines.json');
    if (res.ok) {
      const extList = await res.json();
      if (Array.isArray(extList)) {
        extList.forEach(item => {
          if (!MYANMAR_VACCINES.some(v => v.id === item.id)) MYANMAR_VACCINES.push(item);
        });
      }
    }
  } catch (e) {}
  (store.customVaccines || []).forEach(cv => {
    if (!MYANMAR_VACCINES.some(v => v.id === cv.id)) MYANMAR_VACCINES.push(cv);
  });
}

function addCustomVaccineEntry() {
  const name = prompt('ထပ်တိုးလိုသော ကာကွယ်ဆေးအမည် ရိုက်ထည့်ပါ (ဥပမာ - Influenza / Chickenpox):');
  if (!name || !name.trim()) return;
  const months = parseInt(prompt('ထိုးရမည့် အသက် (လ အရေအတွက် ဥပမာ - 12):', '12') || '12', 10);
  const entry = {
    id: 'vc_' + Date.now(),
    ageMonths: isNaN(months) ? 12 : months,
    ageLabel: `အသက် ${isNaN(months) ? 12 : months} လ (အပိုဆောင်း)`,
    name: name.trim()
  };
  store.customVaccines = store.customVaccines || [];
  store.customVaccines.push(entry);
  MYANMAR_VACCINES.push(entry);
  saveStore();
  renderVaccines();
  renderVaccineCountdown();
  showToast('💉 အပိုကာကွယ်ဆေး စာရင်းထည့်သွင်းပြီးပါပြီ');
}

function printDoctorClinicalSummaryPDF(days = 7) {
  const child = getActiveChild();
  if (!child) { showToast('⚠️ ကလေးအချက်အလက် အရင်ရွေးပါ'); return; }
  const cutoff = Date.now() - days * 86400000;
  const dLogs = (child.dailyLogs || []).filter(l => new Date(l.time.replace(' ', 'T')).getTime() >= cutoff);
  const hLogs = (child.healthLogs || []).filter(h => new Date(h.time.replace(' ', 'T')).getTime() >= cutoff);
  const feeds = dLogs.filter(l => l.type.includes('နို့')).length;
  const diapers = dLogs.filter(l => l.type.includes('ဆီး') || l.type.includes('ဝမ်း') || l.type.includes('ဒိုက်ပါ')).length;
  const maxTemp = hLogs.filter(h => h.tempF).sort((a, b) => b.tempF - a.tempF)[0];
  const lastG = (child.growthLogs || []).slice(-1)[0];

  const html = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${days}-Day Clinical Summary - ${child.name}</title>
    <style>body{font-family:'Pyidaungsu',sans-serif;padding:24px;color:#0f172a;line-height:1.55;}h2{color:#0e7490;border-bottom:2px solid #0e7490;padding-bottom:6px;}.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;}.box{border:1px solid #cbd5e1;padding:10px;border-radius:8px;background:#f8fafc;}</style>
    </head><body>
    <h2>🩺 ဆေးခန်းပြသရန် ${days} ရက်စာ ကျန်းမာရေးအကျဉ်းချုပ် (${days}-Day Clinical Summary)</h2>
    <p><strong>အမည်:</strong> ${child.name} | <strong>အသက်:</strong> ${calculateAgeText(child.dob)} | <strong>သွေးအမျိုးအစား:</strong> ${child.blood || '-'} | <strong>ဓာတ်မတည့်မှု:</strong> ${child.allergy || 'မရှိပါ'}</p>
    <div class="grid">
      <div class="box"><strong>🍼 နို့သောက်နှုန်း (${days} ရက်အတွင်း):</strong><br>စုစုပေါင်း ${feeds} ကြိမ် (တစ်နေ့ပျမ်းမျှ ${(feeds / days).toFixed(1)} ကြိမ်)</div>
      <div class="box"><strong>🧷 ဆီး / ဝမ်း အကြိမ်ရေ:</strong><br>စုစုပေါင်း ${diapers} ကြိမ် (တစ်နေ့ပျမ်းမျှ ${(diapers / days).toFixed(1)} ကြိမ်)</div>
      <div class="box"><strong>🌡️ အမြင့်ဆုံး ကိုယ်အပူချိန်:</strong><br>${maxTemp ? `${maxTemp.displayTemp} (${maxTemp.time})` : 'အဖျားမှတ်တမ်း မရှိပါ'}</div>
      <div class="box"><strong>⚖️ နောက်ဆုံး ကိုယ်အလေးချိန်:</strong><br>${lastG?.weight ? `${lastG.weight} kg (${lastG.date})` : (child.birthWeight ? `${child.birthWeight} kg (မွေးစ)` : '-')}</div>
    </div>
    <h3>💊 လတ်တလော တိုက်ထားသော ဆေးဝါးများ</h3>
    <ul>${hLogs.filter(h => h.med).slice(0, 10).map(h => `<li>${h.time} — ${h.med} ${h.displayTemp || ''}</li>`).join('') || '<li>ဆေးမှတ်တမ်း မရှိပါ</li>'}</ul>
    <script>window.onload=function(){window.print();};</script></body></html>`;
  const w = window.open('', '_blank');
  if (w) { w.document.write(html); w.document.close(); }
}

function initV18Suite() {
  hydrateFromIDBIfNeeded();
  loadDynamicVaccines().then(() => {
    if (getActiveChild()) {
      renderVaccines();
      renderVaccineCountdown();
    }
  });
}

window.onload = init;
