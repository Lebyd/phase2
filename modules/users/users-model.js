const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "../../data/users.json");

function readData() {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

exports.getAllUsers = () => readData();

exports.getUserById = (id) => {
  const users = readData();
  return users.find((u) => u.id === Number(id));
};

exports.addNewUser = (data) => {
  const users = readData();
  const nextId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const user = { id: nextId, ...data };
  users.push(user);
  writeData(users);
  return user;
};

exports.updateUser = (id, newData) => {
  const users = readData();
  const index = users.findIndex((u) => u.id === Number(id));
  if (index === -1) return null;
  const updated = { ...users[index], ...newData, id: Number(id) };
  users[index] = updated;
  writeData(users);
  return updated;
};

exports.deleteUser = (id) => {
  const users = readData();
  const index = users.findIndex((u) => u.id === Number(id));
  if (index === -1) return false;
  users.splice(index, 1);
  writeData(users);
  return true;
};
