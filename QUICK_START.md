# Quick Start Guide

## For Candidates

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_ORG/shopping-cart-challenge.git
cd shopping-cart-challenge
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Read the Challenge

Open `README.md` and follow the steps!

### 5. Run Tests

```bash
npm test
```

---

## File Structure

```
shopping-cart-challenge/
├── README.md              ← START HERE! Read the challenge requirements
├── components/            ← Create your components here
├── lib/
│   ├── types.ts          ← Type definitions (provided)
│   ├── mockApi.ts        ← Mock API (provided)
│   ├── cartStore.ts      ← TODO: Create this
│   └── authStore.ts      ← TODO: Create this
├── pages/
│   └── index.tsx         ← Main page - add your components here
├── translations/
│   └── en.json           ← Translation strings (provided)
└── __tests__/            ← Create your tests here
```

---

## What You Need to Build

1. **ProductList component** - Fetch and display products
2. **Cart store** - Manage cart state with react-use-sub
3. **CartSummary component** - Show cart items and total
4. **Auth store** - Manage login/logout state
5. **Auth-aware UI** - Disable cart when logged out
6. **Test** - Write one test for cart functionality

---

## Key Libraries

- **react-use-sub** - State management (like Redux but simpler)
- **react-intl** - Internationalization (i18n)
- **React Testing Library** - Testing

---

## Need Help?

- Check the README.md for detailed instructions
- Ask your interviewer questions!
- Think out loud - we want to hear your thought process

---

Good luck! 🚀

