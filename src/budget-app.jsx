import { useState, useMemo, useRef } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

/* ─── Data ─── */
const SECTIONS = [
  { id:"income",    label:"收入", color:"#6aaa85", underline:"#88c8a0", bgCircle:"#d8f0e4", iconBg:"#c0e8d0" },
  { id:"expense",   label:"支出", color:"#e8829a", underline:"#f0a8b8", bgCircle:"#fce8ee", iconBg:"#f8d0dc" },
  { id:"savings",   label:"資產", color:"#8898d8", underline:"#a8b8e8", bgCircle:"#e0e8f8", iconBg:"#d0d8f4" },
  { id:"insurance", label:"保險", color:"#c8983a", underline:"#e0b860", bgCircle:"#f8ecd8", iconBg:"#f0deb8" },
  { id:"stock",     label:"股票", color:"#d0607a", underline:"#e89090", bgCircle:"#fce4e0", iconBg:"#f8d0c8" },
];

const SECTION_ICONS = {
  income:    () => (
    <svg viewBox="0 0 80 80" width="52" height="52">
      <ellipse cx="40" cy="56" rx="22" ry="10" fill="rgba(0,0,0,0.06)"/>
      {/* money bag */}
      <path d="M28 38 Q24 28 32 22 Q38 18 42 22 Q50 18 52 28 Q56 36 52 46 Q48 56 40 58 Q32 56 28 46 Z" fill="#e8c860" stroke="#c8a840" strokeWidth="1.5"/>
      <path d="M36 20 Q38 15 40 14 Q42 15 44 20" fill="none" stroke="#c8a840" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="40" cy="40" r="10" fill="rgba(255,255,255,0.35)"/>
      <text x="40" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#a87820">$</text>
    </svg>
  ),
  expense:   () => (
    <svg viewBox="0 0 80 80" width="52" height="52">
      <ellipse cx="40" cy="58" rx="20" ry="8" fill="rgba(0,0,0,0.06)"/>
      {/* piggy bank */}
      <ellipse cx="40" cy="44" rx="20" ry="17" fill="#f8c0c8" stroke="#e898a8" strokeWidth="1.5"/>
      <circle cx="56" cy="38" r="5" fill="#f8c0c8" stroke="#e898a8" strokeWidth="1.5"/>
      {/* ear */}
      <ellipse cx="28" cy="32" rx="5" ry="6" fill="#f8c0c8" stroke="#e898a8" strokeWidth="1.5"/>
      <ellipse cx="28" cy="32" rx="3" ry="4" fill="#f0a0b0"/>
      {/* eyes */}
      <circle cx="36" cy="40" r="2" fill="#7a4040"/>
      <circle cx="36.8" cy="39.2" r="0.7" fill="white"/>
      {/* nose */}
      <ellipse cx="38" cy="46" rx="4" ry="2.5" fill="#f0a0b0"/>
      <circle cx="37" cy="46" r="0.8" fill="#c87888"/>
      <circle cx="39" cy="46" r="0.8" fill="#c87888"/>
      {/* coin slot */}
      <rect x="35" y="29" width="8" height="2.5" rx="1.2" fill="#e898a8"/>
      {/* coin */}
      <circle cx="39" cy="24" r="5" fill="#f0d060" stroke="#d0b040" strokeWidth="1"/>
      <text x="39" y="27" textAnchor="middle" fontSize="7" fontWeight="700" fill="#a08020">$</text>
      {/* legs */}
      <rect x="30" y="59" width="6" height="8" rx="3" fill="#f8c0c8" stroke="#e898a8" strokeWidth="1.2"/>
      <rect x="44" y="59" width="6" height="8" rx="3" fill="#f8c0c8" stroke="#e898a8" strokeWidth="1.2"/>
    </svg>
  ),
  savings:   () => (
    <svg viewBox="0 0 80 80" width="52" height="52">
      <ellipse cx="40" cy="60" rx="22" ry="8" fill="rgba(0,0,0,0.06)"/>
      {/* bank building */}
      <rect x="20" y="42" width="40" height="18" rx="2" fill="#c8d0e8" stroke="#a0a8d0" strokeWidth="1.5"/>
      <rect x="23" y="42" width="5" height="17" fill="#a8b4d8"/>
      <rect x="31" y="42" width="5" height="17" fill="#a8b4d8"/>
      <rect x="39" y="42" width="5" height="17" fill="#a8b4d8"/>
      <rect x="47" y="42" width="5" height="17" fill="#a8b4d8"/>
      {/* roof */}
      <polygon points="18,42 40,24 62,42" fill="#e0e8f8" stroke="#a0a8d0" strokeWidth="1.5"/>
      <rect x="18" y="59" width="44" height="4" rx="2" fill="#a0a8d0"/>
      {/* $ sign */}
      <text x="40" y="36" textAnchor="middle" fontSize="9" fontWeight="800" fill="#6878b8">$</text>
    </svg>
  ),
  insurance: () => (
    <svg viewBox="0 0 80 80" width="52" height="52">
      <ellipse cx="40" cy="62" rx="20" ry="7" fill="rgba(0,0,0,0.06)"/>
      {/* shield */}
      <path d="M40 18 L58 26 L58 44 Q58 58 40 64 Q22 58 22 44 L22 26 Z" fill="#e8c878" stroke="#c8a850" strokeWidth="1.5"/>
      <path d="M40 22 L54 29 L54 44 Q54 55 40 60 Q26 55 26 44 L26 29 Z" fill="#f0d890"/>
      {/* heart */}
      <path d="M40 50 Q34 44 34 40 Q34 36 38 36 Q40 36 40 38 Q40 36 42 36 Q46 36 46 40 Q46 44 40 50 Z" fill="#e87888"/>
    </svg>
  ),
  stock: () => (
    <svg viewBox="0 0 80 80" width="52" height="52">
      <ellipse cx="40" cy="64" rx="22" ry="8" fill="rgba(0,0,0,0.06)"/>
      {/* chart background */}
      <rect x="14" y="18" width="52" height="42" rx="6" fill="#fff0ee" stroke="#f0c0b8" strokeWidth="1.5"/>
      {/* grid lines */}
      <line x1="14" y1="36" x2="66" y2="36" stroke="#f8ddd8" strokeWidth="1"/>
      <line x1="14" y1="48" x2="66" y2="48" stroke="#f8ddd8" strokeWidth="1"/>
      {/* candlestick bars */}
      {/* bar1 up */}
      <line x1="24" y1="28" x2="24" y2="54" stroke="#e87888" strokeWidth="1.5"/>
      <rect x="20" y="34" width="8" height="12" rx="1.5" fill="#e87888"/>
      {/* bar2 down */}
      <line x1="36" y1="24" x2="36" y2="50" stroke="#6aaa85" strokeWidth="1.5"/>
      <rect x="32" y="30" width="8" height="14" rx="1.5" fill="#6aaa85"/>
      {/* bar3 up */}
      <line x1="48" y1="26" x2="48" y2="52" stroke="#e87888" strokeWidth="1.5"/>
      <rect x="44" y="32" width="8" height="10" rx="1.5" fill="#e87888"/>
      {/* bar4 down */}
      <line x1="60" y1="22" x2="60" y2="46" stroke="#6aaa85" strokeWidth="1.5"/>
      <rect x="56" y="26" width="8" height="12" rx="1.5" fill="#6aaa85"/>
      {/* trend arrow up */}
      <path d="M16 56 L32 44 L44 48 L66 30" fill="none" stroke="#d0607a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <polygon points="66,30 60,32 64,38" fill="#d0607a"/>
    </svg>
  ),
};

const BEAR_SVG = () => (
  <svg viewBox="0 0 120 120" width="110" height="110" style={{position:"absolute",right:-8,bottom:-8}}>
    {/* ears */}
    <circle cx="35" cy="38" r="16" fill="#f0e0d0" stroke="#e0c8b8" strokeWidth="1.5"/>
    <circle cx="35" cy="38" r="9" fill="#f8d0c0"/>
    <circle cx="85" cy="38" r="16" fill="#f0e0d0" stroke="#e0c8b8" strokeWidth="1.5"/>
    <circle cx="85" cy="38" r="9" fill="#f8d0c0"/>
    {/* head */}
    <circle cx="60" cy="62" r="38" fill="#f8f0e8" stroke="#e8d8c8" strokeWidth="1.5"/>
    {/* blush */}
    <ellipse cx="42" cy="72" rx="8" ry="5" fill="#f8b8c0" opacity="0.7"/>
    <ellipse cx="78" cy="72" rx="8" ry="5" fill="#f8b8c0" opacity="0.7"/>
    {/* eyes */}
    <ellipse cx="50" cy="60" rx="5" ry="6" fill="#3a2820"/>
    <ellipse cx="70" cy="60" rx="5" ry="6" fill="#3a2820"/>
    <circle cx="52" cy="58" r="2" fill="white"/>
    <circle cx="72" cy="58" r="2" fill="white"/>
    {/* nose */}
    <ellipse cx="60" cy="72" rx="7" ry="5" fill="#e8a0a8"/>
    <ellipse cx="60" cy="71" rx="4" ry="3" fill="#d08090"/>
    {/* mouth */}
    <path d="M54 77 Q60 83 66 77" fill="none" stroke="#c07080" strokeWidth="1.5" strokeLinecap="round"/>
    {/* heart */}
    <path d="M60 94 Q52 86 52 82 Q52 77 57 77 Q60 77 60 80 Q60 77 63 77 Q68 77 68 82 Q68 86 60 94 Z" fill="#f08098"/>
  </svg>
);

const CATEGORIES_INIT = {
  income:    ["💼 薪資","🎁 獎金","📈 投資","🍽️ 愛吃痣","🐸 啾吉小編","💸 其他收入"],
  expense:   ["🍜 餐飲","🛍️ 網拍","🚌 交通","💊 醫療","🎬 娛樂","👶 寶寶","🏠 住家","🍽️ 愛吃痣","🧾 稅金","🧴 生活用品","📱 電話費","🛡️ 保險","🎊 節日","💳 信用卡","❤️ 公益","📈 股票","📦 其他"],
  savings:   ["🏦 第一｜ILEO","🏦 聯邦｜Newnewbank","🏦 永豐｜大戶","🏦 華南｜SNY","🏦 遠銀｜Bankee","🏦 Line Bank","🍼 王道｜寶寶金","🪙 其他"],
  insurance: ["🏥 醫療險","🚗 車險","🏠 壽險","🛡️ 其他保險"],
  stock:     ["🇹🇼 台股","🇺🇸 美股","📊 ETF","🌏 海外股","💹 其他"],
};

// 活存利率資料 (2026年舊戶現行利率，來源：各銀行官網及理財網站)
// isBabyFund: true = 小麥寶寶專屬，不計入個人總資產
const SAVINGS_RATES_INIT = [
  { bank:"🏦 第一｜ILEO",      rate:2.00, expiry:"2026-12-31", freeTransfer:"跨轉10次＋跨提10次", isBabyFund:false, note:"💰 配息日：每月最後一個營業日（遇假日提前至假日首日）｜不分新舊戶，12萬額度內 2%，至2026年底。按日計息×月平均餘額：12萬×2%÷365×當月天數，30天≈$197，31天≈$203，28天≈$184。" },
  { bank:"🏦 聯邦｜Newnewbank", rate:1.50, expiry:"2026-06-30", freeTransfer:"跨轉10次＋跨提10次", isBabyFund:false, note:"💰 配息日：每月21日（牌告利息），優惠加碼利息於21日後3個營業日內補撥｜計息期間：上月21日～當月20日｜舊戶基本1.5%（30萬額度）；完成指定任務可升至4%" },
  { bank:"🏦 永豐｜大戶",       rate:1.50, expiry:"2026-06-30", freeTransfer:"跨轉＋跨提合計20次", isBabyFund:false, note:"💰 配息日：每月21日付息（20日結算，遇假日提前付息）｜新舊戶同享1.5%，30萬額度，至2026/6/30。跨轉次數計算週期：每月16日至次月15日" },
  { bank:"🏦 華南｜SNY",        rate:2.30, expiry:"2026-12-31", freeTransfer:"跨轉20次＋跨提10次", isBabyFund:false, note:"💰 配息日：每月底（具體日期依官方公告）｜新舊戶同享2.3%，10萬額度，完成任一指定任務（如電支消費888元）即可享有。跨轉限APP/網銀" },
  { bank:"🏦 遠銀｜Bankee",     rate:1.435,expiry:"2026-12-31", freeTransfer:"跨轉6次＋跨提6次",   isBabyFund:false, note:"💰 配息日：每月21日｜計息期間：上月21日～當月20日，按日計息｜基本1.435% 無上限無條件；推薦好友開戶可升至2.6%（5萬額度6個月）" },
  { bank:"🏦 Line Bank",        rate:1.50, expiry:"2026-06-30", freeTransfer:"跨轉50次＋跨提8次",  isBabyFund:false, note:"💰 配息日：每月21日前後（口袋帳戶按月付息）｜口袋帳戶1.5%，50萬額度。跨轉50次需前月平均存款達5,000元，為純網銀中跨轉次數最多" },
  { bank:"🍼 王道｜寶寶金",     rate:2.10, expiry:"2026-06-30", freeTransfer:"跨轉10次",           isBabyFund:true,  note:"💰 配息日：每月底（月最後一個計息日）｜小麥寶寶專屬活存金 🐣 舊戶2.1%（20萬額度）；20萬~100萬享1.5%，至2026/6/30" },
];

const PIE_COLORS = ["#f0b0b8","#b8d8c0","#b8c8e8","#f0d8a0","#d8b8d8","#a8d0c8","#f0c8a8","#c8c8e0"];
const PAYMENTS = ["現金","信用卡","轉帳","自動扣款"];
const TODAY = new Date().toISOString().split("T")[0];
const THIS_MONTH = TODAY.slice(0,7);
const fmt = n=>`NT$ ${Number(n).toLocaleString()}`;
const si = id=>SECTIONS.find(s=>s.id===id);

// 性能優化：SECTION_MAP 用 Object 取代 find()
const SECTION_MAP = Object.fromEntries(SECTIONS.map(s=>[s.id,s]));
const siFast = id => SECTION_MAP[id];

// 寶寶金常數（避免魔法字串散落各處）
const BABY_FUND_CAT = "🍼 王道｜寶寶金";

// Icon 常數（避免重複定義）
const ICON_MAP = {
  income: CUSTOM_ICON_收入,
  expense: CUSTOM_ICON_支出,
  savings: CUSTOM_ICON_資產,
  insurance: CUSTOM_ICON_保險,
  stock: CUSTOM_ICON_股票
};

const SAMPLE = [
  {id:1,section:"income",  amount:45000,category:"💼 薪資",   note:"五月薪資",  date:"2026-05-05",payment:"轉帳"},
  {id:2,section:"expense", amount:320,  category:"🍜 餐飲",   note:"午餐便當",  date:"2026-05-06",payment:"現金"},
  {id:3,section:"expense", amount:1200, category:"🛍️ 網拍",  note:"護膚品",    date:"2026-05-08",payment:"信用卡"},
  {id:4,section:"expense", amount:580,  category:"👶 寶寶",   note:"尿布奶粉",  date:"2026-05-12",payment:"現金"},
  {id:52,section:"savings", amount:300000, category:"🏦 永豐｜大戶",          note:"永豐銀行大戶存款",    date:"2020-01-01",payment:"轉帳"},
  {id:5, section:"savings", amount:120000, category:"🏦 第一｜ILEO",          note:"第一銀行 ILEO",      date:"2020-01-01",payment:"轉帳"},
  {id:51,section:"savings", amount:275073, category:"🏦 聯邦｜Newnewbank",    note:"聯邦銀行 Newnewbank", date:"2020-01-01",payment:"轉帳"},
  {id:53,section:"savings", amount:100000, category:"🏦 華南｜SNY",            note:"華南銀行 SNY",        date:"2020-01-01",payment:"轉帳"},
  {id:54,section:"savings", amount:50000,  category:"🏦 遠銀｜Bankee",         note:"遠東銀行 Bankee",     date:"2020-01-01",payment:"轉帳"},
  {id:55,section:"savings", amount:50000,  category:"🏦 Line Bank",            note:"Line Bank 帳戶",      date:"2020-01-01",payment:"轉帳"},
  {id:56,section:"savings", amount:50000,  category:"🍼 王道｜寶寶金",         note:"小麥寶寶活存金（不計入個人資產）", date:"2020-01-01",payment:"轉帳"},
  {id:6,section:"insurance",amount:32000,category:"🏥 醫療險", note:"南山醫療險", date:"2026-05-03",payment:"自動扣款"},
  {id:7,section:"income",  amount:2000, category:"🎁 獎金",   note:"績效獎金",  date:"2026-05-18",payment:"轉帳"},
  {id:8,section:"stock",   amount:58000,category:"🇹🇼 台股",  note:"台積電持倉", date:"2026-05-02",payment:"轉帳"},
  {id:9,section:"stock",   amount:42000,category:"🇺🇸 美股",  note:"NVDA",      date:"2026-05-04",payment:"轉帳"},
];

/* ─── Stock Brokers ─── */
const BROKERS_INIT = [
  { id:"b1", name:"台新證券", emoji:"🟢", color:"#6aaa85", bg:"#e8f8ee" },
  { id:"b2", name:"永豐證券", emoji:"💰", color:"#d06888", bg:"#fce8ee" },
  { id:"b3", name:"國泰證券", emoji:"🟦", color:"#5588cc", bg:"#e0e8f8" },
];

// 每筆股票持倉格式: {id, brokerId, market, code, name, shares, costPrice, currentPrice, note}
const STOCKS_INIT = [
  // 台新證券
  { id:"s1", brokerId:"b1", market:"📊 ETF",   code:"0050",   name:"元大台灣50",    shares:400,  costPrice:34.4,   currentPrice:210.5, note:"投資成本 NT$13,760" },
  { id:"s2", brokerId:"b1", market:"📊 ETF",   code:"006208", name:"富邦台50",      shares:1285, costPrice:75.34,  currentPrice:110.2, note:"投資成本 NT$96,815" },
  { id:"s3", brokerId:"b1", market:"🇹🇼 台股", code:"2330",   name:"台積電",        shares:162,  costPrice:628.09, currentPrice:2235,  note:"投資成本 NT$101,751" },
  // 永豐證券
  { id:"s4", brokerId:"b2", market:"📊 ETF",   code:"0056",   name:"元大高股息",    shares:4000, costPrice:17.45,  currentPrice:44.78, note:"付出成本 NT$69,804" },
  { id:"s5", brokerId:"b2", market:"📊 ETF",   code:"00878",  name:"國泰永續高股息",shares:4000, costPrice:13,     currentPrice:27.43, note:"付出成本 NT$52,003" },
  { id:"s6", brokerId:"b2", market:"🇹🇼 台股", code:"1432",   name:"大魯閣",        shares:1,    costPrice:19,     currentPrice:16,    note:"付出成本 NT$19" },
  { id:"s7", brokerId:"b2", market:"🇹🇼 台股", code:"2330",   name:"台積電",        shares:10,   costPrice:986.4,  currentPrice:2235,  note:"付出成本 NT$9,864" },
  { id:"s8", brokerId:"b2", market:"🇹🇼 台股", code:"2887",   name:"台新新光金",    shares:2458, costPrice:7.9,    currentPrice:24.04, note:"付出成本 NT$19,414" },
  { id:"s9", brokerId:"b2", market:"🇹🇼 台股", code:"6005",   name:"群益證",        shares:1000, costPrice:9.65,   currentPrice:30.91, note:"付出成本 NT$9,652" },
  // 國泰證券
  { id:"s10",brokerId:"b3", market:"📊 ETF",   code:"0050",   name:"元大台灣50",    shares:28,   costPrice:0,      currentPrice:210.5, note:"總損益 +1,736 (+185.67%)；成本待補" },
  { id:"s11",brokerId:"b3", market:"📊 ETF",   code:"0056",   name:"元大高股息",    shares:1300, costPrice:0,      currentPrice:44.78, note:"總損益 +12,658 (+27.58%)；成本待補" },
  { id:"s12",brokerId:"b3", market:"📊 ETF",   code:"006208", name:"富邦台50",      shares:2597, costPrice:0,      currentPrice:110.2, note:"總損益 +280,962 (+96.5%)；成本待補" },
];

const MEMOS_INIT = [
  {id:1,text:"記得繳保費截止日 5/25",done:false,date:"2026-05-15"},
  {id:2,text:"檢查活存利率",done:false,date:"2026-05-10"},
];
/* icons */
const BEAR_INSURANCE_IMG = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-1.jpeg"";

const BEAR_SAVINGS_IMG = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-2.jpeg"";

const BEAR_EXPENSE_IMG = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-3.jpeg"";

const BEAR_INCOME2_IMG = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-4.jpeg"";

const BEAR_INCOME_IMG = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-5.jpeg"";


const BANNER_IMG = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-6.jpeg"";

const CUSTOM_ICON_收入 = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-7.jpeg"";
const CUSTOM_ICON_支出 = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-8.jpeg"";
const CUSTOM_ICON_資產 = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-9.jpeg"";
const CUSTOM_ICON_保險 = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-10.jpeg"";
const CUSTOM_ICON_股票 = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-11.jpeg"";
const CUSTOM_ICON_信用卡 = ""https://raw.githubusercontent.com/kcxian1009/account/main/assets/images/image-12.jpeg"";



