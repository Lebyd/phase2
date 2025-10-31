# Phase 2: 

## Project Structure

phase2-modular-express/
├─ data/
│  ├─ products.json
│  └─ users.json
├─ modules/
│  ├─ products/
│  │  ├─ middlewares/product-validation.js
│  │  ├─ products-model.js
│  │  └─ products-routes.js
│  └─ users/
│     ├─ middlewares/user-validation.js
│     ├─ users-model.js
│     └─ users-routes.js
├─ .gitignore
├─ package.json
├─ server.js
└─ README.md


## Install & Run
bash
npm install
npm run dev    # or: npm start


## Endpoints

### Products
- `GET /products` — list all products
- `GET /products/:id` — get a product by id
- `POST /products` — create a product (body: { name, category, price })
- `PUT /products/:id` — update a product (body: { name, category, price })
- `DELETE /products/:id` — delete by id

### Users
- `GET /users` — list all users
- `GET /users/:id` — get a user by id
- `POST /users` — create a user (body: { name, email, role? })
- `PUT /users/:id` — update a user (body: { name, email, role? })
- `DELETE /users/:id` — delete by id

## Validation
- Implemented using **express-validator** per module.
- Products: requires `name`, `category`, and positive `price`.
- Users: requires `name`, valid `email`; optional `role` in `admin|practitioner|customer`.

## Error Handling
- 404 handler for unknown routes.
- Centralized error handler returns 500 for unhandled errors.

## Notes
- Business logic lives in model files. Routes call model functions only.
- JSON files in `/data` act as the data source (no database required).

## Team
- Oleksandr Kurochka N01689342


