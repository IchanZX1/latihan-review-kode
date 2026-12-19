// Demo penggunaan modul (baseline)
var price = require('../src/price');
var user = require('../src/user');
var format = require('../src/format');

var total = price.p(2, 5000);
var pengguna = user.getData('Alif', 'admin');
console.log('Total:', format.fmt(total));
console.log('Pengguna:', pengguna);
