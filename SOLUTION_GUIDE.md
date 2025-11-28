# Solution Guide (For Interviewers)

This guide provides reference implementations and evaluation tips.

---

## 📝 Reference Implementation

### lib/cartStore.ts

```typescript
import { createStore } from 'react-use-sub';
import { CartItem, Product } from './types';

type CartState = {
  items: CartItem[];
};

export const [useCartSub, CartStore] = createStore<CartState>({
  items: [],
});

export const addToCart = (product: Product) => {
  const current = CartStore.get();
  const existingItem = current.items.find(item => item.product.id === product.id);
  
  if (existingItem) {
    // Increment quantity
    CartStore.set({
      items: current.items.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    });
  } else {
    // Add new item
    CartStore.set({
      items: [...current.items, { product, quantity: 1, addedAt: Date.now() }],
    });
  }
};

export const removeFromCart = (productId: string) => {
  const current = CartStore.get();
  CartStore.set({
    items: current.items.filter(item => item.product.id !== productId),
  });
};

export const getCartSummary = () => {
  const { items } = CartStore.get();
  return {
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  };
};
```

### lib/authStore.ts

```typescript
import { createStore } from 'react-use-sub';
import { User } from './types';

type AuthState = {
  user: User;
};

export const [useAuthSub, AuthStore] = createStore<AuthState>({
  user: null,
});

export const login = () => {
  AuthStore.set({
    user: {
      id: '1',
      email: 'test@example.com',
      isGuest: false,
    },
  });
};

export const logout = () => {
  AuthStore.set({ user: null });
};

export const isLoggedIn = (): boolean => {
  const { user } = AuthStore.get();
  return user !== null && !user.isGuest;
};
```

### components/ProductList.tsx

```typescript
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { fetchProducts } from '../lib/mockApi';
import { Product } from '../lib/types';
import { addToCart } from '../lib/cartStore';
import { useAuthSub } from '../lib/authStore';

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intl = useIntl();
  const user = useAuthSub(state => state.user);
  
  const isLoggedIn = user !== null && !user.isGuest;

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      setError(null);
      
      const response = await fetchProducts();
      
      if (response.error) {
        setError(response.error.message);
        setIsLoading(false);
        return;
      }
      
      if (response.data) {
        setProducts(response.data);
      }
      
      setIsLoading(false);
    };
    
    loadProducts();
  }, []);

  if (isLoading) {
    return <div className="loading">{intl.formatMessage({ id: 'product.loading' })}</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>{intl.formatMessage({ id: 'product.error' })}: {error}</p>
      </div>
    );
  }

  return (
    <div>
      {!isLoggedIn && (
        <p className="error">{intl.formatMessage({ id: 'auth.loginRequired' })}</p>
      )}
      
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            {product.imageUrl && <img src={product.imageUrl} alt={product.name} />}
            <h3>{product.name}</h3>
            <p>{product.brand}</p>
            <p className="price">${product.price.toFixed(2)}</p>
            <button
              disabled={!isLoggedIn}
              onClick={() => addToCart(product)}
            >
              {intl.formatMessage({ id: 'product.addToCart' })}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
```

### components/CartSummary.tsx

```typescript
import { useIntl } from 'react-intl';
import { useCartSub } from '../lib/cartStore';

export const CartSummary = () => {
  const items = useCartSub(state => state.items);
  const intl = useIntl();
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div style={{ 
      position: 'sticky', 
      top: '1rem', 
      background: 'white', 
      padding: '1rem', 
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2>{intl.formatMessage({ id: 'cart.title' })}</h2>
      <p>
        {intl.formatMessage(
          { id: 'cart.items' },
          { count: totalItems }
        )}
      </p>
      <p>
        {intl.formatMessage({ id: 'cart.total' })}: ${totalPrice.toFixed(2)}
      </p>
      
      {items.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          {intl.formatMessage({ id: 'cart.empty' })}
        </p>
      )}
    </div>
  );
};
```

### components/AuthButtons.tsx

```typescript
import { useIntl } from 'react-intl';
import { useAuthSub, login, logout } from '../lib/authStore';

export const AuthButtons = () => {
  const user = useAuthSub(state => state.user);
  const intl = useIntl();
  
  const isLoggedIn = user !== null && !user.isGuest;

  return (
    <div style={{ marginBottom: '1rem' }}>
      {isLoggedIn ? (
        <>
          <span style={{ marginRight: '1rem' }}>
            {intl.formatMessage({ id: 'auth.welcome' }, { email: user.email })}
          </span>
          <button onClick={logout}>
            {intl.formatMessage({ id: 'auth.logout' })}
          </button>
        </>
      ) : (
        <button onClick={login}>
          {intl.formatMessage({ id: 'auth.login' })}
        </button>
      )}
    </div>
  );
};
```

