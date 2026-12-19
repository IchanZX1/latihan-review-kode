const { calculateTotalPrice, createUserStore, formatRupiah } = require('../src');

const total = calculateTotalPrice(2, 5000);
const store = createUserStore();
const user = store.addUser('Alif', 'admin');

process.stdout.write(`Total: ${formatRupiah(total)}\n`);
process.stdout.write(`Pengguna: ${JSON.stringify(user)}\n`);
