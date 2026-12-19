const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateTotalPrice, createUserStore, formatRupiah } = require('../src');

test('calculateTotalPrice menghitung total harga', () => {
  assert.equal(calculateTotalPrice(2, 5000), 10000);
  assert.equal(calculateTotalPrice(0, 5000), 0);
  assert.equal(calculateTotalPrice(3, 2500), 7500);
});

test('calculateTotalPrice menolak masukan tidak valid', () => {
  assert.equal(calculateTotalPrice(-1, 5000), 0);
  assert.equal(calculateTotalPrice(2, -5000), 0);
  assert.equal(calculateTotalPrice(Number.NaN, 5000), 0);
  assert.equal(calculateTotalPrice(2, Number.POSITIVE_INFINITY), 0);
});

test('createUserStore menambahkan pengguna dengan role default', () => {
  const store = createUserStore();
  const user = store.addUser('  Alif  ');

  assert.deepEqual(user, { name: 'Alif', role: 'user' });
  assert.deepEqual(store.listUsers(), [{ name: 'Alif', role: 'user' }]);
});

test('createUserStore tidak membocorkan password atau referensi internal', () => {
  const store = createUserStore();
  const admin = store.addUser('Alif', 'admin');

  assert.deepEqual(admin, { name: 'Alif', role: 'admin' });
  assert.equal('password' in admin, false);

  admin.name = 'Diubah';
  assert.equal(store.listUsers()[0].name, 'Alif');
});

test('createUserStore menolak nama kosong atau bukan string', () => {
  const store = createUserStore();

  assert.equal(store.addUser(''), null);
  assert.equal(store.addUser('   '), null);
  assert.equal(store.addUser(null), null);
  assert.equal(store.listUsers().length, 0);
});

test('formatRupiah memformat angka dengan pemisah ribuan', () => {
  assert.equal(formatRupiah(1500000), 'Rp1.500.000');
  assert.equal(formatRupiah(0), 'Rp0');
  assert.equal(formatRupiah(999), 'Rp999');
  assert.equal(formatRupiah(-2500), '-Rp2.500');
  assert.equal(formatRupiah(1234.6), 'Rp1.235');
});

test('formatRupiah menangani nilai tidak valid', () => {
  assert.equal(formatRupiah(undefined), 'Rp0');
  assert.equal(formatRupiah(null), 'Rp0');
  assert.equal(formatRupiah(Number.NaN), 'Rp0');
  assert.equal(formatRupiah(Number.POSITIVE_INFINITY), 'Rp0');
});
