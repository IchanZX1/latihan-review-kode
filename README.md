# latihan-review-kode

Proyek kecil untuk latihan **self-review dan refactoring** pada mata kuliah Standarisasi Coding (Pertemuan 14).

## Struktur

- `src/price.js` - perhitungan total harga.
- `src/user.js` - penyimpanan pengguna in-memory.
- `src/format.js` - formatter mata uang Rupiah.
- `src/index.js` - entry point modul.
- `test/app.test.js` - pengujian dengan `node:test`.
- `bin/demo.js` - demo penggunaan modul.

## Menjalankan

```bash
npm install
npm test
npm run lint
npm run format:check
```

## Catatan

Versi awal repository ini sengaja memuat pelanggaran standar coding (penamaan singkat, hardcoded credential, format tidak konsisten, dokumentasi minim) sebagai bahan self-review. Perbaikan dilakukan pada branch `refactor/standarisasi`.
