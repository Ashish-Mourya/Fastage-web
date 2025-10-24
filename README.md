# FASTag Recharge Website

A modern FASTag recharge website built with React, Vite, and Tailwind CSS.

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
# Build
npm run build

# Preview production build
npm run preview
```

Open `http://localhost:4173` in your browser.

---

## 📋 Features

- ✅ User Authentication (Login & Register)
- ✅ Vehicle Management (Add & View)
- ✅ FASTag Recharge (Multiple payment methods)
- ✅ Transaction History
- ✅ Responsive Design

---

## 🎯 How to Use

### 1. Register an Account

- Open the app
- Click "Register now"
- Fill in your details:
  - Name: `John Doe`
  - Email: `john@example.com`
  - Phone: `9876543210`
  - Password: `password123` (min 6 characters)
- Click "Create Account"

### 2. Add a Vehicle

- Click "Add Vehicle"
- Enter vehicle details:
  - Vehicle Number: `MH12AB1234`
  - Vehicle Type: `Car`
  - FASTag ID: `1234567890123456`
  - Issuer Bank: `ICICI Bank`
- Click "Add Vehicle"

### 3. Recharge

- Click "Recharge"
- Select your vehicle
- Choose amount (₹100 - ₹10,000)
- Select payment method
- Click "Pay Now"

### 4. View History

- Click "Transactions" to see all recharges

---

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **localStorage** - Data storage

---

## 📁 Project Structure

```
src/
├── components/        # React components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Navbar.jsx
│   ├── Vehicles.jsx
│   ├── AddVehicle.jsx
│   ├── Recharge.jsx
│   └── Transactions.jsx
├── context/
│   └── AuthContext.jsx    # State management
├── App.jsx               # Main app & routing
├── main.jsx             # Entry point
└── index.css            # Global styles
```

---

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 🌐 Deployment

Deploy the `dist/` folder to any static hosting:

- **Vercel**: `vercel`
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: Configure in settings

---

## 📝 Notes

- All data is stored in browser's localStorage
- No backend required for demo
- Minimum recharge: ₹100
- Maximum recharge: ₹10,000

---

## 🎨 Color Scheme

- Purple: `#6B46C1`
- Blue: `#2563EB`
- Orange: `#F97316`
- Green: `#10B981`

---

## 📄 License

This project is for educational purposes.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
