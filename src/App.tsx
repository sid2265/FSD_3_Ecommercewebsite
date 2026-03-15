import { useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: number
  name: string
  price: number
  description: string
  image: string
}

type CartItem = {
  product: Product
  quantity: number
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Smartphone X100', price: 6999, description: '6.5" display, 128GB storage, great camera', image: 'src/assets/smartphone.png' },
  { id: 2, name: 'Noise-Canceling Headphones', price: 1999, description: 'Wireless, long battery life, studio sound', image: 'src/assets/headphone.png' },
  { id: 3, name: 'Gaming Laptop 16GB', price: 12999, description: 'RTX 4060, 16GB RAM, 512GB SSD', image: 'src/assets/gaminglaptop.png' },
  { id: 4, name: 'Fitness Smartwatch', price: 1490, description: 'Tracks health metrics, water resistant', image: 'src/assets/smartwatch.png' },
  { id: 5, name: 'Bluetooth Speaker Pro', price: 8900, description: '360° sound, portable, bass boost', image: 'src/assets/bluetoothspeaker.png' },
  { id: 6, name: 'Wireless Mouse', price: 290, description: 'Ergonomic, 2-year battery, fast response', image: 'src/assets/wirelessmouse.png' },
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState<Record<number, CartItem>>({})
  const [isCartOpen, setIsCartOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return PRODUCTS
    return PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term),
    )
  }, [searchTerm])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev[product.id]
      const quantity = existing ? existing.quantity + 1 : 1
      return {
        ...prev,
        [product.id]: { product, quantity },
      }
    })
    setIsCartOpen(true)
  }

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const clone = { ...prev }
      delete clone[id]
      return clone
    })
  }

  const changeQuantity = (id: number, delta: number) => {
    setCart((prev) => {
      const existing = prev[id]
      if (!existing) return prev
      const nextQty = existing.quantity + delta
      if (nextQty <= 0) {
        const clone = { ...prev }
        delete clone[id]
        return clone
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: nextQty },
      }
    })
  }

  const totalItems = Object.values(cart).reduce((acc, entry) => acc + entry.quantity, 0)
  const totalPrice = Object.values(cart).reduce((acc, entry) => acc + entry.quantity * entry.product.price, 0)

  return (
    <div className="app-container">
      <header id="topbar" className="topbar">
        <div className="brand">
          <img src="/src/assets/logo.png" alt="Shop Easy Logo" />
          <h1>Shop Easy</h1>
        </div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="cart-button" onClick={() => setIsCartOpen((open) => !open)}>
          Cart ({totalItems})
        </button>
      </header>

      <main className="page-body">
        <section className="hero" id="home">
          <h2>Welcome to Shop Easy</h2>
          <p>Your one-stop store for electronics, accessories, and gifts.</p>
          <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>Shop Now</button>
        </section>

        <section className="search-section">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products by name or feature"
          />
        </section>

        <section className="product-grid" id="products">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">No products match your search.</div>
          ) : (
            filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <img src={product.image} alt={product.name} loading="lazy" />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <strong>₹{product.price.toFixed(2)}</strong>
                  <button onClick={() => addToCart(product)}>Add to Cart</button>
                </div>
              </article>
            ))
          )}
        </section>

        <section className="about" id="about">
          <h2>About Shop Easy</h2>
          <p>
            Shop Easy is a demo e-commerce store built with React and TypeScript. Explore products, add items to your cart, and adjust quantities before checkout.
          </p>
        </section>

        <section className="contact" id="contact">
          <h2>Contact Us</h2>
          <p>Email: support@shopeasy.local | Phone: (555) 123-4567</p>
        </section>
      </main>

      <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`} aria-label="Shopping cart">
        <div className="cart-header">
          <h3>Cart ({totalItems} items)</h3>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>
            ×
          </button>
        </div>

        {totalItems === 0 ? (
          <p className="empty">Your cart is empty. Add some products to get started.</p>
        ) : (
          <ul className="cart-items">
            {Object.values(cart).map((entry) => (
              <li key={entry.product.id} className="cart-item">
                <div>
                  <b>{entry.product.name}</b>
                  <p>₹{entry.product.price.toFixed(2)} × {entry.quantity}</p>
                  <div className="qty-controls">
                    <button onClick={() => changeQuantity(entry.product.id, -1)}>-</button>
                    <span>{entry.quantity}</span>
                    <button onClick={() => changeQuantity(entry.product.id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove" onClick={() => removeFromCart(entry.product.id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-summary">
          <div>Total: <strong>₹{totalPrice.toFixed(2)}</strong></div>
          <button className="checkout" disabled={totalItems === 0} onClick={() => alert('Checkout is not configured in this demo.')}>Checkout</button>
        </div>
      </aside>
    </div>
  )
}

export default App
