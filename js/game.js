(() => {
  let lv = 0, langkah = 0, skor = 0, jeda = false;
  const nama = k => DATA.bahan[k][0];
  const bentuk = k => {
    const w = DATA.bahan[k][1];
    const isiSVG = k === "nori" ? `<rect x="4" y="6" width="52" height="30" rx="3" fill="${w}"/>`
      : k === "nasi" ? `<rect x="6" y="9" width="48" height="26" rx="13" fill="${w}" stroke="#8a5a35" stroke-width="2"/>`
      : k === "tobiko" || k === "wijen" ? [12, 22, 32, 42, 50].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 16 : 26}" r="4" fill="${w}" stroke="#8a5a35"/>`).join("")
      : `<path d="M8 26Q14 8 36 12T54 24Q40 34 8 26Z" fill="${w}" stroke="#23302a55" stroke-width="2"/>`;
    return `<svg viewBox="0 0 60 42">${isiSVG}</svg>`;
  };
  function reaksi(teks, rasa) {
    const p = $("#pelanggan");
    p.innerHTML = sushiSVG("#1f3a5f", rasa) + "<p></p>";
    p.lastChild.textContent = teks;
    goyang(p.firstChild);
    p.firstChild.onpointerdown = () => goyang(p.firstChild);
  }
  const status = () => { $("#level").textContent = `Level ${lv + 1} dari ${DATA.level.length}`; $("#skor").textContent = `Skor ${skor}`; };
  function mulai() {
    const L = DATA.level[lv];
    langkah = 0; jeda = false;
    status();
    reaksi(`${L.pelanggan}: ${L.minta}`, "biasa");
    $("#piring-game").innerHTML = "";
    $("#pesanan").innerHTML = L.urutan.map((k, i) => `<span>${i + 1}. ${nama(k)}</span>`).join("");
    const lain = kocok(Object.keys(DATA.bahan).filter(k => !L.urutan.includes(k))).slice(0, Math.max(0, 8 - L.urutan.length));
    $("#bahan").innerHTML = "";
    kocok([...L.urutan, ...lain]).forEach(k => $("#bahan").append(tombolBahan(k)));
  }
  function tombolBahan(k) {
    const b = buat("button", "bahan", bentuk(k) + nama(k));
    let awal = null;
    b.onpointerdown = e => { awal = { x: e.clientX, y: e.clientY }; b.setPointerCapture(e.pointerId); b.classList.add("diseret"); gsap.to(b, { scale: 1.12, duration: .15 }); };
    b.onpointermove = e => { if (awal) gsap.set(b, { x: e.clientX - awal.x, y: e.clientY - awal.y }); };
    const lepas = () => { awal = null; b.classList.remove("diseret"); gsap.to(b, { x: 0, y: 0, scale: 1, duration: .4, ease: "back.out(2)" }); };
    b.onpointercancel = lepas;
    b.onpointerup = e => {
      if (!awal) return;
      const r = $("#piring-game").getBoundingClientRect();
      const ketuk = Math.hypot(e.clientX - awal.x, e.clientY - awal.y) < 8;
      const kena = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      lepas();
      if (ketuk || kena) taruh(k);
    };
    b.onclick = e => { if (e.detail === 0) taruh(k); };
    return b;
  }
  function taruh(k) {
    if (jeda) return;
    const urutan = DATA.level[lv].urutan;
    if (k !== urutan[langkah]) {
      skor = Math.max(0, skor - 2); status();
      reaksi(`Hmm, sekarang giliran ${nama(urutan[langkah])}. Coba lagi, ya.`, "sedih");
      return;
    }
    const l = buat("div", "lapisan", bentuk(k));
    $("#piring-game").append(l);
    gsap.fromTo(l, { xPercent: -50, yPercent: -50, y: -70, scale: 2 }, { y: 18 - langkah * 8, scale: 1.8 - langkah * .1, rotation: rnd(-6, 6), duration: .6, ease: "bounce.out" });
    $("#pesanan").children[langkah].classList.add("sudah");
    skor += 10; langkah++; status();
    if (langkah < urutan.length) return;
    jeda = true;
    reaksi("Enaaak! Persis seperti pesananku!", "senang");
    gsap.delayedCall(1.8, () => {
      if (lv < DATA.level.length - 1) { lv++; mulai(); return; }
      reaksi(`Semua pesanan beres! Skormu ${skor}.`, "senang");
      const u = buat("button", "tombol", "Main lagi");
      u.onclick = () => { lv = 0; skor = 0; mulai(); };
      $("#pelanggan").append(u);
      $("#bahan").innerHTML = "";
      tampilLanjut("h5");
    });
  }
  MASUK[5] = mulai;
})();
