# StoreApp — Modular Express.js with Auth + Product CRUD

A production-structured Node.js application with:
- **Session-based Authentication** (register / login / logout)
- **Product CRUD** (Create, Read, Update, Delete)
- **Module-based architecture** (routes / controllers / views per feature)
- **EJS** templating with a dark, modern UI
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **connect-flash** for flash messages
- **method-override** for PUT/DELETE via forms

---

## 📁 Project Structure

```
express-app/
├── server.js                  ← Entry point (starts the server)
├── .env                       ← Environment variables
├── package.json
│
└── src/
    ├── app.js                 ← Express app setup, middleware, route mounting
    │
    ├── config/
    │   ├── userStore.js       ← In-memory user store (swap with DB)
    │   └── productStore.js    ← In-memory product store (swap with DB)
    │
    ├── middleware/
    │   └── authMiddleware.js  ← requireAuth, redirectIfAuth guards
    │
    └── modules/
        ├── auth/
        │   ├── routes/
        │   │   └── authRoutes.js       ← GET/POST /auth/login, /register, /logout
        │   ├── controllers/
        │   │   └── authController.js   ← Login, register, logout logic
        │   └── views/
        │       ├── header.ejs          ← Shared layout / nav
        │       ├── login.ejs
        │       ├── register.ejs
        │       └── error.ejs
        │
        └── products/
            ├── routes/
            │   └── productRoutes.js    ← Full CRUD routes
            ├── controllers/
            │   └── productController.js ← index, show, new, create, edit, update, destroy
            └── views/
                ├── index.ejs           ← Product listing with search & filter
                ├── form.ejs            ← Shared create/edit form
                └── show.ejs           ← Product detail page
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Edit `.env` if needed:
```
PORT=3000
SESSION_SECRET=your_long_random_secret_here
```

### 3. Run the App
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

### 4. Open in Browser
```
http://localhost:3000
```
You'll be redirected to `/auth/login`. Register a new account to get started.

---

## 🛣️ Routes

### Auth Module (`/auth`)
| Method | Route             | Description          |
|--------|-------------------|----------------------|
| GET    | `/auth/login`     | Login page           |
| POST   | `/auth/login`     | Process login        |
| GET    | `/auth/register`  | Register page        |
| POST   | `/auth/register`  | Process registration |
| POST   | `/auth/logout`    | Logout & clear session |

### Products Module (`/products`) — requires login
| Method | Route                  | Description          |
|--------|------------------------|----------------------|
| GET    | `/products`            | List all products    |
| GET    | `/products/new`        | New product form     |
| POST   | `/products`            | Create product       |
| GET    | `/products/:id`        | Product detail       |
| GET    | `/products/:id/edit`   | Edit form            |
| PUT    | `/products/:id`        | Update product       |
| DELETE | `/products/:id`        | Delete product       |

---

## 🔌 Swapping the In-Memory Store for a Real Database

Replace `src/config/userStore.js` and `src/config/productStore.js` with DB calls.

### Example: MongoDB with Mongoose
```js
// src/config/db.js
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI);
```

```js
// src/modules/products/models/Product.js
const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  category:    { type: String, required: true },
  stock:       { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
```

Then update the controller to use `await Product.find()`, `new Product(data).save()`, etc.

---

## 🔒 Security Notes for Production

1. **Use a real database** — never ship with in-memory stores
2. **Strong SESSION_SECRET** — long, random string from a secret manager
3. **HTTPS only** — set `cookie: { secure: true }` in session config
4. **Helmet.js** — add `app.use(require('helmet')())` for HTTP headers
5. **Rate limiting** — use `express-rate-limit` on auth endpoints
6. **CSRF protection** — add `csurf` middleware for form submissions
