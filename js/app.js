const $ = s => document.querySelector(s);
const HEMAT = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (HEMAT) gsap.globalTimeline.timeScale(20);
const rnd = gsap.utils.random;
const kocok = a => gsap.utils.shuffle([...a]);
const isi = t => t.replace(/\{(\w+)\}/g, (s, k) => DATA[k] ?? s);
const buat = (tag, kelas, html = "") => {
  const e = document.createElement(tag); e.className = kelas; e.innerHTML = html;
  if (tag === "button") e.type = "button";
  return e;
};
const gantiGambar = teks => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#1f3a5f"/><circle cx="100" cy="85" r="55" fill="#fff8ec"/><circle cx="100" cy="85" r="24" fill="#f4795b"/><path d="M80 80q6-8 12 0M108 80q6-8 12 0M90 94q10 10 20 0" fill="none" stroke="#23302a" stroke-width="4"/><text x="100" y="175" font-size="17" text-anchor="middle" fill="#fff8ec">${teks}</text></svg>`);
function gambar(img, src) {
  img.onerror = () => { img.onerror = null; img.src = gantiGambar("Foto menyusul"); };
  img.src = src;
  return img;
}
const WAJAH = { biasa: "M42 58q8 6 16 0", senang: "M38 55q12 18 24 0z", sedih: "M42 63q8-8 16 0" };
const sushiSVG = (warna, rasa = "biasa") => `<svg viewBox="0 0 100 80"><rect x="12" y="32" width="76" height="42" rx="21" fill="#fff8ec" stroke="#23302a" stroke-width="2"/><path d="M6 38Q12 4 50 7T94 38Q70 48 50 40T6 38Z" fill="${warna}"/><circle cx="36" cy="52" r="4" fill="#23302a"/><circle cx="64" cy="52" r="4" fill="#23302a"/><path d="${WAJAH[rasa]}" fill="none" stroke="#23302a" stroke-width="3" stroke-linecap="round"/></svg>`;
const goyang = el => gsap.fromTo(el, { rotation: rnd(-14, 14), scale: .88 }, { rotation: 0, scale: 1, duration: .8, ease: "elastic.out(1,.35)" });
function tampil(el) {
  el.classList.remove("sembunyi");
  gsap.fromTo(el, { scale: .5, opacity: 0 }, { scale: 1, opacity: 1, duration: .6, ease: "back.out(2)" });
}
const tampilLanjut = id => tampil($(`#${id} .lanjut`));

/* musik dan umpan balik ketukan */
const lagu = $("#lagu");
let musikMulai = false;
document.addEventListener("click", e => {
  if (!musikMulai && !e.target.closest("#bisu")) { musikMulai = true; lagu.play().catch(() => { musikMulai = false; }); }
});
$("#bisu").onclick = () => {
  lagu.muted = !lagu.muted;
  $("#bisu").classList.toggle("mati", lagu.muted);
};
document.addEventListener("pointerdown", e => {
  const r = $("#resto").getBoundingClientRect();
  const t = buat("span", "");
  t.style.cssText = `position:absolute;left:${e.clientX - r.left - 15}px;top:${e.clientY - r.top - 15}px;width:30px;height:30px;border:3px solid #fff8ec;border-radius:50%;pointer-events:none;z-index:50`;
  $("#resto").append(t);
  gsap.fromTo(t, { scale: .3 }, { scale: 1.8, opacity: 0, duration: .5, onComplete: () => t.remove() });
});

