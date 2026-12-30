# One-Page WhatsApp Shop: Spec & 10-Minute Mobile QA Checklist

Companion template for: https://smesh.dev/blog/one-page-shop-whatsapp-ordering/

## 1. Minimum Viable Page Structure (Leave Out Everything Else)
1. **Top Hero:** One sentence on what you sell, who it's for, delivery cities, and one scroll button ("View products").
2. **Product Grid (3–8 items):** Real photo, exact price, size/variant, stock or dispatch window, and one "Order on WhatsApp" button.
3. **Shipping & Payment Strip:** Delivery fee rule, payment methods accepted, dispatch days, and return/exchange rule.
4. **Trust & Contact Footer:** Business name, city, WhatsApp link, email, and honest product photography note.

## 2. 10-Minute Mobile QA Check (Test on a Real Phone)
- [ ] Opens cleanly in under 2 seconds on mobile data (compress images to WebP < 180 KB each).
- [ ] Every product card shows exact price + delivery info without tapping into a hidden modal.
- [ ] Tapping "Order on WhatsApp" opens the right number with product name, option, and quantity pre-filled.
- [ ] No horizontal scrollbar at 375px width.
- [ ] Buttons are at least 44×44px tall and easy to tap with one thumb.
- [ ] Text contrast stays strong outdoors on medium phone brightness.
- [ ] Open Graph preview (title + image) looks clean when pasted into WhatsApp chat.
- [ ] Zero broken links, placeholder prices, or "Lorem ipsum" copy.

## 3. When You Have Outgrown One Page
Upgrade to a full store or custom web app once **2 or more** of these are true:
- [ ] You sell more than ~25–30 active SKUs or frequent rotating variants.
- [ ] You lose orders because stock counts drift between chats and shelves.
- [ ] Repeat customers ask for saved addresses, order history, or automated invoices.
- [ ] Staff spend over 2 hours/day manually copying WhatsApp orders into a spreadsheet.

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help building this in production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
