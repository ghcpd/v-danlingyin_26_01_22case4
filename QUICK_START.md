# Quick Start Guide

## 🚀 Running the Application

The app is now running at: **http://localhost:5174/**

## 📱 Features Overview

### 1. Menu Page (/)
- **Category filtering**: Click category buttons to filter items
- **Add to order**: Click "Add to Order" button
- **Adjust quantity**: Use number input to change amount (min: 1)
- **Real-time updates**: Order badge and total update instantly

### 2. Order Summary (/order)
- **View order**: See all items with quantities and subtotals
- **Update quantities**: Change amounts directly (enforced minimum: 1)
- **Remove items**: Click "Remove" button to delete from order
- **Live total**: Total price updates automatically

### 3. Admin Menu Editor (/admin)
- **Add item**: Click "Add New Menu Item" button
- **Form fields**: Name, Category, Price (all required)
- **Edit item**: Click "Edit" on any existing item
- **Delete item**: Click "Delete" (with confirmation)
- **Validation**: Empty fields and non-positive prices rejected

## 🎯 Key Business Rules Enforced

1. ✅ Quantity cannot be less than 1
2. ✅ Real-time order total updates
3. ✅ Form validation with error messages
4. ✅ Price must be positive number
5. ✅ No authentication needed
6. ✅ No persistence (in-memory only)

## 🔍 Testing Edge Cases

### Empty States
- Navigate to Order Summary with no items → Shows empty state message

### Quantity Constraints
- Try entering 0 or negative in quantity → Rejected, stays at current value
- Increment/decrement from menu → Always respects minimum of 1

### Form Validation
- Try adding menu item with empty name → Error: "Name is required"
- Try adding item with $0 price → Error: "Price must be a positive number"
- Try adding item with empty category → Error: "Category is required"

### Item Management
- Delete menu item that's in order → Removed from both menu and order
- Edit item price → Order total updates for existing order items
- Add duplicate category name → Works fine, categories are dynamic

## 🛠️ Development Commands

\`\`\`bash
npm run dev      # Start dev server (already running)
npm run build    # Create production build
npm run preview  # Preview production build
\`\`\`

## 📊 Mock Data

Initial menu includes:
- 4 Appetizers ($5.99 - $11.99)
- 5 Main Courses ($12.99 - $28.99)
- 3 Desserts ($5.99 - $7.99)
- 4 Beverages ($2.99 - $4.99)

Total: 16 items across 4 categories

## 🎨 UI Highlights

- Clean, modern design with blue/green color scheme
- Responsive grid layout for menu items
- Navigation with live order badge
- Smooth animations and hover effects
- Clear visual feedback for all interactions
- Form validation with inline error messages

## 🚫 What's NOT Included (By Design)

- ❌ Payment processing
- ❌ Backend/database
- ❌ User authentication
- ❌ Data persistence
- ❌ Shopping cart checkout flow
- ❌ Order history

These were explicitly excluded per the specification constraints.
