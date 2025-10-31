const { body, validationResult } = require("express-validator");

const rules = [
  body("name").notEmpty().withMessage("name is required"),
  body("category").notEmpty().withMessage("category is required"),
  body("price").isFloat({ gt: 0 }).withMessage("price must be a positive number")
];

module.exports = [
  ...rules,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
