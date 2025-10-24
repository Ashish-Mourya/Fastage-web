# Visual Guide - FASTag Recharge Website

This document describes what each page looks like and how to use it.

---

## 🔐 Login Page

### Layout
- **Centered card design** with white background
- **Gradient background** (purple to blue)
- **FASTag icon** at the top in a gradient circle
- **Form fields**:
  - Email Address
  - Password
  - Remember me checkbox
  - Forgot password link
- **Sign In button** with gradient (purple to blue)
- **Register link** at the bottom

### Visual Elements
- Rounded corners on all elements
- Shadow effects on the card
- Hover effects on buttons
- Error messages in red boxes with left border
- Responsive design - looks great on mobile

---

## 📝 Register Page

### Layout
- Similar to login page with gradient background
- **User icon** at the top in gradient circle
- **Form fields**:
  - Full Name
  - Email Address
  - Phone Number
  - Password
  - Confirm Password
- **Create Account button** with gradient
- **Sign in link** at the bottom

### Visual Elements
- All fields required (marked with red asterisk)
- Real-time validation
- Success/error messages
- Smooth transitions
- Mobile-friendly layout

---

## 🏠 Dashboard Page

### Top Section
- **Welcome message** with user's name
- **Subtitle** explaining the page purpose

### Stats Cards (3 cards in a row)
1. **Total Balance Card** (Gradient purple-blue, white text)
   - Wallet icon
   - Amount in large font
   
2. **Total Vehicles Card** (White background)
   - Vehicle icon (orange)
   - Count in large font
   
3. **Transactions Card** (White background)
   - Document icon (green)
   - Count in large font

### Quick Actions (3 cards in a row)
1. **Add Vehicle** - Purple icon and border on hover
2. **Recharge** - Blue icon and border on hover
3. **View History** - Green icon and border on hover

### Your Vehicles Section
- **Section header** with "View All" link
- **Grid of vehicle cards** (up to 4 shown)
- Each card shows:
  - Gradient icon
  - Vehicle number (large, bold)
  - Vehicle type
  - FASTag ID
  - Issuer Bank
  - Current Balance (green, large)
  - "Recharge Now" button
- **Empty state** if no vehicles (with illustration and CTA)

### Recent Transactions Section
- **Section header** with "View All" link
- **Table format** with columns:
  - Date
  - Vehicle
  - Type
  - Amount (green)
  - Status (colored badge)
- **Empty state** if no transactions

---

## 🚗 Vehicles Page

### Header
- **Page title**: "My Vehicles"
- **Subtitle**: "Manage your registered vehicles"
- **Add Vehicle button** (gradient, top right)

### Vehicle Grid
- **3 columns on desktop**, 2 on tablet, 1 on mobile
- Each vehicle card shows:
  - **Top section**: Gradient icon + Active badge (green)
  - **Middle section**: 
    - Vehicle number (large, bold)
    - Vehicle type (gray)
  - **Details section** (bordered):
    - FASTag ID
    - Issuer Bank
    - Current Balance (large, green)
  - **Bottom section**:
    - "Recharge Now" button (full width, gradient)
- **Hover effect**: Enhanced shadow
- **Empty state**: Large icon, message, and "Add Your First Vehicle" button

---

## ➕ Add Vehicle Page

### Header
- **Page title**: "Add New Vehicle"
- **Subtitle**: "Register a new vehicle for FASTag services"

### Form Card
- **Success message** (green box with checkmark) when vehicle added
- **Error message** (red box) if validation fails
- **Form fields**:
  1. **Vehicle Number** (required, uppercase)
     - Example: MH12AB1234
     - Helper text below
  
  2. **Vehicle Type** (required, dropdown)
     - Options: Car, SUV, Motorcycle, Bus, Truck, Van, Auto Rickshaw
  
  3. **FASTag ID** (required)
     - 16-digit number
     - Helper text below
  
  4. **Issuer Bank** (required, dropdown)
     - 8+ bank options

- **Info box** (blue, with icon):
  - Important information bullets
  - Tips for users

- **Action buttons**:
  - "Add Vehicle" (gradient, full width)
  - "Cancel" (outlined, full width)

---

## 💳 Recharge Page

### Layout (2 columns on desktop)

#### Left Column (Main Form)
- **Error messages** at top if any
- **Select Vehicle dropdown**
  - Shows: Vehicle Number - Type (Balance: ₹X.XX)
- **Recharge Amount input**
  - Rupee symbol prefix
  - Min/Max helper text
- **Quick Select Amount buttons** (6 buttons in 3x2 grid)
  - ₹100, ₹200, ₹500, ₹1000, ₹2000, ₹5000
  - Selected button highlighted in purple
- **Info box** (gradient blue-purple background)
  - Benefits of FASTag recharge (bullets)
- **Proceed to Payment button** (gradient, full width)

#### Right Column (Vehicle Details - Sticky)
- **Card showing selected vehicle**:
  - Vehicle icon with gradient
  - Vehicle number and type
  - Current Balance
  - Recharge Amount (green, with +)
  - New Balance (purple, large, bold)

### Payment Modal
- **Overlay** (dark transparent background)
- **Centered card** with:
  - **Header**: "Select Payment Method" + close button
  - **Amount card** (gradient): Shows amount to pay
  - **Payment method buttons** (4 options):
    - 📱 UPI
    - 💳 Credit/Debit Card
    - 🏦 Net Banking
    - 👛 Wallet
  - Selected method has purple border and checkmark
  - **Pay Now button** (gradient, full width)
  - **Processing state**: Spinner + "Processing..." text

