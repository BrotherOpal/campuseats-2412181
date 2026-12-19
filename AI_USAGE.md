# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for: N/A
- What I kept, changed or rejected, and why: N/A
- One thing the AI got wrong and how I fixed it: N/A

## Week 2
- Tool(s): Gemini
- What I asked for: Ask why the vendor card not highlight
- What I kept, changed or rejected, and why: AI cannot find the solution because the problem is name of the component.
- One thing the AI got wrong and how I fixed it: The highlight problem is not code problem, AI insists its code problem, its actually the name, accidently put name Index.css istead of index.css.

## Week 3
- Tool(s): Gemini
- What I asked for: Step by step how to do lab 3, how to change App.jsx, how to input plenty of stores in vendors.jsx, how to solve interface error, how to add filter by category (2412181), how to solve total price ammount in the cart.
- What I kept, changed or rejected, and why: I kept the category code solution, i kept solution code of total price ammount problem, Gemini try to change the code entirely, I take extra code Gemini make and integrate it with current code without deleting current code entirely.
- One thing the AI got wrong and how I fixed it: Gemini try to make the category filter very long button and in rows, which eat too many space, i change it so it become smaller button and put them beside each other. Gemini say B6 is optional and when i check it back, its required based on last number in out matric number.

## Week 4
- Tool(s): ChatGPT
- What I asked for: Help me create the necessary codes for custom hooks (useLocalStorage, useVendors, useCart), how to use React Router across the pages, and how to use category filtering because my matric number end with number 1.
- What I kept, changed or rejected, and why: I learn the code AI give me and implement them. There is a code AI tell me how me to delete because its wrong, but i maintain that specific code because the website is broken without it.
- One thing the AI got wrong and how I fixed it: Ai try to help me with the code without seeing other pages, which is problematic and i change the code to match it with other pages.

## Week 5
- Tool(s): Gemini
- What I asked for: Walk through all files to check what should i add because i use the starter file rather than week 4 code, somethings need to change like when refresh it stay at the exact screen, this is for filter category, when refresh it go to all filter rather than chosen filter before refresh.
- What I kept, changed or rejected, and why: keep the way to make it stay the same screen after refresh.
- One thing the AI got wrong and how I fixed it: It assume the category filter is inside other page file like useLocalStorage.js and VendorPage.jsx, the correct one is actually MenuList.jsx.

## Week 6
- Tools used: Gemini
- What I asked: Step by step how to move the campuseats app from local files to Cloud FIrestore, fix permission probmen and how to create index. And how to do my personal filtering feature.
- What I kept, changed or rejected, and why: Keep firebase.js and CategoryFilter because they already worked, updated the order and menu services for live Firestore data. Then, I rejected a duplicate filter bar with mismatched labels (Noodles vs Noodle) and the bar also not fully work until Gemini help me fix it..
- One thing the AI got wrong and how I fixed it: Gemini add secondary filter bar, the new one is bad and not functional and the second bar is from week 5. I removed the redundant bar and connected my existing CategoryFilter to useVendor.

## Week 7
- Tools used: Gemini
- **What I asked:** How to make roles, vendor dashboard and FIrestore security rules for CampusEats, and how to test PERMISSION_DENIED as a student account. I then take screenshot of that and put it into docs/m2/. I also about REFLECTION.md, it check if my answer is right or not.
- **What I kept, changed or rejected, and why:** Keep my existing Week 6 category filter feature untouched. I then put the required M2 screenshots into docs/m2/. I then formatted Question 2 as a clear Markdown table to make it look better to read.
- **One thing the AI got wrong and how I fixed it:** Gemini actually suggest me to use the same screenshot for fig-2-2-playground-denied.png and fig-3-2-feature-rule.png. I rejected it and ran a separate PATCH request which only target category while using student account. This is to make sure everything required is in the file docs/m2/

## Week 8
- Tools used: Gemini
- **What I asked:** How to set up Vitest with jsdom, apply React performance optimizations, configure `firebase.json` for SPA hosting and deploy `campuseats-2412181` to `https://campuseats-2412181.web.app`, implement the category filter feature (`filterByCategory` and `features.test.js`), and check whether Week 8 `REFLECTION.md` and `AI_USAGE.md` entries were needed.
- **What I kept, changed or rejected, and why:** Kept the existing `SeedPage`, `AdminPage`, and `DashboardPage` lazy-split chunks, captured separate M2 verification screenshots (`fig-1-2-live-url.png`, `fig-4-1-tests-passing.png`, `fig-4-2-hosting-console.png`), and rejected adding unrequested Week 8 `REFLECTION.md` questions since the lab sheet did not list the questions to answer. Wired `filterByCategory` into `src/pages/VendorPage.jsx` with `useMemo` before the feature commit so the app and unit tests both used it.
- **One thing the AI got wrong and how I fixed it:** Gemini initially suggested making the first feature commit without wiring `filterByCategory` into the UI, which left the vendor page looking unchanged and skipped the `useMemo` integration check. I asked why it was not wired, updated `src/pages/VendorPage.jsx` to use `filterByCategory` inside `useMemo`, verified all 12/12 Vitest tests and `npm run build` passed.