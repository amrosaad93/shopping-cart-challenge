# Shopping Cart Challenge - Interviewer Guide

## 📦 What's in This Repository

This is a **complete starter repository** for a 75-minute live coding challenge designed to assess frontend developers for your e-commerce platform.

### Files Included

✅ **For Candidates:**
- `README.md` - Complete challenge instructions
- `QUICK_START.md` - Quick setup guide
- `package.json` - All dependencies pre-configured
- `lib/types.ts` - Type definitions
- `lib/mockApi.ts` - Mock API functions
- `translations/en.json` - i18n strings
- `pages/index.tsx` - Starter page
- `styles/globals.css` - Basic styling

✅ **For You (Interviewer):**
- `SOLUTION_GUIDE.md` - Complete reference implementation
- `SETUP_INSTRUCTIONS.md` - How to set up and run interviews
- `FOR_INTERVIEWER.md` - This file

---

## 🚀 Quick Setup (5 minutes)

### 1. Create GitHub Repository

```bash
cd shopping-cart-challenge-starter

# Initialize git
git init
git add .
git commit -m "Initial commit: Shopping cart challenge"

# Create repo on GitHub (using GitHub CLI)
gh repo create shopping-cart-challenge --public --source=. --push

# OR manually:
# 1. Create repo on github.com
# 2. git remote add origin YOUR_REPO_URL
# 3. git push -u origin main
```

### 2. Test It Works

```bash
npm install
npm run dev
# Visit http://localhost:3000
```

### 3. Share with Candidate

Send them:
- Repository URL
- Ask them to clone and run `npm install` before the interview
- Share `QUICK_START.md` if needed

---

## 🎯 What This Challenge Tests

### Technical Skills
- ✅ React 18 patterns (hooks, effects, state)
- ✅ TypeScript (proper typing, no `any`)
- ✅ State management with `react-use-sub` (your stack)
- ✅ Internationalization with `react-intl` (your stack)
- ✅ Async data fetching
- ✅ Error handling
- ✅ Testing with React Testing Library

### Soft Skills
- ✅ Problem-solving approach
- ✅ Communication (thinking out loud)
- ✅ Asking clarifying questions
- ✅ Handling being stuck
- ✅ Code organization

---

## ⏱️ Interview Timeline (75 min)

| Time | Step | What to Look For |
|------|------|------------------|
| 0-15 min | Step 1: Fetch & Display Products | Async handling, loading states, TypeScript |
| 15-35 min | Step 2: Cart Store | react-use-sub usage, state management |
| 35-50 min | Step 3: Cart Summary | Component composition, react-intl |
| 50-65 min | Step 4: Auth Store | Pattern reuse, conditional rendering |
| 65-75 min | Step 5: Testing | RTL knowledge, test quality |

**Note:** Most candidates won't finish everything - that's expected!

---

## 📊 Scoring Rubric

### Pass/Fail Thresholds

- **Strong Hire (85+):** Completes most steps, clean code, good communication
- **Hire (70-84):** Completes core functionality, needs minor help
- **Maybe (60-69):** Struggles but shows potential
- **No Hire (<60):** Fundamental gaps in React/TypeScript

### Detailed Scoring

**Technical (60 pts):**
- TypeScript usage: /15
- react-use-sub implementation: /15
- Component structure: /10
- State management: /10
- Testing: /10

**Code Quality (25 pts):**
- Readability: /10
- Separation of concerns: /5
- Error handling: /5
- Naming: /5

**Communication (15 pts):**
- Asks questions: /5
- Explains decisions: /5
- Problem-solving: /5

---

## 🎤 How to Run the Interview

### Opening (5 min)

1. **Verify setup:**
   - "Can you see the starter page at localhost:3000?"
   - "Have you read the README?"

2. **Set expectations:**
   - "This is collaborative - ask questions"
   - "Think out loud - I want to hear your process"
   - "It's okay to not finish - focus on quality over speed"

