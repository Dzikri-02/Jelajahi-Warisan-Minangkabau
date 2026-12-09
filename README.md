# Jelajah Warisan Minangkabau

Website materi dan kuis interaktif adat Minangkabau (proyek mata kuliah Keminangkabauan).
Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa instalasi.

## Struktur
```
jelajah-warisan-minangkabau/
├── index.html      kerangka halaman (beranda, materi, cara bermain, sumber, kuis, hasil)
├── style.css       tampilan, tema terang/gelap, responsif
├── script.js       data materi, bank soal, logika kuis, tema, rute
└── assets/
    ├── beranda-background.jpeg   foto latar beranda (diburamkan lewat CSS)
    ├── materi-*.jpeg             foto untuk tiap topik materi
    ├── kuis-*.jpeg               foto pendukung untuk pertanyaan kuis
    └── rumah-gadang.jpeg         foto lama
```

## Menjalankan di VS Code
1. Buka folder ini lewat **File > Open Folder**.
2. Pasang ekstensi **Live Server** (Ritwick Dey), lalu klik kanan `index.html` > **Open with Live Server**.
3. Atau cukup klik dua kali `index.html` untuk membukanya di browser.

## Mengubah isi
- **Materi**: array `T` di `script.js` (judul, pengantar, 4 poin, dan sumber per topik).
- **Soal**: array `Q` di `script.js`. Format: `[indeksTopik, "pertanyaan", "jawaban benar", "salah1", "salah2", "salah3", "penjelasan"]`.
  Urutan pilihan A-D diacak otomatis. Kuis acak memakai seluruh soal (saat ini 20). Jika menambah soal, ubah angka `20` pada fungsi `mk` bila ingin membatasi jumlah per sesi.
- **Warna dan tema**: variabel di `:root` pada `style.css`. Ada varian terang dan gelap.
- **Foto materi dan kuis**: ubah daftar `MI` dan `QI` di `script.js`.
- **Foto latar**: ganti `assets/beranda-background.jpeg`, atau ubah `--img` di `style.css`.

## Fitur
- Panduan cara bermain tampil sebagai pop-up saat pertama kali membuka situs dan dapat ditutup atau dimulai.
- Progres kuis tersimpan otomatis (berlaku 12 jam) sehingga aman saat halaman di-refresh.
- Glosarium: istilah adat di materi dan penjelasan jawaban bisa disorot/diketuk untuk melihat artinya. Ubah daftar di objek `G` pada `script.js`.
- Halaman hasil: skor naik bertahap, konfeti untuk skor 90 ke atas, dan tombol **Bagikan skor** yang membuat kartu gambar (PNG).

## Catatan
- Pilihan tema dan skor terbaik disimpan di `localStorage` browser.
- Halaman memakai alamat hash (`#beranda`, `#materi-pusaka`, `#kuis`, dan seterusnya), jadi tidak perlu server.
- Rujukan materi ada di halaman **Sumber Materi** pada website. Pastikan isi materi diverifikasi ke sumber sebelum dikumpulkan.

## Perbaruan
1. citra login githu
2. Dzikri melanjutkan tugasnya