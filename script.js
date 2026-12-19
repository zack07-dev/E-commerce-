/* MERRY DEV — script.js | CONFIG · translations · i18n · UI modules */
const CONFIG = {
  whatsapp: "213000000000",          // replace with your number, country code first, digits only
  email: "hello@merrydev.example",   // replace with your real email
  endpoint: "",                      // optional: Formspree / EmailJS / your own API URL for the form
  socials: { Instagram: "", Facebook: "", LinkedIn: "" } // add full URLs; empty ones are hidden
};
const REVIEWS = []; // add real reviews: { name: "…", role: "…", text: "…" }

const I18N = {
  fr: {
    n1:"Accueil",n2:"Services",n3:"Portfolio",n4:"À propos",n5:"Contact",cta:"Parlons-en",
    hero:"CONSTRUISEZ VOTRE FUTUR DIGITAL.",
    sub:"Nous transformons vos idées en expériences numériques puissantes grâce à un design créatif, une technologie intelligente et des solutions propulsées par l’IA.",
    c1:"Lancer mon projet",c2:"Découvrir nos services",sT:"Nos services",
    s1:"Développement web",s1d:"Des sites rapides et responsives, sur des technologies modernes.",
    s2:"Design de landing pages",s2d:"Des pages ciblées qui transforment les visiteurs en clients.",
    s3:"Vidéos publicitaires IA",s3d:"Des vidéos publicitaires marquantes créées avec des outils d’IA.",
    s4:"Identité de marque",s4d:"Logos et systèmes visuels qui rendent une marque mémorable.",
    s5:"Design réseaux sociaux",s5d:"Du contenu créatif adapté à chaque plateforme.",
    s6:"Automatisation digitale",s6d:"Des workflows intelligents qui suppriment les tâches répétitives.",
    more:"En savoir plus",wT:"POURQUOI CHOISIR MERRY DEV ?",
    w1:"Excellence créative",w1d:"Des idées originales, soignées jusque dans le moindre détail.",
    w2:"Intégration IA intelligente",w2d:"L’IA là où elle rend votre projet plus rapide et meilleur.",
    w3:"Technologie moderne",w3d:"Un code propre et rapide, aux standards actuels.",
    w4:"Approche axée résultats",w4d:"Chaque décision est liée à vos objectifs business.",
    pT:"Nos réalisations",pI:"Projets de démonstration à titre d’illustration. De vrais cas clients les remplaceront.",demo:"Projet démo",
    hT:"Notre méthode",k1:"Découverte",k1d:"Nous étudions vos objectifs, votre audience et votre marché.",
    k2:"Stratégie et design",k2d:"Nous planifions l’expérience et définissons la direction visuelle.",
    k3:"Développement et création",k3d:"Nous construisons, testons et affinons chaque détail.",
    k4:"Livraison et support",k4d:"Nous lançons votre projet et restons disponibles ensuite.",
    qT:"Formules",qI:"Chaque projet est unique. Parlez-nous du vôtre et recevez un devis sur mesure.",
    q1:"DÉMARRAGE",q1d:"Pour lancer une idée ou une petite activité.",
    q2:"PROFESSIONNEL",q2d:"Pour les marques en croissance qui veulent plus de présence.",
    q3:"PREMIUM",q3d:"Pour une présence digitale complète, de bout en bout.",quote:"Demander un devis",
    tT:"Témoignages",tP:"Espace réservé : ajoutez de vrais avis dans script.js.",tI:"Les avis réels de vos clients apparaîtront ici.",
    cT:"Créons quelque chose de grand",cI:"Parlez-nous de votre projet, nous vous répondrons dès que possible.",
    f1:"Nom complet",f2:"Adresse e-mail",f3:"Service souhaité",f4:"Budget du projet",f4p:"ex. à discuter",f5:"Description du projet",
    send:"Envoyer le message",
    note:"Formulaire de démonstration : l’envoi nécessite un backend ou un service e-mail configuré (voir CONFIG dans script.js). En attendant, l’envoi ouvre votre application e-mail.",
    ok:"Merci ! Votre message est en route.",bad:"Renseignez votre nom, un e-mail valide et la description du projet.",err:"L’envoi a échoué. Réessayez ou utilisez WhatsApp.",
    ft:"Agence créative de développement digital.",rt:"Tous droits réservés."
  },
  ar: {
    n1:"الرئيسية",n2:"خدماتنا",n3:"أعمالنا",n4:"من نحن",n5:"تواصل معنا",cta:"لنتحدث",
    hero:"ابنِ مستقبلك الرقمي.",
    sub:"نحوّل أفكارك إلى تجارب رقمية قوية بتصميم إبداعي وتقنيات ذكية وحلول مدعومة بالذكاء الاصطناعي.",
    c1:"ابدأ مشروعك",c2:"اكتشف خدماتنا",sT:"خدماتنا",
    s1:"تطوير المواقع",s1d:"مواقع سريعة ومتجاوبة مبنية بتقنيات حديثة.",
    s2:"تصميم صفحات الهبوط",s2d:"صفحات مركّزة تحوّل الزائر إلى عميل.",
    s3:"فيديوهات إعلانية بالذكاء الاصطناعي",s3d:"فيديوهات إعلانية لافتة بأدوات الذكاء الاصطناعي.",
    s4:"الهوية البصرية",s4d:"شعارات وأنظمة بصرية تجعل علامتك لا تُنسى.",
    s5:"تصميم السوشيال ميديا",s5d:"محتوى إبداعي مصمم لكل منصة.",
    s6:"الأتمتة الرقمية",s6d:"مسارات عمل ذكية تلغي المهام المتكررة.",
    more:"اعرف المزيد",wT:"لماذا تختار MERRY DEV؟",
    w1:"تميز إبداعي",w1d:"أفكار أصلية مصقولة حتى أدق التفاصيل.",
    w2:"دمج ذكي للذكاء الاصطناعي",w2d:"نستخدم الذكاء الاصطناعي حيث يجعل عملك أسرع وأفضل.",
    w3:"تقنيات حديثة",w3d:"كود نظيف وسريع وفق المعايير الحالية.",
    w4:"نهج يركّز على النتائج",w4d:"كل قرار مرتبط بأهداف عملك.",
    pT:"أعمالنا",pI:"مشاريع تجريبية للتوضيح، وستحل محلها دراسات حالة حقيقية.",demo:"مشروع تجريبي",
    hT:"كيف نعمل",k1:"الاستكشاف",k1d:"نفهم أهدافك وجمهورك وسوقك.",
    k2:"الاستراتيجية والتصميم",k2d:"نخطط التجربة ونحدد الاتجاه البصري.",
    k3:"التطوير والإنتاج",k3d:"نبني ونختبر ونحسّن كل تفصيلة.",
    k4:"التسليم والدعم",k4d:"نطلق مشروعك ونبقى بجانبك بعد ذلك.",
    qT:"الباقات",qI:"كل مشروع مختلف. أخبرنا عن مشروعك ليصلك عرض سعر مخصص.",
    q1:"الأساسية",q1d:"لإطلاق فكرة جديدة أو نشاط صغير.",
    q2:"الاحترافية",q2d:"للعلامات النامية التي تحتاج حضوراً أقوى.",
    q3:"المميزة",q3d:"لحضور رقمي متكامل من البداية إلى النهاية.",quote:"اطلب عرض سعر",
    tT:"آراء العملاء",tP:"مساحة محجوزة: أضف آراء حقيقية في script.js.",tI:"ستظهر هنا آراء عملائك الحقيقية.",
    cT:"لنصنع شيئاً مميزاً",cI:"أخبرنا عن مشروعك وسنرد عليك في أقرب وقت ممكن.",
    f1:"الاسم الكامل",f2:"البريد الإلكتروني",f3:"الخدمة المطلوبة",f4:"ميزانية المشروع",f4p:"مثال: قابلة للنقاش",f5:"وصف المشروع",
    send:"إرسال الرسالة",
    note:"نموذج تجريبي: يتطلب الإرسال خادماً أو خدمة بريد مهيّأة (انظر CONFIG في script.js). إلى ذلك الحين يفتح الإرسال تطبيق البريد لديك.",
    ok:"شكراً لك! رسالتك في الطريق.",bad:"يرجى إدخال الاسم وبريد صحيح ووصف المشروع.",err:"فشل الإرسال. حاول مجدداً أو استخدم واتساب.",
    ft:"وكالة إبداعية للتطوير الرقمي.",rt:"جميع الحقوق محفوظة."
  }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fine = matchMedia("(pointer:fine)").matches;

/* ---------- Contact links + testimonials (rendered before i18n captures the English text) ---------- */
(function renderDynamic() {
  const L = [`<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener"><svg class="i"><use href="#i-wa"/></svg>WhatsApp</a>`,
             `<a href="mailto:${CONFIG.email}"><svg class="i"><use href="#i-mail"/></svg>${esc(CONFIG.email)}</a>`];
  Object.entries(CONFIG.socials).filter(([, u]) => u).forEach(([n, u]) =>
    L.push(`<a href="${esc(u)}" target="_blank" rel="noopener"><svg class="i"><use href="#i-arr"/></svg>${esc(n)}</a>`));
  $("#links").innerHTML = L.join("");
  const items = REVIEWS.length ? REVIEWS : [null, null, null];
  $("#revs").innerHTML = items.map((r, i) => `<figure class="rev${r ? "" : " ph"}" data-r style="--i:${i}"><svg class="i"><use href="#i-quote"/></svg>` +
    (r ? `<blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.name)}, ${esc(r.role)}</figcaption>`
       : `<blockquote data-i18n="tI">Real client reviews will appear here.</blockquote>`) + `</figure>`).join("");
  if (REVIEWS.length) $("#tp").hidden = true;
  $("#yr").textContent = new Date().getFullYear();
})();

/* ---------- i18n: English lives in the HTML; FR/AR come from I18N; no reload ---------- */
const Lang = (() => {
  const en = { f4p: "e.g. to be discussed", ok: "Thank you! Your message is on its way.",
    bad: "Please enter your name, a valid email and your project description.", err: "Sending failed. Please try again or use WhatsApp." };
  $$("[data-i18n]").forEach(e => { en[e.dataset.i18n] = e.textContent.trim(); });
  I18N.en = en;
  let cur = "en";
  const t = k => (I18N[cur] && I18N[cur][k]) ?? en[k];
  const splitWords = h => { h.innerHTML = h.textContent.split(" ").map((w, i) => `<span class="wd"><i style="--d:${i}">${w}</i></span>`).join(" "); };
  function set(l) {
    cur = I18N[l] ? l : "en";
    const d = document.documentElement;
    d.lang = cur; d.dir = cur === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(e => { e.textContent = t(e.dataset.i18n); });
    $("#budget").placeholder = t("f4p");
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === cur));
    splitWords($("#hero"));
    try { localStorage.setItem("md-lang", cur); } catch (e) {}
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => set(b.dataset.l)));
  let saved = null; try { saved = localStorage.getItem("md-lang"); } catch (e) {}
  set(saved || (navigator.language || "en").slice(0, 2));
  return { t };
})();

