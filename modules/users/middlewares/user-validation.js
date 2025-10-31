const { body, validationResult } = require("express-validator");

const rules = [
  body("name").notEmpty().withMessage("name is required"),
  body("email").isEmail().withMessage("valid email is required"),
  body("role").optional().isIn(["admin", "practitioner", "customer"]).withMessage("role must be one of: admin, practitioner, customer")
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
