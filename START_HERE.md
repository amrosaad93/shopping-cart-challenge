# 🎯 Shopping Cart Challenge - Complete Package

## What You Have

This folder contains a **complete, ready-to-use** live coding challenge for interviewing frontend developers.

---

## 📁 File Structure

```
shopping-cart-challenge-starter/
│
├── 📘 FOR_INTERVIEWER.md          ← START HERE! Complete interviewer guide
├── 📘 SETUP_INSTRUCTIONS.md       ← How to create GitHub repo & run interviews
├── 📘 SOLUTION_GUIDE.md           ← Reference implementation & answers
├── 📘 README.md                   ← Candidate instructions (main challenge doc)
├── 📘 QUICK_START.md              ← Quick setup for candidates
│
├── 📦 package.json                ← All dependencies configured
├── ⚙️  tsconfig.json               ← TypeScript config
├── ⚙️  next.config.js              ← Next.js config
├── ⚙️  jest.config.js              ← Jest config
├── ⚙️  jest.setup.js               ← Jest setup
├── ⚙️  .eslintrc.json              ← ESLint config
├── 📝 .gitignore                  ← Git ignore rules
│
├── 📂 lib/
│   ├── types.ts                   ← Type definitions (provided to candidate)
│   └── mockApi.ts                 ← Mock API functions (provided to candidate)
│
├── 📂 pages/
│   ├── _app.tsx                   ← App wrapper with IntlProvider
│   └── index.tsx                  ← Starter page (candidate starts here)
│
├── 📂 styles/
│   └── globals.css                ← Basic styling & utility classes
│
├── 📂 translations/
│   └── en.json                    ← i18n strings (provided to candidate)
│
├── 📂 components/                 ← Empty (candidate creates components here)
├── 📂 __tests__/                  ← Empty (candidate creates tests here)
└── 📂 public/                     ← Static assets
```

---

## 🚀 Quick Start (3 Steps)

### Step 1: Create GitHub Repository

```bash
cd shopping-cart-challenge-starter

# Initialize git
git init
git add .
git commit -m "Initial commit: Shopping cart challenge"

# Option A: Using GitHub CLI (easiest)
gh repo create shopping-cart-challenge --public --source=. --push

# Option B: Manual
# 1. Create repo on github.com
# 2. git remote add origin YOUR_REPO_URL
# 3. git push -u origin main
```

### Step 2: Test It Works

```bash
npm install
npm run dev
# Visit http://localhost:3000 - should see starter page
```

### Step 3: Share with Candidates

Send them:
- Repository URL
- "Please clone and run `npm install` before our interview"
- (Optional) Share `QUICK_START.md`

---

## 📚 Documentation Guide

### For You (Interviewer)

1. **Read First:** `FOR_INTERVIEWER.md`
   - Complete overview
   - How to run the interview
   - Scoring rubric
   - Red/green flags

2. **Setup:** `SETUP_INSTRUCTIONS.md`
   - GitHub repo creation
   - Pre-interview checklist
   - Common issues & solutions

3. **Reference:** `SOLUTION_GUIDE.md`
   - Complete working solution
   - Code examples for each step
   - Evaluation tips

### For Candidates

1. **Main Instructions:** `README.md`
   - Challenge requirements
   - Step-by-step guide
   - Evaluation criteria

2. **Quick Setup:** `QUICK_START.md`
   - Installation steps
   - File structure overview

---

## ⏱️ Interview Format (75 minutes)

| Time | Activity |
|------|----------|
| 0-15 min | Step 1: Fetch & display products |
| 15-35 min | Step 2: Cart state with react-use-sub |
| 35-50 min | Step 3: Cart summary component |
| 50-65 min | Step 4: Auth-aware behavior |
| 65-75 min | Step 5: Testing |

**Note:** Most candidates won't finish - that's expected!

---

## 🎯 What This Tests

### Technical Skills
- ✅ React 18 (hooks, effects, state)
- ✅ TypeScript (proper typing)
- ✅ State management (`react-use-sub` - your stack!)
- ✅ Internationalization (`react-intl` - your stack!)
- ✅ Async data fetching
- ✅ Error handling
- ✅ Testing (React Testing Library)

### Soft Skills
- ✅ Problem-solving
- ✅ Communication
- ✅ Asking questions
- ✅ Code organization

---

## 📊 Scoring

**Pass Threshold:** 70/100

- **85+** = Strong hire
- **70-84** = Hire
- **60-69** = Maybe
- **<60** = No hire

See `FOR_INTERVIEWER.md` for detailed rubric.

---

## ✅ Pre-Interview Checklist

Before each interview:

- [ ] Candidate has repo URL
- [ ] Candidate has run `npm install`
- [ ] You've read `FOR_INTERVIEWER.md`
- [ ] You have `SOLUTION_GUIDE.md` open for reference
- [ ] Screen sharing is set up
- [ ] You have 90 minutes blocked (75 min coding + 15 min discussion)

---

## 🎤 Opening Statement (Read to Candidate)

> "Thanks for joining! Today we're building a mini shopping cart feature. This mirrors patterns from our production codebase.
>
> **Important:**
> - This is collaborative - ask questions
> - Think out loud - I want to hear your process
> - It's okay to not finish - quality over speed
> - We use `react-use-sub` for state - I'll help if needed
>
> The README has all requirements. Any questions before we start?"

---

## 💡 Key Features

### Why This Challenge is Great

1. **Realistic** - Mirrors your actual codebase patterns
2. **Comprehensive** - Tests multiple skills in one challenge
3. **Flexible** - Can adjust difficulty on the fly
4. **Fair** - Clear rubric and expectations
5. **Efficient** - 75 minutes is enough to get good signal

### What Makes It Unique

- Uses **your actual tech stack** (`react-use-sub`, `react-intl`)
- Tests **state management** (most important skill)
- Includes **i18n** (often overlooked)
- Requires **testing** (shows quality mindset)
- Has **auth awareness** (realistic feature)

---

## 🔧 Customization

You can easily adjust:

**Make Easier:**
- Provide skeleton code for stores
- Remove testing requirement
- Give more hints

**Make Harder:**
- Add backend API integration
- Require localStorage persistence
- Add complex features (coupons, etc.)

See `FOR_INTERVIEWER.md` for more ideas.

---

## 📞 Support

If you have questions:

1. Check `FOR_INTERVIEWER.md` - most comprehensive guide
2. Check `SOLUTION_GUIDE.md` - for code examples
3. Check `SETUP_INSTRUCTIONS.md` - for setup issues

---

## 🎉 You're Ready!

Everything you need is in this folder:

✅ Complete starter code  
✅ Detailed instructions for candidates  
✅ Complete solution guide for you  
✅ Scoring rubric  
✅ Setup instructions  

Just create the GitHub repo and you're good to go!

---

## 📝 Next Steps

1. **Now:** Create GitHub repo (see Step 1 above)
2. **Before first interview:** Read `FOR_INTERVIEWER.md`
3. **Before each interview:** Review `SOLUTION_GUIDE.md`
4. **After interviews:** Compare candidates using rubric

---

Good luck with your interviews! 🚀

This challenge has been designed specifically for your ngshop codebase and will help you find developers who can hit the ground running.