### Empty State (No Vehicles)
- Large vehicle icon (gray)
- "No vehicles found" message
- "Please add a vehicle before recharging"
- "Add Vehicle" button

---

## 📜 Transactions Page

### Header
- **Page title**: "Transaction History"
- **Subtitle**: "View all your FASTag recharge transactions"

### Success Notification (if just recharged)
- **Green box** with checkmark
- Success message
- Auto-dismisses after 5 seconds
- Pulse animation

### Summary Cards (3 cards in a row)
1. **Total Recharged** (Gradient green)
   - Money icon
   - Total amount
   
2. **Total Transactions** (White)
   - Document icon (blue)
   - Count
   
3. **Average Recharge** (White)
   - Chart icon (purple)
   - Average amount

### Transactions Table
- **White card** containing table
- **Table columns**:
  1. Transaction ID (monospace font, last 8 digits)
  2. Date & Time (formatted)
  3. Vehicle (icon + number)
  4. Type (Recharge)
  5. Payment Method
  6. Amount (green, bold)
  7. Status (colored badge)
- **Row hover effect**: Light gray background
- **Responsive**: Horizontal scroll on mobile

### Download Button
- **Bottom right**: "Download Statement" button (outlined)
- Icon + text

### Empty State
- Large document icon (gray)
- "No transactions yet" message
- "Your transaction history will appear here"

---

## 🧭 Navbar

### Desktop View
- **Left side**: Logo (gradient icon + "FASTag Recharge" text)
- **Center**: Navigation links
  - Dashboard
  - Vehicles
  - Recharge
  - Transactions
  - Active page highlighted in purple
- **Right side**:
  - User name (bold)
  - User email (small, gray)
  - Logout button (red background on hover)

### Mobile View
- **Left**: Logo
- **Right**: Hamburger menu icon (☰)
- **Menu open**: Full-screen overlay with:
  - All navigation links (stacked)
  - User info at bottom
  - Logout button
  - Close icon (X)

### Visual Elements
- **Sticky** to top of page
- White background with shadow
- Smooth transitions
- Hover effects on all links
- Active page indicator

---

## 🎨 Color Scheme Throughout

### Primary Colors
- **Purple**: #6B46C1 (buttons, highlights, active states)
- **Blue**: #2563EB (gradients, accents)
- **Orange**: #F97316 (vehicle icons)
- **Green**: #10B981 (success, balances, amounts)

### Gradients
- **Primary gradient**: Purple → Blue
- **Success gradient**: Light Green → Dark Green
- Used on: Buttons, cards, icons, backgrounds

### Semantic Colors
- **Success**: Green backgrounds with green text
- **Error**: Red backgrounds with red text
- **Info**: Blue backgrounds with blue text
- **Warning**: Yellow backgrounds with yellow text

### Neutral Colors
- **Gray-50**: Page background
- **Gray-100 to 900**: Text, borders, backgrounds
- **White**: Card backgrounds

---

## 📱 Responsive Behavior

### Desktop (> 1024px)
- 3-column grids
- Side-by-side layouts
- Full navbar
- Sticky sidebars

### Tablet (768px - 1024px)
- 2-column grids
- Stacked layouts where needed
- Full navbar (may wrap)
- Adjusted spacing

### Mobile (< 768px)
- 1-column layouts
- Stacked everything
- Hamburger menu
- Full-width buttons
- Horizontal scroll for tables
- Touch-friendly spacing

---

## ✨ Animations & Effects

### Hover Effects
- **Buttons**: Scale up slightly, enhanced shadow
- **Cards**: Enhanced shadow
- **Links**: Color change
- **Table rows**: Background color change

### Transitions
- All effects have smooth transitions (300ms)
- Fade in/out for modals
- Slide for mobile menu

### Loading States
- **Spinner**: Rotating circle animation
- **Pulse**: For notifications
- **Disabled**: Reduced opacity

---

## 🎯 Interactive Elements

### Buttons
- **Primary**: Gradient background, white text, shadow on hover
- **Secondary**: White background, purple border, fills on hover
- **Disabled**: Reduced opacity, cursor not-allowed

### Forms
- **Focus state**: Purple border
- **Error state**: Red border
- **Success state**: Green border
- **Placeholder text**: Gray

### Cards
- **Default**: White background, subtle shadow
- **Hover**: Enhanced shadow
- **Active/Selected**: Purple border

### Modals
- **Backdrop**: Dark semi-transparent
- **Card**: White, centered, shadow
- **Close**: X button top right

---

## 🏆 Overall Design Philosophy

### Principles
- **Clean & Modern**: Minimalist design with focus on content
- **Professional**: Business-appropriate color scheme and layout
- **User-Friendly**: Clear hierarchy, obvious actions
- **Accessible**: Good contrast, readable fonts
- **Consistent**: Same patterns throughout

### Inspiration
- **FASTag India**: Official color scheme and branding
- **Modern Banking Apps**: Clean, trustworthy design
- **Material Design**: Elevation, shadows, transitions
- **Tailwind UI**: Component patterns and best practices

---

## 📸 Key Visual Highlights

### Most Beautiful Elements
1. **Dashboard Stats Cards** - Gradient card with white text
2. **Payment Modal** - Clean, modern payment selection
3. **Vehicle Cards** - Well-organized information with gradient icons
4. **Transaction Table** - Professional data display
5. **Login/Register Pages** - Elegant centered card design
6. **Navbar** - Clean, sticky navigation with active states
7. **Quick Action Cards** - Hover effects with colored borders
8. **Success Notifications** - Animated, auto-dismissing alerts

---

This visual guide should help you understand what to expect when using the FASTag Recharge website. Every element is designed with care for the best user experience! 🎨✨

