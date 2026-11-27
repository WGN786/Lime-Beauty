/* ============================================================
   The Lime Beauty — script.js
   Language toggle (EN/UR) | Services & Team data | WhatsApp booking
   ============================================================ */

/* ---------------- DATA ---------------- */
const SERVICES = [
  { en:"Bridal Makeup", ur:"برائیڈل میک اپ",
    dEn:"Full bridal look with premium products, jewelry-friendly finish and touch-ups.",
    dUr:"بہترین مصنوعات، زیور کے مطابق فنش اور ٹچ اپس کے ساتھ مکمل برائیڈل لوک۔" },
  { en:"Party Makeup", ur:"پارٹی میک اپ",
    dEn:"Party glam, natural look, photoshoot style and event makeup.",
    dUr:"پارٹی گلیم، قدرتی روپ، فوٹو شوٹ اسٹائل اور ایونٹ میک اپ۔" },
  { en:"Facial", ur:"جامل",
    dEn:"Deep cleansing, exfoliation and glow facial for all skin types.",
    dUr:"تمام قسم کی جلد کے لیے گہری کلینسنگ، ایکس فولی ایشن اور چمک والی جامل۔" },
  { en:"Skin Polish", ur:"سکن پولش",
    dEn:"Skin polish, whitening bleach and cleansing treatments.",
    dUr:"سکن پولش، وائٹننگ بلیچ اور کلینسنگ ٹریٹمنٹس۔" },
  { en:"Hair Keratin", ur:"ہیئر کیراتن",
    dEn:"Smoothing keratin treatment for shiny, frizz-free hair.",
    dUr:"چمکدار اور بے جھڑک بالوں کے لیے سمیدھ کیراتن ٹریٹمنٹ۔" },
  { en:"Hair Straightening", ur:"ہیئر سٹرائٹننگ",
    dEn:"Hair sticking / straightening with long-lasting results.",
    dUr:"پائیدار نتائج کے ساتھ ہیئر سٹکنگ / سٹرائٹننگ۔" },
  { en:"Hair Rebonding", ur:"ہیئر ری بانڈنگ",
    dEn:"Complete rebonding for perfectly straight, manageable hair.",
    dUr:"بالکل سیدھے اور آسانی سے سنبھلنے والے بالوں کے لیے مکمل ری بانڈنگ۔" },
  { en:"Mani & Pedi Cure", ur:"مینی اور پیڈی کیور",
    dEn:"Manicure, pedicure, nail care and polish.",
    dUr:"مینیکیور، پیڈیکیور، نیل کیئر اور پالش۔" },
  { en:"Hair Color & Cut", ur:"ہیئر کلر اور کٹ",
    dEn:"Hair color, hair cut, hair treatment and styling.",
    dUr:"ہیئر کلر، ہیئر کٹ، ہیئر ٹریٹمنٹ اور اسٹائلنگ۔" },
  { en:"Waxing", ur:"واکسنگ",
    dEn:"Gentle waxing for smooth, hair-free skin.",
    dUr:"نرم جلد کے لیے نرم واکسنگ۔" },
];

const TEAM = [
  { name:"Ayesha Khan",  roleEn:"Senior Makeup Artist", roleUr:"سینئر میک اپ آرٹسٹ", comm:"15%" },
  { name:"Sara Malik",   roleEn:"Hair Stylist",         roleUr:"ہیئر اسٹائلسٹ",     comm:"12%" },
  { name:"Maria Chen",   roleEn:"Skin & Beauty Expert", roleUr:"سکن اور بیوٹی ماہر", comm:"18%" },
  { name:"Laraib Ali",   roleEn:"Nail Technician",      roleUr:"نیل ٹیکنیشن",       comm:"10%" },
];

const WHATSAPP = "92306152272";   /* Shagufta Malik */
const WHATSAPP2 = "923475197606"; /* Asma Azhar     */

let LANG = localStorage.getItem("tlimb-lang") || "en";

/* ---------------- RENDER: SERVICES ---------------- */
function renderServices(){
  const wrap = document.getElementById("serviceCards");
  if(!wrap) return;
  wrap.innerHTML = SERVICES.map((s,i)=>`
    <article class="card reveal">
      <div class="num">${String(i+1).padStart(2,"0")}</div>
      <div class="card-ico">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
          <path d="M12 3c1.6 3 4.6 5.2 4.6 8.6A4.6 4.6 0 0 1 12 16.2a4.6 4.6 0 0 1-4.6-4.6C7.4 8.2 10.4 6 12 3Z"/>
          <path d="M8 20h8"/><path d="M9.5 22.5h5"/>
        </svg>
      </div>
      <h3 data-en="${s.en}" data-ur="${s.ur}">${LANG==="ur"?s.ur:s.en}</h3>
      <p data-en="${s.dEn}" data-ur="${s.dUr}">${LANG==="ur"?s.dUr:s.dEn}</p>
    </article>`).join("");
}

