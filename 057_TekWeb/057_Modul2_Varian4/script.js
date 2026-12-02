const soal = [
  { q: "Mengapa Ayam menyebrang jalan", o: ["Untuk sampai ke sebrang jalan", "Untuk membeli bakso", "Ingin jalan-jalan saja"], a: 0 },
  { q: "Siapa yang melukis Mona Lisa", o: ["Roberto Carlos", "Stephen Hawking", "Leonardo Da Vinci"], a: 2 },
  { q: "Apa kepanjangan PPKI", o: ["Pasukan Perwira Kenegaraan Indonesia", "Panitia Persiapan Kemerdekaan Indonesia", "Pagi Pagi Ke Indomaret"], a: 1 },
  { q: "Dari negara manakah aplikasi Telegram berasal", o: ["Russia", "Putin", "Vodka"], a: 0 },
  { q: "Bahasa jawa ditemukan pada tahun?", o: ["804 Sebelum Masehi", "804 Masehi", "805 Sebelum Masehi"], a: 1 }
];

let idx = 0, benar = 0, sisa = 60, timer;

const kuis = document.getElementById("kuis");
const hasil = document.getElementById("hasil");
const wkt = document.getElementById("wkt");
const tanya = document.getElementById("tanya");
const opsi = document.getElementById("opsi");
const err = document.getElementById("err");
const skor = document.getElementById("skor");

function tampil() {
  err.textContent = "";
  const d = soal[idx];
  tanya.textContent = d.q;
  opsi.innerHTML = "";

  d.o.forEach((teks, i) => {
    const lbl = document.createElement("label");
    const rad = document.createElement("input");
    rad.type = "radio";
    rad.name = "ans";
    rad.value = i;
    lbl.append(rad, teks);
    opsi.appendChild(lbl);
  });
}

function selesai() {
  clearInterval(timer);
  kuis.classList.add("hide");
  hasil.classList.remove("hide");
  skor.textContent = benar + "/" + soal.length;
}

function mulai() {
  idx = benar = 0;
  sisa = 60;
  wkt.textContent = sisa;
  hasil.classList.add("hide");
  kuis.classList.remove("hide");
  tampil();

  clearInterval(timer);
  timer = setInterval(() => {
    wkt.textContent = --sisa;
    if (sisa <= 0) selesai();
  }, 1000);
}

document.getElementById("next").addEventListener("click", () => {
  const pil = document.querySelector('input[name="ans"]:checked');
  if (!pil) {
    err.textContent = "Pilih jawaban.";
    return;
  }
  if (+pil.value === soal[idx].a) benar++;
  if (++idx < soal.length) tampil();
  else selesai();
});

document.getElementById("ulang").addEventListener("click", mulai);

mulai();