/* perpindahan halaman */
const MASUK = {};
let halaman = 1, sibuk = false;
function pindah(n) {
  if (sibuk) return;
  sibuk = true;
  const o = $("#transisi"), jenis = n % 3;
  o.style.background = [
    "repeating-linear-gradient(90deg,#1f3a5f 0 70px,#2d5080 70px 72px)",
    "radial-gradient(circle,#f4795b 0 12%,#fff8ec 12% 34%,#23302a 34%)",
    "radial-gradient(circle,#fff8ec 0 30%,#f4795b 30% 34%,#c8955c 34%)"][jenis];
  o.style.borderRadius = jenis === 1 ? "50%" : "0";
  const awal = [{ xPercent: 105, yPercent: 0, scale: 1 }, { xPercent: 0, yPercent: 0, scale: 0 }, { xPercent: 0, yPercent: 105, scale: 1 }][jenis];
  const akhir = [{ xPercent: -105 }, { scale: 0, rotation: 360 }, { yPercent: -105 }][jenis];
  gsap.timeline({ onComplete: () => { sibuk = false; } })
    .set(o, { x: 0, y: 0, rotation: 0, ...awal })
    .to(o, { xPercent: 0, yPercent: 0, scale: jenis === 1 ? 2.6 : 1, rotation: jenis === 1 ? 180 : 0, duration: .5, ease: "power3.inOut" })
    .add(() => {
      $(".halaman.aktif").classList.remove("aktif");
      $("#h" + n).classList.add("aktif");
      halaman = n;
      MASUK[n]?.();
    })
    .to(o, { ...akhir, duration: .55, ease: "power3.inOut" });
}
document.querySelectorAll(".lanjut").forEach(b => b.onclick = () => pindah(+$("#h" + halaman).nextElementSibling.id.slice(1)));

/* foto diperbesar */
function perbesar(src, teks = "") {
  gambar($("#zoom-img"), src);
  $("#zoom-teks").textContent = teks;
  tampil($("#zoom"));
}
$("#zoom-tutup").onclick = () => $("#zoom").classList.add("sembunyi");
function polaroid(src) {
  const p = buat("button", "polaroid", '<img alt="Foto kenangan">');
  gambar(p.firstChild, src);
  p.onclick = () => perbesar(p.firstChild.src, DATA.kataFoto?.[DATA.foto.indexOf(src)] || "");
  return p;
}
function tebar(wadah, daftar, dariTengah) {
  wadah.querySelectorAll(".polaroid").forEach(p => p.remove());
  const w = wadah.clientWidth, h = wadah.clientHeight, baris = Math.ceil(daftar.length / 3);
  daftar.forEach((src, i) => {
    const p = polaroid(src);
    wadah.append(p);
    const x = gsap.utils.clamp(0, w - 112, (i % 3) * (w - 112) / 2 + rnd(-14, 14));
    const y = gsap.utils.clamp(0, h - 138, Math.floor(i / 3) * (h - 138) / Math.max(1, baris - 1) + rnd(-18, 18));
    gsap.fromTo(p,
      { x: (w - 112) / 2, y: dariTengah ? h / 2 - 70 : h, scale: .2, rotation: rnd(-200, 200) },
      { x, y, scale: 1, rotation: rnd(-13, 13), duration: rnd(.8, 1.2), delay: i * .08, ease: "back.out(1.5)" });
  });
}

