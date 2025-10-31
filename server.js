const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routers
const productsRouter = require("./modules/products/products-routes");
const usersRouter = require("./modules/users/users-routes");

app.use(productsRouter);
app.use(usersRouter);

// check
app.get("/", (req, res) => {
  res.json({ message: "Phase 2 API is running", routes: ["/products", "/users"] });
});

// Not Found handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
