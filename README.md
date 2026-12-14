# Swiggy-inspired Food Ordering Platform (MERN)

A resume-aligned student project using MongoDB, Express, React and Node.js.
It demonstrates JWT authentication, role-based access, vendor onboarding, firm management,
product CRUD, Multer uploads, search/filter/sort, cart and basic order placement.

## Roles and business rules
- **Admin:** reviews vendors, views platform data, approves/deactivates firms, moderates products, monitors orders.
- **Vendor:** manages only their own firms, products and orders.
- **Customer:** browses food, uses the cart, places orders and views their own orders.
- Admin does **not** routinely manage restaurant menus or prices. Vendors own their menus.

## Requirements
- Node.js 18+
- MongoDB local or MongoDB Atlas

## Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
# Edit MONGO_URI and JWT_SECRET in .env
npm install
npm run seed:admin
npm run dev
```
Backend runs at http://localhost:5000.

Seed admin credentials are configured in `backend/.env.example`. Change them before use.
The seed script creates the admin only if that email does not already exist.

### 2. Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## First use
1. Log in as the seeded admin.
2. Register a vendor using the Register page (select Vendor).
3. Admin approves the vendor from the Admin dashboard.
4. Vendor logs in, creates a firm and adds products.
5. Register/login as Customer, browse products and place a test order.

## Image uploads
Multer saves images to `backend/uploads/food` and `backend/uploads/firms`.
MongoDB stores the relative image URL, not the image binary. The backend exposes `/uploads`.
For a real deployment, use object storage such as S3 or Cloudinary and add stricter file scanning.

## Payment
Checkout only records a selected payment method (`COD` or `UPI`). There is no Razorpay,
Stripe, payment API, or real UPI processing.

## Important notes
- This is a clean learning-project foundation, not a production-ready marketplace.
- Add HTTPS, rate limiting, stronger validation, email verification, audit logs and secure
  cookie-based token handling before public deployment.
- The UPI option is a selection label only; it does not collect or process money.

### Optional demo data
After creating the admin, run:
```bash
npm run seed:demo
```
This creates a demo vendor, approved restaurant and sample products for testing.
Demo vendor login: `demo.vendor@example.com` / `DemoVendor123!`
"# swiggy_project" 
