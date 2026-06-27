# TechZone Backend — Setup Guide

## 📁 Folder Structure
```
techzone-backend/
├── config/
│   └── db.js            # MongoDB connection
├── middleware/
│   └── auth.js          # JWT auth middleware
├── models/
│   ├── User.js          # User schema
│   ├── Product.js       # Product schema
│   └── Order.js         # Order schema
├── routes/
│   ├── auth.js          # Signup/Login routes
│   ├── products.js      # Products CRUD routes
│   └── orders.js        # Orders routes
├── .env                 # Environment variables
├── seed.js              # Sample data database mein dalne ke liye
├── server.js            # Main server file
└── package.json
```

---

## ⚙️ Setup — Step by Step

### Step 1: MongoDB Install karo
- Download karo: https://www.mongodb.com/try/download/community
- Install karo aur service start karo

### Step 2: VS Code mein folder kholo
```bash
cd techzone-backend
```

### Step 3: Packages install karo
```bash
npm install
```

### Step 4: Sample data add karo
```bash
node seed.js
```
Yeh karega:
- 12 products database mein dalega
- Admin account banayega: admin@techzone.com / admin123

### Step 5: Server start karo
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server chalega: http://localhost:5000

---

## 🔗 API Endpoints

### Auth
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/signup | Naya account banao |
| POST | /api/auth/login | Login karo |
| GET | /api/auth/me | Apni profile dekho |
| PUT | /api/auth/profile | Profile update karo |

### Products
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/products | Sab products |
| GET | /api/products?category=Phones | Category filter |
| GET | /api/products?search=iphone | Search |
| GET | /api/products/:id | Ek product |
| POST | /api/products | Naya product (Admin) |
| PUT | /api/products/:id | Update (Admin) |
| DELETE | /api/products/:id | Delete (Admin) |

### Orders
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/orders | Order place karo |
| GET | /api/orders/my | Meri orders |
| GET | /api/orders/:id | Order detail |
| GET | /api/orders | Sab orders (Admin) |
| PUT | /api/orders/:id/status | Status update (Admin) |

---

## 🧪 Test kaise karein (Postman ya Thunder Client)

### Signup
```
POST http://localhost:5000/api/auth/signup
Body (JSON):
{
  "name": "Ali Khan",
  "email": "ali@gmail.com",
  "password": "123456",
  "phone": "03001234567"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "ali@gmail.com",
  "password": "123456"
}
```

### Products dekho
```
GET http://localhost:5000/api/products
GET http://localhost:5000/api/products?category=Phones
GET http://localhost:5000/api/products?search=macbook
```

### Order Place karo (Login zaroor)
```
POST http://localhost:5000/api/orders
Headers: Authorization: Bearer <token>
Body (JSON):
{
  "items": [
    { "product": "<product_id>", "name": "iPhone 15 Pro", "price": 274999, "qty": 1, "image": "..." }
  ],
  "shippingAddress": {
    "name": "Ali Khan",
    "phone": "03001234567",
    "address": "House 5, Street 3",
    "city": "Lahore"
  },
  "paymentMethod": "Cash on Delivery"
}
```

---

## 🔑 Admin Login
- Email: admin@techzone.com
- Password: admin123
