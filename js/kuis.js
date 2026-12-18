(() => {
  let soal = [], no = 0, benar = 0;
  const lanjutSoal = $("#soal-lanjut");
  function mulai() { soal = kocok(DATA.kuis); no = 0; benar = 0; tampilSoal(); }
  function tampilSoal() {
    const s = soal[no];
    $("#soal-foto").classList.remove("sembunyi");
    gambar($("#soal-foto"), `assets/sushi/${s.foto}.jpg`);
    $("#soal-teks").textContent = `Soal ${no + 1} dari ${soal.length}`;
    $("#jelas").textContent = "";
    lanjutSoal.classList.add("sembunyi");
    $("#pilihan").innerHTML = "";
    kocok([s.jawab, ...s.salah]).forEach(teks => {
      const b = buat("button", "opsi");
      b.textContent = teks;
      b.onclick = () => jawab(b, s);
      $("#pilihan").append(b);
    });
  }
  function jawab(tombol, s) {
    const tepat = tombol.textContent === s.jawab;
    if (tepat) benar++;
    document.querySelectorAll(".opsi").forEach(b => {
      b.disabled = true;
      if (b.textContent === s.jawab) b.classList.add("benar");
    });
    if (!tepat) tombol.classList.add("salah");
    goyang(tombol);
    $("#jelas").textContent = (tepat ? "Betul! " : "Hampir! ") + s.info;
    lanjutSoal.textContent = no < soal.length - 1 ? "Soal berikutnya" : "Lihat gelarku";
    tampil(lanjutSoal);
  }
  lanjutSoal.onclick = () => {
    if (no >= soal.length) { mulai(); return; }
    no++;
    if (no < soal.length) { tampilSoal(); return; }
    $("#soal-foto").classList.add("sembunyi");
    $("#pilihan").innerHTML = "";
    $("#soal-teks").textContent = DATA.gelar.find(g => benar >= g[0])[1];
    $("#jelas").textContent = `Kamu menjawab benar ${benar} dari ${soal.length}.`;
    lanjutSoal.textContent = "Ulangi kuis";
    goyang($("#soal-teks"));
    tampilLanjut("h6");
  };
  MASUK[6] = mulai;
})();
