# Shop Easy (React E-commerce Demo)

A complete React + TypeScript demo storefront with product browsing, search, cart management, and responsive design.

## Features

- Hero section with onboarding copy and quick shop button.
- Live product search by name/description.
- Product grid display with image, description, and Add to Cart.
- Shopping cart / drawer with quantity controls, remove, and total price.
- Checkout placeholder demo.
- Responsive layout for desktop and mobile.

## Project Structure

- `src/App.tsx`: main app entry, stateful cart, search, and product rendering.
- `src/App.css`: component layout styles and responsive behavior.
- `src/main.tsx`: Vite React entry.

## Setup

```bash
cd my-react-app
npm install
npm run dev
```

Open the dev URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Customization

- Add product assets into `src/assets`.
- Edit `PRODUCTS` array in `src/App.tsx` to change data.
- Connect a backend / API by replacing static product list with data fetch calls.

## Notes

- `Checkout` is a non-functional placeholder.
- The app is primarily a frontend demo; no authentication or backend order persistence is implemented.

