# Restaurant Ordering System

A complete restaurant ordering interface built with React + Vite, featuring menu browsing, order management, and admin controls.

## Features

### 📋 Menu Page
- Browse menu items organized by category (Appetizers, Main Courses, Desserts, Beverages)
- Filter by category or view all items
- Add items to order with a single click
- Adjust quantities directly from the menu
- Real-time order updates

### 🛒 Order Summary Page
- View all items in your order
- Adjust quantities (minimum 1 per item)
- Remove items from order
- See real-time total price calculation
- Empty order state handling

### ⚙️ Admin Menu Editor
- Add new menu items
- Edit existing menu items (name, price, category)
- Delete menu items
- Form validation (required fields, positive prices)
- Inline editing with cancel/save options

## Business Logic & Constraints

✅ **Enforced Constraints:**
- Quantity cannot be less than 1 (enforced in both Menu and Order Summary)
- Real-time order total updates
- Form validation for menu items (required fields, price > 0)
- No authentication required
- No persistence (in-memory state only)

✅ **Edge Cases Handled:**
- Empty order display
- Item removal confirmation
- Form validation errors with clear feedback
- Quantity updates with proper bounds checking
- Menu item deletion removes from active orders

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Context API** - State management
- **CSS3** - Styling with responsive design

## Installation & Running

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open your browser to the URL shown in terminal (typically http://localhost:5173)

### Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build

## Project Structure

\`\`\`
├── src/
│   ├── context/
│   │   └── RestaurantContext.jsx    # Global state management
│   ├── data/
│   │   └── mockData.js               # Mock menu items
│   ├── pages/
│   │   ├── Menu.jsx                  # Menu browsing page
│   │   ├── OrderSummary.jsx          # Order review page
│   │   └── AdminMenuEditor.jsx       # Admin management page
│   ├── styles/
│   │   ├── App.css                   # Global styles
│   │   ├── Menu.css                  # Menu page styles
│   │   ├── OrderSummary.css          # Order page styles
│   │   └── AdminMenuEditor.css       # Admin page styles
│   ├── App.jsx                       # Main app component with routing
│   └── main.jsx                      # Application entry point
├── index.html
├── package.json
└── vite.config.js
\`\`\`

## Usage Guide

### For Customers

1. **Browse Menu**: Navigate to the Menu page and browse items by category
2. **Add to Order**: Click "Add to Order" to add items
3. **Adjust Quantities**: Use the quantity input to change amounts (minimum 1)
4. **Review Order**: Click "Order" in navigation to see your order summary
5. **Modify Order**: Update quantities or remove items from the Order Summary page

### For Administrators

1. **Access Admin Panel**: Click "Admin" in the navigation
2. **Add Items**: Click "Add New Menu Item" and fill out the form
3. **Edit Items**: Click "Edit" on any item to modify it
4. **Delete Items**: Click "Delete" and confirm to remove items

## Notes

- This is a demo application without backend integration
- All data is stored in memory and will reset on page refresh
- No payment processing is included
- No user authentication is implemented