/* ── Decorative underline ── */
function Underline({color, type="wave"}) {
  if (type==="wave") return (
    <svg width="90" height="8" viewBox="0 0 90 8" style={{display:"block",marginTop:4}}>
      <path d="M0 4 Q10 0 20 4 Q30 8 40 4 Q50 0 60 4 Q70 8 80 4 Q85 2 90 4" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
  return (
    <svg width="70" height="6" viewBox="0 0 70 6" style={{display:"block",marginTop:4}}>
      <path d="M0 3 Q35 0 70 3" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Record Item ── */
function RecordItem({r, onDelete, onEdit, categories}) {
  const s = siFast(r.section);
  const [expanded, setExpanded] = React.useState(false);
  const [draft, setDraft] = React.useState({amount:r.amount,note:r.note||"",date:r.date,payment:r.payment,category:r.category});
  const [showCalc, setShowCalc] = React.useState(false);
  const [calcDisplay, setCalcDisplay] = React.useState("0");
  const [calcExpr, setCalcExpr] = React.useState("");
  const [calcPrev, setCalcPrev] = React.useState("");
  const [calcOp, setCalcOp] = React.useState("");

  const catList = (categories&&categories[r.section]) || [r.category];

  const save = () => {
    if(!draft.amount||isNaN(draft.amount)||Number(draft.amount)<=0) return;
    onEdit({...r, amount:Number(draft.amount), note:draft.note, date:draft.date, payment:draft.payment, category:draft.category});
    setExpanded(false);
  };

  return (
    <div style={{background:"white",borderRadius:20,marginBottom:9,boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:`1px solid ${expanded?s.color+"44":"rgba(0,0,0,0.04)"}`,overflow:"hidden",transition:"border 0.2s"}}>
      {/* Main row */}
      <div onClick={()=>{setDraft({amount:r.amount,note:r.note||"",date:r.date,payment:r.payment,category:r.category});setExpanded(e=>!e);}} style={{padding:"13px 15px",display:"flex",alignItems:"center",gap:11,cursor:"pointer"}}>
        <div style={{width:42,height:42,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0,background:s.bgCircle}}>{r.category.split(" ")[0]}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:13,fontWeight:600,color:"#4a3828"}}>{r.category.split(" ").slice(1).join(" ")}</div>
          {r.note&&<div style={{fontSize:11,color:"#a09080",marginTop:1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{r.note}</div>}
          <div style={{fontSize:10,color:"#c0b0a0",marginTop:1}}>{r.date} · {r.payment}</div>
        </div>
        <div style={{fontSize:14,fontWeight:700,color:s.color}}>{fmt(r.amount)}</div>
        <div style={{fontSize:11,color:"#c0b0a0",marginLeft:2}}>{expanded?"▲":"▼"}</div>
        <button onClick={e=>{e.stopPropagation();onDelete(r.id);}} style={{background:"none",border:"none",fontSize:13,cursor:"pointer",opacity:0.3,padding:4,color:"#888"}}>✕</button>
      </div>

      {/* Edit panel */}
      {expanded&&(
        <div style={{padding:"0 15px 14px",borderTop:`1px solid ${s.color}22`}}>
          <div style={{fontSize:11,color:s.color,fontWeight:600,marginBottom:10,marginTop:8}}>✏️ 編輯記錄</div>
          {/* Mini Calculator Modal */}
          {showCalc&&(
            <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",zIndex:999,display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={()=>setShowCalc(false)}>
              <div onClick={e=>e.stopPropagation()} style={{background:"white",borderRadius:"24px 24px 0 0",padding:"20px 16px 32px",width:"100%",maxWidth:400,boxShadow:"0 -4px 30px rgba(0,0,0,0.15)"}}>
                <div style={{textAlign:"center",fontSize:13,fontWeight:600,color:"#b0a090",marginBottom:12}}>🧮 計算機</div>
                {/* Display */}
                <div style={{background:"#fef3e4",borderRadius:16,padding:"12px 16px",marginBottom:12,textAlign:"right"}}>
                  <div style={{fontSize:11,color:"#c0a888",minHeight:16}}>{calcExpr||" "}</div>
                  <div style={{fontSize:28,fontWeight:700,color:"#5a4030",marginTop:2}}>{calcDisplay}</div>
                </div>
                {/* Buttons */}
                {[["C","±","%","÷"],["7","8","9","×"],["4","5","6","−"],["1","2","3","＋"],["0",".","⌫","="]].map((row,ri)=>(
                  <div key={ri} style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:8}}>
                    {row.map(k=>{
                      const isOp=["÷","×","−","＋","="].includes(k);
                      const isClear=k==="C";
                      return(
                        <button key={k} onClick={()=>{
                          if(k==="C"){setCalcDisplay("0");setCalcExpr("");setCalcPrev("");setCalcOp("");}
                          else if(k==="⌫"){setCalcDisplay(d=>d.length>1?d.slice(0,-1):"0");}
                          else if(k==="±"){setCalcDisplay(d=>d.startsWith("-")?d.slice(1):"-"+d);}
                          else if(k==="%"){setCalcDisplay(d=>String(parseFloat(d)/100));}
                          else if(["÷","×","−","＋"].includes(k)){
                            setCalcPrev(calcDisplay);
                            setCalcOp(k);
                            setCalcExpr(calcDisplay+" "+k);
                            setCalcDisplay("0");
                          }
                          else if(k==="="){
                            const a=parseFloat(calcPrev||calcDisplay),b=parseFloat(calcDisplay);
                            let res=a;
                            if(calcOp==="＋")res=a+b;
                            else if(calcOp==="−")res=a-b;
                            else if(calcOp==="×")res=a*b;
                            else if(calcOp==="÷")res=b!==0?a/b:0;
                            const rounded=Math.round(res*100)/100;
                            setCalcDisplay(String(rounded));
                            setCalcExpr("");setCalcPrev("");setCalcOp("");
                          }
                          else if(k==="."){setCalcDisplay(d=>d.includes(".")?d:d+".");}
                          else{setCalcDisplay(d=>d==="0"?k:d+k);}
                        }} style={{padding:"14px 0",borderRadius:14,border:"none",fontSize:16,fontWeight:500,cursor:"pointer",fontFamily:"inherit",
                          background:isOp?"#e87888":isClear?"#f0e4d8":"#faf5f0",
                          color:isOp?"white":isClear?"#8a7060":"#4a3828"}}>
                          {k}
                        </button>
                      );
                    })}
                  </div>
                ))}
                <button onClick={()=>{setDraft(d=>({...d,amount:calcDisplay}));setShowCalc(false);}}
                  style={{width:"100%",padding:"13px 0",borderRadius:16,border:"none",background:"#7cc8a0",color:"white",fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginTop:4}}>
                  ✓ 帶入 {calcDisplay}
                </button>
              </div>
            </div>
          )}

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
            {/* Amount */}
            <div>
              <div style={{fontSize:10,color:"#b0a090",marginBottom:3,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <span>金額</span>
                <button onClick={()=>{setCalcDisplay(String(draft.amount||"0"));setCalcExpr("");setCalcPrev("");setCalcOp("");setShowCalc(true);}}
                  style={{background:"none",border:"none",fontSize:14,cursor:"pointer",padding:0,lineHeight:1}}>🧮</button>
              </div>
              <input value={draft.amount} onChange={e=>setDraft(d=>({...d,amount:e.target.value}))}
                style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:10,padding:"8px 10px",fontSize:13,fontFamily:"inherit",color:"#5a4030",outline:"none",boxSizing:"border-box"}}
                type="number" inputMode="decimal"/>
            </div>
            {/* Date */}
            <div>
              <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>日期</div>
              <input value={draft.date} onChange={e=>setDraft(d=>({...d,date:e.target.value}))}
                style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:10,padding:"8px 10px",fontSize:13,fontFamily:"inherit",color:"#5a4030",outline:"none",boxSizing:"border-box"}}
                type="date"/>
            </div>
          </div>
          {/* Category */}
          <div style={{marginBottom:8}}>
            <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>分類</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {catList.map(c=>(
                <button key={c} onClick={()=>setDraft(d=>({...d,category:c}))}
                  style={{padding:"5px 10px",borderRadius:12,border:"none",background:draft.category===c?s.color:s.bgCircle,color:draft.category===c?"white":s.color,fontSize:11,cursor:"pointer",fontFamily:"inherit",fontWeight:draft.category===c?600:400}}>
                  {c.split(" ").slice(1).join(" ")||c}
                </button>
              ))}
            </div>
          </div>
          {/* Payment */}
          <div style={{marginBottom:8}}>
            <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>付款方式</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {["現金","信用卡","轉帳","自動扣款"].map(p=>(
                <button key={p} onClick={()=>setDraft(d=>({...d,payment:p}))}
                  style={{padding:"5px 10px",borderRadius:12,border:"none",background:draft.payment===p?s.color:s.bgCircle,color:draft.payment===p?"white":s.color,fontSize:11,cursor:"pointer",fontFamily:"inherit",fontWeight:draft.payment===p?600:400}}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          {/* Note */}
          <div style={{marginBottom:10}}>
            <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>備註</div>
            <input value={draft.note} onChange={e=>setDraft(d=>({...d,note:e.target.value}))}
              placeholder="選填備註…"
              style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:10,padding:"8px 10px",fontSize:13,fontFamily:"inherit",color:"#5a4030",outline:"none",boxSizing:"border-box"}}/>
          </div>
          {/* Buttons */}
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>setExpanded(false)} style={{flex:1,padding:"9px 0",borderRadius:12,border:"1.5px solid #e8ddd5",background:"white",fontSize:13,color:"#8a7060",cursor:"pointer",fontFamily:"inherit"}}>取消</button>
            <button onClick={save} style={{flex:2,padding:"9px 0",borderRadius:12,border:"none",background:s.color,fontSize:13,color:"white",cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>儲存</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Bottom Nav ── */
function BottomNav({page, setPage, onAdd}) {
  const HomeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 12L12 4L21 12V20C21 20.6 20.6 21 20 21H15V16H9V21H4C3.4 21 3 20.6 3 20V12Z" fill={page==="home"?"#e87888":"#c0b0a8"} stroke={page==="home"?"#e87888":"#c0b0a8"} strokeWidth="0.5"/>
    </svg>
  );
  const StatsIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="14" width="4" height="7" rx="1.5" fill={page==="stats"?"#88b8d8":"#c0b0a8"}/>
      <rect x="10" y="9" width="4" height="12" rx="1.5" fill={page==="stats"?"#88b8d8":"#c0b0a8"}/>
      <rect x="17" y="5" width="4" height="16" rx="1.5" fill={page==="stats"?"#88b8d8":"#c0b0a8"}/>
    </svg>
  );
  const MemoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="3" fill={page==="memo"?"#b8c8e8":"#c0b0a8"}/>
      <rect x="7" y="7" width="10" height="1.8" rx="0.9" fill="white"/>
      <rect x="7" y="11" width="8" height="1.8" rx="0.9" fill="white"/>
      <rect x="7" y="15" width="5" height="1.8" rx="0.9" fill="white"/>
      <rect x="17" y="14" width="3" height="5" rx="0.5" fill="#e8c060" stroke="#c8a040" strokeWidth="0.5"/>
      <line x1="18.5" y1="14" x2="18.5" y2="12" stroke="#c8a040" strokeWidth="1.2"/>
    </svg>
  );
  const CcIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="3" fill={page==="creditcards"?"#e87888":"#c0b0a8"}/>
      <rect x="2" y="9" width="20" height="3" fill="rgba(255,255,255,0.4)"/>
      <rect x="5" y="15" width="5" height="1.5" rx="0.75" fill="rgba(255,255,255,0.6)"/>
    </svg>
  );
  return (
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"rgba(255,253,250,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(0,0,0,0.05)",display:"flex",justifyContent:"space-around",alignItems:"center",padding:"10px 0 20px",zIndex:100,boxShadow:"0 -4px 20px rgba(0,0,0,0.06)"}}>
      <button onClick={()=>setPage("home")} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:"4px 10px"}}>
        <HomeIcon/>
        <span style={{fontSize:9,color:page==="home"?"#e87888":"#b0a098",fontWeight:page==="home"?600:400}}>首頁</span>
      </button>
      <button onClick={()=>setPage("stats")} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:"4px 10px"}}>
        <StatsIcon/>
        <span style={{fontSize:9,color:page==="stats"?"#88b8d8":"#b0a098",fontWeight:page==="stats"?600:400}}>統計</span>
      </button>
      <button onClick={onAdd} style={{width:52,height:52,borderRadius:18,background:"linear-gradient(145deg,#f0a0b8,#e87888)",border:"none",color:"#fff",fontSize:26,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 18px rgba(232,120,136,0.45)",marginTop:-12}}>+</button>
      <button onClick={()=>setPage("creditcards")} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:"4px 10px"}}>
        <CcIcon/>
        <span style={{fontSize:9,color:page==="creditcards"?"#e87888":"#b0a098",fontWeight:page==="creditcards"?600:400}}>信用卡</span>
      </button>
      <button onClick={()=>setPage("memo")} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:"4px 10px"}}>
        <MemoIcon/>
        <span style={{fontSize:9,color:page==="memo"?"#b8c8e8":"#b0a098",fontWeight:page==="memo"?600:400}}>備忘錄</span>
      </button>
    </div>
  );
}

/* ── Decorative floaters ── */
const Floaters = () => (
  <>
    <div style={{position:"absolute",top:18,left:22,fontSize:16,opacity:0.5}}>☁️</div>
    <div style={{position:"absolute",top:12,left:90,fontSize:10,opacity:0.4,color:"#a8d0b8"}}>✦</div>
    <div style={{position:"absolute",top:30,right:130,fontSize:14,opacity:0.45}}>☁️</div>
    <div style={{position:"absolute",bottom:60,left:30,fontSize:10,opacity:0.4,color:"#e8a8b8"}}>✦</div>
    <div style={{position:"absolute",top:60,left:55,fontSize:9,opacity:0.35,color:"#d8c8a8"}}>✦</div>
    <div style={{position:"absolute",bottom:40,right:150,fontSize:8,opacity:0.4,color:"#b8d8c8"}}>❋</div>
  </>
);

function getMonthlyBar(records) {
  const now = new Date();
  return Array.from({length:5},(_,i)=>{
    const d=new Date(now.getFullYear(),now.getMonth()-i,1);
    const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
    return {
      label:`${d.getMonth()+1}月`,
      income: records.filter(r=>r.date.startsWith(key)&&r.section==="income").reduce((s,r)=>s+r.amount,0),
      expense:records.filter(r=>r.date.startsWith(key)&&r.section==="expense").reduce((s,r)=>s+r.amount,0),
    };
  }).reverse();
}

/* ─── Emoji Picker Data ─── */
const EMOJI_GROUPS = [
  { label:"常用", emojis:["📦","💰","💸","🎁","🛍️","🍜","🚌","💊","🎬","🏠","👶","☕","🍱","🍣","🥤","🛒","✈️","🚗","⛽","🐾"] },
  { label:"食物", emojis:["🍜","🍱","🍣","🍕","🍔","🥗","🍰","🧋","☕","🍺","🥩","🍳","🥐","🧁","🍦","🥡","🍤","🍙","🫕","🥘"] },
  { label:"購物", emojis:["🛍️","👗","👟","💄","💅","🧴","🧹","🧺","📱","💻","⌚","👜","🕶️","🎒","🧸","🪞","🛋️","🧻","🪥","🧼"] },
  { label:"交通", emojis:["🚌","🚇","✈️","🚗","🛵","🚲","🚕","🚢","🚁","⛽","🚉","🛺","🚐","🛻","🏍️","🚎","🚤","🛳️","🚞","🚋"] },
  { label:"健康", emojis:["💊","🏥","🩺","💉","🩹","🧘","🏋️","🏃","🚴","⚽","🎾","🏊","🧗","🤸","🏸","🎯","🛁","🪷","🌿","🫁"] },
  { label:"娛樂", emojis:["🎬","🎮","🎵","🎤","📚","🎨","🎭","🎪","🎡","🎢","🎠","🃏","🎯","🎲","🎳","🎸","🎹","🎻","🎺","🥁"] },
  { label:"家庭", emojis:["🏠","🪴","🛋️","🛏️","🪟","🚪","🧹","🪣","💡","🔧","🔌","🧰","🪑","🖼️","🛁","🚿","🪞","🧺","📺","🎄"] },
  { label:"育兒", emojis:["👶","🍼","🧸","🪀","🎠","🚼","👕","🧦","🎒","🖍️","📐","🧩","🪁","🎈","🎀","🛁","🪆","🚂","🦄","🐣"] },
  { label:"財務", emojis:["💰","💳","🏦","📈","📉","💵","🪙","💹","🏧","📊","💼","🧾","📋","✏️","📌","🗂️","🔐","🏛️","📑","🤑"] },
  { label:"其他", emojis:["⭐","✨","🌸","🌈","🎊","🎉","🔑","📦","🎯","💡","🌟","🍀","🦋","🌺","🌙","☀️","❤️","💗","🧡","💛"] },
];