/* 1: kacang */
const kacang = $("#edamame"), fotoKacang = $("#isi-kacang");
gsap.set(fotoKacang, { xPercent: -50, yPercent: -50, scale: 0 });
const napas = HEMAT ? null : gsap.to(kacang, { scale: 1.05, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
let terbuka = false;
kacang.onclick = () => {
  if (terbuka) { perbesar(fotoKacang.src); return; }
  terbuka = true;
  napas?.kill();
  $(".petunjuk").classList.add("sembunyi");
  const turun = kacang.clientHeight * .32;
  gsap.timeline()
    .to(kacang, { rotation: -8, scale: .92, duration: .18 })
    .to(kacang, { rotation: 8, duration: .08, repeat: 5, yoyo: true })
    .to(kacang, { rotation: 0, scale: 1, duration: .15 })
    .to(".belah.kiri", { xPercent: -10, y: turun, rotation: -32, duration: .8, ease: "back.out(1.8)" })
    .to(".belah.kanan", { xPercent: 10, y: turun, rotation: 32, duration: .8, ease: "back.out(1.8)" }, "<")
    .fromTo(fotoKacang, { opacity: 0, scale: .15, rotation: -25 }, { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "elastic.out(1,.6)" }, "<.1")
    .add(() => tampilLanjut("h1"));
};

/* 2: tirai */
$("#ucapan-resto").textContent = isi(DATA.ucapanResto);
const tirai = $("#tirai");
for (let i = 0; i < 6; i++) tirai.append(document.createElement("i"));
let mulaiX = null;
tirai.onpointerdown = e => { mulaiX = e.clientX; tirai.setPointerCapture(e.pointerId); };
tirai.onpointerup = tirai.onpointercancel = () => { mulaiX = null; };
tirai.onpointermove = e => {
  if (mulaiX === null || Math.abs(e.clientX - mulaiX) < 60) return;
  mulaiX = null;
  tirai.onpointermove = null;
  gsap.to("#tirai i", { xPercent: i => i < 3 ? -330 : 330, skewX: () => rnd(-8, 8), duration: 1.1, stagger: { each: .07, from: "center" }, ease: "power3.inOut" });
  gsap.to(tirai, { opacity: 0, delay: 1.2, onComplete: () => { tirai.classList.add("sembunyi"); tampilLanjut("h2"); } });
};

/* 3: surat */
$("#amplop").onclick = () => {
  $("#amplop").onclick = null;
  gsap.timeline()
    .to("#amplop .segel", { scale: 0, duration: .3, ease: "back.in(3)" })
    .to("#amplop .tutup", { scaleY: -1, duration: .5 })
    .to("#amplop", { y: 60, opacity: 0, duration: .4 })
    .add(() => {
      $("#amplop").classList.add("sembunyi");
      const s = $("#surat"), huruf = Array.from(isi(DATA.surat)), t = { n: 0 };
      tampil(s);
      gsap.to(t, { n: huruf.length, duration: huruf.length * .04, ease: "none",
        onUpdate: () => { s.textContent = huruf.slice(0, Math.round(t.n)).join(""); s.scrollTop = s.scrollHeight; },
        onComplete: () => tampilLanjut("h3") });
    });
};

/* 4: lilin */
for (let i = 0; i < 5; i++) $("#lilin").append(buat("div", "lilin", '<span class="api"></span>'));
if (!HEMAT) document.querySelectorAll(".api").forEach(a => gsap.to(a, { scaleY: 1.2, duration: rnd(.2, .4), yoyo: true, repeat: -1 }));
function usap(e) {
  document.querySelectorAll(".api:not(.padam)").forEach(a => {
    const r = a.getBoundingClientRect();
    if (Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) > 32) return;
    a.classList.add("padam");
    gsap.killTweensOf(a);
    gsap.to(a, { scale: 0, y: -14, opacity: 0, duration: .35 });
    if (!$(".api:not(.padam)")) { goyang($("#kue")); tampilLanjut("h4"); }
  });
}
$("#kue").onpointerdown = $("#kue").onpointermove = usap;

/* 7: galeri */
const acakGaleri = () => {
  tebar($("#galeri"), kocok(DATA.foto).slice(0, 6), false);
  const k = $("#kata-meja"), pesan = DATA.kataMeja;
  k.textContent = pesan[(pesan.indexOf(k.textContent) + 1 + Math.floor(Math.random() * (pesan.length - 1))) % pesan.length];
  gsap.fromTo(k, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .6 });
};
MASUK[7] = acakGaleri;
$("#acak").onclick = acakGaleri;
$("#galeri").onclick = e => { if (e.target === $("#galeri")) acakGaleri(); };

