const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "../../data/products.json");

function readData() {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

exports.getAllProducts = () => readData();

exports.getProductById = (id) => {
  const products = readData();
  return products.find((p) => p.id === Number(id));
};

exports.addNewProduct = (data) => {
  const products = readData();
  const nextId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
  const product = { id: nextId, ...data };
  products.push(product);
  writeData(products);
  return product;
};

exports.updateProduct = (id, newData) => {
  const products = readData();
  const index = products.findIndex((p) => p.id === Number(id));
  if (index === -1) return null;
  const updated = { ...products[index], ...newData, id: Number(id) };
  products[index] = updated;
  writeData(products);
  return updated;
};

exports.deleteProduct = (id) => {
  const products = readData();
  const index = products.findIndex((p) => p.id === Number(id));
  if (index === -1) return false;
  products.splice(index, 1);
  writeData(products);
  return true;
};
