const express = require("express");
const router = express.Router();
const model = require("./products-model");
const validateProduct = require("./middlewares/product-validation");

// GET /products
router.get("/products", (req, res) => {
  const all = model.getAllProducts();
  res.status(200).json(all);
});

// GET /products/:id
router.get("/products/:id", (req, res) => {
  const item = model.getProductById(req.params.id);
  if (!item) return res.status(404).json({ message: "Product not found" });
  res.status(200).json(item);
});

// POST /products
router.post("/products", validateProduct, (req, res) => {
  const created = model.addNewProduct(req.body);
  res.status(201).json(created);
});

// PUT /products/:id
router.put("/products/:id", validateProduct, (req, res) => {
  const updated = model.updateProduct(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: "Product not found" });
  res.status(200).json(updated);
});

// DELETE /products/:id
router.delete("/products/:id", (req, res) => {
  const ok = model.deleteProduct(req.params.id);
  if (!ok) return res.status(404).json({ message: "Product not found" });
  res.status(200).json({ message: "Deleted successfully" });
});

module.exports = router;
