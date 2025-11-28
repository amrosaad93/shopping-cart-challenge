# Shopping Cart Live Coding Challenge

**Duration:** 75 minutes  
**Focus:** React, TypeScript, State Management, Testing

---

## 🎯 Overview

Build a mini shopping cart feature with authentication-aware behavior. This challenge mirrors patterns used in our production e-commerce platform.

**Key Technologies:**
- React 18.3 + TypeScript 5.9
- Next.js 14 (Pages Router)
- `react-use-sub` for state management
- `react-intl` for internationalization
- React Testing Library + Jest

---

## 🚀 Getting Started

### Option 1: StackBlitz / CodeSandbox (Recommended for Interviews)

If you're using an online sandbox:
- Click the "Fork" button to create your own copy
- The dev server should start automatically
- Open the preview to see the app

### Option 2: Local Setup

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run Tests

```bash
npm test
# or for watch mode
npm run test:watch
```

---

## 📋 Challenge Requirements

### Step 1: Fetch & Display Products (12-15 min)

**Task:**
- Create a `ProductList` component in `components/ProductList.tsx`
- Fetch products using the provided `fetchProducts()` from `lib/mockApi.ts`
- Display products showing: name, brand, price, and image
- Handle loading and error states properly
- Use TypeScript types from `lib/types.ts`

**What we're looking for:**
- ✅ Proper async handling with `useEffect`
- ✅ Loading state management
- ✅ Error handling
- ✅ Type safety (no `any` types)
- ✅ Clean component structure

**Hints:**
- The `fetchProducts()` function returns an `ApiResponse<Product[]>`
- Check the `httpStatus` and `error` fields in the response
- Use the provided CSS classes in `globals.css` (`.product-grid`, `.product-card`, etc.)

---

### Step 2: Cart State with react-use-sub (18-20 min)

**Task:**
- Create a cart store in `lib/cartStore.ts` using `react-use-sub`
- Store structure:
  ```typescript
  type CartState = {
    items: CartItem[];
  };
  ```
- Implement these functions:
  - `addToCart(product: Product)` - adds product or increments quantity
  - `removeFromCart(productId: string)` - removes item from cart
  - Export the store hook: `useCartSub`

**What we're looking for:**
- ✅ Correct use of `createStore` from `react-use-sub`
- ✅ Type-safe store definition
- ✅ Clean action functions (exported separately)
- ✅ Handling quantity increments when product already exists
- ✅ Separation of concerns (store logic separate from components)

**Example Pattern:**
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
  // Your implementation here
};
```

**Bonus:**
- Use `persistore` to persist cart to localStorage

---

### Step 3: Cart Summary Component (12-15 min)

**Task:**
- Create a `CartSummary` component in `components/CartSummary.tsx`
- Display:
  - Number of items (use `react-intl` for pluralization)
  - Total price
- Wire up "Add to Cart" buttons in your ProductList
- Subscribe to cart state using `useCartSub`

**What we're looking for:**
- ✅ Using `useCartSub` to subscribe to cart state
- ✅ Proper use of `react-intl` (`useIntl` hook or `FormattedMessage`)
- ✅ Derived state (calculating totals from items)
- ✅ Clean JSX structure

**Example:**
```typescript
import { useIntl } from 'react-intl';
import { useCartSub } from '../lib/cartStore';

export const CartSummary = () => {
  const items = useCartSub(state => state.items);
  const intl = useIntl();
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  return (
    <div>
      <p>
        {intl.formatMessage(
          { id: 'cart.items' },
          { count: totalItems }
        )}
      </p>
    </div>
  );
};
```

---

### Step 4: Auth-Aware Behavior (12-15 min)

**Task:**
- Create an auth store in `lib/authStore.ts` (similar pattern to cart store)
- Auth state:
  ```typescript
  type AuthState = {
    user: User; // User type is in lib/types.ts
  };
  ```
- Implement:
  - `login()` - sets a mock user (not guest)
  - `logout()` - sets user to null
- Modify your ProductList:
  - If `user === null` or `user.isGuest === true`:
    - Disable "Add to Cart" buttons
    - Show message: "Please log in to add items to cart"
  - If user is logged in: normal behavior
- Add login/logout buttons somewhere in your UI

**What we're looking for:**
- ✅ Reusing the same pattern as cart store
- ✅ Conditional rendering based on auth state
- ✅ Proper button disabled state
- ✅ Using `react-intl` for messages
- ✅ Clean separation of concerns

---

### Step 5: Testing (12-15 min)

**Task:**
Write **one test** in `__tests__/cart.test.tsx`:

**Test Scenario:**  
"When user is logged in and clicks 'Add to cart', the cart summary updates to show 1 item"

**What we're looking for:**
- ✅ Proper test setup with providers (`IntlProvider`)
- ✅ Using `screen` queries correctly
- ✅ Using `userEvent` or `fireEvent`
- ✅ Meaningful assertions
- ✅ Test describes behavior, not implementation

**Example Structure:**
```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'react-intl';
import translations from '../translations/en.json';

