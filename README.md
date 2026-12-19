# latihan-review-kode

Proyek kecil untuk latihan **self-review dan refactoring** pada mata kuliah Standarisasi Coding (Pertemuan 14).

## Struktur

- `src/price.js` - fungsi `calculateTotalPrice(quantity, unitPrice)`.
- `src/user.js` - pembuat penyimpanan pengguna in-memory `createUserStore()`.
- `src/format.js` - formatter mata uang `formatRupiah(amount)`.
- `src/index.js` - entry point modul.
- `test/app.test.js` - pengujian dengan `node:test`.
- `bin/demo.js` - demo penggunaan modul.

## Menjalankan

```bash
npm install
npm test
npm run lint
npm run format:check
node bin/demo.js
```

## Perubahan Refactoring

Branch `refactor/standarisasi` memperbaiki tiga modul:

1. **`price.js`** - `p(a, b)` menjadi `calculateTotalPrice(quantity, unitPrice)`; validasi `Number.isFinite`, aturan input, JSDoc, early return, `const`, tanpa `console.log`.
2. **`user.js`** - kredensial `PASSWORD = "admin123"` dihapus; `getData/list` menjadi factory `createUserStore()` dengan `addUser/listUsers`, validasi nama, salinan objek (tidak membocorkan referensi internal), dan JSDoc.
3. **`format.js`** - `fmt(n)` menjadi `formatRupiah(amount)`; `var` diganti `const`, `==`/`isNaN` diganti pemeriksaan tipe + `Number.isFinite`, magic number digit dikeluarkan ke konstanta, dan JSDoc ditambahkan.

Rahasia aplikasi tidak boleh ditulis di source code; gunakan environment variable (misalnya `process.env.ADMIN_PASSWORD`) hanya jika fitur autentikasi benar-benar dibutuhkan.

## Catatan

Commit awal (`854c0be`) adalah baseline yang sengaja memuat pelanggaran standar coding untuk bahan review. Perbandingan hasil sebelum/sesudah tersedia pada laporan self-review.
