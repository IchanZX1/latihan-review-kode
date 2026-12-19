const THOUSANDS_SEPARATOR = '.';
const DIGIT_GROUP_PATTERN = /\B(?=(\d{3})+(?!\d))/g;

/**
 * Memformat angka menjadi Rupiah tanpa angka desimal.
 * @param {number} amount - Nilai angka yang akan diformat.
 * @returns {string} String Rupiah, misalnya "Rp1.500.000".
 */
function formatRupiah(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    return 'Rp0';
  }

  const rounded = Math.round(Math.abs(amount));
  const sign = amount < 0 && rounded > 0 ? '-' : '';
  const groupedDigits = String(rounded).replace(DIGIT_GROUP_PATTERN, THOUSANDS_SEPARATOR);

  return `${sign}Rp${groupedDigits}`;
}

module.exports = { formatRupiah };
