// UBAH BAGIAN INI. Cukup ganti teks di dalam tanda kutip.
const DATA = {
  nama: "Sukma Sanjaya",
  panggilan: "suuk",
  umur: "25",
  tanggal: "31 Desember 2001",
  pengirim: "Wina",
  

  // {nama} {panggilan} {umur} {tanggal} {pengirim} diisi otomatis
  ucapanResto: "Selamat ulang tahun, {panggilan}! Hari ini meja terbaik kami pesan khusus untukmu.",
  surat: "Untuk {panggilan},\n\nselamat ulang tahun untuk pria yang ku cintai. Aku ga sabar untuk berbagi ulang tahun ini dan banyak lagi ulang tahun denganmu. Aku beruntung kamu telah hadir di hidupku, kamu membuatku menjadi orang yang lebih baik setiap harinya.Terimakasih ya selalu mengusahakan aku dalam hal apapun. semoga kamu terbang lebih tinggi dari elang, semoga doa doamu menjadi kenyataan, dan semoga kamu ga pernah berhenti mencintaiku. selamat ulang tahun sayang 🫶🏻",
  judulAkhir: "Selamat ulang tahun, {panggilan}!",
  akhir: "Terima kasih sudah jadi kamu. {tanggal} akan selalu jadi hari istimewa. Dari {pengirim}.",

  // Daftarkan semua foto di sini
  foto: [1,2,3,4,5].map(n => `assets/foto/foto-0${n}.jpg`),

  kenangan: [
    { foto: 0, teks: "Terima kasih sudah selalu mengusahakan aku, bahkan di hari kamu lagi capek-capeknya." },
    { foto: 1, teks: "Aku suka cara kamu bertahan. Pelan-pelan, tapi nggak pernah menyerah." },
    { foto: 2, teks: "Kalau dunia lagi berisik, aku tahu ke mana harus pulang: ke kamu." },
    { foto: 3, teks: "Kamu nggak harus selalu kuat. Ada aku di sini, kapan pun kamu butuh." },
    { foto: 4, teks: "Aku beruntung banget bisa jadi bagian dari hari-harimu." }
  ],

  // Pesan yang muncul saat foto di meja kenangan diketuk (urutannya sama dengan daftar foto)
  kataFoto: [
    "Aku paling suka lihat kamu ketawa lepas begini. Rasanya capek hari itu ikut hilang.",
    "Pulang kerja badan pegal, tapi senyummu masih ada. Aku bangga banget sama kamu.",
    "Semoga hidupmu seluas langit ini, dan kamu selalu punya tempat pulang yang tenang.",
    "Kamu kelihatan cuek, padahal aku tahu hatimu yang paling hangat.",
    "Nggak perlu jadi siapa-siapa buatku. Kamu yang apa adanya sudah lebih dari cukup."
  ],

  // Satu kalimat yang berganti tiap foto diacak
  kataMeja: [
    "Ketuk fotonya, ada pesan kecil dariku di dalamnya.",
    "Nggak semua kenangan butuh kata-kata. Cukup tahu kamu ada di dalamnya.",
    "Hari biasa jadi istimewa kalau ada kamu.",
    "Pelan-pelan, ternyata kita sudah sejauh ini.",
    "Terima kasih sudah jadi tempat pulangku."
  ],

  doa: [
    "Semoga badanmu sehat dan tidurmu selalu nyenyak.",
    "Semoga rezekimu mengalir seperti ban sushi yang tak berhenti.",
    "Semoga pelanggan yang datang selalu ramah.",
    "Semoga impianmu matang pada waktu yang pas.",
    "Semoga kamu selalu dikelilingi orang yang menyayangimu."
  ],

  struk: [
    ["1x Sehat selalu", "tak ternilai"],
    ["1x Rezeki lancar", "melimpah"],
    ["2x Pelukan hangat", "gratis"],
    ["1x Libur yang tenang", "semoga"],
    ["1x Bahagia porsi besar", "bonus"]
  ],

  // Bahan mini game: nama dan warna
  bahan: {
    nori: ["Nori", "#23302a"], nasi: ["Nasi", "#fff8ec"], salmon: ["Salmon", "#f4795b"],
    tuna: ["Tuna", "#c0394b"], tamago: ["Tamago", "#f5c84b"], timun: ["Timun", "#8db255"],
    alpukat: ["Alpukat", "#b9d977"], tobiko: ["Tobiko", "#ff8a2a"], kani: ["Kani", "#e0614f"], krimkeju: ["Krim Keju", "#f2e6b8"]
  },

  // Menu sederhana dari Balista Sushi & Tea
  level: [
    { pelanggan: "wina", minta: "Satu Salmon Nigiri, ya!", urutan: ["nasi","salmon"] },
    { pelanggan: "ira", minta: "Tobiko Gunkan, nasinya dibalut nori.", urutan: ["nasi","nori","tobiko"] },
    { pelanggan: "rapi", minta: "Hiden Salmon Tuna: salmon, tuna, kani, kyuri!", urutan: ["nori","nasi","salmon","tuna","kani","timun"] }
  ],

  // jawab = pilihan yang benar, salah = tiga pengecoh
  kuis: [
    { foto:"matange", jawab:"Matange", salah:["Yoi","Salmon Creamcheese","Unagi Roll"], info:"Satu kotak ramai isi dengan kaleng di tengahnya." },
    { foto:"salmon-creamcheese", jawab:"Salmon Creamcheese", salah:["Matange","Yoi","Tuna Mayo Roll"], info:"Gulungan berselimut lapisan jingga yang menggoda." },
    { foto:"yoi", jawab:"Yoi", salah:["Matange","Salmon Creamcheese","Ebi Tempura Roll"], info:"Ada nigiri salmon dan gulungan timun dalam satu kotak." }
  ],

  gelar: [ // [skor minimal, gelar]
    [3, "Terbukti Leader"],
    [2, "Asisten Koki Andalan"],
    [1, "Penjaga Wasabi"],
    [0, "Pencicip Magang yang Menggemaskan"]
  ]
};
