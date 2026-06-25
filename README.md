# ShopEase - Full-Stack E-Commerce Web Application

ShopEase is a professional-grade, fully functional e-commerce web application built as an internship submission project. It features user authentication, role-based access control (Admin & User roles), a dynamic shopping cart, a streamlined Cash on Delivery checkout flow, order placement, and dedicated administrative controls for inventory and order status tracking.

---

## 🚀 Tech Stack

### Frontend
* **React.js (v19)** - Modern UI development library.
* **Vite** - High-performance frontend build tool.
* **Tailwind CSS (v3)** - Utility-first styling framework with custom Google Font integration (Outfit).
* **React Router DOM (v6)** - Client-side page routing with role guards.
* **Axios** - HTTP client for API transactions with automated interceptors for JWT token injection.
* **Lucide React** - High-quality modern UI iconography.

### Backend
* **Node.js** - Server-side javascript execution runtime.
* **Express.js** - Light and robust server API framework.
* **MongoDB & Mongoose** - Schema-based NoSQL database management.
* **JWT (JSON Web Tokens)** - Stateless user authentication.
* **Bcrypt.js** - Secure password hashing.

---

## 🌟 Core Features

### 1. User Authentication & Authorization
* **Secure Registration & Login:** Password hashing with `bcryptjs`.
* **State Management:** Secure JWT session tokens persisted in `localStorage`.
* **Role-Based Access Control (RBAC):** Restricts administrative dashboards and endpoints to verified admin accounts.

### 2. Customer Features
* **Interactive Home Page:** Clean hero layout, store trust badges, quick-category filters, and a featured products grid.
* **Dynamic Product Catalog:** Live search bar and side-filter tabs.
* **Product Details View:** Large image showcase, description details, stock quantity counts, and quantity adjustment bounds.
* **Shopping Cart:** Add, adjust quantities (enforcing inventory stock bounds), remove, and view running cost totals.
* **Checkout Flow:** Submit delivery details (default Cash on Delivery payment) and checkout items.
* **Order History Tracking:** Expandable transaction records with ordered items, prices, shipping address, and live status badges.

### 3. Administrative Control Panel
* **Statistical KPIs:** View aggregate store stats (Total Revenue, Total Placed Orders, Active Catalog Items, and Pending Orders).
* **Inventory Manager:** Table catalog tracker. Add new products, update prices/descriptions/images, adjust stock, or delete records.
* **Order Status Processor:** List all store orders, view buyer contact info, and update order stages (`Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`). Cancelled orders automatically restock products.

### 4. Self-Seeding Database
* Checks the database upon backend server start. If MongoDB has 0 products, the server automatically populates 8 high-quality products with Unsplash images so the application is immediately interactive out-of-the-box.

---

## 📂 Folder Structure

```text
ecommerce-web-app/
├── client/                     # React Frontend App
│   ├── src/
│   │   ├── assets/             # Images and local SVGs
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   ├── products/       # ProductCard
│   │   │   └── ui/             # Global Loader spinner
│   │   ├── context/            # AuthContext, CartContext
│   │   ├── pages/              # Home, Products, Details, Cart, Checkout, MyOrders, AdminDashboard, etc.
│   │   ├── services/           # api.js (Axios instance + Interceptors)
│   │   ├── App.jsx             # Main Router & Route Guards
│   │   ├── index.css           # Global CSS & Tailwind setups
│   │   └── main.jsx            # React root mount
│   ├── index.html              # HTML entrypoint & SEO meta
│   ├── package.json            # Frontend package scripts
│   └── tailwind.config.js      # Tailwind configurations
├── server/                     # Express.js Backend Server
│   ├── config/
│   │   └── db.js               # Mongoose MongoDB connector
│   ├── controllers/            # authController, productController, orderController
│   ├── middleware/             # authMiddleware, adminMiddleware, errorMiddleware
│   ├── models/                 # User, Product, Order schemas
│   ├── routes/                 # authRoutes, productRoutes, orderRoutes
│   ├── .env                    # Local environment variables
│   ├── package.json            # Backend package scripts
│   └── server.js               # Main Express app entrypoint
├── .env.example                # Blank configuration outline
├── .gitignore                  # Git ignore file
├── package.json                # Root package manager to orchestrate client + server
└── README.md                   # Project documentation
```

