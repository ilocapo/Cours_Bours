// Génère les visuels Instagram (1080 × 1350) avec la charte ZST. Usage : node instagram/build.js
const { chromium } = require("playwright");
const fs = require("fs"); const path = require("path");
const root = path.resolve(__dirname, "..");
const P = (...a) => "file://" + path.join(root, ...a);
const F = (...a) => "file://" + path.join(root, "node_modules", ...a);
const photo = (f) => P("public/img/photos", f);
const ret = (f) => P("public/img/photos/retouches", f);
const trait = (n) => P("public/img/traits", n + ".svg");
const logo = P("public/logo/logo-zst.png");
const noir = P("public/img/textures/ruban-noir.jpg");

const css = `
@font-face{font-family:"Bodoni Moda";src:url(${F("@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-normal.woff2")});font-weight:400 900}
@font-face{font-family:"Bodoni Moda";font-style:italic;src:url(${F("@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-italic.woff2")});font-weight:400 900}
@font-face{font-family:Jost;font-weight:300;src:url(${F("@fontsource/jost/files/jost-latin-300-normal.woff2")})}
@font-face{font-family:Jost;font-weight:400;src:url(${F("@fontsource/jost/files/jost-latin-400-normal.woff2")})}
@font-face{font-family:"ZST Plume";src:url(${P("public/fonts/ZSTPlume.ttf")})}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;padding:84px;display:flex;flex-direction:column;font-family:Jost;font-weight:300}
.dark{background:#1C1013;color:#F2EADF}.noir{background:#070606 url(${noir}) center/cover;color:#F2EADF}.iv{background:#F2EADF;color:#1C1013}
.top{display:flex;justify-content:space-between;align-items:center;min-height:76px}
.logo{background:#F2EADF;border-radius:999px 999px 0 0;padding:16px 13px 8px;display:inline-flex}.logo img{width:78px;height:auto}
.lb{font-family:Jost;font-weight:400;font-size:25px;letter-spacing:.3em;text-transform:uppercase}
.dim{opacity:.7}
.h{font-family:"Bodoni Moda";font-weight:400;letter-spacing:-.02em;line-height:.98}
.pl{font-family:"ZST Plume";font-size:1.45em;line-height:0;margin-right:-.03em}
.it{font-style:italic}
p{font-size:37px;line-height:1.42}
.arch{border-radius:999px 999px 0 0;background-size:cover;background-repeat:no-repeat}
.grow{flex:1;min-height:0}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:34px}
.foot img{width:64px}
.rule{height:1px;background:currentColor;opacity:.25;margin:30px 0}
.pastille{width:150px;height:190px;background:#F2EADF;color:#1C1013;border-radius:999px 999px 0 0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:26px;font-family:"Bodoni Moda";font-size:88px;line-height:1}
.q{font-family:"Bodoni Moda";font-size:78px;line-height:1.08;letter-spacing:-.02em}
`;
const tone = (t) => (t === "iv" ? "iv" : t === "noir" ? "noir" : "dark");
const arrow = (t) => `<img src="${trait(t === "iv" ? "fleche-prune" : "fleche")}">`;
const count = (i, n, t) => (n > 1 ? `<div class="foot"><span class="lb dim">${i} / ${n}</span>${i < n ? arrow(t) : ""}</div>` : "");
const logoTop = (right = "") => `<div class="top"><span class="logo"><img src="${logo}"></span><span class="lb dim">${right}</span></div>`;
const slide = (t, inner, i = 1, n = 1) => `<div class="s ${tone(t)}">${inner}${count(i, n, t)}</div>`;
const title = (lines, size = 110, plume = true) => `<div class="h" style="font-size:${size}px">${lines.map((l, k) => (k === 0 && plume ? `<span class="pl">${l[0]}</span>${l.slice(1)}` : l)).join("<br>")}</div>`;

const photoSlide = (label, img, pos, head, text, i, n) => slide("dark", `
  <div class="top"><span class="lb">${label}</span><span class="logo"><img src="${logo}"></span></div>
  <div class="arch grow" style="margin:40px 0 44px;background-image:url(${img});background-position:${pos}"></div>
  <div class="h" style="font-size:92px">${head}</div><p style="margin-top:12px;opacity:.88">${text}</p>`, i, n);

const methodSlide = (num, head, text, i, n) => slide("dark", `
  ${logoTop("Réserver")}
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:48px">
    <div class="pastille">${num}</div>
    ${title(head, 112)}
    <img src="${trait("souligne")}" style="width:56%">
    <p style="max-width:820px">${text}</p>
  </div>`, i, n);

const review = (text, author, i, n) => slide("iv", `
  <div class="top"><span class="lb">Avis Google</span><span class="lb dim">${author}</span></div>
  <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:50px">
    <div class="q"><span class="pl" style="font-size:1.1em">“</span>${text}</div>
    <img src="${trait("souligne-prune")}" style="width:44%">
    <div class="lb">${author}</div>
  </div>`, i, n);

