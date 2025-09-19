const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "../data/users.json");


function getUsers() {
  try {
    const data = fs.readFileSync(usersFile, "utf8");
    const users = data ? JSON.parse(data) : [];
 
    return users.filter(u => u.name && u.email);
  } catch (err) {
    console.error("Error leyendo users.json:", err);
    return [];
  }
}


function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

exports.getAll = (req, res) => {
  res.json(getUsers());
};

exports.getById = (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id === parseInt(req.params.id));
  user ? res.json(user) : res.status(404).json({ msg: "Usuario no encontrado" });
};

exports.create = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ msg: "Debe enviar name y email válidos" });
  }
  const users = getUsers();
  const newUser = { id: Date.now(), name, email };
  users.push(newUser);
  saveUsers(users);
  res.status(201).json(newUser);
};

exports.update = (req, res) => {
  const { name, email } = req.body;
  if (!name && !email) {
    return res.status(400).json({ msg: "Debe enviar al menos name o email" });
  }

  const users = getUsers();
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ msg: "Usuario no encontrado" });

  users[index] = { ...users[index], ...req.body };
  saveUsers(users);
  res.json(users[index]);
};

exports.remove = (req, res) => {
  let users = getUsers();
  const initialLength = users.length;
  users = users.filter(u => u.id !== parseInt(req.params.id));
  if (users.length === initialLength) return res.status(404).json({ msg: "Usuario no encontrado" });
  saveUsers(users);
  res.json({ msg: "Eliminado" });
};
