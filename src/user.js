const DEFAULT_ROLE = 'user';

/**
 * Membuat penyimpanan pengguna in-memory yang terisolasi.
 * @returns {{addUser: Function, listUsers: Function}} API penyimpanan pengguna.
 */
function createUserStore() {
  const users = [];

  /**
   * Menambahkan pengguna baru ke penyimpanan.
   * @param {string} name - Nama pengguna.
   * @param {string} [role='user'] - Peran pengguna.
   * @returns {{name: string, role: string}|null} Data publik pengguna, atau null jika nama tidak valid.
   */
  function addUser(name, role = DEFAULT_ROLE) {
    if (typeof name !== 'string' || name.trim() === '') {
      return null;
    }

    const user = { name: name.trim(), role };
    users.push(user);

    return { ...user };
  }

  /**
   * Mengambil salinan daftar pengguna agar state internal tidak dapat diubah dari luar.
   * @returns {Array<{name: string, role: string}>} Salinan daftar pengguna.
   */
  function listUsers() {
    return users.map((user) => ({ ...user }));
  }

  return { addUser, listUsers };
}

module.exports = { createUserStore };