### pages/index.tsx (Updated)

```typescript
import Head from 'next/head';
import { ProductList } from '../components/ProductList';
import { CartSummary } from '../components/CartSummary';
import { AuthButtons } from '../components/AuthButtons';

export default function Home() {
  return (
    <>
      <Head>
        <title>Shopping Cart Challenge</title>
        <meta name="description" content="Live coding challenge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="container">
        <h1>Shopping Cart Challenge</h1>
        
        <AuthButtons />
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <ProductList />
          <CartSummary />
        </div>
      </main>
    </>
  );
}
```

### __tests__/cart.test.tsx

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'react-intl';
import translations from '../translations/en.json';
import { ProductList } from '../components/ProductList';
import { CartSummary } from '../components/CartSummary';
import { login, logout, AuthStore } from '../lib/authStore';
import { CartStore } from '../lib/cartStore';

// Helper to wrap components with providers
const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <IntlProvider locale="en" messages={translations}>
      {ui}
    </IntlProvider>
  );
};

describe('Shopping Cart', () => {
  beforeEach(() => {
    // Reset stores before each test
    CartStore.set({ items: [] });
    AuthStore.set({ user: null });
  });

  it('updates cart summary when logged-in user adds item to cart', async () => {
    // Login user
    login();
    
    renderWithProviders(
      <>
        <CartSummary />
        <ProductList />
      </>
    );
    
    // Wait for products to load
    await screen.findByText(/Classic White Shirt/i);
    
    // Initially cart is empty
    expect(screen.getByText(/no items/i)).toBeInTheDocument();
    
    // Click "Add to Cart" on first product
    const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
    await userEvent.click(addButtons[0]);
    
    // Assert cart updated
    expect(screen.getByText(/1 item/i)).toBeInTheDocument();
    expect(screen.getByText(/\$49\.99/)).toBeInTheDocument();
  });

  it('disables add to cart when user is not logged in', async () => {
    // User is logged out
    logout();
    
    renderWithProviders(<ProductList />);
    
    // Wait for products to load
    await screen.findByText(/Classic White Shirt/i);
    
    // All add to cart buttons should be disabled
    const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
    addButtons.forEach(button => {
      expect(button).toBeDisabled();
    });
    
    // Should show login message
    expect(screen.getByText(/please log in to add items to cart/i)).toBeInTheDocument();
  });
});
```

---

## 🎯 Evaluation Tips

### What to Look For

**Excellent Candidate:**
- Uses TypeScript properly without `any`
- Understands react-use-sub pattern immediately
- Handles async/loading/error states
- Writes clean, readable code
- Asks clarifying questions
- Explains their thinking
- Writes meaningful tests

**Good Candidate:**
- Needs minor hints on react-use-sub
- Handles most edge cases
- Code is mostly clean
- Gets testing basics right
- Communicates reasonably well

**Needs Improvement:**
- Uses `any` everywhere
- Struggles with basic React patterns
- Ignores error handling
- Can't explain decisions
- Doesn't understand testing concepts

### Red Flags

- ❌ Using `any` instead of proper types
- ❌ Mutating state directly
- ❌ No error handling at all
- ❌ Can't explain basic React concepts
- ❌ Doesn't ask any questions
- ❌ Gets defensive when stuck

### Green Flags

- ✅ Asks about edge cases
- ✅ Considers user experience
- ✅ Writes self-documenting code
- ✅ Thinks about performance
- ✅ Handles errors gracefully
- ✅ Tests behavior, not implementation

---

## 💬 Good Follow-up Questions

1. "How would you handle this in Next.js 14 App Router with Server Components?"
2. "What if we had 10,000 products? How would you optimize?"
3. "How would you implement real authentication with cookies/JWT?"
4. "What if the cart needed to sync with a backend API?"
5. "How would you handle concurrent updates (multiple tabs)?"
6. "What accessibility improvements would you add?"

---

## ⏱️ Time Management

- **Step 1:** 12-15 min (if taking longer, move on)
- **Step 2:** 18-20 min (most important part)
- **Step 3:** 12-15 min
- **Step 4:** 12-15 min
- **Step 5:** 12-15 min (can skip if running out of time)

**Total:** 66-80 minutes (leaves buffer for questions/discussion)

---

## 🔄 Variations

If candidate finishes early, try:
- Add quantity controls (increment/decrement)
- Implement cart persistence with localStorage
- Add product filtering/search
- Implement coupon code functionality
- Add animations/transitions

---

Good luck with your interviews!

