const express = require("express");
const router = express.Router();
const model = require("./users-model");
const validateUser = require("./middlewares/user-validation");

// GET /users
router.get("/users", (req, res) => {
  const all = model.getAllUsers();
  res.status(200).json(all);
});

// GET /users/:id
router.get("/users/:id", (req, res) => {
  const item = model.getUserById(req.params.id);
  if (!item) return res.status(404).json({ message: "User not found" });
  res.status(200).json(item);
});

// POST /users
router.post("/users", validateUser, (req, res) => {
  const created = model.addNewUser(req.body);
  res.status(201).json(created);
});

// PUT /users/:id
router.put("/users/:id", validateUser, (req, res) => {
  const updated = model.updateUser(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: "User not found" });
  res.status(200).json(updated);
});

// DELETE /users/:id
router.delete("/users/:id", (req, res) => {
  const ok = model.deleteUser(req.params.id);
  if (!ok) return res.status(404).json({ message: "User not found" });
  res.status(200).json({ message: "Deleted successfully" });
});

module.exports = router;
