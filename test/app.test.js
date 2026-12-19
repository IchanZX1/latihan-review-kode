const test = require('node:test');
const assert = require('node:assert/strict');
const { p } = require('../src/price');
const { getData, list } = require('../src/user');
const { fmt } = require('../src/format');

test('p menghitung total harga', () => {
  assert.equal(p(2, 5000), 10000);
  assert.equal(p(0, 5000), 0);
  assert.equal(p(3, 2500), 7500);
});

test('p mengembalikan 0 untuk jumlah negatif', () => {
  assert.equal(p(-1, 5000), 0);
});

test('getData menyimpan pengguna baru', () => {
  const user = getData('Alif', 'admin');
  assert.equal(user.n, 'Alif');
  assert.equal(user.r, 'admin');
  assert.equal(user.p, 'admin123');
  assert.equal(list().length, 1);
});

test('getData menolak nama kosong', () => {
  assert.equal(getData(''), null);
});

test('list mengembalikan daftar pengguna', () => {
  assert.ok(Array.isArray(list()));
});

test('fmt memformat angka menjadi rupiah', () => {
  assert.equal(fmt(1500000), 'Rp1.500.000');
  assert.equal(fmt(0), 'Rp0');
  assert.equal(fmt(-2500), '-Rp2.500');
});

test('fmt menangani nilai tidak valid', () => {
  assert.equal(fmt(undefined), 'Rp0');
  assert.equal(fmt(NaN), 'Rp0');
});