3. **Start timer:** "Let's begin with Step 1..."

### During (75 min)

**Do:**
- ✅ Let them struggle a bit (shows problem-solving)
- ✅ Provide hints if stuck >5 minutes
- ✅ Ask "why did you choose that approach?"
- ✅ Note how much help they need

**Don't:**
- ❌ Give away the solution immediately
- ❌ Let them get completely stuck
- ❌ Interrupt their flow
- ❌ Be overly critical

### Closing (10 min)

- "Walk me through your solution"
- "What would you do differently with more time?"
- "How would you scale this to production?"
- Answer their questions

---

## 💡 Common Scenarios & How to Handle

### Scenario: "I've never used react-use-sub"

**Response:** 
> "That's fine! It's similar to Redux but simpler. You create a store with `createStore`, it returns a hook to subscribe and a store instance to update. Check the README for an example."

### Scenario: Stuck on TypeScript errors

**Response:**
> "Hover over the variable in VS Code - it shows the type. Also check `lib/types.ts` for the type definitions."

### Scenario: Not handling loading states

**Ask:**
> "What happens while the API call is in progress? How would the user know something is loading?"

### Scenario: Using `any` everywhere

**Ask:**
> "What type should this be? Check the return type of `fetchProducts()`."

### Scenario: Finishing early (rare!)

**Bonus challenges:**
- Add remove from cart functionality
- Implement localStorage persistence
- Add quantity controls
- Write more tests

---

## 🚩 Red Flags

Watch out for:

- ❌ **No error handling** - Ignores error states completely
- ❌ **Type safety issues** - Uses `any` instead of proper types
- ❌ **State mutations** - Mutates state directly instead of immutably
- ❌ **No questions** - Doesn't ask clarifying questions
- ❌ **Can't explain** - Can't articulate their decisions
- ❌ **Defensive** - Gets frustrated or defensive when stuck
- ❌ **Copy-paste** - Just copies examples without understanding

---

## ✅ Green Flags

Look for:

- ✅ **Asks about edge cases** - "What if the API fails?"
- ✅ **Thinks about UX** - "Should we show a loading spinner?"
- ✅ **Clean code** - Readable, well-organized
- ✅ **Explains thinking** - "I'm doing this because..."
- ✅ **Handles being stuck** - "I'm not sure, let me try..."
- ✅ **Tests behavior** - Tests what users see, not implementation

---

## 📝 Post-Interview Checklist

- [ ] Fill out scoring rubric
- [ ] Write notes on strengths/weaknesses
- [ ] Note any red/green flags
- [ ] Compare to other candidates
- [ ] Make hire/no-hire recommendation

---

## 🔄 Customization Ideas

You can adjust the challenge:

**Make it easier:**
- Provide skeleton code for stores
- Remove testing requirement
- Give more hints upfront

**Make it harder:**
- Add backend API integration
- Require localStorage persistence
- Add more complex features (coupons, etc.)
- Require multiple tests

**Change the domain:**
- Instead of shopping cart: todo list, booking system, etc.
- Same patterns apply!

---

## 📚 Resources

- **react-use-sub:** https://github.com/fdc-viktor-luft/react-use-sub
- **react-intl:** https://formatjs.io/docs/react-intl/
- **RTL:** https://testing-library.com/docs/react-testing-library/intro/

---

## 🆘 Need Help?

If you have questions about running this challenge:

1. Check `SOLUTION_GUIDE.md` for reference implementation
2. Check `SETUP_INSTRUCTIONS.md` for setup help
3. Test the challenge yourself first!

---

## 📊 Success Metrics

After running this with 5-10 candidates, you should see:

- **Clear differentiation** between strong and weak candidates
- **Consistent scoring** across interviewers
- **Good signal** on React/TypeScript skills
- **Insight** into problem-solving approach

---

Good luck with your interviews! This challenge has been battle-tested and aligns with your production codebase patterns. 🚀

