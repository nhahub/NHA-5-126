# TechVault
## Electronic Devices E-commerce Storefront
TechValut is a responsive React-based e-commerce storefront that allows users to browse electronic devices and accessories across different brands, explore product details, compare products, and complete a simulated checkout process.

---

## Objective
The main objective of TechValut is to develop a modern, user-friendly electronic devices storefront while applying practical frontend development concepts, including React component architecture, API integration, client-side routing, global state management, and responsive UI development.

Project Repository: https://github.com/nhahub/NHA-5-126.git

--- 

## Features
- Homepage: Responsive landing page with featured content and product categories.
- Product Catalog: Browse electronic devices and accessories.
- earch and Filtering: Find products based on available catalog information.
- Product Details: View detailed product information, descriptions, prices, and ratings.
- Shopping Cart: Add and remove products and manage item quantities.
- Cart State Management: Maintain shopping cart data using Redux.
- Checkout: Complete the checkout process through a validated form and payment gateway integration.
- Order Confirmation: View order confirmation details and an order summary.
- Responsive Design: Optimized interface for different screen sizes.

---

## User Journey
Browse Products → Product Details → Add to Cart → Manage Cart → Checkout → Order Confirmation

---

## Tech Stack
| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML | Semantic structure |
| Tailwind CSS | Styling and responsive design |
| Redux | Global shopping-cart state |
| React Router | Client-side navigation |
| Axios | HTTP requests |
| DummyJSON API | External product data |
| Git and GitHub | Version control and collaboration |

---

The application retrieves product information from the DummyJSON API.
- Base URL: https://dummyjson.com
- HTTP client: Axios
Refer to the source code for the exact endpoints and request parameters used by the current implementation.

--- 

Installation and Setup
Prerequisites
- Node.js
- npm
- Git
1. Clone the repository
```bash 
git clone https://github.com/nhahub/NHA-5-126.git
```
2. Enter the project directory
```bash
cd NHA-5-126
```
3. Install dependencies
```bash
npm install
```
4. Start the development server
```bash
npm run dev
```
Open the local URL printed in the terminal.
Confirm the repository's root directory and package.json scripts if the commands above do not match the checked-in project configuration.