/* ─── Savings Row (editable) ─── */
function SavingsRow({row, balance, annualInterest, monthlyInterest, onSave, color, bg}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({rate: row.rate, expiry: row.expiry, note: row.note, freeTransfer: row.freeTransfer||""});

  const save = () => {
    onSave({rate: parseFloat(draft.rate)||0, expiry: draft.expiry, note: draft.note, freeTransfer: draft.freeTransfer});
    setEditing(false);
  };

  const bankName = row.bank.split(" ").slice(1).join(" ")||row.bank;
  const emoji = row.bank.split(" ")[0];

  return (
    <div style={{background:"white",borderRadius:20,marginBottom:12,boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(136,152,216,0.18)",overflow:"hidden"}}>
      {/* Header row */}
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"13px 14px",background:bg+"66",borderBottom:"1px solid rgba(136,152,216,0.12)"}}>
        <div style={{width:36,height:36,borderRadius:11,background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{emoji}</div>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:700,color:"#5a4030"}}>{bankName}</div>
          <div style={{fontSize:11,color:"#b0a090",marginTop:1}}>存放：{balance>0?fmt(balance):"尚無記錄"}</div>
        </div>
        <button onClick={()=>{setDraft({rate:row.rate,expiry:row.expiry,note:row.note,freeTransfer:row.freeTransfer||""});setEditing(e=>!e);}} style={{padding:"5px 12px",borderRadius:12,background:editing?color:"white",border:`1.5px solid ${color}`,color:editing?"white":color,fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>
          {editing?"✕ 取消":"✎ 編輯"}
        </button>
      </div>

      {/* Stats grid: 5 items */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:0,borderBottom:"1px solid rgba(0,0,0,0.04)"}}>
        {[
          {label:"利率",value:`${row.rate}%`,color:"#8898d8"},
          {label:"年利息",value:balance>0?`NT$${annualInterest.toLocaleString()}`:"—",color:"#6aaa85"},
          {label:"月利息",value:balance>0?`NT$${monthlyInterest.toLocaleString()}`:"—",color:"#e87888"},
        ].map((item,i)=>(
          <div key={i} style={{padding:"10px 8px 8px",borderRight:i<2?"1px solid rgba(0,0,0,0.05)":"none",textAlign:"center"}}>
            <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>{item.label}</div>
            <div style={{fontSize:13,fontWeight:700,color:item.color}}>{item.value}</div>
          </div>
        ))}
      </div>
      {/* Second row: 到期日 + 免費轉帳 */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0}}>
        <div style={{padding:"9px 10px 9px",borderRight:"1px solid rgba(0,0,0,0.05)",textAlign:"center"}}>
          <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>到期日</div>
          <div style={{fontSize:12,fontWeight:600,color:"#c8983a"}}>{row.expiry||"—"}</div>
        </div>
        <div style={{padding:"9px 10px 9px",textAlign:"center"}}>
          <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>🔄 每月免費轉帳</div>
          <div style={{fontSize:12,fontWeight:700,color:"#6aaa85"}}>{row.freeTransfer||"—"}</div>
        </div>
      </div>

      {/* Note */}
      {row.note&&!editing&&<div style={{padding:"8px 14px 12px",fontSize:11,color:"#a09080",borderTop:"1px solid rgba(0,0,0,0.04)",lineHeight:1.6}}>
        📌 {row.note}
      </div>}

      {/* Edit panel */}
      {editing&&<div style={{padding:"14px",borderTop:"1px solid rgba(136,152,216,0.15)",background:"#f8f8ff"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
          <div>
            <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>利率 (%)</div>
            <input type="number" step="0.001" value={draft.rate} onChange={e=>setDraft(d=>({...d,rate:e.target.value}))}
              style={{width:"100%",border:"1.5px solid #c8d0e8",borderRadius:12,padding:"9px 12px",fontSize:14,fontWeight:700,color:"#5a4030",fontFamily:"inherit",outline:"none",background:"white",textAlign:"center"}}/>
          </div>
          <div>
            <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>到期日</div>
            <input type="text" placeholder="如 2026-12-31" value={draft.expiry} onChange={e=>setDraft(d=>({...d,expiry:e.target.value}))}
              style={{width:"100%",border:"1.5px solid #c8d0e8",borderRadius:12,padding:"9px 12px",fontSize:13,color:"#5a4030",fontFamily:"inherit",outline:"none",background:"white"}}/>
          </div>
        </div>
        <div style={{marginBottom:10}}>
          <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>🔄 每月免費轉帳次數</div>
          <input type="text" placeholder="如：跨轉10次＋跨提10次" value={draft.freeTransfer} onChange={e=>setDraft(d=>({...d,freeTransfer:e.target.value}))}
            style={{width:"100%",border:"1.5px solid #a8d8b0",borderRadius:12,padding:"9px 12px",fontSize:13,color:"#5a4030",fontFamily:"inherit",outline:"none",background:"#f0faf4"}}/>
        </div>
        <div style={{marginBottom:12}}>
          <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>備註</div>
          <textarea value={draft.note} onChange={e=>setDraft(d=>({...d,note:e.target.value}))} rows={2}
            style={{width:"100%",border:"1.5px solid #c8d0e8",borderRadius:12,padding:"9px 12px",fontSize:12,color:"#5a4030",fontFamily:"inherit",outline:"none",background:"white",resize:"none",lineHeight:1.6}}/>
        </div>
        {balance>0&&(()=>{
          const previewRate=parseFloat(draft.rate)||0;
          const previewYr=Math.round(balance*(previewRate/100));
          const previewMo=Math.round(previewYr/12);
          return (
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <div style={{flex:1,background:"#e8f8f0",borderRadius:10,padding:"7px 10px",textAlign:"center"}}>
                <div style={{fontSize:10,color:"#6aaa85"}}>試算年利息</div>
                <div style={{fontSize:13,fontWeight:700,color:"#6aaa85"}}>NT$ {previewYr.toLocaleString()}</div>
              </div>
              <div style={{flex:1,background:"#fce8ee",borderRadius:10,padding:"7px 10px",textAlign:"center"}}>
                <div style={{fontSize:10,color:"#e87888"}}>試算月利息</div>
                <div style={{fontSize:13,fontWeight:700,color:"#e87888"}}>NT$ {previewMo.toLocaleString()}</div>
              </div>
            </div>
          );
        })()}
        <button onClick={save} style={{width:"100%",padding:"11px",border:"none",borderRadius:14,background:color,color:"white",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 12px ${color}44`}}>
          ✓ 儲存
        </button>
      </div>}
    </div>
  );
}

/* ─── Emoji Picker Component ─── */
function EmojiPicker({selected, onSelect, color, bgCircle}) {
  const [activeGroup, setActiveGroup] = useState(0);
  return (
    <div style={{background:"#fdf8f4",borderRadius:18,border:`1.5px solid ${color}33`,overflow:"hidden",marginTop:4}}>
      {/* Group tabs */}
      <div style={{display:"flex",overflowX:"auto",borderBottom:`1px solid ${color}22`,scrollbarWidth:"none"}}>
        {EMOJI_GROUPS.map((g,i)=>(
          <button key={i} onClick={()=>setActiveGroup(i)} style={{flexShrink:0,padding:"8px 12px",background:activeGroup===i?bgCircle:"transparent",border:"none",fontSize:11,color:activeGroup===i?color:"#b0a090",cursor:"pointer",fontFamily:"inherit",fontWeight:activeGroup===i?700:400,borderBottom:activeGroup===i?`2px solid ${color}`:"2px solid transparent",whiteSpace:"nowrap"}}>
            {g.label}
          </button>
        ))}
      </div>
      {/* Emoji grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(8,1fr)",gap:2,padding:"10px 8px",maxHeight:160,overflowY:"auto"}}>
        {EMOJI_GROUPS[activeGroup].emojis.map(e=>(
          <button key={e} onClick={()=>onSelect(e)} style={{width:"100%",aspectRatio:"1",borderRadius:10,border:`2px solid ${selected===e?color:"transparent"}`,background:selected===e?bgCircle:"transparent",fontSize:22,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s",lineHeight:1}}>
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Credit Cards Initial Data ─── */
const CREDIT_CARDS_INIT = [
  { id:"cc1", name:"玉山 UBear",  emoji:"🐻", color:"#e87888", dueDay:8,  dueDayType:"next",    note:"" },
  { id:"cc2", name:"台新 GOGO",   emoji:"🟢", color:"#6aaa85", dueDay:null, dueDayType:"current", note:"" },
  { id:"cc3", name:"富邦 Costco", emoji:"🦁", color:"#8898d8", dueDay:null, dueDayType:"current", note:"" },
  { id:"cc4", name:"國泰 Cube",   emoji:"🟦", color:"#5588cc", dueDay:23, dueDayType:"current",  note:"" },
  { id:"cc5", name:"星展 eco",    emoji:"🌿", color:"#5a9a70", dueDay:14, dueDayType:"current", note:"" },
  { id:"cc6", name:"華南 夢時代", emoji:"🛍️", color:"#c8983a", dueDay:null, dueDayType:"current", note:"" },
  { id:"cc7", name:"華南 i網購",  emoji:"🛒", color:"#aa7850", dueDay:null, dueDayType:"current", note:"" },
  { id:"cc8", name:"永豐 大咖",   emoji:"💰", color:"#d06888", dueDay:27, dueDayType:"current",  note:"" },
  { id:"cc9", name:"中信",        emoji:"💳", color:"#7788cc", dueDay:1,  dueDayType:"next",    note:"" },
];

/* ─── Credit Card Wallet Data (詳細資訊冊) ─── */
const CC_WALLET_INIT = [
  {
    id:"w1", name:"玉山 UBear", emoji:"🐻", color:"#e87888", bank:"玉山銀行",
    freq:"常用", cashback:"最高3%", annualFee:"首年免，次年3000元（帳單e化免年費）",
    validUntil:"2026-08-31",
    officialUrl:"https://event.esunbank.com.tw/credit/ubear/index.html",
    tags:["行動支付","網購","影音訂閱","LINE Pay","蝦皮","外送"],
    benefits:[
      { category:"🌐 網購/行動支付", rate:"3%",  limit:"每期上限NT$150", condition:"需綁定帳單e化；含LINE Pay/蝦皮/momo/UberEats等" },
      { category:"🎬 影音訂閱",       rate:"10%", limit:"每期上限NT$100", condition:"Disney+/Netflix/Nintendo/PlayStation 直接綁卡" },
      { category:"💳 一般消費",       rate:"1%",  limit:"無上限",         condition:"需帳單e化+玉山帳戶自動扣繳" },
    ],
    note:"超商/保費/Spotify 不計入網購回饋；逐筆無條件捨去計算"
  },
  {
    id:"w2", name:"台新 GOGO (Richart卡)", emoji:"🟢", color:"#6aaa85", bank:"台新銀行",
    freq:"常用", cashback:"最高3.8%", annualFee:"首年3000元，次年4500元（有條件免）",
    validUntil:"2026-06-30",
    officialUrl:"https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/richart/",
    tags:["行動支付","超商","網購","切換刷","保費","餐飲","交通","Apple Pay"],
    benefits:[
      { category:"📱 Pay著刷（行動支付）", rate:"3.8%", limit:"無上限", condition:"需設定台新帳戶自動扣繳＋數位帳單，切換Pay著刷方案" },
      { category:"🛒 各指定通路",          rate:"3.3%", limit:"無上限", condition:"依切換方案，含超商/美食/網購/交通等7大方案" },
      { category:"🛡️ 保費",               rate:"1.3%", limit:"無上限", condition:"不受卡友身分限制" },
      { category:"💳 一般消費",            rate:"0.3%", limit:"無上限", condition:"基本回饋" },
    ],
    note:"原GoGo卡2025/9/1起整合為Richart切換刷平台；每日只能切換一種方案"
  },
  {
    id:"w3", name:"富邦 Costco聯名卡", emoji:"🦁", color:"#8898d8", bank:"台北富邦銀行",
    freq:"常用", cashback:"最高5%", annualFee:"首年0元，次年1800元（Costco會員可免）",
    validUntil:"2027-12-31",
    officialUrl:"https://www.fubon.com/banking/Personal/credit_card/all_card/Costco/costco.htm",
    tags:["量販店","旅遊","國外消費","保費","Costco","高鐵","台鐵","機票"],
    benefits:[
      { category:"🏬 Costco賣場",    rate:"2%",   limit:"無上限",            condition:"實體門市消費" },
      { category:"🌐 Costco線上",    rate:"3%",   limit:"無上限",            condition:"Costco線上購物" },
      { category:"✈️ 旅遊/國外實體", rate:"5%",   limit:"每月加碼上限NT$600",condition:"需每月1日登錄，限量5萬名" },
      { category:"🚂 高鐵/台鐵",     rate:"6~8%", limit:"依世界卡/鈦金卡別", condition:"前月店外消費滿NT$6000+富邦帳戶扣繳+登錄" },
      { category:"🛡️ 保費",         rate:"0.5%", limit:"無上限",            condition:"或可選12期0利率（擇一）" },
      { category:"💳 店外一般消費",  rate:"1%",   limit:"無上限",            condition:"基本回饋" },
    ],
    note:"需同時為Costco會員；好多金$1折抵Costco消費NT$1"
  },
  {
    id:"w4", name:"國泰 CUBE", emoji:"🟦", color:"#5588cc", bank:"國泰世華銀行",
    freq:"常用", cashback:"最高3.3%", annualFee:"首年免，次年1200元（有條件免）",
    validUntil:"2026-06-30",
    officialUrl:"https://www.cathaybk.com.tw/cathaybk/personal/product/credit-card/cards/cube-card/",
    tags:["行動支付","數位娛樂","旅遊","超商","網購","全支付","無上限","切換刷","影音訂閱"],
    benefits:[
      { category:"🎯 CUBE精選通路", rate:"3%",   limit:"無上限", condition:"登入CUBE APP+持有國泰台幣帳戶；財管貴賓3.3%" },
      { category:"🎬 玩數位",       rate:"3%",   limit:"無上限", condition:"Netflix/Disney+/Google Play/Spotify/Max等" },
      { category:"✈️ 趣旅行/海外",  rate:"3%",   limit:"無上限", condition:"切換趣旅行；JCB版日本賞最高3.5%" },
      { category:"💳 全支付",       rate:"2%",   limit:"無上限", condition:"CUBE卡綁定全支付，至2026/12/31" },
      { category:"💳 一般消費",     rate:"0.3%", limit:"無上限", condition:"基本回饋" },
    ],
    note:"小樹點：1點=NT$1折抵消費；每日只能切換一種權益"
  },
  {
    id:"w5", name:"星展 eco永續卡", emoji:"🌿", color:"#5a9a70", bank:"星展銀行",
    freq:"常用", cashback:"最高10%", annualFee:"首年免，次年800元（有消費即免）",
    validUntil:"2026-12-31",
    officialUrl:"https://www.dbs.com.tw/personal-zh/cards/eco-sustainability-card.page",
    tags:["國外消費","海外旅遊","無上限","綠色通路","電動車","一般消費"],
    benefits:[
      { category:"🌍 日韓泰星美歐海外實體", rate:"5%",  limit:"加碼每期上限600點", condition:"1%無上限+加碼4%；2026/12/31止" },
      { category:"🌱 Tesla/Gogoro/綠色通路", rate:"10%", limit:"加碼每期上限300點", condition:"1%無上限+加碼9%；需每月登錄+消費滿NT$20,001" },
      { category:"💳 國內外一般消費",         rate:"1%",  limit:"無上限",            condition:"現金積點回饋，無須任何條件" },
    ],
    note:"回饋以「現金積點」，1點=NT$1；加碼活動需每月登錄；刷卡金每月前2萬順序計算"
  },
  {
    id:"w6", name:"華南 夢時代聯名卡", emoji:"🛍️", color:"#c8983a", bank:"華南銀行",
    freq:"不常用", cashback:"最高3%", annualFee:"依卡別",
    validUntil:"2026-06-30",
    officialUrl:"https://www.hncb.com.tw/wps/portal/HNCB/card/introduce/othercard/cards_overview/",
    tags:["百貨購物","夢時代","旅遊","機場貴賓室","接送服務"],
    benefits:[
      { category:"🛍️ 夢時代賣場消費", rate:"3%",     limit:"依卡別",       condition:"於夢時代購物中心刷卡享紅利積點加碼" },
      { category:"✈️ 機場貴賓室",      rate:"服務",   limit:"每年6次",      condition:"無限卡：單筆NT$25,000以上國外旅遊（2026/6/30止）" },
      { category:"🚗 小港機場接送",    rate:"服務",   limit:"每年2次單程",  condition:"無限卡：刷全額機票或80%以上旅遊團費" },
      { category:"💳 一般消費",        rate:"0.5~1%", limit:"依紅利積點",   condition:"紅利積點" },
    ],
    note:"含icash/一卡通聯名功能；無限卡享較多旅遊禮遇"
  },
  {
    id:"w7", name:"華南 i網購生活卡", emoji:"🛒", color:"#aa7850", bank:"華南銀行",
    freq:"不常用", cashback:"最高3%", annualFee:"首年免，次年依條件",
    validUntil:"2026-12-31",
    officialUrl:"https://www.hncb.com.tw/wps/portal/HNCB/card/introduce/othercard/cards_overview/",
    tags:["網購","生活消費","行動支付","Apple Pay","LINE Pay"],
    benefits:[
      { category:"🌐 網路購物", rate:"3%", limit:"每期回饋上限依活動", condition:"指定網購平台消費，詳見官網通路" },
      { category:"📱 行動支付", rate:"2%", limit:"依活動期間",         condition:"Apple Pay/LINE Pay等指定行動支付" },
      { category:"💳 一般消費", rate:"1%", limit:"依紅利積點規則",     condition:"紅利積點" },
    ],
    note:"詳細通路條件請參考華南官網；部分活動需登錄"
  },
  {
    id:"w8", name:"永豐 Dacard大戶卡", emoji:"💰", color:"#d06888", bank:"永豐銀行",
    freq:"常用", cashback:"最高5%", annualFee:"首年免，次年依條件（帳單e化即免）",
    validUntil:"2026-06-30",
    officialUrl:"https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/DAWHO.html",
    tags:["悠遊卡","超商","行動支付","全通路","Apple Pay","Google Pay"],
    benefits:[
      { category:"🚇 悠遊卡自動加值", rate:"3~5%", limit:"大戶NT$100/月，大戶Plus NT$500/月", condition:"大戶等級3%；大戶Plus等級（資產100萬以上）享5%" },
      { category:"📱 行動支付(新戶)",  rate:"20%",  limit:"上限NT$500",   condition:"核卡45日內綁定Apple/Google/Samsung/Garmin Pay" },
      { category:"🏪 全通路消費",      rate:"3.5%", limit:"依大戶等級",   condition:"大戶等級現金回饋直入DAWHO數位帳戶；大戶Plus最高5~6%" },
      { category:"💳 一般消費",        rate:"1%",   limit:"無上限",       condition:"基本現金回饋" },
    ],
    note:"回饋以現金存入永豐DAWHO數位帳戶；大戶Plus需平均財富達NT$100萬"
  },
];
/* ══════════════════════════════════════════ MAIN ══════════════════════════════════════════ */
export default function App() {
  const [page,setPage]         = useState("home");
  const [activeSection,setAS]  = useState(null);
  const [records,setRecords]   = useState(SAMPLE);
  const [memos,setMemos]       = useState(MEMOS_INIT);
  const [filterMonth,setFM]    = useState(THIS_MONTH);
  const [toast,setToast]       = useState(null);
  const [memoInput,setMemoInput]= useState("");
  const [confirmDel,setConfirmDel] = useState(null); // {message, onConfirm}
  const [showBackup,setShowBackup] = useState(false);
  const [showScrollTop,setShowScrollTop] = useState(false);
  const [catFilter,setCF]      = useState("全部");
  const [searchQ,setSearchQ]     = useState("");
  const [sortBy,setSortBy]       = useState("date-desc"); // date-desc|date-asc|amount-desc|amount-asc
  const [categories,setCategories] = useState(CATEGORIES_INIT);
  const [savingsRates,setSavingsRates] = useState(SAVINGS_RATES_INIT);
  const [newCatInput,setNewCatInput] = useState("");
  const [newCatEmoji,setNewCatEmoji] = useState("🏦");
  const [showEmojiPicker,setShowEmojiPicker] = useState(false);
  const [editingCats,setEditingCats] = useState(false);
  const [appName,setAppName] = useState("Cathy's Account Book");
  const [editingName,setEditingName] = useState(false);
  const [nameDraft,setNameDraft] = useState("Cathy's Account Book");

  // stats page state
  const [statsView,setStatsView] = useState("year");   // "year" | "month" | "custom"
  const [statsTab,setStatsTab] = useState("overview"); // "overview" | "income" | "expense"
  const [statsYear,setStatsYear] = useState(2026);
  const [statsMonth,setStatsMonth] = useState(5);
  const [customStart,setCustomStart] = useState("2026-01-01");
  const [customEnd,setCustomEnd] = useState(TODAY);
  const [expandedCat,setExpandedCat] = useState(null);
  // credit card state
  const [creditCards,setCreditCards] = useState(CREDIT_CARDS_INIT);
  const [ccWallet,setCcWallet] = useState(CC_WALLET_INIT);
  const [ccWalletFilter,setCcWalletFilter] = useState("全部");
  const [expandedCard,setExpandedCard] = useState(null);
  const [searchTag,setSearchTag] = useState(null);
  const [searchText,setSearchText] = useState("");
  const [ccView,setCcView] = useState("month");       // "year"|"month"|"custom"
  const [ccYear,setCcYear] = useState(2026);
  const [ccMonth,setCcMonth] = useState(Number(TODAY.slice(5,7)));
  const [ccCustomStart,setCcCustomStart] = useState("2026-01-01");
  const [ccCustomEnd,setCcCustomEnd] = useState(TODAY);
  const [ccPayments,setCcPayments] = useState({});    // key: `${cardId}-${year}-${month}` => {paid,amount,note}
  const [editingCC,setEditingCC] = useState(null);    // card id being edited
  const [ccForm,setCcForm] = useState({name:"",emoji:"💳",color:"#e87888",dueDay:"",dueDayType:"current",note:""});
  const [showCcEmojiPicker,setShowCcEmojiPicker] = useState(false);
  // drag reorder
  const [dragIdx,setDragIdx] = useState(null);
  const [dragOverIdx,setDragOverIdx] = useState(null);
  // stock portfolio state
  const [brokers,setBrokers] = useState(BROKERS_INIT);
  const [stocks,setStocks] = useState(STOCKS_INIT);
  const [activeBroker,setActiveBroker] = useState("all");
  const [stockForm,setStockForm] = useState(null);
  const [expandedStock,setExpandedStock] = useState(null);
  const [priceLoading,setPriceLoading] = useState(false);
  const [lastUpdated,setLastUpdated] = useState(null);
  const [showPriceModal,setShowPriceModal] = useState(false);
  const [priceInputs,setPriceInputs] = useState({});

  // 即時抓股價 via Yahoo Finance（GitHub Pages 部署後可用；Claude artifacts 因 CORS 限制需手動）
  const fetchPricesAuto = async () => {
    setPriceLoading(true);
    showToast("更新股價中… ⏳");
    try {
      // 取不重複的代號
      const codes = [...new Set(stocks.map(s=>s.code))];
      const results = await Promise.all(codes.map(async code => {
        const s = stocks.find(x=>x.code===code);
        const isTW = s.market.includes("台股") || s.market.includes("ETF");
        const symbol = isTW ? `${code}.TW` : code;
        try {
          const res = await fetch(
            `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`,
            { signal: AbortSignal.timeout(5000) }
          );
          const data = await res.json();
          const price = data?.chart?.result?.[0]?.meta?.regularMarketPrice;
          return { code, price: price ? Math.round(price*100)/100 : null };
        } catch { return { code, price: null }; }
      }));
      let updated = 0;
      const priceMap = {};
      results.forEach(r=>{ if(r.price) priceMap[r.code]=r.price; });
      if(Object.keys(priceMap).length===0) throw new Error("CORS");
      setStocks(prev=>prev.map(s=>{
        if(priceMap[s.code]){ updated++; return {...s,currentPrice:priceMap[s.code]}; }
        return s;
      }));
      setLastUpdated(new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"}));
      showToast(`已更新 ${updated} 筆現價 ✨`);
    } catch(e) {
      // CORS 或失敗時改開手動輸入
      const init={};
      stocks.forEach(s=>{ if(!init[s.code]) init[s.code]=s.currentPrice; });
      setPriceInputs(init);
      setShowPriceModal(true);
      showToast("自動更新受限，請手動輸入 ✏️");
    } finally {
      setPriceLoading(false);
    }
  };

  // 手動儲存（同代號自動同步）
  const savePrices = () => {
    setStocks(prev=>prev.map(s=>{
      const p=parseFloat(priceInputs[s.code]);
      return p>0 ? {...s,currentPrice:p} : s;
    }));
    setLastUpdated(new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"}));
    setShowPriceModal(false);
    showToast("現價已更新，同代號自動同步 ✨");
  };

  const fetchPrices = fetchPricesAuto;
  const [form,setForm]         = useState({section:"expense",amount:"",category:CATEGORIES_INIT.expense[0],note:"",date:TODAY,payment:"現金"});

  const showToast = m=>{setToast(m);setTimeout(()=>setToast(null),2200);};

  const monthRecords = useMemo(()=>records.filter(r=>r.date.startsWith(filterMonth)),[records,filterMonth]);
  const totals = useMemo(()=>{
    const t={income:0,expense:0,savings:0,insurance:0,stock:0};
    monthRecords.forEach(r=>{if(r.section!=="savings") t[r.section]=(t[r.section]||0)+r.amount;});
    // 資產不受月份篩選，永遠顯示全部；但排除寶寶金
    records.filter(r=>r.section==="savings"&&r.category!==BABY_FUND_CAT).forEach(r=>{t.savings=(t.savings||0)+r.amount;});
    return t;
  },[monthRecords, records]);

  // 資產不受月份篩選，永遠顯示，且按金額大到小排序
  const sectionRecs = useMemo(()=>{
    if(!activeSection) return [];
    if(activeSection==="savings"){
      return [...records.filter(r=>r.section==="savings")].sort((a,b)=>b.amount-a.amount);
    }
    return monthRecords.filter(r=>r.section===activeSection);
  },[monthRecords, records, activeSection]);

  // 資產圓餅圖排除寶寶金
  const pieData = useMemo(()=>{
    const src = activeSection==="savings"
      ? sectionRecs.filter(r=>r.category!==BABY_FUND_CAT)
      : sectionRecs;
    const m={};src.forEach(r=>{m[r.category]=(m[r.category]||0)+r.amount;});
    return Object.entries(m).map(([n,v])=>({name:n,value:v}));
  },[sectionRecs, activeSection]);
  const expPie  = useMemo(()=>{const m={};monthRecords.filter(r=>r.section==="expense").forEach(r=>{m[r.category]=(m[r.category]||0)+r.amount;});return Object.entries(m).map(([n,v])=>({name:n,value:v}));},[monthRecords]);

  const handleAdd = ()=>{
    if(!form.amount||isNaN(form.amount)||Number(form.amount)<=0){showToast("請輸入正確金額 💸");return;}
    setRecords(p=>[{...form,id:Date.now(),amount:Number(form.amount)},...p]);
    setForm(f=>({...f,amount:"",note:""}));
    showToast("新增成功 ✨");
    goTo(activeSection?"section":"home");
  };

  const handleDelete = id=>{ setConfirmDel({message:"刪除後無法復原，確定要刪除這筆記錄嗎？", onConfirm:()=>{setRecords(p=>p.filter(r=>r.id!==id));showToast("已刪除");}}); };
  const handleEdit = updated=>{ setRecords(p=>p.map(r=>r.id===updated.id?updated:r)); showToast("已更新 ✨"); };

  const openAdd = sectionId=>{
    setForm({section:sectionId,amount:"",category:categories[sectionId][0],note:"",date:TODAY,payment:"現金"});
    setEditingCats(false);
    goTo("add");
  };

  const shiftMonth = d=>{
    const [y,m]=filterMonth.split("-").map(Number);
    const nd=new Date(y,m-1+d,1);
    setFM(`${nd.getFullYear()}-${String(nd.getMonth()+1).padStart(2,"0")}`);
  };

  const monthLabel=()=>{const[y,m]=filterMonth.split("-");return `${y}年${parseInt(m)}月`;};
  const s_active = activeSection?siFast(activeSection):null;
  const sectionCats=["全部",...new Set(sectionRecs.map(r=>r.category))];
  const filteredSR=useMemo(()=>{
    let rs=catFilter==="全部"?sectionRecs:sectionRecs.filter(r=>r.category===catFilter);
    if(searchQ.trim()){
      const q=searchQ.trim().toLowerCase();
      rs=rs.filter(r=>
        r.note?.toLowerCase().includes(q)||
        r.category.toLowerCase().includes(q)||
        r.payment?.toLowerCase().includes(q)||
        String(r.amount).includes(q)
      );
    }
    rs=[...rs].sort((a,b)=>{
      if(sortBy==="date-desc") return b.date.localeCompare(a.date);
      if(sortBy==="date-asc")  return a.date.localeCompare(b.date);
      if(sortBy==="amount-desc") return b.amount-a.amount;
      if(sortBy==="amount-asc")  return a.amount-b.amount;
      return 0;
    });
    return rs;
  },[sectionRecs,catFilter,searchQ,sortBy]);

  const scrollRef = useRef(null);

  // 每次換頁自動回到頂部
  const goTo = (newPage) => {
    setPage(newPage);
    setTimeout(()=>{ scrollRef.current?.scrollTo({top:0, behavior:"instant"}); }, 0);
  };

  // 快速新增支出（底部導覽列「+」按鈕共用）
  const openAddNew = () => {
    setAS(null);
    setForm({section:"expense",amount:"",category:categories.expense[0],note:"",date:TODAY,payment:"現金"});
    goTo("add");
  };

  const pendingMemos = memos.filter(m=>!m.done).length;

  return (
    <div style={{fontFamily:"'Noto Sans TC',sans-serif",minHeight:"100vh",background:"#f8f2ec"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{-webkit-text-size-adjust:100%;text-size-adjust:100%;}
        body{background:#f8f2ec;}
        input,select,textarea,button{font-size:max(16px,1em) !important;} input,select,textarea{font-size:16px !important;}
        input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
        input[type=number]{-moz-appearance:textfield;}
        ::-webkit-scrollbar{display:none;}
      `}</style>

      {/* Scroll to Top Button */}
      {showScrollTop&&(
        <div onClick={()=>scrollRef.current?.scrollTo({top:0,behavior:"smooth"})}
          style={{position:"fixed",bottom:90,right:"calc(50% - 215px + 16px)",zIndex:500,width:40,height:40,borderRadius:999,background:"white",boxShadow:"0 4px 16px rgba(0,0,0,0.15)",border:"1px solid #f0e4d8",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"opacity 0.2s"}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5M5 12l7-7 7 7" stroke="#c0783a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}

      {/* Backup Modal */}
      {showBackup&&(
        <div onClick={()=>setShowBackup(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.35)",zIndex:997,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"white",borderRadius:24,padding:"28px 20px 22px",width:320,boxShadow:"0 8px 40px rgba(0,0,0,0.18)"}}>
            <div style={{textAlign:"center",fontSize:36,marginBottom:8}}>🐻</div>
            <div style={{textAlign:"center",fontSize:17,fontWeight:700,color:"#4a3828",marginBottom:4}}>備份 / 還原</div>
            <div style={{textAlign:"center",fontSize:12,color:"#a09080",marginBottom:20}}>匯出 JSON 可保存所有記錄，匯入可還原資料</div>

            {/* Export */}
            <button onClick={()=>{
              const data={records,categories,appName,memos,creditCards,ccPayments,savingsRates,stocks,brokers};
              const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
              const url=URL.createObjectURL(blob);
              const a=document.createElement("a");
              a.href=url;
              a.download=`budget-backup-${new Date().toISOString().slice(0,10)}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }} style={{width:"100%",padding:"13px 0",borderRadius:16,border:"none",background:"#7cc8a0",color:"white",fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:"inherit",marginBottom:10}}>
              ⬇️ 匯出備份
            </button>

            {/* Import */}
            <label style={{display:"block",width:"100%",padding:"13px 0",borderRadius:16,border:"1.5px dashed #d0b8a0",background:"#fdf8f4",color:"#8a7060",fontSize:15,fontWeight:500,cursor:"pointer",fontFamily:"inherit",textAlign:"center",boxSizing:"border-box"}}>
              ⬆️ 匯入還原
              <input type="file" accept=".json" style={{display:"none"}} onChange={e=>{
                const file=e.target.files[0]; if(!file) return;
                const reader=new FileReader();
                reader.onload=ev=>{
                  try{
                    const d=JSON.parse(ev.target.result);
                    if(d.records) setRecords(d.records);
                    if(d.categories) setCategories(d.categories);
                    if(d.appName) {setAppName(d.appName);setNameDraft(d.appName);}
                    if(d.memos) setMemos(d.memos);
                    if(d.creditCards) setCreditCards(d.creditCards);
                    if(d.ccPayments) setCcPayments(d.ccPayments);
                    if(d.savingsRates) setSavingsRates(d.savingsRates);
                    if(d.stocks) setStocks(d.stocks);
                    if(d.brokers) setBrokers(d.brokers);
                    setShowBackup(false);
                    showToast("還原成功 ✨");
                  }catch{showToast("檔案格式錯誤 ❌");}
                };
                reader.readAsText(file);
                e.target.value="";
              }}/>
            </label>

            <button onClick={()=>setShowBackup(false)} style={{width:"100%",marginTop:12,padding:"11px 0",borderRadius:16,border:"1.5px solid #e8ddd5",background:"white",fontSize:14,color:"#8a7060",cursor:"pointer",fontFamily:"inherit"}}>關閉</button>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDel&&(
        <div onClick={()=>setConfirmDel(null)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.35)",zIndex:998,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"white",borderRadius:24,padding:"28px 24px 20px",width:300,boxShadow:"0 8px 40px rgba(0,0,0,0.18)",textAlign:"center"}}>
            <div style={{fontSize:36,marginBottom:12}}>🗑️</div>
            <div style={{fontSize:16,fontWeight:700,color:"#4a3828",marginBottom:8}}>確認刪除</div>
            <div style={{fontSize:13,color:"#8a7060",marginBottom:22,lineHeight:1.6}}>{confirmDel.message}</div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setConfirmDel(null)} style={{flex:1,padding:"11px 0",borderRadius:14,border:"1.5px solid #e8ddd5",background:"white",fontSize:14,color:"#8a7060",cursor:"pointer",fontFamily:"inherit",fontWeight:500}}>取消</button>
              <button onClick={()=>{confirmDel.onConfirm();setConfirmDel(null);}} style={{flex:1,padding:"11px 0",borderRadius:14,border:"none",background:"#e87888",fontSize:14,color:"white",cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>刪除</button>
            </div>
          </div>
        </div>
      )}
            {toast&&<div style={{position:"fixed",top:28,left:"50%",transform:"translateX(-50%)",background:"rgba(80,50,40,0.9)",color:"#fff",padding:"10px 22px",borderRadius:22,fontSize:13,zIndex:999,whiteSpace:"nowrap",pointerEvents:"none",boxShadow:"0 4px 16px rgba(0,0,0,0.15)"}}>{toast}</div>}

      <div ref={scrollRef} onScroll={e=>setShowScrollTop(e.target.scrollTop>300)} style={{maxWidth:430,margin:"0 auto",minHeight:"100vh",paddingBottom:90,overflowY:"auto",height:"100vh",position:"relative"}}>

        {/* ══════ HOME ══════ */}
        {page==="home"&&<>
          {/* Top bar */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"52px 20px 10px"}}>
            <div style={{width:38}}/>
            {editingName
              ? <input autoFocus value={nameDraft} onChange={e=>setNameDraft(e.target.value)}
                  onBlur={()=>{setAppName(nameDraft||"My Account Book");setEditingName(false);}}
                  onKeyDown={e=>{if(e.key==="Enter"){setAppName(nameDraft||"My Account Book");setEditingName(false);}if(e.key==="Escape"){setNameDraft(appName);setEditingName(false);}}}
                  style={{fontSize:14,fontWeight:500,color:"#8a7060",letterSpacing:0.5,border:"none",borderBottom:"1.5px solid #e0b090",background:"transparent",outline:"none",textAlign:"center",width:180,fontFamily:"inherit"}}/>
              : <div onClick={()=>{setNameDraft(appName);setEditingName(true);}}
                  style={{fontSize:14,fontWeight:500,color:"#8a7060",letterSpacing:0.5,cursor:"pointer",borderBottom:"1px dashed #d0b8a0",paddingBottom:1}}
                >{appName} ✏️</div>
            }
            <div onClick={()=>setShowBackup(true)} style={{width:38,height:38,borderRadius:14,background:"#f0e4d4",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,cursor:"pointer"}}>🐻</div>
          </div>

          {/* Banner */}
          <div style={{margin:"10px 16px 0",borderRadius:20,overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,0.07)"}}>
            <img src={BANNER_IMG} alt="banner" style={{width:"100%",display:"block"}}/>
          </div>

          {/* Memo row */}
          <div onClick={()=>goTo("memo")} style={{margin:"2px 16px 14px",background:"white",borderRadius:20,padding:"14px 18px",display:"flex",alignItems:"center",gap:10,cursor:"pointer",boxShadow:"0 2px 12px rgba(0,0,0,0.04)",border:"1px solid rgba(0,0,0,0.03)"}}>
            <span style={{fontSize:20}}>🗓️</span>
            <span style={{fontSize:15,fontWeight:500,color:"#6a5040"}}>備忘錄</span>
            <span style={{background:"#e87888",color:"#fff",borderRadius:20,fontSize:11,fontWeight:700,padding:"2px 9px",marginLeft:2}}>{pendingMemos}</span>
            <span style={{marginLeft:"auto",fontSize:16,color:"#c0a888"}}>›</span>
          </div>

          {/* 6格等大 grid — 3欄 × 2列，只顯示 icon + 名稱 */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,padding:"0 16px 16px"}}>
            {SECTIONS.map(s=>{
              const iconMap=ICON_MAP;
              return (
                <div key={s.id} onClick={()=>{
                  if(s.id==="stock"){ goTo("stockbook"); return; }
                  setAS(s.id);setCF("全部");setSearchQ("");setSortBy("date-desc");goTo("section");
                }}
                  style={{background:"white",borderRadius:20,padding:"16px 8px 14px",cursor:"pointer",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)",display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
                  <img src={iconMap[s.id]} alt={s.label} style={{width:60,height:60,objectFit:"contain"}}/>
                  <div style={{fontSize:13,fontWeight:600,color:"#6a5040",textAlign:"center"}}>{s.label}</div>
                </div>
              );
            })}
            {/* 第6格：信用卡 */}
            <div onClick={()=>goTo("creditcards")}
              style={{background:"white",borderRadius:20,padding:"16px 8px 14px",cursor:"pointer",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)",display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
              <img src={CUSTOM_ICON_信用卡} alt="信用卡" style={{width:60,height:60,objectFit:"contain"}}/>
              <div style={{fontSize:13,fontWeight:600,color:"#6a5040",textAlign:"center"}}>信用卡</div>
            </div>
          </div>

          <BottomNav page={page} setPage={p=>{setAS(null);goTo(p);}} onAdd={openAddNew}/>
        </>}

        {/* ══════ SECTION ══════ */}
        {page==="section"&&s_active&&<>
          {/* Top nav bar */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"52px 16px 10px"}}>
            <button onClick={()=>goTo("home")} style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:18,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>‹</button>
            <div style={{fontSize:16,fontWeight:700,color:"#5a4030"}}>{s_active.label} 帳戶</div>
            <button onClick={()=>goTo("managecats")} style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,padding:"7px 12px",fontSize:12,cursor:"pointer",color:"#8a7060",fontFamily:"inherit",fontWeight:600,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>✎ 管理分類</button>
          </div>

          {/* Summary card */}
          <div style={{margin:"4px 16px 0",background:"#fef3e4",borderRadius:24,padding:"18px 20px",boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)",display:"flex",alignItems:"center",gap:16}}>
            <img src={activeSection==="income"?BEAR_INCOME2_IMG:activeSection==="expense"?BEAR_EXPENSE_IMG:activeSection==="savings"?BEAR_SAVINGS_IMG:activeSection==="insurance"?BEAR_INSURANCE_IMG:BEAR_INCOME_IMG} alt="bear" style={{width:120,height:120,objectFit:"contain",flexShrink:0}}/>
            <div style={{flex:1}}>
              {activeSection!=="savings"&&<div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
                <button onClick={()=>shiftMonth(-1)} style={{background:"none",border:"none",fontSize:16,color:"#c0a888",cursor:"pointer",padding:"0 2px"}}>‹</button>
                <div style={{fontSize:12,color:"#a09080",fontWeight:500}}>{monthLabel()}</div>
                <button onClick={()=>shiftMonth(1)} style={{background:"none",border:"none",fontSize:16,color:"#c0a888",cursor:"pointer",padding:"0 2px"}}>›</button>
              </div>}
              <div style={{fontSize:11,color:"#b0a090",marginBottom:2}}>{activeSection==="savings"?"個人持有總資產":"本月"+s_active.label+"總額"}</div>
              <div style={{fontSize:26,fontWeight:700,color:s_active.color,lineHeight:1.2}}>
                {activeSection==="savings"
                  ? fmt(sectionRecs.filter(r=>r.category!==BABY_FUND_CAT).reduce((a,r)=>a+r.amount,0))
                  : fmt(sectionRecs.reduce((a,r)=>a+r.amount,0))}
              </div>
              {activeSection==="savings"&&(()=>{
                const babyAmt=sectionRecs.filter(r=>r.category===BABY_FUND_CAT).reduce((a,r)=>a+r.amount,0);
                return babyAmt>0&&<div style={{marginTop:4,fontSize:11,color:"#8a5040"}}>🍼 寶寶金 {fmt(babyAmt)}（另計）</div>;
              })()}
            </div>
          </div>

          {activeSection==="savings"&&<div style={{textAlign:"center",padding:"8px 16px 0",fontSize:11,color:"#a8b8d8"}}>
            📌 資產為固定持有，不受月份篩選影響
          </div>}

          {/* Pie */}
          {pieData.length>0&&<div style={{background:"white",borderRadius:24,padding:"18px 18px 14px",margin:"12px 16px 0",boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)"}}>
            <div style={{fontSize:13,fontWeight:600,color:"#b0a090",marginBottom:4}}>{s_active.label}組成</div>
            <div style={{position:"relative",display:"flex",justifyContent:"center",alignItems:"center"}}>
              <ResponsiveContainer width="100%" height={160} style={{position:"relative",zIndex:1}}>
                <PieChart><Pie data={pieData} cx="50%" cy="50%" outerRadius={65} innerRadius={35} dataKey="value" paddingAngle={3}>
                  {pieData.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]}/>)}
                </Pie><Tooltip formatter={v=>fmt(v)}/></PieChart>
              </ResponsiveContainer>
              <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",pointerEvents:"none",zIndex:0}}>
                {(()=>{
                  const iconMap=ICON_MAP;
                  const src=iconMap[activeSection];
                  return src
                    ? <img src={src} style={{width:46,height:46,objectFit:"contain"}}/>
                    : <span style={{fontSize:22}}>💰</span>;
                })()}
              </div>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:4}}>
              {pieData.map((d,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#9a8878"}}>
                  <div style={{width:9,height:9,borderRadius:3,background:PIE_COLORS[i%PIE_COLORS.length],flexShrink:0}}/>
                  <span>{d.name.split(" ").slice(-1)[0]}</span>
                  <span style={{fontWeight:600,color:"#6a5040"}}>{fmt(d.value)}</span>
                </div>
              ))}
            </div>
          </div>}

          {/* Add button */}
          <div style={{padding:"12px 16px 6px",display:"flex",gap:10}}>
            <button onClick={()=>openAdd(activeSection)} style={{flex:1,padding:"8px 0",border:"none",borderRadius:16,fontSize:10,fontWeight:700,color:"#fff",cursor:"pointer",fontFamily:"inherit",background:s_active.color,boxShadow:`0 4px 16px ${s_active.color}44`}}>
              ＋ 新增{s_active.label}
            </button>
            {activeSection==="savings"&&(
              <button onClick={()=>goTo("savingstable")} style={{padding:"10px 14px",border:`1.5px solid ${s_active.color}`,borderRadius:16,fontSize:10,fontWeight:700,color:s_active.color,cursor:"pointer",fontFamily:"inherit",background:s_active.bgCircle,whiteSpace:"nowrap"}}>
                📊 活存試算
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div style={{display:"flex",gap:7,overflowX:"auto",padding:"4px 16px 10px"}}>
            {sectionCats.map(c=>(
              <button key={c} onClick={()=>setCF(c)} style={{flexShrink:0,padding:"2px 8px",borderRadius:14,border:"none",background:catFilter===c?s_active.color:s_active.bgCircle,color:catFilter===c?"white":s_active.color,fontSize:7,cursor:"pointer",fontFamily:"inherit",fontWeight:catFilter===c?600:400,whiteSpace:"nowrap",transition:"all 0.15s"}}>
                {c==="全部"?c:c.split(" ").slice(-1)[0]}
              </button>
            ))}
          </div>

          {/* Search + Sort bar */}
          <div style={{padding:"0 16px 10px",display:"flex",gap:8,alignItems:"center"}}>
            <div style={{flex:1,position:"relative",display:"flex",alignItems:"center"}}>
              <svg style={{position:"absolute",left:10,pointerEvents:"none"}} width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="#c0a888" strokeWidth="2"/><path d="M16.5 16.5L21 21" stroke="#c0a888" strokeWidth="2" strokeLinecap="round"/></svg>
              <input
                value={searchQ}
                onChange={e=>setSearchQ(e.target.value)}
                placeholder="搜尋備註、分類、金額…"
                style={{width:"100%",paddingLeft:28,paddingRight:searchQ?26:10,paddingTop:6,paddingBottom:6,border:"1.5px solid #f0e4d8",borderRadius:11,fontSize:11,fontFamily:"inherit",color:"#5a4030",background:"white",outline:"none",boxSizing:"border-box"}}
              />
              {searchQ&&<button onClick={()=>setSearchQ("")} style={{position:"absolute",right:8,background:"none",border:"none",fontSize:14,color:"#c0a888",cursor:"pointer",padding:0,lineHeight:1}}>✕</button>}
            </div>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)}
              style={{flexShrink:0,padding:"7px 10px",border:"1.5px solid #f0e4d8",borderRadius:12,fontSize:11,fontFamily:"inherit",color:"#8a7060",background:"white",outline:"none",cursor:"pointer"}}>
              <option value="date-desc">日期 ↓</option>
              <option value="date-asc">日期 ↑</option>
              <option value="amount-desc">金額 ↓</option>
              <option value="amount-asc">金額 ↑</option>
            </select>
          </div>

          <div style={{padding:"0 16px"}}>
            {filteredSR.length===0&&<div style={{textAlign:"center",padding:"36px",color:"#c0b0a0",fontSize:14}}>{searchQ?"🔍 找不到符合的記錄":"🌸 沒有記錄"}</div>}
            {searchQ&&filteredSR.length>0&&<div style={{fontSize:11,color:"#b0a090",marginBottom:8}}>找到 {filteredSR.length} 筆記錄</div>}
            {filteredSR.map(r=><RecordItem key={r.id} r={r} onDelete={handleDelete} onEdit={handleEdit} categories={categories}/>)}
          </div>

          <BottomNav page={page} setPage={p=>{if(p==="home")goTo("home");else if(p==="stats")goTo("stats");else if(p==="memo")goTo("memo");}} onAdd={()=>openAdd(activeSection)}/>
        </>}

        {/* ══════ MANAGE CATS ══════ */}
        {page==="managecats"&&s_active&&(()=>{
          const addCat = ()=>{
            const name = newCatInput.trim();
            if(!name){showToast("請輸入分類名稱");return;}
            const full = `${newCatEmoji} ${name}`;
            setCategories(prev=>({...prev,[activeSection]:[...prev[activeSection],full]}));
            setNewCatInput("");
            setNewCatEmoji("📦");
            setShowEmojiPicker(false);
            showToast("分類已新增 ✨");
          };
          return <>
          <div style={{display:"flex",alignItems:"center",padding:"48px 16px 16px",background:"white",borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
            <button onClick={()=>{setShowEmojiPicker(false);goTo("section");}} style={{background:"none",border:"none",fontSize:24,cursor:"pointer",color:"#c0a888",width:36}}>‹</button>
            <div style={{flex:1,textAlign:"center"}}>
              <div style={{fontSize:17,fontWeight:700,color:"#5a4030"}}>管理分類</div>
              <div style={{fontSize:12,color:s_active.color,marginTop:2,fontWeight:600}}>{s_active.label}</div>
            </div>
            <div style={{width:36}}/>
          </div>

          <div style={{padding:"16px 16px 100px"}}>

            {/* ── Add new card ── */}
            <div style={{background:"white",borderRadius:22,padding:18,marginBottom:16,boxShadow:"0 2px 14px rgba(0,0,0,0.06)",border:"1px solid rgba(0,0,0,0.05)"}}>
              <div style={{fontSize:13,fontWeight:600,color:"#b0a090",marginBottom:14,letterSpacing:0.5}}>新增分類</div>

              {/* emoji + name row */}
              <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:12}}>
                {/* Emoji trigger */}
                <button onClick={()=>setShowEmojiPicker(p=>!p)} style={{width:52,height:52,borderRadius:16,background:s_active.bgCircle,border:`2px solid ${showEmojiPicker?s_active.color:s_active.underline}`,fontSize:24,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.2s"}}>
                  {newCatEmoji}
                </button>
                {/* Name input */}
                <input
                  value={newCatInput}
                  onChange={e=>setNewCatInput(e.target.value)}
                  placeholder="分類名稱，如：咖啡"
                  onKeyDown={e=>{if(e.key==="Enter") addCat();}}
                  style={{flex:1,border:`1.5px solid ${s_active.underline}`,borderRadius:14,padding:"13px 14px",fontSize:15,fontFamily:"inherit",color:"#5a4030",background:s_active.bgCircle,outline:"none"}}
                />
                <button onClick={addCat} style={{width:52,height:52,borderRadius:16,background:s_active.color,border:"none",color:"#fff",fontSize:22,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:`0 3px 14px ${s_active.color}55`}}>+</button>
              </div>

              {/* Preview */}
              {newCatInput.trim()&&<div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",background:s_active.bgCircle,borderRadius:12,marginBottom:12,border:`1px dashed ${s_active.underline}`}}>
                <span style={{fontSize:13,color:"#b0a090"}}>預覽：</span>
                <div style={{display:"inline-flex",alignItems:"center",gap:6,background:s_active.iconBg,borderRadius:10,padding:"5px 12px",fontSize:13,fontWeight:600,color:"#5a4030"}}>
                  {newCatEmoji} {newCatInput.trim()}
                </div>
              </div>}

              {/* Emoji picker panel */}
              {showEmojiPicker&&<EmojiPicker
                selected={newCatEmoji}
                onSelect={e=>{setNewCatEmoji(e);setShowEmojiPicker(false);}}
                color={s_active.color}
                bgCircle={s_active.bgCircle}
              />}
            </div>

            {/* ── Current cats list ── */}
            <div style={{background:"white",borderRadius:22,padding:18,boxShadow:"0 2px 14px rgba(0,0,0,0.06)",border:"1px solid rgba(0,0,0,0.05)"}}>
              <div style={{fontSize:13,fontWeight:600,color:"#b0a090",marginBottom:6,letterSpacing:0.5,display:"flex",justifyContent:"space-between"}}>
                <span>目前分類（{categories[activeSection].length} 個）</span>
                <span style={{fontSize:11,color:"#c0b0a0"}}>↕ 可上下移動排序</span>
              </div>
              <div style={{fontSize:11,color:"#c8b8a8",marginBottom:12}}>長按 ☰ 拖動，或點 ↑↓ 調整順序</div>
              {categories[activeSection].length===0&&<div style={{textAlign:"center",padding:"20px",color:"#c0b0a0",fontSize:13}}>還沒有分類，快新增一個吧！</div>}
              {categories[activeSection].map((cat,idx)=>{
                const parts = cat.split(" ");
                const emoji = parts[0];
                const name = parts.slice(1).join(" ")||cat;
                const total = categories[activeSection].length;
                const moveUp = ()=>{
                  if(idx===0) return;
                  setCategories(prev=>{
                    const arr=[...prev[activeSection]];
                    [arr[idx-1],arr[idx]]=[arr[idx],arr[idx-1]];
                    return {...prev,[activeSection]:arr};
                  });
                };
                const moveDown = ()=>{
                  if(idx===total-1) return;
                  setCategories(prev=>{
                    const arr=[...prev[activeSection]];
                    [arr[idx+1],arr[idx]]=[arr[idx],arr[idx+1]];
                    return {...prev,[activeSection]:arr};
                  });
                };
                const isDraggingOver = dragOverIdx===idx && dragIdx!==null && dragIdx!==idx;
                return (
                  <div key={cat+idx}
                    draggable
                    onDragStart={()=>setDragIdx(idx)}
                    onDragOver={e=>{e.preventDefault();setDragOverIdx(idx);}}
                    onDragEnd={()=>{
                      if(dragIdx!==null && dragOverIdx!==null && dragIdx!==dragOverIdx){
                        setCategories(prev=>{
                          const arr=[...prev[activeSection]];
                          const [removed]=arr.splice(dragIdx,1);
                          arr.splice(dragOverIdx,0,removed);
                          return {...prev,[activeSection]:arr};
                        });
                      }
                      setDragIdx(null); setDragOverIdx(null);
                    }}
                    style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:isDraggingOver?`${s_active.bgCircle}cc`:dragIdx===idx?"rgba(0,0,0,0.04)":idx%2===0?s_active.bgCircle:"rgba(255,255,255,0.6)",borderRadius:14,marginBottom:7,border:isDraggingOver?`2px solid ${s_active.color}`:`1px solid ${s_active.underline}22`,transition:"all 0.15s",cursor:"grab"}}>
                    {/* drag handle */}
                    <div style={{fontSize:14,color:"#c0b0a0",cursor:"grab",padding:"0 2px",userSelect:"none"}}>☰</div>
                    <div style={{width:34,height:34,borderRadius:11,background:s_active.iconBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>
                      {emoji}
                    </div>
                    <span style={{flex:1,fontSize:13,color:"#5a4030",fontWeight:500}}>{name}</span>
                    {/* up/down */}
                    <div style={{display:"flex",flexDirection:"column",gap:2}}>
                      <button onClick={moveUp} disabled={idx===0} style={{width:22,height:22,borderRadius:7,background:idx===0?"#f5f0ee":"#f0e8e0",border:"none",color:idx===0?"#d0c0b8":"#a08070",fontSize:11,cursor:idx===0?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>▲</button>
                      <button onClick={moveDown} disabled={idx===total-1} style={{width:22,height:22,borderRadius:7,background:idx===total-1?"#f5f0ee":"#f0e8e0",border:"none",color:idx===total-1?"#d0c0b8":"#a08070",fontSize:11,cursor:idx===total-1?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>▼</button>
                    </div>
                    <button
                      onClick={()=>{
                        if(categories[activeSection].length<=1){showToast("至少保留一個分類");return;}
                        setConfirmDel({message:"確定要刪除這個分類嗎？", onConfirm:()=>{setCategories(prev=>({...prev,[activeSection]:prev[activeSection].filter((_,i)=>i!==idx)}));showToast("已刪除");}});
                      }}
                      style={{width:30,height:30,borderRadius:10,background:"#fff0ee",border:"1.5px solid #f8d0d0",color:"#e87888",fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontWeight:700}}>×</button>
                  </div>
                );
              })}
            </div>
          </div>
        </>})()}

        {/* ══════ SAVINGS TABLE ══════ */}
        {page==="savingstable"&&(()=>{
          const sColor = "#8898d8";
          const sBg = "#e0e8f8";
          const balanceMap = {};
          records.filter(r=>r.section==="savings").forEach(r=>{
            balanceMap[r.category]=(balanceMap[r.category]||0)+r.amount;
          });
          // 分開：個人 vs 寶寶金
          const personalRates = savingsRates.filter(r=>!r.isBabyFund);
          const babyRates     = savingsRates.filter(r=>r.isBabyFund);

          const totalBalance   = personalRates.reduce((s,r)=>{const b=balanceMap[r.bank]||0;return s+b;},0);
          const totalAnnual    = Math.round(personalRates.reduce((s,r)=>{const b=balanceMap[r.bank]||0;return s+b*(r.rate/100);},0));
          const totalMonthly   = Math.round(totalAnnual/12);
          const totalDailyApprox = Math.round(totalAnnual/365);
          const blendedRate    = totalBalance>0 ? ((totalAnnual/totalBalance)*100).toFixed(3) : "0.000";

          const babyBalance  = babyRates.reduce((s,r)=>{const b=balanceMap[r.bank]||0;return s+b;},0);
          const babyAnnual   = Math.round(babyRates.reduce((s,r)=>{const b=balanceMap[r.bank]||0;return s+b*(r.rate/100);},0));
          const babyMonthly  = Math.round(babyAnnual/12);

          return <>
          <div style={{display:"flex",alignItems:"center",padding:"48px 16px 16px",background:"white",borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
            <button onClick={()=>goTo("section")} style={{background:"none",border:"none",fontSize:24,cursor:"pointer",color:"#c0a888",width:36}}>‹</button>
            <div style={{flex:1,textAlign:"center"}}>
              <div style={{fontSize:17,fontWeight:700,color:"#5a4030"}}>📊 活存試算表</div>
              <div style={{fontSize:11,color:"#8898d8",marginTop:2}}>2026年舊戶利率 · 點列可編輯</div>
            </div>
            <div style={{width:36}}/>
          </div>

          <div style={{padding:"12px 12px 100px"}}>

            {/* ── 個人活存大卡 ── */}
            <div style={{background:"linear-gradient(135deg,#e8ecf8,#dce4f4)",borderRadius:22,padding:"18px 18px 16px",marginBottom:14,border:"1px solid rgba(136,152,216,0.25)",boxShadow:"0 4px 20px rgba(136,152,216,0.15)"}}>
              <div style={{fontSize:12,fontWeight:600,color:"#8898d8",letterSpacing:1,marginBottom:14}}>✦ 個人活存綜合試算</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:14}}>
                <div>
                  <div style={{fontSize:11,color:"#a0a8c8",marginBottom:4}}>個人活存總金額</div>
                  <div style={{fontSize:24,fontWeight:700,color:"#5a6080"}}>{fmt(totalBalance)}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:11,color:"#a0a8c8",marginBottom:4}}>加權平均利率</div>
                  <div style={{fontSize:22,fontWeight:700,color:"#8898d8"}}>{blendedRate}%</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                <div style={{background:"rgba(255,255,255,0.7)",borderRadius:14,padding:"11px 8px",textAlign:"center",border:"1px solid rgba(106,170,133,0.2)"}}>
                  <div style={{fontSize:10,color:"#6aaa85",fontWeight:600,marginBottom:4}}>📅 每日利息</div>
                  <div style={{fontSize:13,fontWeight:700,color:"#6aaa85"}}>NT$ {totalDailyApprox.toLocaleString()}</div>
                </div>
                <div style={{background:"rgba(255,255,255,0.7)",borderRadius:14,padding:"11px 8px",textAlign:"center",border:"1px solid rgba(232,120,136,0.2)"}}>
                  <div style={{fontSize:10,color:"#e87888",fontWeight:600,marginBottom:4}}>🗓️ 每月利息</div>
                  <div style={{fontSize:15,fontWeight:700,color:"#e87888"}}>NT$ {totalMonthly.toLocaleString()}</div>
                </div>
                <div style={{background:"rgba(255,255,255,0.7)",borderRadius:14,padding:"11px 8px",textAlign:"center",border:"1px solid rgba(136,152,216,0.2)"}}>
                  <div style={{fontSize:10,color:"#8898d8",fontWeight:600,marginBottom:4}}>📆 每年利息</div>
                  <div style={{fontSize:15,fontWeight:700,color:"#8898d8"}}>NT$ {totalAnnual.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* ── 個人各銀行明細 ── */}
            {personalRates.map((row,idx)=>{
              const balance = balanceMap[row.bank]||0;
              const annualInterest = Math.round(balance*(row.rate/100));
              const monthlyInterest = Math.round(annualInterest/12);
              return (
                <SavingsRow key={row.bank+idx} row={row} balance={balance} annualInterest={annualInterest} monthlyInterest={monthlyInterest}
                  onSave={updated=>{setSavingsRates(prev=>prev.map((r,i)=>r.bank===row.bank?{...r,...updated}:r));}}
                  color={sColor} bg={sBg}/>
              );
            })}

            {/* ── 個人底部 Banner ── */}
            <div style={{background:"linear-gradient(135deg,#6aaa85,#5a9875)",borderRadius:18,padding:"14px 18px",marginTop:4,marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 4px 16px rgba(106,170,133,0.35)"}}>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.75)",marginBottom:2}}>個人總月利息</div>
                <div style={{fontSize:18,fontWeight:700,color:"#fff"}}>NT$ {totalMonthly.toLocaleString()}</div>
              </div>
              <div style={{width:"1px",height:36,background:"rgba(255,255,255,0.3)"}}/>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.75)",marginBottom:2}}>個人總年利息</div>
                <div style={{fontSize:18,fontWeight:700,color:"#fff"}}>NT$ {totalAnnual.toLocaleString()}</div>
              </div>
              <div style={{width:"1px",height:36,background:"rgba(255,255,255,0.3)"}}/>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.75)",marginBottom:2}}>{personalRates.length} 個帳戶</div>
                <div style={{fontSize:14,fontWeight:600,color:"#d4f0e0"}}>{blendedRate}% 均利</div>
              </div>
            </div>

            {/* ── 寶寶金區塊 ── */}
            <div style={{background:"linear-gradient(135deg,#fce8dc,#f8dcd4)",borderRadius:22,padding:"16px 18px 14px",marginBottom:12,border:"1px solid rgba(240,180,160,0.3)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <span style={{fontSize:18}}>🍼</span>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:"#8a5040"}}>小麥寶寶金</div>
                  <div style={{fontSize:11,color:"#b09080"}}>獨立計算，不計入個人資產</div>
                </div>
                <div style={{marginLeft:"auto",textAlign:"right"}}>
                  <div style={{fontSize:11,color:"#b09080"}}>寶寶存款</div>
                  <div style={{fontSize:16,fontWeight:700,color:"#c8603a"}}>{fmt(babyBalance)}</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                <div style={{background:"rgba(255,255,255,0.65)",borderRadius:12,padding:"9px 10px",textAlign:"center"}}>
                  <div style={{fontSize:10,color:"#c8603a",fontWeight:600,marginBottom:3}}>🗓️ 寶寶月利息</div>
                  <div style={{fontSize:15,fontWeight:700,color:"#c8603a"}}>NT$ {babyMonthly.toLocaleString()}</div>
                </div>
                <div style={{background:"rgba(255,255,255,0.65)",borderRadius:12,padding:"9px 10px",textAlign:"center"}}>
                  <div style={{fontSize:10,color:"#c8603a",fontWeight:600,marginBottom:3}}>📆 寶寶年利息</div>
                  <div style={{fontSize:15,fontWeight:700,color:"#c8603a"}}>NT$ {babyAnnual.toLocaleString()}</div>
                </div>
              </div>
            </div>
            {babyRates.map((row,idx)=>{
              const balance = balanceMap[row.bank]||0;
              const annualInterest = Math.round(balance*(row.rate/100));
              const monthlyInterest = Math.round(annualInterest/12);
              return (
                <SavingsRow key={row.bank+idx} row={row} balance={balance} annualInterest={annualInterest} monthlyInterest={monthlyInterest}
                  onSave={updated=>{setSavingsRates(prev=>prev.map((r,i)=>r.bank===row.bank?{...r,...updated}:r));}}
                  color="#c8603a" bg="#fce8dc"/>
              );
            })}

            <div style={{fontSize:11,color:"#c0b0a0",textAlign:"center",padding:"12px 0 4px",lineHeight:1.8}}>
              ⚠️ 存放金額自動讀取資產紀錄 · 利率為2026年各行舊戶現行優惠利率<br/>
              實際利息依各銀行計息規則、優惠額度上限及條件達成與否而異
            </div>
          </div>
        </>})()}

        {/* ══════ ADD ══════ */}
        {page==="add"&&(()=>{
          const isExpense = form.section==="expense";
          const isIncome  = form.section==="income";
          const isSavings = form.section==="savings";

          // ── OLIVO employer logic ──
          // OLIVO start date: 2020-11-01 (滿6年 at 2026-11)
          const OLIVO_START = new Date(2020, 10, 1); // month is 0-indexed
          const calcOlivoTenure = (recordDate) => {
            const d = new Date(recordDate||TODAY);
            let years = d.getFullYear() - OLIVO_START.getFullYear();
            let months = d.getMonth() - OLIVO_START.getMonth();
            if(months < 0){ years--; months += 12; }
            return { years, months };
          };
          const getOlivoNote = (recordDate) => {
            const d = new Date(recordDate||TODAY);
            // salary month = previous month
            const salaryDate = new Date(d.getFullYear(), d.getMonth() - 1, 1);
            const salaryMonth = salaryDate.getMonth() + 1;
            const { years, months } = calcOlivoTenure(recordDate);
            return `${salaryMonth}月薪水 / ${years}年${months}個月`;
          };

          // Payment options
          const expenseCCBanks = ["玉山","星展","國泰","台新","華南","永豐","中信","富邦","其他"];
          const incomeBanks    = ["玉山","中信","台新","其他"];
          const payBase = form.payment?.split("-")[0]||"現金";
          const payTag  = form.payment?.split("-")[1]||"";

          const setPayment = (base, tag="") => {
            setForm(f=>({...f, payment: tag ? `${base}-${tag}` : base}));
          };

          // ── Salary sub-employer tags ──
          const isSalaryCategory = form.section==="income" && form.category?.includes("薪資");
          // employers stored in form.employers (array of strings), selected in form.employer
          const employers = form.employers || ["OLIVO"];
          const selectedEmployer = form.employer || "";

          const selectEmployer = (emp) => {
            if(emp === "OLIVO") {
              const note = getOlivoNote(form.date);
              setForm(f=>({...f, employer: emp, note}));
            } else {
              setForm(f=>({...f, employer: emp}));
            }
          };

          const getPaymentUI = () => {
            if(isSavings) return null; // 資產不顯示付款方式
            if(isExpense){
              return (
                <div style={{marginBottom:20}}>
                  <Label>付款方式</Label>
                  <div style={{display:"flex",gap:8,marginBottom:8}}>
                    {["現金","信用卡"].map(p=>{const s=siFast(form.section);return(
                      <button key={p} onClick={()=>setPayment(p)} style={{padding:"7px 18px",borderRadius:20,border:`1.5px solid ${payBase===p?s.color:"#e8ddd4"}`,background:payBase===p?s.bgCircle:"white",color:payBase===p?s.color:"#a09080",fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:payBase===p?700:400}}>
                        {p}
                      </button>
                    );})}
                  </div>
                  {payBase==="信用卡"&&(
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",paddingLeft:4}}>
                      {expenseCCBanks.map(tag=>{const s=siFast(form.section);const sel=payTag===tag;return(
                        <button key={tag} onClick={()=>setPayment("信用卡",tag)} style={{padding:"5px 12px",borderRadius:16,border:`1.5px solid ${sel?s.color:"#e8ddd4"}`,background:sel?s.color:"white",color:sel?"white":"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:sel?700:400,transition:"all 0.15s"}}>
                          {tag}
                        </button>
                      );})}
                    </div>
                  )}
                  {payBase==="信用卡"&&payTag==="其他"&&(
                    <input value={form.paymentNote||""} onChange={e=>setForm(f=>({...f,paymentNote:e.target.value}))} placeholder="請填寫卡片名稱" style={{width:"100%",marginTop:8,padding:"9px 14px",border:"1.5px solid #f0e4d8",borderRadius:14,fontSize:13,fontFamily:"inherit",color:"#5a4030",background:"#fdf8f4",outline:"none"}}/>
                  )}
                </div>
              );
            }
            if(isIncome){
              return (
                <div style={{marginBottom:20}}>
                  <Label>收款銀行</Label>
                  <div style={{display:"flex",gap:8,marginBottom:8}}>
                    {["現金","銀行"].map(p=>{const s=siFast(form.section);return(
                      <button key={p} onClick={()=>setPayment(p)} style={{padding:"7px 18px",borderRadius:20,border:`1.5px solid ${payBase===p?s.color:"#e8ddd4"}`,background:payBase===p?s.bgCircle:"white",color:payBase===p?s.color:"#a09080",fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:payBase===p?700:400}}>
                        {p}
                      </button>
                    );})}
                  </div>
                  {payBase==="銀行"&&(
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",paddingLeft:4}}>
                      {incomeBanks.map(tag=>{const s=siFast(form.section);const sel=payTag===tag;return(
                        <button key={tag} onClick={()=>setPayment("銀行",tag)} style={{padding:"5px 12px",borderRadius:16,border:`1.5px solid ${sel?s.color:"#e8ddd4"}`,background:sel?s.color:"white",color:sel?"white":"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:sel?700:400,transition:"all 0.15s"}}>
                          {tag}
                        </button>
                      );})}
                    </div>
                  )}
                  {payBase==="銀行"&&payTag==="其他"&&(
                    <input value={form.paymentNote||""} onChange={e=>setForm(f=>({...f,paymentNote:e.target.value}))} placeholder="請填寫銀行名稱" style={{width:"100%",marginTop:8,padding:"9px 14px",border:"1.5px solid #f0e4d8",borderRadius:14,fontSize:13,fontFamily:"inherit",color:"#5a4030",background:"#fdf8f4",outline:"none"}}/>
                  )}
                </div>
              );
            }
            return (
              <div style={{marginBottom:20}}>
                <Label>付款方式</Label>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {["現金","信用卡","轉帳","自動扣款"].map(p=>{const s=siFast(form.section);return(
                    <button key={p} onClick={()=>setPayment(p)} style={{padding:"7px 14px",borderRadius:20,border:`1.5px solid ${payBase===p?s.color:"#e8ddd4"}`,background:payBase===p?s.bgCircle:"white",color:payBase===p?s.color:"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:payBase===p?700:400}}>
                      {p}
                    </button>
                  );})}
                </div>
              </div>
            );
          };

          return <>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"48px 16px 16px",background:"white",borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
            <button onClick={()=>goTo(activeSection?"section":"home")} style={{background:"none",border:"none",fontSize:24,cursor:"pointer",color:"#c0a888",width:36}}>‹</button>
            <div style={{fontSize:17,fontWeight:700,color:"#5a4030"}}>新增記錄</div>
          </div>
          <div style={{padding:"20px 16px",overflowX:"hidden"}}>
            <Label>類別</Label>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
              {SECTIONS.filter(s=>s.id!=="insurance"&&s.id!=="stock").map(s=>(
                <button key={s.id} onClick={()=>{setForm(f=>({...f,section:s.id,category:categories[s.id][0],payment:"現金",paymentNote:"",employer:"",employers:["OLIVO"],addingEmployer:false}));setEditingCats(false);setNewCatInput("");setNewCatEmoji(s.id==="savings"?"🏦":"📦");}}style={{padding:"9px 16px",borderRadius:22,border:`1.5px solid ${form.section===s.id?s.color:"#e8ddd4"}`,background:form.section===s.id?s.bgCircle:"white",color:form.section===s.id?s.color:"#a09080",fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:form.section===s.id?700:400}}>
                  {s.label}
                </button>
              ))}
            </div>

            {/* ── Amount + Calculator ── */}
            <Label>金額 (NT$)</Label>
            <div style={{background:"#fdf8f4",borderRadius:20,border:"2px solid #f0e4d8",marginBottom:20,overflow:"hidden"}}>
              {/* Display */}
              <div style={{padding:"14px 18px 10px",textAlign:"right"}}>
                <div style={{fontSize:11,color:"#c0b0a0",minHeight:16}}>{form.calcExpr||""}</div>
                <div style={{fontSize:32,fontWeight:700,color:form.amount?"#5a4030":"#d0c0b0",lineHeight:1.1}}>
                  {form.amount||"0"}
                </div>
              </div>
              {/* Keypad */}
              {(()=>{
                // 安全計算：只允許數字、運算符、小數點、括號
                const safeEval = (expr) => {
                  if(!expr || !/^[\d+\-*/.() ]*$/.test(expr)) return null;
                  try { return Function('"use strict";return('+expr+')')(); } 
                  catch { return null; }
                };

                const handleKey = (k) => {
                  setForm(f=>{
                    let expr = f.calcExpr||"";
                    let amt  = f.amount||"";
                    if(k==="C"){ return {...f,calcExpr:"",amount:""}; }
                    if(k==="⌫"){ 
                      const newExpr=expr.slice(0,-1);
                      const r=safeEval(newExpr);
                      if(r!==null&&isFinite(r)&&r>=0) return {...f,calcExpr:newExpr,amount:String(Math.round(r*100)/100)};
                      return {...f,calcExpr:newExpr,amount:newExpr};
                    }
                    if(k==="="){ 
                      const r=safeEval(expr);
                      if(r!==null&&isFinite(r)&&r>=0) return {...f,calcExpr:"",amount:String(Math.round(r*100)/100)};
                      return f;
                    }
                    const newExpr = expr+k;
                    const r=safeEval(newExpr);
                    if(r!==null&&isFinite(r)&&r>=0) return {...f,calcExpr:newExpr,amount:String(Math.round(r*100)/100)};
                    return {...f,calcExpr:newExpr,amount:amt};
                  });
                };
                const keys=[
                  ["7","8","9","÷"],
                  ["4","5","6","×"],
                  ["1","2","3","−"],
                  ["C","0","⌫","+"],
                  ["00",".","%","="],
                ];
                const opMap={"÷":"/","×":"*","−":"-","%":"/100*"};
                const s=siFast(form.section);
                return (
                  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,background:"#f0e4d8"}}>
                    {keys.map(row=>row.map(k=>{
                      const isOp=["÷","×","−","+","="].includes(k);
                      const isDel=k==="⌫"||k==="C";
                      return (
                        <button key={k} onClick={()=>handleKey(opMap[k]||k)}
                          style={{padding:"15px 0",border:"none",background:isOp?s.bgCircle:isDel?"#f8eeea":"white",color:isOp?s.color:isDel?"#c08070":"#5a4030",fontSize:k==="="?20:17,fontWeight:isOp||k==="="?700:400,cursor:"pointer",fontFamily:"inherit",transition:"background 0.1s"}}>
                          {k}
                        </button>
                      );
                    }))}
                  </div>
                );
              })()}
            </div>

            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
              <Label>分類</Label>
              <button onClick={()=>setEditingCats(e=>!e)} style={{background:"none",border:`1.5px solid ${editingCats?siFast(form.section).color:"#e8ddd4"}`,borderRadius:14,padding:"4px 12px",fontSize:11,color:editingCats?siFast(form.section).color:"#a09080",cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>
                {editingCats?"✓ 完成":"✎ 編輯"}
              </button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:editingCats?10:20}}>
              {categories[form.section].map((cat,idx)=>{const s=siFast(form.section);return(
                <div key={cat+idx} style={{position:"relative"}}>
                  <button onClick={()=>{ if(!editingCats) setForm(f=>({...f,category:cat})); }} style={{width:"100%",padding:"9px 4px",border:`1.5px solid ${form.category===cat&&!editingCats?s.color:"transparent"}`,borderRadius:14,fontSize:11,cursor:editingCats?"default":"pointer",textAlign:"center",background:form.category===cat&&!editingCats?s.bgCircle:editingCats?s.bgCircle+"99":"#f8f2ec",color:"#6a5040",fontFamily:"inherit",fontWeight:form.category===cat&&!editingCats?600:400}}>
                    {cat}
                  </button>
                  {editingCats&&(
                    <button onClick={()=>{
                      if(categories[form.section].length<=1){showToast("至少保留一個分類");return;}
                      setConfirmDel({message:"確定要刪除這個分類嗎？", onConfirm:()=>{const updated=categories[form.section].filter((_,i)=>i!==idx);setCategories(prev=>({...prev,[form.section]:updated}));if(form.category===cat) setForm(f=>({...f,category:updated[0]||""}));showToast("已刪除分類");}});
                    }} style={{position:"absolute",top:-5,right:-5,width:18,height:18,borderRadius:999,background:"#e87888",border:"none",color:"#fff",fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1,fontWeight:700,padding:0}}>×</button>
                  )}
                </div>
              );})}
            </div>
            {editingCats&&(
              <div style={{marginBottom:20}}>
                <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8,boxSizing:"border-box",width:"100%"}}>
                  <button onClick={()=>setShowEmojiPicker(p=>!p)} style={{width:40,height:40,borderRadius:14,background:siFast(form.section).bgCircle,border:`1.5px solid ${showEmojiPicker?siFast(form.section).color:siFast(form.section).underline}`,fontSize:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    {newCatEmoji}
                  </button>
                  <input value={newCatInput} onChange={e=>setNewCatInput(e.target.value)} placeholder="輸入分類名稱" onKeyDown={e=>{if(e.key==="Enter"&&newCatInput.trim()){setCategories(prev=>({...prev,[form.section]:[...prev[form.section],`${newCatEmoji} ${newCatInput.trim()}`]}));setNewCatInput("");setNewCatEmoji(form.section==="savings"?"🏦":"📦");setShowEmojiPicker(false);showToast("分類已新增 ✨");}}} style={{flex:1,minWidth:0,border:`1.5px solid ${siFast(form.section).underline}`,borderRadius:14,padding:"9px 12px",fontSize:13,fontFamily:"inherit",color:"#5a4030",background:siFast(form.section).bgCircle,outline:"none"}}/>
                  <button onClick={()=>{if(newCatInput.trim()){setCategories(prev=>({...prev,[form.section]:[...prev[form.section],`${newCatEmoji} ${newCatInput.trim()}`]}));setNewCatInput("");setNewCatEmoji(form.section==="savings"?"🏦":"📦");setShowEmojiPicker(false);showToast("分類已新增 ✨");}}} style={{width:40,height:40,borderRadius:14,background:siFast(form.section).color,border:"none",color:"#fff",fontSize:22,fontWeight:300,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>+</button>
                </div>
                {showEmojiPicker&&<EmojiPicker selected={newCatEmoji} onSelect={e=>{setNewCatEmoji(e);setShowEmojiPicker(false);}} color={siFast(form.section).color} bgCircle={siFast(form.section).bgCircle}/>}
              </div>
            )}

            {/* ── 薪資：雇主標籤 ── */}
            {isSalaryCategory&&(()=>{
              const s = siFast(form.section);
              return (
                <div style={{marginBottom:20}}>
                  <Label>公司</Label>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                    {employers.map(emp=>{
                      const sel = selectedEmployer===emp;
                      return (
                        <button key={emp} onClick={()=>selectEmployer(emp)}
                          style={{padding:"7px 16px",borderRadius:20,border:`1.5px solid ${sel?s.color:"#e8ddd4"}`,background:sel?s.color:"white",color:sel?"white":s.color,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:sel?700:500,transition:"all 0.15s"}}>
                          {emp}
                        </button>
                      );
                    })}
                    {/* + 新增雇主 */}
                    {!form.addingEmployer
                      ? <button onClick={()=>setForm(f=>({...f,addingEmployer:true,newEmpInput:""}))}
                          style={{width:32,height:32,borderRadius:999,border:`1.5px dashed ${s.color}`,background:"white",color:s.color,fontSize:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:300}}>+</button>
                      : <div style={{display:"flex",gap:6,alignItems:"center"}}>
                          <input autoFocus value={form.newEmpInput||""} onChange={e=>setForm(f=>({...f,newEmpInput:e.target.value}))}
                            placeholder="公司名稱" onKeyDown={e=>{if(e.key==="Enter"&&(form.newEmpInput||"").trim()){const name=(form.newEmpInput||"").trim();setForm(f=>({...f,employers:[...(f.employers||["OLIVO"]),name],employer:name,addingEmployer:false,newEmpInput:""}));}}}
                            style={{width:100,border:`1.5px solid ${s.color}`,borderRadius:14,padding:"6px 10px",fontSize:13,fontFamily:"inherit",color:"#5a4030",background:"#fdf8f4",outline:"none"}}/>
                          <button onClick={()=>{const name=(form.newEmpInput||"").trim();if(name)setForm(f=>({...f,employers:[...(f.employers||["OLIVO"]),name],employer:name,addingEmployer:false,newEmpInput:""}));}}
                            style={{padding:"6px 12px",borderRadius:14,background:s.color,border:"none",color:"#fff",fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>確定</button>
                          <button onClick={()=>setForm(f=>({...f,addingEmployer:false,newEmpInput:""}))}
                            style={{padding:"6px 10px",borderRadius:14,background:"white",border:"1.5px solid #e8ddd4",color:"#a09080",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>取消</button>
                        </div>
                    }
                  </div>
                  {selectedEmployer==="OLIVO"&&(
                    <div style={{marginTop:8,padding:"8px 12px",background:s.bgCircle,borderRadius:12,fontSize:12,color:s.color,fontWeight:500}}>
                      📅 年資自動計算：{getOlivoNote(form.date)}
                    </div>
                  )}
                </div>
              );
            })()}

            {getPaymentUI()}

            <Label>備註</Label>
            <input placeholder="說說這筆的用途…" value={form.note} onChange={e=>setForm(f=>({...f,note:e.target.value}))} style={{width:"100%",padding:"12px 14px",border:"1.5px solid #f0e4d8",borderRadius:16,fontSize:14,background:"#fdf8f4",color:"#5a4030",fontFamily:"inherit",outline:"none",marginBottom:20}}/>
            <Label>日期</Label>
            <input type="date" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))} style={{width:"100%",padding:"12px 14px",border:"1.5px solid #f0e4d8",borderRadius:16,fontSize:14,background:"#fdf8f4",color:"#5a4030",fontFamily:"inherit",outline:"none",marginBottom:28}}/>
            <button onClick={handleAdd} style={{width:"100%",padding:16,border:"none",borderRadius:20,fontSize:16,fontWeight:700,color:"#fff",cursor:"pointer",fontFamily:"inherit",background:siFast(form.section).color,boxShadow:`0 6px 22px ${siFast(form.section).color}55`}}>
              ✦ 儲存記錄
            </button>
          </div>
        </>
        })()}

        {/* ══════ STOCK BOOK ══════ */}
        {page==="stockbook"&&(()=>{
          const sColor = "#d0607a";
          const sBg    = "#fce4e0";

          const visibleStocks = activeBroker==="all"
            ? stocks
            : stocks.filter(s=>s.brokerId===activeBroker);

          // per-broker totals
          const brokerTotal = (bid) => {
            const bs = bid==="all" ? stocks : stocks.filter(s=>s.brokerId===bid);
            const cost    = bs.reduce((a,s)=>a+s.shares*s.costPrice,0);
            const market  = bs.reduce((a,s)=>a+s.shares*s.currentPrice,0);
            return { cost, market, pnl: market-cost, pnlPct: cost>0?((market-cost)/cost*100).toFixed(1):0 };
          };
          const overall = brokerTotal("all");

          const BLANK_FORM = { brokerId: brokers[0]?.id||"", market:"🇹🇼 台股", code:"", name:"", shares:"", costPrice:"", currentPrice:"", note:"" };

          const saveStock = (data) => {
            if(!data.name||!data.code||!data.shares||!data.costPrice){ showToast("請填寫必要欄位"); return; }
            if(stockForm.mode==="add"){
              setStocks(prev=>[...prev,{...data, id:`s${Date.now()}`, shares:Number(data.shares), costPrice:Number(data.costPrice), currentPrice:Number(data.currentPrice||data.costPrice)}]);
              showToast("新增成功 ✨");
            } else {
              setStocks(prev=>prev.map(s=>s.id===data.id?{...data,shares:Number(data.shares),costPrice:Number(data.costPrice),currentPrice:Number(data.currentPrice||data.costPrice)}:s));
              showToast("已更新 ✓");
            }
            setStockForm(null);
          };

          // 投資組成圓餅圖資料（以股票名稱分組）
          const totalMarket = stocks.reduce((a,s)=>a+s.shares*s.currentPrice,0);
          const pieStockData = (()=>{
            const m={};
            stocks.forEach(s=>{ const v=s.shares*s.currentPrice; m[s.name]=(m[s.name]||0)+v; });
            const entries = Object.entries(m).sort((a,b)=>b[1]-a[1]);
            if(entries.length<=4) return entries.map(([name,value])=>({name,value}));
            const top3 = entries.slice(0,3).map(([name,value])=>({name,value}));
            const other = entries.slice(3).reduce((a,[,v])=>a+v,0);
            return [...top3,{name:"其他",value:other}];
          })();

          return <>
          {/* ── Top nav bar (同收入頁風格) ── */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"52px 16px 10px"}}>
            <button onClick={()=>goTo("home")} style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:18,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>‹</button>
            <div style={{fontSize:16,fontWeight:700,color:"#5a4030"}}>
              📈 股票帳戶
              {lastUpdated&&<span style={{fontSize:10,color:"#c0a888",fontWeight:400,marginLeft:8}}>更新 {lastUpdated}</span>}
            </div>
            <div style={{display:"flex",gap:6}}>
              <button onClick={fetchPrices} disabled={priceLoading} title="更新現價"
                style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:15,cursor:priceLoading?"default":"pointer",color:"#d0607a",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",opacity:priceLoading?0.5:1}}>
                {priceLoading?"⏳":"🔄"}
              </button>
              <button onClick={()=>setStockForm({mode:"add",data:{...BLANK_FORM}})}
                style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:20,cursor:"pointer",color:"#d0607a",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>+</button>
            </div>
          </div>

          {/* ── 總覽卡片 ── */}
          <div style={{margin:"4px 16px 0",background:"#fef3e4",borderRadius:24,padding:"14px 16px",boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)"}}>
            {/* 數字資訊 */}
            <div style={{minWidth:0}}>
              <div style={{fontSize:11,color:"#b0a090",marginBottom:1}}>總資產</div>
              <div style={{fontSize:22,fontWeight:700,color:"#d0607a",lineHeight:1.15,marginBottom:8}}>
                {fmt(overall.market)}
              </div>
              {[
                {label:"總成本", value:fmt(overall.cost), color:"#8a7060"},
                {label:"總損益", value:(overall.pnl>=0?"+":"")+fmt(overall.pnl), color:overall.pnl>=0?"#7CB38B":"#E69BA7",
                  sub:(overall.pnl>=0?"+":"")+overall.pnlPct+"%"},
              ].map(({label,value,color,sub})=>(
                <div key={label} style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                  <span style={{fontSize:12,color:"#b0a090",width:36,flexShrink:0}}>{label}</span>
                  <span style={{fontSize:13,fontWeight:600,color,marginLeft:"auto"}}>{value}</span>
                  {sub&&<span style={{fontSize:11,color,background:`${color}18`,borderRadius:8,padding:"1px 7px",fontWeight:700,flexShrink:0}}>{sub}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* ── 投資組成 ── */}
          {pieStockData.length>0&&totalMarket>0&&<div style={{background:"white",borderRadius:24,padding:"16px 18px 12px",margin:"12px 16px 0",boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)"}}>
            <div style={{fontSize:13,fontWeight:600,color:"#b0a090",marginBottom:6}}>投資組成</div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{position:"relative",width:110,height:110,flexShrink:0}}>
                <ResponsiveContainer width={110} height={110}>
                  <PieChart><Pie data={pieStockData} cx="50%" cy="50%" outerRadius={50} innerRadius={28} dataKey="value" paddingAngle={3} startAngle={90} endAngle={-270}>
                    {pieStockData.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%PIE_COLORS.length]}/>)}
                  </Pie></PieChart>
                </ResponsiveContainer>
                <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:18}}>💰</div>
              </div>
              <div style={{flex:1,display:"flex",flexDirection:"column",gap:5}}>
                {pieStockData.map((d,i)=>{
                  const pct = totalMarket>0?((d.value/totalMarket)*100).toFixed(1):0;
                  return (
                    <div key={d.name} style={{display:"flex",alignItems:"center",gap:6}}>
                      <div style={{width:9,height:9,borderRadius:3,background:PIE_COLORS[i%PIE_COLORS.length],flexShrink:0}}/>
                      <span style={{fontSize:12,color:"#6F5648",flex:1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{d.name}</span>
                      <span style={{fontSize:12,fontWeight:700,color:"#6F5648",flexShrink:0}}>{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>}

          {/* ── 新增按鈕 ── */}
          <div style={{padding:"10px 16px 0"}}>
            <button onClick={()=>setStockForm({mode:"add",data:{...BLANK_FORM}})}
              style={{width:"100%",padding:"10px 0",border:"none",borderRadius:16,fontSize:9,fontWeight:700,color:"#fff",cursor:"pointer",fontFamily:"inherit",background:"#d0607a",boxShadow:"0 4px 16px #d0607a44"}}>
              ＋ 新增持股
            </button>
          </div>

          {/* ── 券商篩選 ── */}
          <div style={{display:"flex",gap:6,overflowX:"auto",padding:"6px 16px 4px",scrollbarWidth:"none"}}>
            {[{id:"all",name:"全部"},...brokers].map(b=>{
              const active = activeBroker===b.id;
              return (
                <button key={b.id} onClick={()=>setActiveBroker(b.id)}
                  style={{flexShrink:0,padding:"4px 10px",borderRadius:18,border:active?"1.5px solid #c0a888":"1.5px solid transparent",background:"#f0e4d4",color:active?"#6F5648":"#a09080",fontSize:9,cursor:"pointer",fontFamily:"inherit",fontWeight:active?700:400,whiteSpace:"nowrap",transition:"all 0.15s"}}>
                  {b.name}
                </button>
              );
            })}
          </div>

          {/* ── 股票列表 ── */}
          <div style={{padding:"6px 16px 100px"}}>
            {/* 更新提示 */}
            {!lastUpdated&&<div style={{background:"#fef3e4",borderRadius:16,padding:"10px 14px",marginBottom:10,display:"flex",alignItems:"center",gap:10,border:"1px solid #f0e4d8"}}>
              <span style={{fontSize:16}}>🔄</span>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:600,color:"#a06040"}}>點右上角 🔄 更新現價</div>
                <div style={{fontSize:11,color:"#b0a090",marginTop:1}}>同代號股票會自動同步</div>
              </div>
              <button onClick={fetchPrices} style={{background:"#d0607a",border:"none",borderRadius:8,padding:"5px 10px",color:"#fff",fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>更新</button>
            </div>}

            {/* 空狀態 */}
            {visibleStocks.length===0&&<div style={{textAlign:"center",padding:"40px",color:"#c0b0a0",fontSize:14}}>
              📈 還沒有持股記錄<br/>
              <button onClick={()=>setStockForm({mode:"add",data:{...BLANK_FORM}})} style={{marginTop:12,background:"#fce4e0",border:"none",borderRadius:12,padding:"8px 16px",color:"#d0607a",fontSize:10,cursor:"pointer",fontFamily:"inherit"}}>+ 新增持股</button>
            </div>}

            {/* 股票卡片 */}
            {visibleStocks.map(stock=>{
              const broker = brokers.find(b=>b.id===stock.brokerId);
              const cost   = stock.shares * stock.costPrice;
              const market = stock.shares * stock.currentPrice;
              const pnl    = market - cost;
              const pnlPct = cost>0?((pnl/cost)*100).toFixed(1):"0.0";
              const isExp  = expandedStock===stock.id;
              const gain   = pnl>=0;
              const pnlColor = gain ? "#7CB38B" : "#E69BA7";
              const pnlBg    = gain ? "#e8f5ee" : "#fceaed";
              return (
                <div key={stock.id} onClick={()=>setExpandedStock(isExp?null:stock.id)}
                  style={{background:"white",borderRadius:18,marginBottom:8,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,0.05)",border:"1px solid #f0e8e0",cursor:"pointer"}}>
                  {/* ── 主要行 ── */}
                  <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px"}}>
                    {/* 左：代號badge */}
                    <div style={{width:44,height:44,borderRadius:14,background:"#fef3e4",border:"1.5px solid #f0e4d8",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <div style={{fontSize:9,fontWeight:700,color:"#d0607a",letterSpacing:0.5}}>{stock.code}</div>
                      {broker&&<div style={{fontSize:8,color:broker.color,marginTop:1}}>{broker.emoji}</div>}
                    </div>
                    {/* 中：名稱 + 股數 */}
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#4a3828",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{stock.name}</div>
                      <div style={{fontSize:11,color:"#b0a090",marginTop:2}}>{stock.shares.toLocaleString()} 股 · 現價 NT${stock.currentPrice.toLocaleString()}</div>
                    </div>
                    {/* 右：市值 + 損益% */}
                    <div style={{flexShrink:0,textAlign:"right"}}>
                      <div style={{fontSize:13,fontWeight:700,color:"#4a3828"}}>{fmt(market).replace("NT$ ","$")}</div>
                      <div style={{marginTop:3,display:"inline-block",fontSize:11,fontWeight:700,color:pnlColor,background:pnlBg,borderRadius:8,padding:"2px 8px"}}>
                        {gain?"+":""}{pnlPct}%
                      </div>
                    </div>
                    <span style={{fontSize:11,color:"#d0c0b8",flexShrink:0}}>{isExp?"▲":"▼"}</span>
                  </div>

                  {/* ── 展開詳情 ── */}
                  {isExp&&<div style={{borderTop:"1px solid #f5ede0",padding:"10px 14px 12px",background:"#fdf8f4"}}>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginBottom:10}}>
                      {[
                        ["成本", fmt(cost).replace("NT$ ","$"), "#8a7060"],
                        ["均價", "NT$"+stock.costPrice.toLocaleString(), "#8898d8"],
                        ["損益", (gain?"+":"")+fmt(pnl).replace("NT$ ","$"), pnlColor],
                      ].map(([l,v,c])=>(
                        <div key={l} style={{background:"white",borderRadius:10,padding:"7px 8px",textAlign:"center",border:"1px solid #f0e8e0"}}>
                          <div style={{fontSize:9,color:"#b0a090",marginBottom:2}}>{l}</div>
                          <div style={{fontSize:11,fontWeight:700,color:c}}>{v}</div>
                        </div>
                      ))}
                    </div>
                    {stock.note&&<div style={{fontSize:11,color:"#a09080",marginBottom:10,padding:"7px 10px",background:"white",borderRadius:9,border:"1px solid #f0e8e0"}}>📌 {stock.note}</div>}
                    <div style={{display:"flex",gap:8}}>
                      <button onClick={e=>{e.stopPropagation();setStockForm({mode:"edit",data:{...stock}});}} style={{flex:1,padding:"9px",border:"1.5px solid #c8d0e8",borderRadius:12,background:"#e8f0f8",color:"#5588cc",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>✎ 編輯</button>
                      <button onClick={e=>{e.stopPropagation();setConfirmDel({message:"確定要刪除這筆持股嗎？",onConfirm:()=>{setStocks(prev=>prev.filter(x=>x.id!==stock.id));showToast("已刪除");setExpandedStock(null);}});}} style={{flex:1,padding:"9px",border:"1.5px solid #f8d0d0",borderRadius:12,background:"#fff0ee",color:"#e87888",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>🗑 刪除</button>
                    </div>
                  </div>}
                </div>
              );
            })}
          </div>

          {/* Price update modal */}
          {showPriceModal&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"flex-end"}}>
            <div style={{background:"white",borderRadius:"24px 24px 0 0",padding:"22px 20px 40px",width:"100%",maxWidth:430,margin:"0 auto",maxHeight:"80vh",overflowY:"auto"}}>
              <div style={{fontSize:16,fontWeight:700,color:"#5a4030",marginBottom:6,textAlign:"center"}}>✏️ 手動更新現價</div>
              <div style={{fontSize:11,color:"#b0a090",textAlign:"center",marginBottom:18}}>同代號股票會自動同步（如台積電兩戶）</div>
              {/* 依代號去重顯示 */}
              {[...new Map(stocks.map(s=>[s.code,s])).values()].map(s=>(
                <div key={s.code} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                  <div style={{width:42,height:42,borderRadius:13,background:"#fce4e0",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"#d0607a",flexShrink:0}}>{s.code}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:600,color:"#5a4030"}}>{s.name}</div>
                    <div style={{fontSize:10,color:"#b0a090"}}>{s.market}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:11,color:"#b0a090"}}>NT$</span>
                    <input type="number" value={priceInputs[s.code]||""} onChange={e=>setPriceInputs(p=>({...p,[s.code]:e.target.value}))}
                      style={{width:80,border:"1.5px solid #f0d8d4",borderRadius:10,padding:"7px 8px",fontSize:14,fontWeight:700,fontFamily:"inherit",outline:"none",color:"#5a4030",textAlign:"center"}}/>
                  </div>
                </div>
              ))}
              <div style={{display:"flex",gap:10,marginTop:8}}>
                <button onClick={()=>setShowPriceModal(false)} style={{flex:1,padding:"13px",border:"1.5px solid #f0e4d8",borderRadius:16,background:"white",fontSize:14,cursor:"pointer",fontFamily:"inherit",color:"#a09080"}}>取消</button>
                <button onClick={savePrices} style={{flex:2,padding:"13px",border:"none",borderRadius:16,background:"linear-gradient(135deg,#f0a0b0,#d0607a)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",color:"white",boxShadow:"0 4px 14px rgba(208,96,122,0.4)"}}>✓ 儲存並同步</button>
              </div>
            </div>
          </div>}

          {/* Add/Edit modal */}
          {stockForm&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"flex-end"}}>
            <div style={{background:"white",borderRadius:"24px 24px 0 0",padding:"22px 20px 40px",width:"100%",maxWidth:430,margin:"0 auto",maxHeight:"85vh",overflowY:"auto"}}>
              <div style={{fontSize:16,fontWeight:700,color:"#5a4030",marginBottom:18,textAlign:"center"}}>
                {stockForm.mode==="add"?"新增持股":"編輯持股"}
              </div>
              {/* Broker selector */}
              <div style={{marginBottom:14}}>
                <div style={{fontSize:11,color:"#b0a090",marginBottom:6}}>證券戶</div>
                <div style={{display:"flex",gap:8}}>
                  {brokers.map(b=>(
                    <button key={b.id} onClick={()=>setStockForm(f=>({...f,data:{...f.data,brokerId:b.id}}))}
                      style={{flex:1,padding:"9px 6px",borderRadius:12,border:`1.5px solid ${stockForm.data.brokerId===b.id?b.color:"#e8ddd4"}`,background:stockForm.data.brokerId===b.id?b.bg:"white",color:stockForm.data.brokerId===b.id?b.color:"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:stockForm.data.brokerId===b.id?700:400}}>
                      {b.emoji} {b.name}
                    </button>
                  ))}
                </div>
              </div>
              {/* Market */}
              <div style={{marginBottom:14}}>
                <div style={{fontSize:11,color:"#b0a090",marginBottom:6}}>市場</div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {["🇹🇼 台股","🇺🇸 美股","📊 ETF","🌏 海外股","💹 其他"].map(m=>(
                    <button key={m} onClick={()=>setStockForm(f=>({...f,data:{...f.data,market:m}}))}
                      style={{padding:"7px 12px",borderRadius:20,border:`1.5px solid ${stockForm.data.market===m?"#d0607a":"#e8ddd4"}`,background:stockForm.data.market===m?"#fce4e0":"white",color:stockForm.data.market===m?"#d0607a":"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:stockForm.data.market===m?700:400}}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              {/* Code + Name */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1.5fr",gap:10,marginBottom:14}}>
                <div>
                  <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>股票代號</div>
                  <input value={stockForm.data.code} onChange={e=>setStockForm(f=>({...f,data:{...f.data,code:e.target.value}}))} placeholder="如 2330"
                    style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"10px 12px",fontSize:16,fontFamily:"inherit",outline:"none",color:"#5a4030"}}/>
                </div>
                <div>
                  <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>股票名稱</div>
                  <input value={stockForm.data.name} onChange={e=>setStockForm(f=>({...f,data:{...f.data,name:e.target.value}}))} placeholder="如 台積電"
                    style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"10px 12px",fontSize:16,fontFamily:"inherit",outline:"none",color:"#5a4030"}}/>
                </div>
              </div>
              {/* Shares + Cost + Current */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
                {[["持股數（股）","shares","如 100"],["成本價（元）","costPrice","每股成本"],["現價（元）","currentPrice","目前股價"]].map(([l,k,ph])=>(
                  <div key={k}>
                    <div style={{fontSize:10,color:"#b0a090",marginBottom:5}}>{l}</div>
                    <input type="number" value={stockForm.data[k]||""} onChange={e=>setStockForm(f=>({...f,data:{...f.data,[k]:e.target.value}}))} placeholder={ph}
                      style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"9px 8px",fontSize:14,fontFamily:"inherit",outline:"none",color:"#5a4030",textAlign:"center"}}/>
                  </div>
                ))}
              </div>
              {/* Live PnL preview */}
              {stockForm.data.shares&&stockForm.data.costPrice&&stockForm.data.currentPrice&&(()=>{
                const cost   = Number(stockForm.data.shares)*Number(stockForm.data.costPrice);
                const market = Number(stockForm.data.shares)*Number(stockForm.data.currentPrice);
                const pnl    = market-cost;
                const pct    = ((pnl/cost)*100).toFixed(1);
                return (
                  <div style={{display:"flex",gap:8,marginBottom:14}}>
                    <div style={{flex:1,background:"#f0e8f8",borderRadius:10,padding:"8px 10px",textAlign:"center"}}>
                      <div style={{fontSize:10,color:"#9080a0"}}>總成本</div>
                      <div style={{fontSize:13,fontWeight:700,color:"#7060a0"}}>{fmt(cost)}</div>
                    </div>
                    <div style={{flex:1,background:pnl>=0?"#e8f8ee":"#fce8ee",borderRadius:10,padding:"8px 10px",textAlign:"center"}}>
                      <div style={{fontSize:10,color:pnl>=0?"#6aaa85":"#e87888"}}>損益</div>
                      <div style={{fontSize:13,fontWeight:700,color:pnl>=0?"#6aaa85":"#e87888"}}>{pnl>=0?"+":""}{fmt(pnl)} ({pct}%)</div>
                    </div>
                  </div>
                );
              })()}
              {/* Note */}
              <div style={{marginBottom:18}}>
                <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>備註</div>
                <input value={stockForm.data.note||""} onChange={e=>setStockForm(f=>({...f,data:{...f.data,note:e.target.value}}))} placeholder="備註說明"
                  style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"10px 12px",fontSize:16,fontFamily:"inherit",outline:"none",color:"#5a4030"}}/>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setStockForm(null)} style={{flex:1,padding:"13px",border:"1.5px solid #f0e4d8",borderRadius:16,background:"white",fontSize:14,cursor:"pointer",fontFamily:"inherit",color:"#a09080"}}>取消</button>
                <button onClick={()=>saveStock(stockForm.data)} style={{flex:2,padding:"13px",border:"none",borderRadius:16,background:"linear-gradient(135deg,#f0a0b0,#d0607a)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",color:"white",boxShadow:"0 4px 14px rgba(208,96,122,0.4)"}}>
                  {stockForm.mode==="add"?"新增持股":"儲存"}
                </button>
              </div>
            </div>
          </div>}

          <BottomNav page={page} setPage={goTo} onAdd={()=>setStockForm({mode:"add",data:{...BLANK_FORM}})}/>
        </>}
        )()}
        {page==="creditcards"&&(()=>{
          // compute months in range for listing
          const getMonthsInRange = ()=>{
            if(ccView==="month") return [{y:ccYear,m:ccMonth}];
            if(ccView==="year"){
              return Array.from({length:12},(_,i)=>({y:ccYear,m:i+1}));
            }
            // custom: enumerate months
            const months=[];
            let d=new Date(ccCustomStart.slice(0,7)+"-01");
            const end=new Date(ccCustomEnd.slice(0,7)+"-01");
            while(d<=end){months.push({y:d.getFullYear(),m:d.getMonth()+1});d=new Date(d.getFullYear(),d.getMonth()+1,1);}
            return months;
          };
          const months=getMonthsInRange();
          const ccKey=(id,y,m)=>`${id}-${y}-${m}`;
          const totalPaid=months.reduce((s,{y,m})=>s+creditCards.filter(c=>ccPayments[ccKey(c.id,y,m)]?.paid).length,0);
          const totalCards=months.length*creditCards.length;
          const totalAmount=months.reduce((s,{y,m})=>s+creditCards.reduce((s2,c)=>{const p=ccPayments[ccKey(c.id,y,m)];return s2+(p?.paid?Number(p.amount||0):0);},0),0);

          return <>
          {/* Header */}
          <div style={{background:"#faf6f1",padding:"52px 16px 10px",borderBottom:"1px solid #f0e8e0"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <button onClick={()=>goTo("home")} style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:18,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>‹</button>
              <div style={{fontSize:15,fontWeight:700,color:"#5a4030"}}>💳 信用卡繳費</div>
              <button onClick={()=>goTo("ccwallet")} style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:16,cursor:"pointer",color:"#d0607a",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>📋</button>
            </div>
            {/* View tabs */}
            <div style={{display:"flex",gap:8,marginBottom:10}}>
              {[["month","月"],["year","年"],["custom","自訂"]].map(([v,l])=>(
                <button key={v} onClick={()=>setCcView(v)} style={{flex:1,padding:"7px 0",border:"none",borderRadius:16,background:ccView===v?"linear-gradient(135deg,#f0a0b0,#e87888)":"#f0e4d4",color:ccView===v?"white":"#a09080",fontSize:11,fontWeight:ccView===v?700:400,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"}}>{l}</button>
              ))}
            </div>
            {/* Date nav */}
            {ccView==="month"&&<div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12}}>
              <button onClick={()=>{let m=ccMonth-1,y=ccYear;if(m<1){m=12;y--;}setCcMonth(m);setCcYear(y);}} style={{background:"white",border:"1px solid #f0e8e0",borderRadius:9,width:28,height:28,fontSize:16,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>
              <div style={{fontSize:15,fontWeight:700,color:"#5a4030",minWidth:90,textAlign:"center"}}>{ccYear}年{ccMonth}月</div>
              <button onClick={()=>{let m=ccMonth+1,y=ccYear;if(m>12){m=1;y++;}setCcMonth(m);setCcYear(y);}} style={{background:"white",border:"1px solid #f0e8e0",borderRadius:9,width:28,height:28,fontSize:16,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>
            </div>}
            {ccView==="year"&&<div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12}}>
              <button onClick={()=>setCcYear(y=>y-1)} style={{background:"white",border:"1px solid #f0e8e0",borderRadius:9,width:28,height:28,fontSize:16,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>
              <div style={{fontSize:15,fontWeight:700,color:"#5a4030",minWidth:70,textAlign:"center"}}>{ccYear}年</div>
              <button onClick={()=>setCcYear(y=>y+1)} style={{background:"white",border:"1px solid #f0e8e0",borderRadius:9,width:28,height:28,fontSize:16,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>
            </div>}
            {ccView==="custom"&&<div style={{display:"flex",gap:6,alignItems:"center"}}>
              <input type="date" value={ccCustomStart} onChange={e=>setCcCustomStart(e.target.value)} style={{flex:1,border:"1px solid #f0e8e0",borderRadius:9,padding:"6px 10px",fontSize:11,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030"}}/>
              <span style={{color:"#c0a888"}}>～</span>
              <input type="date" value={ccCustomEnd} onChange={e=>setCcCustomEnd(e.target.value)} style={{flex:1,border:"1px solid #f0e8e0",borderRadius:9,padding:"6px 10px",fontSize:11,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030"}}/>
            </div>}
          </div>

          <div style={{padding:"14px 14px 100px"}}>
            {/* Summary */}
            <div style={{background:"white",borderRadius:18,padding:"13px 16px",marginBottom:14,display:"flex",gap:0,boxShadow:"0 2px 12px rgba(0,0,0,0.05)"}}>
              {[["已繳",`${totalPaid}/${totalCards} 張`,"#6aaa85"],["未繳",`${totalCards-totalPaid}/${totalCards} 張`,"#e87888"],["繳費總額",`NT$ ${totalAmount.toLocaleString()}`,"#8898d8"]].map(([l,v,c],i)=>(
                <div key={l} style={{flex:1,textAlign:"center",borderRight:i<2?"1px solid rgba(0,0,0,0.06)":"none"}}>
                  <div style={{fontSize:10,color:"#b0a090",marginBottom:3}}>{l}</div>
                  <div style={{fontSize:13,fontWeight:700,color:c}}>{v}</div>
                </div>
              ))}
            </div>

            {/* Per month or year: show each month section */}
            {months.map(({y,m})=>{
              // helper: compute actual due date for a card given billing year/month
              const getDueDate = (card, billingY, billingM) => {
                if(!card.dueDay) return null;
                const day = Number(card.dueDay);
                if(card.dueDayType==="next") {
                  // billingM is 1-indexed (1~12); Date() month is 0-indexed
                  // so new Date(y, billingM, day) = billingM+1 month = next month ✓
                  const d = new Date(billingY, billingM, day);
                  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
                } else {
                  // current month
                  return `${billingY}-${String(billingM).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
                }
              };
              return (
              <div key={`${y}-${m}`}>
                {months.length>1&&<div style={{fontSize:13,fontWeight:700,color:"#8a7060",padding:"8px 4px 10px"}}>{y}年{m}月</div>}
                {creditCards.map((card)=>{
                  const key=ccKey(card.id,y,m);
                  const payment=ccPayments[key]||{paid:false,amount:"",note:""};
                  const expandKey=`${card.id}-${y}-${m}`;
                  const expanded=expandedCat===expandKey;
                  const setExpanded=(v)=>setExpandedCat(v?expandKey:null);
                  const dueDate = getDueDate(card, y, m);
                  // check if overdue (due date passed and not paid)
                  const isOverdue = dueDate && !payment.paid && dueDate < TODAY;
                  return (
                    <div key={card.id} style={{background:"white",borderRadius:18,marginBottom:9,overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",border:`1px solid ${payment.paid?"rgba(106,170,133,0.25)":isOverdue?"rgba(232,120,136,0.4)":"rgba(0,0,0,0.04)"}`}}>
                      <div style={{display:"flex",alignItems:"center",gap:11,padding:"12px 14px",background:payment.paid?"rgba(106,170,133,0.06)":isOverdue?"rgba(232,120,136,0.04)":"white"}}>
                        <div style={{width:40,height:40,borderRadius:13,background:`${card.color}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{card.emoji}</div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:14,fontWeight:600,color:"#5a4030"}}>{card.name}</div>
                          <div style={{fontSize:11,color:isOverdue?"#e87888":"#b0a090",marginTop:1}}>
                            {dueDate
                              ? <span>{isOverdue?"⚠️ ":""}繳費期限：{dueDate.slice(5).replace("-","/")}{payment.paid?" ✓":""}</span>
                              : "繳費期限：未設定"
                            }
                            {payment.paid&&payment.amount?` ｜ NT$ ${Number(payment.amount).toLocaleString()}`:""}
                            {payment.paid&&payment.payDate?` ｜ ${payment.payDate.slice(5).replace("-","/")} 繳款`:""}
                          </div>
                        </div>
                        {/* paid toggle */}
                        <button onClick={()=>{
                          setCcPayments(prev=>({...prev,[key]:{...payment,paid:!payment.paid}}));
                          if(!payment.paid) setExpanded(true);
                        }} style={{width:36,height:36,borderRadius:12,background:payment.paid?"#6aaa85":"#f0e8e0",border:"none",color:payment.paid?"white":"#b0a090",fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                          {payment.paid?"✓":"○"}
                        </button>
                        <button onClick={()=>setExpanded(!expanded)} style={{background:"none",border:"none",fontSize:12,color:"#c0b0a0",cursor:"pointer",padding:"4px"}}>
                          {expanded?"▲":"▼"}
                        </button>
                      </div>
                      {expanded&&<div style={{padding:"12px 14px",borderTop:"1px solid rgba(0,0,0,0.05)",background:"#fdf8f4"}}>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
                          <div>
                            <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>繳費金額 (NT$)</div>
                            <input type="number" placeholder="輸入金額" value={payment.amount||""} onChange={e=>setCcPayments(prev=>({...prev,[key]:{...payment,amount:e.target.value}}))}
                              style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"9px 12px",fontSize:14,fontWeight:700,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030",textAlign:"center"}}/>
                          </div>
                          <div>
                            <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>繳費期限</div>
                            <div style={{display:"flex",gap:5}}>
                              <select value={card.dueDayType||"current"} onChange={e=>setCreditCards(prev=>prev.map(c=>c.id===card.id?{...c,dueDayType:e.target.value}:c))}
                                style={{flex:1,border:"1.5px solid #f0e4d8",borderRadius:12,padding:"9px 6px",fontSize:12,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030",cursor:"pointer"}}>
                                <option value="current">本月</option>
                                <option value="next">下月</option>
                              </select>
                              <input type="number" placeholder="幾號" min="1" max="31" value={card.dueDay||""} onChange={e=>setCreditCards(prev=>prev.map(c=>c.id===card.id?{...c,dueDay:e.target.value}:c))}
                                style={{width:56,border:"1.5px solid #f0e4d8",borderRadius:12,padding:"9px 6px",fontSize:14,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030",textAlign:"center"}}/>
                              <span style={{display:"flex",alignItems:"center",fontSize:12,color:"#b0a090",flexShrink:0}}>日</span>
                            </div>
                          </div>
                        </div>
                        <div style={{marginBottom:10}}>
                          <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>繳費日期</div>
                          <input type="date" value={payment.payDate||""} onChange={e=>setCcPayments(prev=>({...prev,[key]:{...payment,payDate:e.target.value}}))}
                            style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"9px 12px",fontSize:14,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030"}}/>
                        </div>
                        <div>
                          <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>備註</div>
                          <input placeholder="備註說明" value={payment.note||""} onChange={e=>setCcPayments(prev=>({...prev,[key]:{...payment,note:e.target.value}}))}
                            style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:12,padding:"9px 12px",fontSize:13,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030"}}/>
                        </div>
                      </div>}
                    </div>
                  );
                })}
              </div>
              );
            })}

            {/* Manage cards */}
            <div style={{background:"white",borderRadius:20,padding:16,marginTop:8,boxShadow:"0 2px 12px rgba(0,0,0,0.05)"}}>
              <div style={{fontSize:12,fontWeight:600,color:"#b0a090",marginBottom:12,letterSpacing:0.5}}>管理信用卡</div>
              {creditCards.map((card,idx)=>(
                <div key={card.id} draggable
                  onDragStart={()=>setDragIdx(idx)}
                  onDragOver={e=>{e.preventDefault();setDragOverIdx(idx);}}
                  onDragEnd={()=>{
                    if(dragIdx!==null&&dragOverIdx!==null&&dragIdx!==dragOverIdx){
                      setCreditCards(prev=>{const arr=[...prev];const[r]=arr.splice(dragIdx,1);arr.splice(dragOverIdx,0,r);return arr;});
                    }
                    setDragIdx(null);setDragOverIdx(null);
                  }}
                  style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:dragOverIdx===idx&&dragIdx!==idx?`${card.color}22`:"#fdf8f4",borderRadius:14,marginBottom:7,border:"1px solid rgba(0,0,0,0.05)",cursor:"grab"}}>
                  <div style={{fontSize:13,color:"#c0b0a0",cursor:"grab"}}>☰</div>
                  <div style={{width:32,height:32,borderRadius:10,background:`${card.color}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{card.emoji}</div>
                  <span style={{flex:1,fontSize:13,color:"#5a4030",fontWeight:500}}>{card.name}</span>
                  {card.dueDay&&<span style={{fontSize:11,color:"#b0a090"}}>{card.dueDayType==="next"?"下月":"本月"}{card.dueDay}日</span>}
                  <div style={{display:"flex",flexDirection:"column",gap:2}}>
                    <button onClick={()=>{if(idx>0)setCreditCards(prev=>{const a=[...prev];[a[idx-1],a[idx]]=[a[idx],a[idx-1]];return a;});}} disabled={idx===0} style={{width:20,height:20,borderRadius:6,background:idx===0?"#f5ede3":"#f0e4d8",border:"none",color:"#a08070",fontSize:10,cursor:idx===0?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>▲</button>
                    <button onClick={()=>{if(idx<creditCards.length-1)setCreditCards(prev=>{const a=[...prev];[a[idx+1],a[idx]]=[a[idx],a[idx+1]];return a;});}} disabled={idx===creditCards.length-1} style={{width:20,height:20,borderRadius:6,background:idx===creditCards.length-1?"#f5ede3":"#f0e4d8",border:"none",color:"#a08070",fontSize:10,cursor:idx===creditCards.length-1?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>▼</button>
                  </div>
                  <button onClick={()=>{setCcForm({name:card.name,emoji:card.emoji,color:card.color,dueDay:card.dueDay||"",dueDayType:card.dueDayType||"current",note:card.note||""});setEditingCC(card.id);}} style={{background:"#e8f0f8",border:"none",borderRadius:10,padding:"5px 10px",fontSize:11,color:"#6888b8",cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>編輯</button>
                  <button onClick={()=>{if(creditCards.length<=1){showToast("至少保留一張");return;}setCreditCards(prev=>prev.filter(c=>c.id!==card.id));showToast("已刪除");}} style={{width:28,height:28,borderRadius:9,background:"#fff0ee",border:"1.5px solid #f8d0d0",color:"#e87888",fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>×</button>
                </div>
              ))}
            </div>
          </div>

          {/* Add/Edit card modal */}
          {editingCC&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:200,display:"flex",alignItems:"flex-end"}}>
            <div style={{background:"white",borderRadius:"24px 24px 0 0",padding:"24px 20px 40px",width:"100%",maxWidth:430,margin:"0 auto"}}>
              <div style={{fontSize:16,fontWeight:700,color:"#5a4030",marginBottom:18,textAlign:"center"}}>
                {editingCC==="new"?"新增信用卡":"編輯信用卡"}
              </div>
              <div style={{display:"flex",gap:10,marginBottom:14,alignItems:"center"}}>
                <button onClick={()=>setShowCcEmojiPicker(p=>!p)} style={{width:52,height:52,borderRadius:16,background:"#fce8ee",border:`2px solid ${showCcEmojiPicker?"#e87888":"#f8d0d8"}`,fontSize:26,cursor:"pointer",flexShrink:0}}>{ccForm.emoji}</button>
                <input value={ccForm.name} onChange={e=>setCcForm(f=>({...f,name:e.target.value}))} placeholder="信用卡名稱" style={{flex:1,border:"1.5px solid #f0e4d8",borderRadius:14,padding:"12px 14px",fontSize:15,fontFamily:"inherit",color:"#5a4030",outline:"none"}}/>
              </div>
              {showCcEmojiPicker&&<div style={{marginBottom:12}}><EmojiPicker selected={ccForm.emoji} onSelect={e=>{setCcForm(f=>({...f,emoji:e}));setShowCcEmojiPicker(false);}} color="#e87888" bgCircle="#fce8ee"/></div>}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
                <div>
                  <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>顏色</div>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    {["#e87888","#6aaa85","#8898d8","#c8983a","#d06888","#5588cc","#aa7850"].map(c=>(
                      <button key={c} onClick={()=>setCcForm(f=>({...f,color:c}))} style={{width:28,height:28,borderRadius:8,background:c,border:ccForm.color===c?"3px solid #333":"2px solid transparent",cursor:"pointer"}}/>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:11,color:"#b0a090",marginBottom:5}}>繳費期限</div>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}>
                    <select value={ccForm.dueDayType||"current"} onChange={e=>setCcForm(f=>({...f,dueDayType:e.target.value}))}
                      style={{flex:1,border:"1.5px solid #f0e4d8",borderRadius:12,padding:"10px 8px",fontSize:12,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030",cursor:"pointer"}}>
                      <option value="current">本月</option>
                      <option value="next">下月</option>
                    </select>
                    <input type="number" placeholder="幾號" min="1" max="31" value={ccForm.dueDay} onChange={e=>setCcForm(f=>({...f,dueDay:e.target.value}))}
                      style={{width:54,border:"1.5px solid #f0e4d8",borderRadius:12,padding:"10px 6px",fontSize:14,fontFamily:"inherit",outline:"none",textAlign:"center",color:"#5a4030"}}/>
                    <span style={{fontSize:12,color:"#b0a090",flexShrink:0}}>日</span>
                  </div>
                </div>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>{setEditingCC(null);setShowCcEmojiPicker(false);}} style={{flex:1,padding:"13px",border:"1.5px solid #f0e4d8",borderRadius:16,background:"white",fontSize:14,cursor:"pointer",fontFamily:"inherit",color:"#a09080"}}>取消</button>
                <button onClick={()=>{
                  if(!ccForm.name.trim()){showToast("請輸入卡片名稱");return;}
                  if(editingCC==="new"){
                    setCreditCards(prev=>[...prev,{id:`cc${Date.now()}`,name:ccForm.name.trim(),emoji:ccForm.emoji,color:ccForm.color,dueDay:ccForm.dueDay,dueDayType:ccForm.dueDayType||"current",note:ccForm.note}]);
                    showToast("新增成功 ✨");
                  } else {
                    setCreditCards(prev=>prev.map(c=>c.id===editingCC?{...c,name:ccForm.name.trim(),emoji:ccForm.emoji,color:ccForm.color,dueDay:ccForm.dueDay,dueDayType:ccForm.dueDayType||"current",note:ccForm.note}:c));
                    showToast("已更新 ✓");
                  }
                  setEditingCC(null);setShowCcEmojiPicker(false);
                }} style={{flex:2,padding:"13px",border:"none",borderRadius:16,background:"linear-gradient(135deg,#f0a0b8,#e07890)",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",color:"white",boxShadow:"0 4px 14px rgba(224,120,144,0.4)"}}>
                  {editingCC==="new"?"新增":"儲存"}
                </button>
              </div>
            </div>
          </div>}
        </>}
        )()}
        {/* ══════ CC WALLET ══════ */}
        {page==="ccwallet"&&(()=>{
          const ALL_TAGS = [...new Set(ccWallet.flatMap(c=>c.tags))].sort();
          const filtered = ccWallet.filter(c=>{
            const freqOk = ccWalletFilter==="全部"||c.freq===ccWalletFilter;
            const tagOk  = !searchTag || c.tags.includes(searchTag);
            const txtOk  = !searchText || c.name.includes(searchText)||c.bank.includes(searchText)||c.tags.some(t=>t.includes(searchText));
            return freqOk&&tagOk&&txtOk;
          });
          return <>
          <div style={{background:"#faf6f1",padding:"52px 16px 10px",borderBottom:"1px solid #f0e8e0"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
              <button onClick={()=>goTo("creditcards")} style={{background:"rgba(255,255,255,0.8)",border:"none",borderRadius:12,width:34,height:34,fontSize:18,cursor:"pointer",color:"#8a7060",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>‹</button>
              <div style={{fontSize:15,fontWeight:700,color:"#5a4030"}}>📋 信用卡冊</div>
              <div style={{width:34}}/>
            </div>
            {/* Text search */}
            <div style={{display:"flex",gap:8,marginBottom:12,alignItems:"center"}}>
              <input value={searchText} onChange={e=>setSearchText(e.target.value)} placeholder="🔍 搜尋卡片名稱或功能…"
                style={{flex:1,border:"1px solid #f0e8e0",borderRadius:10,padding:"6px 11px",fontSize:11,fontFamily:"inherit",outline:"none",background:"white",color:"#5a4030"}}/>
              {searchText&&<button onClick={()=>setSearchText("")} style={{background:"white",border:"1px solid #f0e8e0",borderRadius:8,width:26,height:26,color:"#8a7060",cursor:"pointer",fontSize:12}}>×</button>}
            </div>
            {/* Summary counts */}
            <div style={{display:"flex",gap:6,background:"white",borderRadius:14,padding:"10px 12px",border:"1px solid #f0e8e0"}}>
              {[["全部",ccWallet.length],["常用",ccWallet.filter(c=>c.freq==="常用").length],["不常用",ccWallet.filter(c=>c.freq==="不常用").length]].map(([l,n])=>(
                <button key={l} onClick={()=>setCcWalletFilter(l)} style={{flex:1,textAlign:"center",background:"none",border:"none",cursor:"pointer",padding:"6px 8px"}}>
                  <div style={{fontSize:15,fontWeight:700,color:ccWalletFilter===l?"#d0607a":"#c0b0a0"}}>{n}</div>
                  <div style={{fontSize:10,color:ccWalletFilter===l?"#d0607a":"#b0a090",fontWeight:ccWalletFilter===l?700:400}}>{l}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Tag filter bar */}
          <div style={{background:"white",borderBottom:"1px solid rgba(0,0,0,0.05)",padding:"10px 12px 8px"}}>
            <div style={{fontSize:11,color:"#b0a090",marginBottom:8,fontWeight:600}}>🏷️ 功能篩選</div>
            <div style={{display:"flex",gap:7,overflowX:"auto",scrollbarWidth:"none",paddingBottom:2}}>
              <button onClick={()=>setSearchTag(null)} style={{flexShrink:0,padding:"3px 10px",borderRadius:16,border:`1.5px solid ${!searchTag?"#e87888":"#e8ddd4"}`,background:!searchTag?"#fce8ee":"white",color:!searchTag?"#e87888":"#a09080",fontSize:7,cursor:"pointer",fontFamily:"inherit",fontWeight:!searchTag?700:400,whiteSpace:"nowrap"}}>全部</button>
              {ALL_TAGS.map(tag=>(
                <button key={tag} onClick={()=>setSearchTag(searchTag===tag?null:tag)}
                  style={{flexShrink:0,padding:"3px 10px",borderRadius:16,border:`1.5px solid ${searchTag===tag?"#e87888":"#e8ddd4"}`,background:searchTag===tag?"#fce8ee":"white",color:searchTag===tag?"#e87888":"#a09080",fontSize:7,cursor:"pointer",fontFamily:"inherit",fontWeight:searchTag===tag?700:400,whiteSpace:"nowrap"}}>
                  {tag}
                </button>
              ))}
            </div>
            {(searchTag||searchText)&&<div style={{marginTop:8,fontSize:11,color:"#e87888",fontWeight:600}}>
              找到 {filtered.length} 張符合的信用卡
              {searchTag&&<span style={{background:"#fce8ee",borderRadius:8,padding:"2px 8px",marginLeft:6}}>#{searchTag}</span>}
            </div>}
          </div>

          <div style={{padding:"12px 14px 100px"}}>
            {filtered.length===0&&<div style={{textAlign:"center",padding:"40px",color:"#c0b0a0",fontSize:14}}>
              🌸 沒有符合的信用卡<br/>
              <button onClick={()=>{setSearchTag(null);setSearchText("");}} style={{marginTop:12,background:"#fce8ee",border:"none",borderRadius:12,padding:"8px 16px",color:"#e87888",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>清除篩選</button>
            </div>}
            {filtered.map(card=>{
              const isExp = expandedCard===card.id;
              return (
                <div key={card.id} style={{background:"white",borderRadius:22,marginBottom:12,overflow:"hidden",boxShadow:"0 3px 16px rgba(0,0,0,0.06)",border:`1px solid ${card.color}22`}}>
                  {/* Header */}
                  <div onClick={()=>setExpandedCard(isExp?null:card.id)} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",cursor:"pointer",background:`linear-gradient(135deg,${card.color}14,${card.color}05)`}}>
                    <div style={{width:50,height:50,borderRadius:16,background:`${card.color}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>{card.emoji}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:15,fontWeight:700,color:"#5a4030"}}>{card.name}</div>
                      <div style={{fontSize:11,color:"#b0a090",marginTop:1}}>{card.bank}</div>
                      <div style={{display:"flex",gap:5,marginTop:6,flexWrap:"wrap"}}>
                        <span style={{background:`${card.color}22`,color:card.color,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20}}>{card.cashback} 回饋</span>
                        <span style={{background:card.freq==="常用"?"#e8f8ee":"#f8f0e8",color:card.freq==="常用"?"#5a9870":"#a08050",fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:20}}>{card.freq}</span>
                        {/* highlight matched tag */}
                        {searchTag&&card.tags.includes(searchTag)&&<span style={{background:"#fce8ee",color:"#e87888",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20}}>✓ {searchTag}</span>}
                      </div>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6}}>
                      {/* Official link button */}
                      <a href={card.officialUrl} target="_blank" rel="noopener noreferrer"
                        onClick={e=>e.stopPropagation()}
                        style={{background:`${card.color}22`,border:`1px solid ${card.color}44`,borderRadius:10,padding:"5px 10px",fontSize:10,color:card.color,textDecoration:"none",fontWeight:700,whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:4}}>
                        🔗 官網
                      </a>
                      <div style={{fontSize:11,color:"#c0b0a0"}}>{isExp?"▲":"▼"}</div>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isExp&&<div style={{borderTop:`1px solid ${card.color}22`}}>
                    {/* All tags */}
                    <div style={{padding:"10px 14px 0",display:"flex",gap:5,flexWrap:"wrap"}}>
                      {card.tags.map(t=>(
                        <button key={t} onClick={()=>setSearchTag(searchTag===t?null:t)}
                          style={{padding:"4px 10px",borderRadius:14,border:`1px solid ${searchTag===t?card.color:"#e8ddd4"}`,background:searchTag===t?`${card.color}18`:"#f8f4f0",color:searchTag===t?card.color:"#a09080",fontSize:11,cursor:"pointer",fontFamily:"inherit"}}>
                          {t}
                        </button>
                      ))}
                    </div>
                    {/* Benefits */}
                    <div style={{padding:"12px 14px 8px"}}>
                      <div style={{fontSize:12,fontWeight:600,color:"#b0a090",marginBottom:10,letterSpacing:0.5}}>💰 回饋明細</div>
                      {card.benefits.map((b,i)=>(
                        <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",background:i%2===0?`${card.color}08`:"rgba(255,255,255,0.5)",borderRadius:12,marginBottom:6}}>
                          <div style={{fontSize:12,flexShrink:0,width:110,color:"#6a5040"}}>{b.category}</div>
                          <div style={{flex:1}}>
                            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                              <span style={{fontSize:18,fontWeight:800,color:card.color}}>{b.rate}</span>
                              <span style={{fontSize:10,color:"#b0a090",background:"#f5f0ec",padding:"2px 7px",borderRadius:10}}>{b.limit}</span>
                            </div>
                            <div style={{fontSize:11,color:"#a09080",lineHeight:1.5}}>{b.condition}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Annual fee + validity */}
                    <div style={{padding:"0 14px 10px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                      <div style={{background:"#f8f4f0",borderRadius:12,padding:"10px 12px"}}>
                        <div style={{fontSize:10,color:"#b0a090",marginBottom:4}}>年費</div>
                        <div style={{fontSize:11,fontWeight:600,color:"#6a5040",lineHeight:1.5}}>{card.annualFee}</div>
                      </div>
                      <div style={{background:"#f8f4f0",borderRadius:12,padding:"10px 12px"}}>
                        <div style={{fontSize:10,color:"#b0a090",marginBottom:4}}>優惠效期</div>
                        <div style={{fontSize:13,fontWeight:700,color:card.validUntil<TODAY?"#e87888":"#5a9870"}}>{card.validUntil}</div>
                      </div>
                    </div>
                    {card.note&&<div style={{margin:"0 14px 10px",padding:"10px 12px",background:`${card.color}10`,borderRadius:12,fontSize:11,color:"#a09080",lineHeight:1.6,border:`1px dashed ${card.color}44`}}>
                      ⚠️ {card.note}
                    </div>}
                    {/* Official link full row */}
                    <div style={{padding:"0 14px 10px"}}>
                      <a href={card.officialUrl} target="_blank" rel="noopener noreferrer"
                        style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"12px",background:`${card.color}18`,border:`1.5px solid ${card.color}44`,borderRadius:16,color:card.color,textDecoration:"none",fontSize:13,fontWeight:700}}>
                        🔗 前往 {card.bank} 官方信用卡頁面
                      </a>
                    </div>
                    {/* Freq toggle */}
                    <div style={{padding:"0 14px 14px",display:"flex",gap:8}}>
                      <button onClick={()=>setCcWallet(prev=>prev.map(c=>c.id===card.id?{...c,freq:"常用"}:c))} style={{flex:1,padding:"9px",border:`1.5px solid ${card.freq==="常用"?"#6aaa85":"#e8ddd4"}`,borderRadius:14,background:card.freq==="常用"?"#e8f8ee":"white",color:card.freq==="常用"?"#5a9870":"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:card.freq==="常用"?700:400}}>✓ 設為常用</button>
                      <button onClick={()=>setCcWallet(prev=>prev.map(c=>c.id===card.id?{...c,freq:"不常用"}:c))} style={{flex:1,padding:"9px",border:`1.5px solid ${card.freq==="不常用"?"#c8983a":"#e8ddd4"}`,borderRadius:14,background:card.freq==="不常用"?"#f8eedc":"white",color:card.freq==="不常用"?"#a08040":"#a09080",fontSize:12,cursor:"pointer",fontFamily:"inherit",fontWeight:card.freq==="不常用"?700:400}}>收起不常用</button>
                    </div>
                  </div>}
                </div>
              );
            })}
            <div style={{fontSize:11,color:"#c0b0a0",textAlign:"center",padding:"8px 0 4px",lineHeight:1.8}}>
              ⚠️ 回饋資訊依2026年各銀行官網整理，實際優惠以官方公告為準<br/>
              點「🔗 官網」可直接前往各銀行信用卡介紹頁
            </div>
          </div>
          <BottomNav page="creditcards" setPage={goTo} onAdd={openAddNew}/>
        </>}
        )()}

        {page==="stats"&&(()=>{
          // ── compute date range ──
          let dateStart, dateEnd, periodLabel;
          if(statsView==="year"){
            dateStart=`${statsYear}-01-01`; dateEnd=`${statsYear}-12-31`;
            periodLabel=`${statsYear}年`;
          } else if(statsView==="month"){
            const lastDay=new Date(statsYear,statsMonth,0).getDate();
            dateStart=`${statsYear}-${String(statsMonth).padStart(2,"0")}-01`;
            dateEnd=`${statsYear}-${String(statsMonth).padStart(2,"0")}-${String(lastDay).padStart(2,"0")}`;
            periodLabel=`${statsYear}年${statsMonth}月`;
          } else {
            dateStart=customStart; dateEnd=customEnd;
            periodLabel=`${customStart.slice(5).replace("-","/")} ～ ${customEnd.slice(5).replace("-","/")}`;
          }

          const inRange = r => r.date>=dateStart && r.date<=dateEnd && (r.section==="income"||r.section==="expense");
          const statsRecs = records.filter(inRange);
          const incomeRecs = statsRecs.filter(r=>r.section==="income");
          const expenseRecs = statsRecs.filter(r=>r.section==="expense");
          const totalIncome = incomeRecs.reduce((s,r)=>s+r.amount,0);
          const totalExpense = expenseRecs.reduce((s,r)=>s+r.amount,0);
          const balance = totalIncome - totalExpense;

          // group by category
          const groupBy = (arr) => {
            const m={};
            arr.forEach(r=>{ if(!m[r.category]) m[r.category]=[]; m[r.category].push(r); });
            return Object.entries(m).map(([cat,items])=>({cat,items,total:items.reduce((s,r)=>s+r.amount,0)})).sort((a,b)=>b.total-a.total);
          };
          const incomeGroups = groupBy(incomeRecs);
          const expenseGroups = groupBy(expenseRecs);

          // monthly breakdown for year view
          const monthlyBreakdown = statsView==="year" ? Array.from({length:12},(_,i)=>{
            const m=String(i+1).padStart(2,"0");
            const key=`${statsYear}-${m}`;
            const inc=records.filter(r=>r.date.startsWith(key)&&r.section==="income").reduce((s,r)=>s+r.amount,0);
            const exp=records.filter(r=>r.date.startsWith(key)&&r.section==="expense").reduce((s,r)=>s+r.amount,0);
            return {label:`${i+1}月`,inc,exp,key};
          }) : null;

          // flat list rows for income/expense tabs
          const FlatList = ({recs, color}) => {
            const byDate = [...recs].sort((a,b)=>b.date.localeCompare(a.date));
            if(byDate.length===0) return <div style={{textAlign:"center",padding:"40px 0",color:"#c0b0a0",fontSize:14}}>空的資料</div>;
            // group by category for category rows
            const groups = groupBy(recs);
            return (
              <div style={{background:"white",borderRadius:16,overflow:"hidden",border:"1px solid rgba(0,0,0,0.06)"}}>
                {groups.map(({cat,items,total},gi)=>(
                  <div key={cat}>
                    <div onClick={()=>setExpandedCat(expandedCat===cat?null:cat)}
                      style={{display:"flex",alignItems:"center",padding:"13px 16px",borderBottom:"1px solid rgba(0,0,0,0.05)",cursor:"pointer",background:expandedCat===cat?"#fdf8f4":"white"}}>
                      <span style={{flex:1,fontSize:14,color:"#5a4030"}}>{cat.split(" ").slice(1).join(" ")||cat}</span>
                      <span style={{fontSize:14,fontWeight:600,color,marginRight:8}}>{fmt(total).replace("NT$ ","$")}</span>
                      <span style={{fontSize:11,color:"#c0b0a0"}}>{expandedCat===cat?"▲":"▼"}</span>
                    </div>
                    {expandedCat===cat&&items.sort((a,b)=>b.date.localeCompare(a.date)).map(r=>(
                      <div key={r.id} style={{display:"flex",alignItems:"center",padding:"10px 16px 10px 28px",borderBottom:"1px solid rgba(0,0,0,0.04)",background:"#fdf8f4"}}>
                        <span style={{fontSize:11,color:"#c0b0a0",width:42,flexShrink:0}}>{r.date.slice(5).replace("-","/")}</span>
                        <span style={{flex:1,fontSize:12,color:"#7a6050"}}>{r.note||cat.split(" ").slice(1).join(" ")}</span>
                        <span style={{fontSize:12,fontWeight:600,color,marginRight:6}}>{fmt(r.amount).replace("NT$ ","$")}</span>
                        <button onClick={e=>{e.stopPropagation();handleDelete(r.id);}} style={{background:"none",border:"none",fontSize:11,opacity:0.3,cursor:"pointer"}}>✕</button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            );
          };

          const TODAY_MONTH = TODAY.slice(0,7);
          const CatGroup = ({groups, color}) => groups.length===0
            ? <div style={{textAlign:"center",padding:"30px 0",color:"#c0b0a0",fontSize:13}}>🌸 沒有記錄</div>
            : groups.map(({cat,items,total})=>(
              <div key={cat} style={{background:"white",borderRadius:16,marginBottom:8,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,0.04)",border:"1px solid rgba(0,0,0,0.04)"}}>
                <div onClick={()=>setExpandedCat(expandedCat===cat?null:cat)}
                  style={{display:"flex",alignItems:"center",padding:"12px 14px",cursor:"pointer",gap:10}}>
                  <div style={{width:36,height:36,borderRadius:12,background:"#fef3e4",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{cat.split(" ")[0]}</div>
                  <span style={{flex:1,fontSize:13,fontWeight:600,color:"#4a3828"}}>{cat.split(" ").slice(1).join(" ")||cat}</span>
                  <span style={{fontSize:13,fontWeight:700,color}}>{fmt(total)}</span>
                  <span style={{fontSize:10,color:"#c0b0a0"}}>{expandedCat===cat?"▲":"▼"}</span>
                </div>
                {expandedCat===cat&&<div style={{borderTop:"1px solid #f5ede0"}}>
                  {items.sort((a,b)=>b.date.localeCompare(a.date)).map(r=>(
                    <div key={r.id} style={{display:"flex",alignItems:"center",padding:"9px 14px 9px 22px",borderBottom:"1px solid #faf4ef",background:"#fffcf9"}}>
                      <span style={{fontSize:11,color:"#c0b0a0",width:40,flexShrink:0}}>{r.date.slice(5).replace("-","/")}</span>
                      <span style={{flex:1,fontSize:12,color:"#7a6050"}}>{r.note||cat.split(" ").slice(1).join(" ")}</span>
                      <span style={{fontSize:12,fontWeight:600,color,marginRight:6}}>{fmt(r.amount)}</span>
                      <button onClick={e=>{e.stopPropagation();handleDelete(r.id);}} style={{background:"none",border:"none",fontSize:11,opacity:0.3,cursor:"pointer"}}>✕</button>
                    </div>
                  ))}
                </div>}
              </div>
            ));

          return <>
          {/* ── Top bar ── */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"52px 20px 10px",background:"#faf6f1"}}>
            <div style={{width:38}}/>
            <div style={{fontSize:17,fontWeight:700,color:"#4a3828"}}>統計</div>
            <div onClick={()=>setShowBackup(true)} style={{width:38,height:38,borderRadius:14,background:"#f0e4d4",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,cursor:"pointer"}}>🐻</div>
          </div>

          <div style={{background:"#faf6f1",paddingBottom:100,minHeight:"100vh"}}>
            {/* ── Segmented: 年/月/自訂 ── */}
            <div style={{margin:"0 16px 6px",background:"white",borderRadius:20,padding:4,display:"flex",boxShadow:"0 2px 10px rgba(0,0,0,0.05)",border:"1px solid #f0e4d8"}}>
              {[["year","年"],["month","月"],["custom","自訂"]].map(([v,l])=>(
                <button key={v} onClick={()=>{setStatsView(v);setExpandedCat(null);scrollRef.current?.scrollTo({top:0,behavior:"instant"});}} style={{flex:1,padding:"7px 0",border:"none",borderRadius:14,background:statsView===v?"linear-gradient(135deg,#f0a0b0,#e87888)":"transparent",color:statsView===v?"white":"#a09080",fontSize:12,fontWeight:statsView===v?700:400,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"}}>
                  {l}
                </button>
              ))}
            </div>

            {/* ── Segmented: 總覽/收入/支出 ── */}
            <div style={{margin:"0 16px 6px",background:"white",borderRadius:20,padding:4,display:"flex",boxShadow:"0 2px 10px rgba(0,0,0,0.05)",border:"1px solid #f0e4d8"}}>
              {[["overview","總覽"],["income","收入"],["expense","支出"]].map(([v,l])=>(
                <button key={v} onClick={()=>{setStatsTab(v);setExpandedCat(null);scrollRef.current?.scrollTo({top:0,behavior:"instant"});}} style={{flex:1,padding:"6px 0",border:"none",borderRadius:14,background:statsTab===v?"#fef3e4":"transparent",color:statsTab===v?"#c0783a":"#a09080",fontSize:11,fontWeight:statsTab===v?700:400,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s"}}>
                  {l}
                </button>
              ))}
            </div>

            {/* ── Period Navigator ── */}
            <div style={{margin:"0 16px 14px"}}>
              {statsView==="custom"
                ? <div style={{display:"flex",alignItems:"center",gap:8,background:"white",borderRadius:16,padding:"10px 14px",boxShadow:"0 2px 10px rgba(0,0,0,0.04)",border:"1px solid #f0e4d8"}}>
                    <input type="date" value={customStart} onChange={e=>{setCustomStart(e.target.value);setExpandedCat(null);}} style={{flex:1,border:"none",fontSize:13,fontFamily:"inherit",outline:"none",color:"#5a4030",background:"transparent"}}/>
                    <span style={{color:"#c0a898",fontSize:13,flexShrink:0}}>～</span>
                    <input type="date" value={customEnd} onChange={e=>{setCustomEnd(e.target.value);setExpandedCat(null);}} style={{flex:1,border:"none",fontSize:13,fontFamily:"inherit",outline:"none",color:"#5a4030",background:"transparent"}}/>
                  </div>
                : <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:"white",borderRadius:16,padding:"10px 16px",boxShadow:"0 2px 10px rgba(0,0,0,0.04)",border:"1px solid #f0e4d8"}}>
                    <button onClick={()=>{if(statsView==="year")setStatsYear(y=>y-1);else{let m=statsMonth-1,y=statsYear;if(m<1){m=12;y--;}setStatsMonth(m);setStatsYear(y);}setExpandedCat(null);scrollRef.current?.scrollTo({top:0,behavior:"instant"});}} style={{background:"none",border:"none",fontSize:20,color:"#c0a888",cursor:"pointer",padding:"0 6px"}}>‹</button>
                    <div style={{fontSize:15,fontWeight:700,color:"#5a4030"}}>{periodLabel}</div>
                    <button onClick={()=>{if(statsView==="year")setStatsYear(y=>y+1);else{let m=statsMonth+1,y=statsYear;if(m>12){m=1;y++;}setStatsMonth(m);setStatsYear(y);}setExpandedCat(null);scrollRef.current?.scrollTo({top:0,behavior:"instant"});}} style={{background:"none",border:"none",fontSize:20,color:"#c0a888",cursor:"pointer",padding:"0 6px"}}>›</button>
                  </div>
              }
            </div>

            <div style={{padding:"0 16px"}}>

            {/* ══ OVERVIEW TAB ══ */}
            {statsTab==="overview"&&<>
              {/* 總覽熊熊卡片 */}
              <div style={{background:"#fef6eb",borderRadius:24,padding:"18px 20px",marginBottom:14,boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)",display:"flex",alignItems:"center",gap:16}}>
                <img src={BEAR_INCOME_IMG} alt="bear" style={{width:130,height:130,objectFit:"contain",flexShrink:0}}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,fontWeight:600,color:"#c0a888",marginBottom:10}}>總覽 ✨</div>
                  {[["支出",totalExpense,"#e87888"],["收入",totalIncome,"#6aaa85"],["餘額",balance,balance>=0?"#c0783a":"#e87888"]].map(([l,v,vc])=>(
                    <div key={l} style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                      <span style={{fontSize:12,color:"#a09080",width:28}}>{l}</span>
                      <span style={{fontSize:14,fontWeight:700,color:vc,marginLeft:"auto"}}>{l==="餘額"&&v>0?"+":""}{fmt(v)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 年度柱狀圖 */}
              {statsView==="year"&&monthlyBreakdown&&<>
                <div style={{background:"white",borderRadius:24,padding:"16px 14px 8px",marginBottom:14,boxShadow:"0 2px 14px rgba(0,0,0,0.05)",border:"1px solid rgba(0,0,0,0.04)"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                    <div style={{fontSize:13,fontWeight:700,color:"#5a4030"}}>各月明細 ✨</div>
                    <div style={{display:"flex",gap:10,fontSize:11,color:"#a09080"}}>
                      <span><span style={{display:"inline-block",width:8,height:8,borderRadius:3,background:"#f0a0b0",marginRight:3}}/>支出</span>
                      <span><span style={{display:"inline-block",width:8,height:8,borderRadius:3,background:"#90c8a8",marginRight:3}}/>收入</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={140}>
                    <BarChart data={monthlyBreakdown} barGap={2} margin={{top:4,right:4,left:-20,bottom:0}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f5ede0" vertical={false}/>
                      <XAxis dataKey="label" tick={{fontSize:10,fill:"#b0a090"}} axisLine={false} tickLine={false}/>
                      <YAxis tick={{fontSize:9,fill:"#c0b0a0"}} axisLine={false} tickLine={false} tickFormatter={v=>v>=1000?`${v/1000}k`:v}/>
                      <Tooltip formatter={(v,n)=>[fmt(v),n==="exp"?"支出":"收入"]} contentStyle={{borderRadius:12,border:"none",boxShadow:"0 4px 20px rgba(0,0,0,0.1)",fontSize:12}}/>
                      <Bar dataKey="exp" fill="#f0a0b0" radius={[4,4,0,0]} maxBarSize={14}/>
                      <Bar dataKey="inc" fill="#90c8a8" radius={[4,4,0,0]} maxBarSize={14}/>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* 各月卡片列表 */}
                <div style={{marginBottom:14}}>
                  {monthlyBreakdown.map((m,i)=>{
                    const isCurr = `${statsYear}-${String(i+1).padStart(2,"0")}` === TODAY_MONTH;
                    const hasData = m.inc>0||m.exp>0;
                    return(
                      <div key={m.key} onClick={()=>{setStatsView("month");setStatsMonth(i+1);setStatsYear(statsYear);setStatsTab("overview");setExpandedCat(null);scrollRef.current?.scrollTo({top:0,behavior:"instant"});}} style={{background:isCurr?"#fff0f3":"white",borderRadius:18,padding:"12px 16px",marginBottom:8,boxShadow:"0 2px 10px rgba(0,0,0,0.04)",border:`1px solid ${isCurr?"#f0c0c8":"rgba(0,0,0,0.04)"}`,display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}>
                        <div style={{width:38,height:38,borderRadius:12,background:isCurr?"#f0c8d0":"#f5ede0",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                          <span style={{fontSize:11,fontWeight:700,color:isCurr?"#e87888":"#a09080"}}>{i+1}月</span>
                        </div>
                        <div style={{flex:1}}>
                          {hasData
                            ? <>
                                {m.inc>0&&<div style={{fontSize:12,color:"#6aaa85",fontWeight:500}}>收入 {fmt(m.inc)}</div>}
                                {m.exp>0&&<div style={{fontSize:12,color:"#e87888",fontWeight:500}}>支出 {fmt(m.exp)}</div>}
                              </>
                            : <div style={{fontSize:12,color:"#c0b0a0"}}>—</div>
                          }
                        </div>
                        <div style={{fontSize:18,color:"#d0c0b8"}}>›</div>
                      </div>
                    );
                  })}
                </div>
              </>}


            </>}

            {/* ══ INCOME TAB ══ */}
            {statsTab==="income"&&<>
              <div style={{background:"white",borderRadius:20,padding:"14px 16px",marginBottom:14,boxShadow:"0 2px 10px rgba(0,0,0,0.04)",border:"1px solid #f0e4d8",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:14,fontWeight:700,color:"#5a4030"}}>收入合計</span>
                <span style={{fontSize:18,fontWeight:700,color:"#6aaa85"}}>{fmt(totalIncome)}</span>
              </div>
              <CatGroup groups={incomeGroups} color="#6aaa85"/>
            </>}

            {/* ══ EXPENSE TAB ══ */}
            {statsTab==="expense"&&<>
              <div style={{background:"white",borderRadius:20,padding:"14px 16px",marginBottom:14,boxShadow:"0 2px 10px rgba(0,0,0,0.04)",border:"1px solid #f0e4d8",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:14,fontWeight:700,color:"#5a4030"}}>支出合計</span>
                <span style={{fontSize:18,fontWeight:700,color:"#e87888"}}>{fmt(totalExpense)}</span>
              </div>
              <CatGroup groups={expenseGroups} color="#e87888"/>
            </>}

            </div>
          </div>
          <BottomNav page={page} setPage={goTo} onAdd={openAddNew}/>
        </>}
        )()}

        {/* ══════ MEMO ══════ */}
        {page==="memo"&&(()=>{
          const addMemo = () => {
            if(!memoInput.trim()) return;
            setMemos(p=>[...p,{id:crypto.randomUUID(),text:memoInput.trim(),done:false,date:TODAY}]);
            setMemoInput("");
          };
          return<>
          <div style={{display:"flex",alignItems:"center",padding:"48px 16px 16px",background:"white",borderBottom:"1px solid rgba(0,0,0,0.05)"}}>
            <button onClick={()=>goTo("home")} style={{background:"none",border:"none",fontSize:24,cursor:"pointer",color:"#c0a888",width:36}}>‹</button>
            <div style={{fontSize:17,fontWeight:700,color:"#5a4030",flex:1,textAlign:"center"}}>📝 備忘錄</div>
            <div style={{width:36}}/>
          </div>
          <div style={{padding:"16px 16px 100px"}}>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:16}}>
              <input value={memoInput} onChange={e=>setMemoInput(e.target.value)} placeholder="新增備忘事項…" onKeyDown={e=>{if(e.key==="Enter") addMemo();}} style={{width:"100%",border:"1.5px solid #f0e4d8",borderRadius:14,padding:"12px 14px",fontSize:12,fontFamily:"inherit",color:"#6a5040",background:"white",outline:"none",boxShadow:"0 2px 10px rgba(0,0,0,0.04)",boxSizing:"border-box"}}/>
              <button onClick={addMemo} style={{width:"100%",padding:"8px 0",borderRadius:14,background:"#e87888",border:"none",color:"#fff",fontSize:10,fontWeight:600,cursor:"pointer",boxShadow:"0 3px 12px rgba(232,120,136,0.35)",fontFamily:"inherit",letterSpacing:0.5}}>＋ 新增備忘</button>
            </div>
            {memos.length===0&&<div style={{textAlign:"center",padding:"40px",color:"#c0b0a0",fontSize:14}}>📝 還沒有備忘事項</div>}
            {memos.filter(m=>!m.done).map(m=>(
              <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,background:"white",borderRadius:18,padding:"13px 15px",marginBottom:9,boxShadow:"0 2px 12px rgba(0,0,0,0.04)",border:"1px solid rgba(0,0,0,0.04)"}}>
                <button onClick={()=>setMemos(p=>p.map(x=>x.id===m.id?{...x,done:!x.done}:x))} style={{background:"none",border:"none",fontSize:18,cursor:"pointer"}}>⬜</button>
                <span style={{flex:1,fontSize:14,color:"#5a4030"}}>{m.text}</span>
                <span style={{fontSize:11,color:"#c0b0a0",whiteSpace:"nowrap"}}>{m.date}</span>
                <button onClick={()=>setConfirmDel({message:"確定要刪除這則備忘錄嗎？",onConfirm:()=>setMemos(p=>p.filter(x=>x.id!==m.id))})} style={{background:"none",border:"none",fontSize:13,opacity:0.3,cursor:"pointer"}}>✕</button>
              </div>
            ))}
            {memos.some(m=>m.done)&&<>
              <div style={{fontSize:12,fontWeight:600,color:"#b0a090",letterSpacing:1,marginTop:20,marginBottom:12}}>已完成</div>
              {memos.filter(m=>m.done).map(m=>(
                <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,background:"white",borderRadius:18,padding:"13px 15px",marginBottom:9,opacity:0.6,border:"1px solid rgba(0,0,0,0.03)"}}>
                  <button onClick={()=>setMemos(p=>p.map(x=>x.id===m.id?{...x,done:!x.done}:x))} style={{background:"none",border:"none",fontSize:18,cursor:"pointer"}}>✅</button>
                  <span style={{flex:1,fontSize:14,color:"#8a7868",textDecoration:"line-through"}}>{m.text}</span>
                  <button onClick={()=>setConfirmDel({message:"確定要刪除這則備忘錄嗎？",onConfirm:()=>setMemos(p=>p.filter(x=>x.id!==m.id))})} style={{background:"none",border:"none",fontSize:13,opacity:0.35,cursor:"pointer"}}>✕</button>
                </div>
              ))}
            </>}
          </div>
          <BottomNav page={page} setPage={goTo} onAdd={openAddNew}/>
        </>
        })()}

      </div>
    </div>
  );
}

function Label({children}) {
  return <div style={{fontSize:12,fontWeight:600,color:"#b0a090",letterSpacing:0.5,marginBottom:8}}>{children}</div>;
}
