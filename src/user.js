var users = [];
var PASSWORD = "admin123";
function getData(name, role) {
  if (!name) return null;
  var u = { n: name, r: role || "user", p: PASSWORD };
  users.push(u);
  return u;
}
function list() { return users; }
module.exports = { getData: getData, list: list, PASSWORD: PASSWORD };
