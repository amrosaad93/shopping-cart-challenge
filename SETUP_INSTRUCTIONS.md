# Setup Instructions for Interviewers

## 📦 Creating the GitHub Repository

### Option 1: Using GitHub CLI (Recommended)

```bash
# Navigate to the starter folder
cd shopping-cart-challenge-starter

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Shopping cart challenge starter"

# Create GitHub repo (requires GitHub CLI)
gh repo create shopping-cart-challenge --public --source=. --remote=origin --push
```

### Option 2: Manual Setup

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Name: `shopping-cart-challenge`
   - Description: "Live coding challenge for frontend developers"
   - Public or Private (your choice)
   - **Do NOT** initialize with README, .gitignore, or license

2. **Push the starter code:**
   ```bash
   cd shopping-cart-challenge-starter
   git init
   git add .
   git commit -m "Initial commit: Shopping cart challenge starter"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/shopping-cart-challenge.git
   git push -u origin main
   ```

---

## 🎯 Before the Interview

### 1. Test the Starter Code

```bash
cd shopping-cart-challenge-starter
npm install
npm run dev
```

Visit http://localhost:3000 - you should see the starter page.

### 2. Verify Tests Work

```bash
npm test
```

Should run without errors (no tests yet, but Jest should be configured).

### 3. Prepare Your Environment

**For Remote Interviews:**
- Share the GitHub repo link with the candidate 15 minutes before
- Ask them to clone and run `npm install`
- Use screen sharing (Zoom, Google Meet, etc.)
- Consider using VS Code Live Share for collaboration

**For In-Person Interviews:**
- Have the repo cloned on the interview machine
- Ensure Node.js 20+ is installed
- Have VS Code or their preferred editor ready

---

## 📋 Interview Checklist

### Before Starting (5 min)

- [ ] Candidate has cloned the repo
- [ ] Dependencies are installed (`npm install`)
- [ ] Dev server runs (`npm run dev`)
- [ ] Candidate can see the starter page
- [ ] Explain the format: "This is collaborative, ask questions, think out loud"

### During Interview (75 min)

- [ ] Read the opening statement from README
- [ ] Guide through each step
- [ ] Take notes on their approach
- [ ] Ask follow-up questions
- [ ] Provide hints if stuck (but note how much help needed)

### After Coding (10 min)

- [ ] Discuss their approach
- [ ] Ask about trade-offs they considered
- [ ] Discuss how they'd extend the solution
- [ ] Answer their questions

---

## 🎤 Opening Statement (Read to Candidate)

> "Thanks for joining! Today we're going to build a mini shopping cart feature together. This challenge is designed to mirror patterns we use in our production codebase.
>
> **Important things to know:**
> - This is **collaborative** - please ask questions as you go
> - **Think out loud** - I want to understand your thought process
> - **It's okay to not finish** - I care more about how you approach problems than completing everything
> - We use some specific libraries like `react-use-sub` for state management - I'll help if you get stuck
> - The README has all the requirements and hints
>
> Do you have any questions before we start?"

---

## 💡 Hints to Provide (When Stuck)

### If stuck on react-use-sub:
> "Think of it like a simpler version of Redux. You create a store with `createStore`, and it returns a hook and a store instance. The hook subscribes to state, and you update via `Store.set()`."

### If stuck on async/loading:
> "Consider what states the component can be in: loading, error, or success. How would you track that?"

### If stuck on TypeScript:
> "Hover over the variable in VS Code - it'll show you the inferred type. You can also check the types in `lib/types.ts`."

### If stuck on testing:
> "Start simple: render the component, then simulate user interaction, then assert what changed. You'll need to wrap with IntlProvider."

---

## 🚨 Common Issues & Solutions

### Issue: "npm install fails"
**Solution:** Check Node version (`node -v`). Needs 20+.

### Issue: "react-use-sub not found"
**Solution:** Run `npm install` again. Check package.json.

### Issue: "Tests won't run"
**Solution:** Make sure jest.setup.js exists and jest.config.js is correct.

### Issue: "TypeScript errors everywhere"
**Solution:** Run `npm run dev` to generate type definitions.

---

## 📊 Scoring Guide

Use the rubric in README.md:

**Technical Skills (60 points):**
- TypeScript: /15
- react-use-sub: /15
- Components: /10
- State management: /10
- Testing: /10

**Code Quality (25 points):**
- Readability: /10
- Separation of concerns: /5
- Error handling: /5
- Naming: /5

**Communication (15 points):**
- Questions: /5
- Explanations: /5
- Problem-solving: /5

**Total: /100**

**Passing Score:** 70+

---

## 🎯 What Success Looks Like

By the end of 75 minutes, a strong candidate should have:

✅ Products displaying with loading state  
✅ Cart store implemented with react-use-sub  
✅ Cart summary showing items and total  
✅ Auth store implemented  
✅ Add to cart disabled when logged out  
✅ At least one test written  

They don't need to finish everything perfectly!

---

## 📝 Post-Interview Notes Template

```
Candidate: _______________
Date: _______________

Technical Skills:
- TypeScript: [ ] Excellent [ ] Good [ ] Needs Work
- React patterns: [ ] Excellent [ ] Good [ ] Needs Work
- State management: [ ] Excellent [ ] Good [ ] Needs Work
- Testing: [ ] Excellent [ ] Good [ ] Needs Work

Code Quality:
- Clean code: [ ] Yes [ ] Somewhat [ ] No
- Error handling: [ ] Yes [ ] Somewhat [ ] No
- Type safety: [ ] Yes [ ] Somewhat [ ] No

Communication:
- Asked good questions: [ ] Yes [ ] Somewhat [ ] No
- Explained thinking: [ ] Yes [ ] Somewhat [ ] No
- Handled being stuck: [ ] Well [ ] Okay [ ] Poorly

Overall Score: ___/100

Recommendation: [ ] Strong Yes [ ] Yes [ ] Maybe [ ] No

Notes:
_________________________________
_________________________________
```

---

Good luck with your interviews! 🚀

