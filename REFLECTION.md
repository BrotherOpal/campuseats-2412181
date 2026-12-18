# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
= Building a UI imperatively is telling the browser step by step how to create and update anything in the website. Building UI imperatively mean we creates many components that we describe what we want to change, then React will do the updates for us.

2. Why must a component name start with a capital letter?
= To differentiate if the component is HTML elements like <div> or our own custom component like
<Profile />. If someone write <profile />, React will mistaken it for HTML elements.

3. What does a fragment <>...</> do, and why not just use a <div>?
= Fragments allow developer to group many elements together, and we dont need to add any extra elements. This keeps the HTML structures clean. <div> is better use for other works like changing background colour.

4. Name one benefit of splitting the UI into small components.
= Easier to manage like a lego. We can change any components we want with another components or just remove it entirely without changing everything.


## Week 6

1. Explain, step by step, what happens from the moment you click Place order untl the new order appears on your Orders page. 
Name the functons in your own code that run, and say why you never call  setOrders yourself.
= Clicking place order calls `placeOrders` in `src/services/orders.js`, which groups items by vendor and writes one order per vendor to Firestore using `writeBatch`. After clearing the cart and navigating to `/orders`, `useMyOrders` listens live through `onSnapshot`, so Firestore updates the list automatically without calling `setOrders`.

2. Why is  orders a top-level collecton, and why does each order copy  vendorName and each item’s name and price instead of 
storing only IDs?
= Keeping `orders` at the top level lets a student fetch all their orders across different vendors in one query. By copying `vendorName`, item `name`, and `price` , this make sure past receipts stay accurate even if a vendor edits or deletes a menu item later.

3. Your personal feature: which Firestore path and felds hold its data, and which line of your code reads it? Paste that line.
= The filter queries `category` from `vendors/{vendorId}/menu` and saves the selection in `localStorage`. In `subscribeToMenu` (`src/services/vendors.js`), it uses `where('category', '==', category)` whenever a specific category is picked instead of `'All'`.

```js
const q =
  category && category !== 'All'
    ? query(menuRef, where('category', '==', category))
    : menuRef