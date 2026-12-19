/**
 * Menghitung total harga dari jumlah item dan harga satuan.
 * @param {number} quantity - Jumlah item; harus berupa bilangan hingga lebih dari 0.
 * @param {number} unitPrice - Harga satuan; harus berupa bilangan hingga tidak negatif.
 * @returns {number} Total harga, atau 0 jika masukan tidak valid.
 */
function calculateTotalPrice(quantity, unitPrice) {
  if (!Number.isFinite(quantity) || !Number.isFinite(unitPrice)) {
    return 0;
  }

  if (quantity <= 0 || unitPrice < 0) {
    return 0;
  }

  return quantity * unitPrice;
}

module.exports = { calculateTotalPrice };