/* 8: sushi berjalan */
const warna = ["#f4795b", "#c0394b", "#f5c84b", "#8db255", "#ff8a2a"];
const piring = DATA.kenangan.map((k, i) => {
  const p = buat("button", "piring", sushiSVG(warna[i % warna.length]));
  p.setAttribute("aria-label", "Ambil piring " + (i + 1));
  p.onclick = () => {
    p.innerHTML = sushiSVG(warna[i % warna.length], "senang");
    goyang(p.firstChild);
    const kotak = $("#kenangan");
    kotak.innerHTML = '<img alt="Foto kenangan" style="width:130px;height:130px;object-fit:cover;display:block;margin:0 auto 8px"><p></p>';
    gambar(kotak.firstChild, DATA.foto[k.foto]);
    kotak.lastChild.textContent = isi(k.teks);
    gsap.from(kotak, { y: 40, opacity: 0, duration: .5, ease: "back.out(2)" });
  };
  $("#ban").append(p);
  return p;
});
let geser = 0;
if (HEMAT) {
  $("#ban").style.cssText = "display:flex;overflow-x:auto;gap:10px;touch-action:pan-x";
  piring.forEach(p => { p.style.position = "relative"; p.style.flex = "none"; });
} else gsap.ticker.add((waktu, delta) => {
  if (halaman !== 8) return;
  geser += delta * .05;
  const total = Math.max(piring.length * 120, $("#ban").clientWidth + 120);
  piring.forEach((p, i) => gsap.set(p, { x: (i * total / piring.length + geser) % total - 100 }));
});

/* 10: kerang */
for (let i = 0; i < 5; i++) {
  const k = buat("button", "kerang", '<svg viewBox="0 0 100 85"><path d="M50 80L6 38Q10 8 32 14Q50-4 68 14Q90 8 94 38Z" fill="#ffd0bd" stroke="#8a5a35" stroke-width="3"/><path d="M50 78L22 24M50 78V12M50 78L78 24" stroke="#f4795b" stroke-width="3"/></svg>');
  k.setAttribute("aria-label", "Kerang " + (i + 1));
  k.onclick = () => {
    if ($("#kerang").dataset.pilih) return;
    $("#kerang").dataset.pilih = "1";
    goyang(k);
    document.querySelectorAll(".kerang").forEach(x => { if (x !== k) gsap.to(x, { opacity: .25, scale: .8 }); });
    $("#doa").textContent = DATA.doa[i % DATA.doa.length];
    tampil($("#doa"));
    tampilLanjut("h10");
  };
  $("#kerang").append(k);
}

/* 11: struk */
gsap.set("#struk", { y: 0, yPercent: -101 });
$("#cetak").onclick = () => {
  $("#cetak").classList.add("sembunyi");
  $("#struk").textContent = `RESTO SUSHI KENANGAN\n${DATA.tanggal}\nTamu istimewa: ${DATA.nama}\n------------------------\n` +
    DATA.struk.map(([a, b]) => `${a}\n      ${b}`).join("\n") +
    `\n------------------------\nTOTAL: sayang tak terhingga\nKasir: ${DATA.pengirim}\n\nTerima kasih sudah lahir!`;
  gsap.to("#struk", { yPercent: 0, duration: 4, ease: "steps(28)", onComplete: () => tampilLanjut("h11") });
};

/* 12: penutup */
function ledakan() {
  if (halaman !== 12) return;
  const w = $("#kembang"), x = rnd(60, w.clientWidth - 90), y = rnd(60, w.clientHeight * .6);
  for (let i = 0; i < 12; i++) {
    const p = buat("span", "partikel", sushiSVG(warna[i % warna.length], "senang"));
    w.append(p);
    const sudut = i / 12 * 6.28 + rnd(-.2, .2), jarak = rnd(60, 140);
    gsap.fromTo(p, { x, y, scale: .2 }, { x: x + Math.cos(sudut) * jarak, y: y + Math.sin(sudut) * jarak, scale: 1, rotation: rnd(-180, 180), duration: .9, ease: "power3.out" });
    gsap.to(p, { y: "+=90", opacity: 0, delay: .9, duration: .8, ease: "power1.in", onComplete: () => p.remove() });
  }
  if (!HEMAT) gsap.delayedCall(rnd(.6, 1.2), ledakan);
}
MASUK[12] = () => {
  $("#judul-akhir").textContent = isi(DATA.judulAkhir);
  $("#akhir").textContent = isi(DATA.akhir);
  gsap.delayedCall(.5, ledakan);
};
$("#ulang").onclick = () => location.reload();