describe('Shopping Cart', () => {
  it('updates cart summary when logged-in user adds item', async () => {
    // Your test here
  });
});
```

---

## 🎁 Bonus Challenges (If Time Permits)

1. **localStorage Persistence** - Use `persistore` to persist cart
2. **Remove from Cart** - Add remove buttons in cart summary
3. **Error Handling** - Show user-friendly error with retry button
4. **Optimistic UI** - Show immediate feedback when adding to cart

---

## 📁 Project Structure

```
shopping-cart-challenge/
├── components/          # Your React components go here
├── lib/
│   ├── types.ts        # Type definitions (provided)
│   ├── mockApi.ts      # Mock API functions (provided)
│   ├── cartStore.ts    # TODO: Create cart store
│   └── authStore.ts    # TODO: Create auth store
├── pages/
│   ├── _app.tsx        # App wrapper with IntlProvider (provided)
│   └── index.tsx       # Home page - start here
├── styles/
│   └── globals.css     # Global styles with utility classes
├── translations/
│   └── en.json         # Translation strings (provided)
└── __tests__/          # Your tests go here
```

---

## 🔑 Key Concepts

### react-use-sub Pattern

We use `react-use-sub` instead of React Context for global state:

```typescript
import { createStore } from 'react-use-sub';

type MyState = { count: number };

export const [useSub, Store] = createStore<MyState>({ count: 0 });

// In components:
const count = useSub(state => state.count);

// To update:
Store.set({ count: 5 });
```

### react-intl Usage

All user-facing text should use translations:

```typescript
import { useIntl } from 'react-intl';

const intl = useIntl();
const text = intl.formatMessage({ id: 'cart.title' });

// For pluralization:
intl.formatMessage({ id: 'cart.items' }, { count: 3 });
// Result: "3 items"
```

---

## 💡 Tips

- **Don't worry about styling** - Focus on functionality and code structure
- **Ask questions** - We want to see how you think and communicate
- **Think out loud** - Explain your decisions as you code
- **It's okay to not finish** - We care more about approach than completion
- **Use TypeScript properly** - Avoid `any`, use proper types
- **Keep it simple** - Don't over-engineer

---

## 🆘 Getting Stuck?

If you get stuck, here are some hints:

1. **For react-use-sub**: Look at the example in this README
2. **For localStorage**: Use `useEffect` to sync state
3. **For TypeScript**: Hover over variables in VS Code to see inferred types
4. **For testing**: Start with rendering the component, then add interactions

---

## 📚 Resources

- [react-use-sub docs](https://github.com/fdc-viktor-luft/react-use-sub)
- [react-intl docs](https://formatjs.io/docs/react-intl/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

## ✅ Evaluation Criteria

### Technical Skills (60 points)
- TypeScript usage & type safety (15 pts)
- react-use-sub store implementation (15 pts)
- Component structure & React patterns (10 pts)
- State management & data flow (10 pts)
- Testing knowledge (10 pts)

### Code Quality (25 points)
- Clean, readable code (10 pts)
- Proper separation of concerns (5 pts)
- Error handling (5 pts)
- Naming conventions (5 pts)

### Communication & Problem Solving (15 points)
- Asks clarifying questions (5 pts)
- Explains decisions (5 pts)
- Handles being stuck gracefully (5 pts)

---

Good luck! 🚀

