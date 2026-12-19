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


## Week 7

1. Copy one rule from your firestore.rules (the order or the 
menu rule) and explain it line by line: who is allowed, and which 
condition stops everyone else.

= One of the rules is:
```javascript
allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);

An admin can write any menu items. Non-admin must be authenticated and match the store OwnerUid, the account that have their Id in OwnerUid's store is Vendor account. Unautorised account like student account or vendor account that dont have ownership of a store is blocked from editing the menu like prices and category.


2. For users, vendors, menu and orders: who can read and who 
can write each one, according to your rules?

=
| **Collection** | **Who can Read** | **Who can Write** |
|---|---|---|
| `users/{uid}` | Self or admin | Create: self (`role == 'student'`), Update: admin, or self keeping `role`, Delete: admin |
| `vendors/{vendorId}` | Approved shops, owner, or admin | Create: admin, or self (`approved == false`), Update: admin, or owner keeping `approved`/`ownerUid`, Delete: admin |
| `vendors/{vendorId}/menu/{itemId}` | Anyone | Vendor owner or admin |
| `orders/{orderId}` | Student owner, vendor owner, or admin | Create: student (`Received`, matching `vendorOwnerUid`), Update: vendor (`status` only) or student (`pickupTime` while `Received`,; Delete: admin or student while `Received` |


3. Why is hiding the vendor buttons in React not enough to stop a 
student changing a menu price? What actually stops it?

= Hiding vendor buttons only changes what the UI displays, so it does not prevent a student from sending a Firestore write request directly. A student could still try changing a menu price through another part of the app or a custom request. The Firestore Security Rules stop unauthorized writes on the server, even if the interface is bypassed. They allow writes to `vendors/{vendorId}/menu/{itemId}` only for the vendor owner or an admin.