/* ---------- Loader, navigation, reveals ---------- */
const hideLoader = () => $("#ld").classList.add("x");
addEventListener("load", () => setTimeout(hideLoader, 500));
setTimeout(hideLoader, 3500);

const burger = $("#burger"), menu = $("#menu");
const toggleMenu = open => { menu.classList.toggle("o", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("o")));
$$("#menu a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") toggleMenu(false); });

const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("v"); reveal.unobserve(e.target); } }), { threshold: .15 });
$$("[data-r]").forEach(e => reveal.observe(e));

const links = $$("#menu a");
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

/* ---------- Scroll: sticky nav, timeline progress, subtle parallax ---------- */
const nav = $("#nav"), proc = $("#process"), steps = $("#steps"), stage = $("#stage");
let tick = false;
function onScroll() {
  tick = false;
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle("sc", y > 20);
  const r = proc.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (vh * .8 - r.top) / (r.height * .8)));
  steps.style.setProperty("--p", p.toFixed(3));
  $$("li", steps).forEach((li, i) => li.classList.toggle("on", p >= (i + .4) / 4));
  if (y < vh) stage.style.translate = `0 ${(-y * .07).toFixed(1)}px`;
}
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- Pointer effects (desktop only): hero glow + 3D tilt, magnetic buttons, card spotlight ---------- */
if (fine) {
  const hero = $("#home"), rig = $("#rig");
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    hero.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    hero.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    rig.style.setProperty("--ry", (-16 + (x - .5) * 16).toFixed(1) + "deg");
    rig.style.setProperty("--rx", (10 - (y - .5) * 14).toFixed(1) + "deg");
  });
  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`; });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  });
}
$$(".card").forEach(c => c.addEventListener("pointermove", e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px");
}));

/* ---------- Contact form: service/package prefill, validation, endpoint or mailto fallback ---------- */
$$("[data-pick]").forEach(a => a.addEventListener("click", () => {
  const v = a.dataset.pick;
  if (v.startsWith("pkg:")) { const m = $("#msg"); if (!m.value) m.value = "[" + v.slice(4) + "] "; }
  else $("#svc").value = v;
}));

$("#fm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), st = $("#st");
  const say = (k, c) => { st.textContent = Lang.t(k); st.className = c; };
  if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email.trim()) || !d.msg.trim()) return say("bad", "bad");
  if (CONFIG.endpoint) {
    try {
      const r = await fetch(CONFIG.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); say("ok", "ok");
    } catch (err) { say("err", "bad"); }
  } else {
    const body = `Name: ${d.name}\nEmail: ${d.email}\nService: ${d.service}\nBudget: ${d.budget || "-"}\n\n${d.msg}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("MERRY DEV | " + d.service)}&body=${encodeURIComponent(body)}`;
    say("ok", "ok");
  }
});