const posts = {
  "1-quatre-univers": [
    slide("noir", `${logoTop("Fidjrossè · Cotonou")}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:46px">
        <div class="lb dim">Coiffure · Spa · Ongles · Esthétique</div>${title(["Quatre univers,", "une adresse."], 150)}<img src="${trait("souligne")}" style="width:60%"></div>`, 1, 6),
    photoSlide("Coiffure", ret("s4-fulani-motif-etoile.jpg"), "50% 22%", "Coiffure", "Tresses, nattes, tissages, perruques, coupes. Femmes, hommes, enfants.", 2, 6),
    photoSlide("Spa", ret("spa-massage-pieds.jpg"), "50% 50%", "Spa", "Massages, gommages, soins des pieds. Dans une cabine à part.", 3, 6),
    photoSlide("Ongles", ret("ongles-amande-noir-or.jpg"), "50% 50%", "Ongles", "Manucure, pédicure, gel, french, nail art.", 4, 6),
    photoSlide("Esthétique", photo("salon-cabine-blanche.jpg"), "35% 50%", "Esthétique", "Soins du visage, épilation, sourcils, cils, maquillage.", 5, 6),
    slide("noir", `${logoTop("")}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:40px">
        ${title(["Passez nous voir."], 120)}
        <p>Fidjrossè, Cotonou<br>4ème rue, en face de l'église Saint François d'Assise.</p>
        <img src="${trait("trait")}" style="width:100%;opacity:.6">
        <p>Réservez par message privé, par WhatsApp ou par téléphone.</p></div>`, 6, 6),
  ],
  "2-realisation-boho-blond-miel": [
    slide("dark", `<div class="top"><span class="lb">Coiffure</span><span class="logo"><img src="${logo}"></span></div>
      <div class="arch grow" style="margin:40px 0 46px;background-image:url(${ret("s3-boho-braids-blond-miel.jpg")});background-position:50% 25%"></div>
      <div class="h" style="font-size:96px">Boho braids <span class="it">blond miel.</span></div>
      <div class="lb dim" style="margin-top:22px">ZST Beauty Center · Fidjrossè</div>`),
  ],
  "3-adresse-horaires": [
    slide("noir", `${logoTop("Cotonou")}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:34px">
        ${title(["Passez nous", "voir."], 140)}
        <img src="${trait("souligne")}" style="width:52%">
        <div><div class="lb dim">Adresse</div><p style="margin-top:10px">Fidjrossè, Cotonou<br>4ème rue, en face de l'église<br>Saint François d'Assise</p></div>
        <div><div class="lb dim">Horaires</div><p style="margin-top:10px">Lundi au samedi : 9 h à 20 h<br>Dimanche : 15 h à 20 h</p></div>
        <div><div class="lb dim">Téléphone et WhatsApp</div><p style="margin-top:10px">+229 (01) 67 70 35 35</p></div>
      </div>`),
  ],
  "4-comment-reserver": [
    slide("noir", `${logoTop("Réserver")}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:46px">
        ${title(["Réserver", "chez ZST."], 160)}<img src="${trait("souligne")}" style="width:56%">
        <p>Trois façons de nous joindre.</p></div>`, 1, 4),
    methodSlide("1", ["Par message", "privé."], "Écrivez-nous sur Instagram, @zst_beauty_center. Dites-nous la prestation et le jour qui vous convient.", 2, 4),
    methodSlide("2", ["Par WhatsApp", "ou téléphone."], "+229 (01) 67 70 35 35<br>Du lundi au samedi de 9 h à 20 h, le dimanche de 15 h à 20 h.", 3, 4),
    methodSlide("3", ["Avec ou sans", "rendez-vous."], "Vous pouvez venir sans rendez-vous. Le rendez-vous reste la meilleure façon d'être prise à l'heure.", 4, 4),
  ],
  "5-avis-clientes": [
    slide("noir", `${logoTop("Avis Google")}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:46px">
        ${title(["Elles en", "parlent."], 170)}<img src="${trait("souligne")}" style="width:56%">
        <p>4,1 sur 5 sur Google, d'après 30 avis.</p></div>`, 1, 6),
    review("C'est du professionnalisme. Tout y est bien pensé pour le grand soin de la femme.", "Annie G.", 2, 6),
    review("Salon agréable et très accueillant. Service de qualité avec une équipe au petit soin.", "Thérèse D.", 3, 6),
    review("Professionnalisme, cadre propre et équipée.", "Hermine T.", 4, 6),
    review("Travail parfait et service très excellent.", "Aris Z.", 5, 6),
    slide("noir", `${logoTop("")}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:center;gap:40px">
        ${title(["Vous êtes déjà", "venue ?"], 124)}
        <p>Votre avis aide les prochaines clientes. Cherchez ZST Beauty Center sur Google Maps et dites-nous comment cela s'est passé.</p>
        <img src="${trait("trait")}" style="width:100%;opacity:.6"><p class="dim">Fidjrossè, Cotonou</p></div>`, 6, 6),
  ],
};

(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const out = path.join(__dirname, "posts"); fs.mkdirSync(out, { recursive: true });
  for (const [name, slides] of Object.entries(posts)) {
    for (let k = 0; k < slides.length; k++) {
      const p = await ctx.newPage();
      const html = `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${slides[k]}</body>`;
      const f = path.join(__dirname, ".tmp.html"); fs.writeFileSync(f, html); await p.goto("file://" + f);
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
      await p.screenshot({ path: path.join(out, `${name}-${String(k + 1).padStart(2, "0")}.png`) });
      await p.close();
    }
  }
  fs.rmSync(path.join(__dirname, ".tmp.html"), { force: true }); await b.close();
})();