---

## 🛠️ Local Installation & Running Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed locally. Also ensure you have a local [MongoDB](https://www.mongodb.com/) server running on port `27017` (default).

### 1. Download/Clone and Setup
Clone this repository to your local machine and navigate into the folder:
```bash
cd ecommerce-web-app
```

### 2. Install Dependencies
Run the install command at the root folder to download root orchestration packages:
```bash
npm install
```

Install backend and frontend dependencies using our custom installer script:
```bash
npm run install-all
```
*(Alternatively, you can manually run `npm install` inside both `/server` and `/client` directories).*

### 3. Environment Variables
A `.env` file has been pre-configured in the `/server` directory for development. To customize settings, update `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce-web-app
JWT_SECRET=supersecretjwtkeyforeecommercewebapp12345
JWT_EXPIRE=30d
```

### 4. Running the Application
From the root directory, run the development environment:
```bash
npm run dev
```
This runs both the backend server (on `http://localhost:5000`) and the Vite frontend (on `http://localhost:5173`) concurrently.

---

## 🔑 Role Explanation & Quick-Testing

### 👥 Customer (Standard User)
* **Access:** Can browse products, view details, add to cart, check out, and track orders in "My Orders".
* **Restrictions:** Cannot open `/admin` routes. Attempting to do so redirects to the homepage.

### 👑 Administrator (Admin)
* **Access:** Full permission to browse user pages, and view the Admin Panel, Manage Products, and Manage Orders pages.
* **Demonstration Setup:** For easy inspection, the **Sign Up (Registration) page contains a dropdown selector called "Account Role"**. Set this to **"Administrator"** to create a test admin account and access the Admin Dashboard instantly.

---

## 📡 API Endpoints

### 🔐 Auth Routes (`/api/auth`)
* `POST /register` - Register a new user (accepts `name`, `email`, `password`, `role`).
* `POST /login` - Log in a user (returns token).
* `GET /me` - Fetch authenticated user details (JWT Guarded).

### 🏷️ Product Routes (`/api/products`)
* `GET /` - List all products (accepts optional query filters `category` and `search`).
* `GET /:id` - Retrieve specific product details.
* `POST /admin` - Add a new product (Admin & JWT Guarded).
* `PUT /admin/:id` - Edit product details (Admin & JWT Guarded).
* `DELETE /admin/:id` - Delete product (Admin & JWT Guarded).

### 📦 Order Routes (`/api/orders`)
* `POST /` - Place a new order (JWT Guarded).
* `GET /my-orders` - Retrieve logged-in user's orders (JWT Guarded).
* `GET /admin/all` - List all orders (Admin & JWT Guarded).
* `GET /:id` - Get details of a single order (Guarded to Owner/Admin).
* `PUT /admin/:id/status` - Update delivery status (Admin & JWT Guarded).

---

## 📤 GitHub Upload Instructions

Follow these commands to push the project to your GitHub profile:

1. **Initialize Git Repository:**
   ```bash
   git init
   ```
2. **Add Files:**
   ```bash
   git add .
   ```
3. **Commit Changes:**
   ```bash
   git commit -m "feat: complete full-stack e-commerce web app for internship task"
   ```
4. **Create a Repository on GitHub:**
   * Go to your GitHub account and click **New Repository**.
   * Name it `ecommerce-web-app` (public), leave it empty (do NOT check initialize README or gitignore).
5. **Link and Push:**
   ```bash
   git remote add origin https://github.com/your-username/ecommerce-web-app.git
   git branch -M main
   git push -u origin main
   ```

---

## 🔮 Future Improvements
* **Online Payment Gateway:** Integration with Stripe or PayPal for credit/debit cards.
* **User Profile Editing:** Let users edit names, emails, and manage shipping addresses.
* **Interactive Dashboard Graphs:** Add Chart.js to render monthly sales metrics.
* **Product Reviews:** Implement customer ratings and comments on product details.

---

## 👤 Author

* **Developer:** Utkarsh Chandra
* **GitHub:** [https://github.com/iutkarsh15](https://github.com/iutkarsh15)
* **LinkedIn:** [www.linkedin.com/in/uttkarsh-chandra-40164132a](https://www.linkedin.com/in/uttkarsh-chandra-40164132a)