/* ---------------- RENDER: TEAM ---------------- */
function renderTeam(){
  const wrap = document.getElementById("teamGrid");
  if(!wrap) return;
  wrap.innerHTML = TEAM.map(m=>`
    <article class="member reveal">
      <div class="avatar">${m.name.split(" ").map(w=>w[0]).join("")}</div>
      <h3>${m.name}</h3>
      <div class="role" data-en="${m.roleEn}" data-ur="${m.roleUr}">${LANG==="ur"?m.roleUr:m.roleEn}</div>
      <div class="comm" data-en="Commission ${m.comm}" data-ur="کمیشن ${m.comm}">Commission ${m.comm}</div>
    </article>`).join("");
}

/* ---------------- LANGUAGE ---------------- */
function applyLang(){
  const isUr = LANG === "ur";
  document.body.classList.toggle("urdu", isUr);
  document.documentElement.lang = isUr ? "ur" : "en";
  document.documentElement.dir = isUr ? "rtl" : "ltr";

  document.querySelectorAll("[data-en]").forEach(el=>{
    const val = isUr ? el.getAttribute("data-ur") : el.getAttribute("data-en");
    if(val !== null) el.textContent = val;
  });
  document.querySelectorAll("[data-ph-en]").forEach(el=>{
    el.placeholder = isUr ? el.getAttribute("data-ph-ur") : el.getAttribute("data-ph-en");
  });

  const lbl = document.getElementById("langLabel");
  if(lbl) lbl.textContent = isUr ? "English" : "اردو";

  localStorage.setItem("tlimb-lang", LANG);
}

document.getElementById("langBtn")?.addEventListener("click", ()=>{
  LANG = LANG === "en" ? "ur" : "en";
  applyLang();
});

/* ---------------- HEADER / NAV ---------------- */
const header = document.getElementById("header");
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");

window.addEventListener("scroll", ()=>{
  header?.classList.toggle("scrolled", window.scrollY > 30);
  highlightNav();
});

burger?.addEventListener("click", ()=>{
  nav.classList.toggle("open");
  burger.classList.toggle("open");
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click", ()=>{
  nav.classList.remove("open");
  burger?.classList.remove("open");
}));

function highlightNav(){
  const sections = [...document.querySelectorAll("section[id]")];
  const pos = window.scrollY + 140;
  let current = "";
  sections.forEach(s=>{ if(pos >= s.offsetTop) current = s.id; });
  document.querySelectorAll(".nav a").forEach(a=>{
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
}

/* ---------------- SCROLL REVEAL ---------------- */
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add("show"); io.unobserve(e.target); }
  });
},{ threshold:.14 });

function observeReveals(){
  document.querySelectorAll(".reveal:not(.show)").forEach(el=>io.observe(el));
}

/* ---------------- GALLERY LIGHTBOX ---------------- */
function initLightbox(){
  document.querySelectorAll(".g-item img").forEach(img=>{
    img.addEventListener("click", ()=>{
      const box = document.createElement("div");
      box.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.93);z-index:200;display:grid;place-items:center;padding:4vw;cursor:zoom-out;animation:fadeIn .3s";
      const big = document.createElement("img");
      big.src = img.src; big.alt = img.alt;
      big.style.cssText = "max-width:100%;max-height:88vh;border-radius:16px;border:2px solid #f5b81d;box-shadow:0 30px 80px rgba(0,0,0,.8)";
      box.appendChild(big);
      box.addEventListener("click", ()=>box.remove());
      document.body.appendChild(box);
    });
  });
}

/* ---------------- WHATSAPP BOOKING FORM ---------------- */
const form = document.getElementById("bookForm");
form?.addEventListener("submit", e=>{
  e.preventDefault();
  const note = document.getElementById("formNote");
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const service = document.getElementById("fService").value;
  const date = document.getElementById("fDate").value;
  const msg = document.getElementById("fMsg").value.trim();

  const bad = LANG === "ur";
  if(!name || !phone){
    note.textContent = bad ? "براہ کرم نام اور فون نمبر ضرور درج کریں۔" : "Please enter your name and phone number.";
    note.classList.add("err");
    return;
  }
  note.classList.remove("err");

  const text =
`Hello The Lime Beauty! 🌿

*Name / نام:* ${name}
*Phone / فون:* ${phone}
*Service / سروس:* ${service}
${date ? `*Date / تاریخ:* ${date}\n` : ""}${msg ? `\n*Message / پیغام:* ${msg}` : ""}

Please confirm my appointment. / براہ کرم میری اپائنمنٹ کی تصدیق کریں۔`;

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");

  note.textContent = bad
    ? "واٹس ایپ کھل رہا ہے… بکنگ کی درخواست بھیج دیں۔"
    : "Opening WhatsApp… please send the booking request.";
});

/* ---------------- YEAR ---------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- INIT ---------------- */
renderServices();
renderTeam();
applyLang();
observeReveals();
initLightbox();
highlightNav();
