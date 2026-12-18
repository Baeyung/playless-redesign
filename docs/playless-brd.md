# Playless — Business Requirements

## Overview

A web store that sells digital gaming products to customers in Pakistan: game credits, subscriptions, wallet codes, games and ready-made game accounts. Customers pay in rupees by bank transfer, Raast or mobile wallet, and receive their order on the website and by email.

**Current site:** https://playless.pk/ (reviewed 19 December 2026)

**Problem:** The store works and has a lot of useful functionality, but the design looks generic and AI-generated. Decoration competes with the products, some screens are cluttered, and the site does little to earn trust, which matters when customers pay upfront by bank transfer to a personal account.

**Goal:** Redesign the website so it looks credible and distinctive and is easier to buy from, without losing any feature that works today.

**Target users:** Gamers in Pakistan, mostly paying through Easypaisa, JazzCash, SadaPay, NayaPay or a bank app. Mobile is assumed to be the main device (to be confirmed with analytics).

**Core principle:** The customer always knows three things: what they are buying, whether it will work on their account, and when they will receive it.

### How to read this document

- Unless marked otherwise, each requirement describes something the site **already does** and the redesign must keep.
- **Change** marks something that should work differently in the redesign. These are recommendations until the client approves them.
- **Hidden** marks something that is built but that customers can't currently reach.
- No order was placed during the review. Everything after "Get payment details" comes from the site's page code, not from seeing it live. The admin side was not visible at all.

---

## Product Types & Delivery

Every product falls into one of these delivery types. The type decides what checkout asks for and what the customer receives.

| Type | What the customer gets | Examples |
|---|---|---|
| Code | One or more codes to redeem | Valorant Points, Robux, PSN and Steam wallet |
| Bundle | Several codes sold as one pack | Prime Collection (4325 + 2925 VP), GTA VI for PlayStation |
| New account | Login details for a new account with the product on it | PS Plus, Game Pass, ExitLag, Xbox games |
| Activation | The product is added to the customer's own account | PS Plus or Game Pass renewal |
| Account listing | A specific, one-of-a-kind account | Valorant accounts |
| Service | Arranged on WhatsApp, no checkout | Middleman service |

The exact catalogue is in the [appendix](#appendix-current-catalogue).

---

## Feature 1: Home Page

- **Hero:** promotes one launch product (currently GTA VI) with its starting price. With no launch product, it falls back to a general store message.
- **Product grid:** products from the same brand are grouped into one card (Valorant, PlayStation, Xbox) showing what's inside and the lowest price.
- **Category filter:** All, Games, Top-ups, Subscriptions, Accounts. A category appears only when it has products.
- **Offers:** featured packs picked by the store. The "Deals" menu item scrolls here.
- **Trust points:** instant delivery, bank or Raast, WhatsApp help, 1,000+ gamers.
- **Order stages:** Order placed → Payment → Preparing → Delivered.
- **Footer:** buying rules, WhatsApp number, Daraz link, trademark disclaimer.
- **Hidden:** a rotating banner area, which has no banners loaded.
- **Change:** The hero, category chips and first products should be visible sooner on mobile. GTA VI currently appears twice in a row (hero, then first card).

---

## Feature 2: Search

- Available on every page. Searches products and individual packs by name, region and option (e.g. "1700" or "game pass").
- Choosing a pack opens its product page with that pack already selected.
- With no results, the customer is offered WhatsApp, with their search text filled in.
- **Change:** The no-results message says "We can get almost any game or top-up:" but then lists nothing except the WhatsApp link. It should offer the price request form (Feature 9).

---

## Feature 3: Brand & Product Pages

- **Brand page:** lists everything sold for one brand. Product pages of the same brand have tabs to switch between them.
- **Product page:** image, short description, delivery note, and instructions for after purchase.
- **Guided choice,** showing only the steps that apply:
    1. Region (Turkey, EU / Pakistan, USA) or console (PlayStation, Xbox)
    2. New account or existing account
    3. Pack, plan or edition
- **Region help:** Valorant explains how to check an account's region before buying.
- **Pack labels:** "Best value" is calculated from the price per unit. "Offer" and crossed-out old prices show where they apply.
- **Buying:** after choosing a pack the customer sees the total, then "Add to cart" or "Buy now".
- **Direct links:** products, brands and chosen regions each have their own link, which must keep working after the redesign.

### Changes

- **Delivery time per pack:** show "Instant" or a realistic time on each pack. See [Stock and delivery promise](#1-stock-and-delivery-promise).
- **Instructions per option:** Game Pass and PS Plus show "This is a new account…" even when the customer is renewing their own.
- **Step numbers:** after choosing a region, the page jumps to step 2 with no step 1 visible.
- **Less repetition:** the same region note can appear two or three times on one page.

---

## Feature 4: Exact Amount Calculator

- Offered for Valorant Points and Robux. Steam Wallet also shows it.
- The customer enters the amount they need and, optionally, what they already have.
- **System output:** the best mix of packs, the total price and any leftover. A cheaper mix is shown separately if it needs more packs.
- Common amounts can be tapped instead of typed.
- The suggested packs can be added to the cart in one tap.
- **Value:** This is a real strength of the store and deserves a more visible place.

---

## Feature 5: Valorant Accounts

- A list of individual accounts (39 at the time of review, Rs. 2,599 to Rs. 49,999).
- **Per account:** title, region, rank, level, VP spent, unused VP, price, optional link to view skins.
- **Filters:** text search, region, rank, level, maximum price.
- **Sort:** featured, price, most VP spent, highest level.
- Each account is bought on its own and can't be added to the cart.

### Changes

- **Show skins visually.** Skins are the reason people buy these accounts, but the listings are text only. Each account needs at least one image.
- **Account detail page** with its own link, so it can be shared.
- **Clean up listings:** no account uses the skins link field. One has the web address pasted into its title, where it is cut off. Ranks are entered inconsistently ("Unrated", "Un-Rank").
- **Shorter on mobile:** the first 24 accounts make the page about 8,900 pixels tall.

---

## Feature 6: Cart

- Holds codes, bundles and new accounts, all paid for in **one transfer**.
- Activations are limited to one per order, because each needs its own account details.
- Maximum of 10 items per order. A bundle may count as more than one.
- The customer can change quantities and remove items. The cart is kept on the device for 24 hours.
- **Change:** "Buy now" goes to checkout with everything already in the cart, not just the chosen pack. Either make this clear or check out only that pack.

---

## Feature 7: Checkout

No account or password is needed. Checkout collects the details and shows the bank details on the next page.

- **User inputs:**
    - Payment method: Easypaisa, JazzCash, SadaPay, NayaPay or bank account
    - Full name on the paying account
    - Last 4 digits of the paying account
    - WhatsApp number (Pakistani mobile)
    - Email
    - Promo code (optional)
    - Confirmation that their account is in the right region, where the product has one
- **Extra inputs for some activations:**

| Product | Asks for |
|---|---|
| PS Plus, existing account | PSN email, password and 3 backup codes (required) |
| Game Pass and Xbox games, existing account | Microsoft email and password (optional; left empty, a code is sent instead) |
| ExitLag renewal, 3 or 12 months | ExitLag email and password (required) |
| Direct Valorant top-up | Riot ID. **Hidden:** no current product uses this |

- **Help:** a visual guide shows where to find the name and last 4 digits in each payment app.
- **Error prevention:** common email typos are caught ("Did you mean…?"), and pasting a full account number keeps only the last 4 digits.
- **Returning customers:** details are remembered on the device for 180 days and can be cleared. Passwords are not remembered.
- **No duplicate orders:** if the connection drops while an order is being created, the site recovers that order rather than making a second one.

### Changes

- **Make the form feel shorter.** On mobile it is one long column of fields, notes, warnings and an auto-playing tutorial. Show the guide only when asked for.
- **Review how passwords are collected.** See [Customer passwords](#2-customer-passwords).

---

## Feature 8: Payment & Order Tracking

### Payment

- The order page shows the **exact amount** to send, the bank details with copy buttons, a QR code and a countdown. The payment window is set to 30 minutes.
- The QR code can be enlarged or saved to the phone. It does not contain the amount, so the customer types it.
- Payments are matched to orders using the exact amount, the payer's name and the last 4 digits. The amount may include a few extra rupees so each order can be recognised.
- The customer taps "I've sent the payment" and the page updates by itself, usually within 1 to 3 minutes.
- An unpaid order shows a reminder bar across the site with the time left.
- The customer can cancel an order they haven't paid for. It asks for confirmation.

### Order statuses

| Status | What the customer sees |
|---|---|
| Waiting for payment | Amount, bank details, QR code and countdown |
| Paid, being processed | Confirmation and what happens next |
| Wrong amount | Amount received. If underpaid and still in time, how to send the rest |
| No payment found | Check again, contact WhatsApp, or cancel |
| Delivered | The code or account details, with copy buttons and instructions |
| Cancelled | Confirmation message on the home page |

- **Manual checks:** orders from new customers, or paid from a different account than the one entered, are checked by hand. The customer is asked to send a payment screenshot on WhatsApp.
- **Waiting game:** a small aim-training game is offered while the customer waits.

### My orders

- Shows the last order on the device.
- For the full history, the customer enters their email and receives a private link. Delivered codes can be viewed again there.

### Changes

- **Warn new customers before they pay** that their first order is checked by hand. The checkout doesn't mention it today.
- **Show support hours.** The store has hours set (10am to 11pm), but they aren't shown anywhere.

---

## Feature 9: Price Requests (Hidden)

- The customer asks for a game that isn't listed: game name, edition or notes, WhatsApp number and email.
- The store sends a price and a private payment link. The customer opens it, sees the quote and pays as normal.
- **Current state:** the form and quote page are built, but no product has the option switched on. The Xbox Games page still says "Any game · ask for a price" and gives no way to ask.
- **Change:** Either make it reachable from Xbox Games, search and the home page, or remove the wording.

---

## Feature 10: Promo Codes & Referrals

- **Promo codes** are entered at checkout and the discount is shown before ordering.
- **Referrals:** after a delivered order, a customer may get an invite link. When a friend makes a first order through it, the customer gets money off their next order, up to a limit. There may be a minimum order value.
- The reward is applied automatically when the same email and WhatsApp number are used.
- An invite is remembered on the friend's device for 30 days.

---

## Feature 11: Middleman Service

- The store holds the payment while two people trade a game account, for a commission.
- It runs entirely on WhatsApp. The website explains the five steps and links to the chat.
- **Change:** The commission isn't stated. Show the rate or a typical range.

---

## Feature 12: Help & Support

- A WhatsApp button appears on most pages. Messages from an order page include the order number.
- A robot mascot explains whatever the customer points at on desktop, or the field they are filling in on mobile.
- **Change:** Remove the floating mascot or reduce it to help on request. On desktop it covers product names, prices and text.
- **Change:** Add an FAQ covering regions, delivery times, failed codes and refunds.

---

## Business Decisions Needed

These affect customer trust more than the visual design does, so they should be settled with the client first.

### 1. Stock and delivery promise

The site promises instant delivery "on most products". At the time of review, its own data marked **only 1 of 80** code, bundle and new-account packs as in stock (Valorant 1700 VP, Turkey). The rest could still be ordered because a store-wide pre-order setting is on, and customers were not told.

The stock data may simply be out of date, or codes may be bought after payment. **The client needs to confirm which,** then delivery times can be shown honestly on each pack.

### 2. Customer passwords

- The site collects PSN passwords with 2-step backup codes, plus Microsoft and ExitLag passwords. Anyone holding these could take over the account.
- **Recommended:** prefer delivery by code or new account, so fewer passwords are needed.
- Where a password is unavoidable, the client must confirm how it is stored, who can see it and when it is deleted. The customer should be told the same.

### 3. Policies and business identity

- There are no Terms, Privacy Policy, Refund Policy, About or Contact pages. The only rules are five lines in the footer.
- Payments go to a personal account name. The site should explain this so it doesn't surprise customers.
- Reviews exist only on Daraz. "1,000+ gamers" has nothing to support it. Real reviews should appear on the site.

### 4. Account resale and brand artwork

- Selling game accounts may breach the publishers' terms, and buyers could lose the account. The client should decide how to handle and disclose that risk.
- The site uses game artwork and brand logos. Permission to use them should be checked.

---

## Design Requirements

### What to move away from

- Dark background with red glow, angled corners and all-capitals headings on nearly everything, the standard "gaming" template look.
- Boxes inside boxes, with the same weight given to products, notes and warnings.
- Decoration with no purpose: mascot in several places, animated order strip, tutorial that plays by itself.
- Generic logo tiles instead of real product imagery.

### What the redesign must do

- **Own identity:** a recognisable Playless look that isn't borrowed from the games it sells. Whether the logo stays is for the client to decide.
- **Product first:** price, region and delivery time are the clearest things on any product.
- **Calm checkout:** plain and reassuring, with one clear action per screen.
- **Mobile first:** designed for a phone, then expanded. The current header is cut off at around 1,024 pixels wide and must not be.
- **Plain language:** keep the current short, friendly wording, which is one of the site's strengths.
- **Accessible:** readable contrast, full keyboard use, and reduced motion respected.

### Performance and search

- Images are loaded from a free image-hosting site. They should be hosted by the store and compressed.
- Product pages need a proper main heading; none has one today.
- Page titles, descriptions and product data for search engines must be kept. If web addresses change, old ones must redirect.

---

## Notifications Summary

| Trigger | Channel |
|---|---|
| Order placed, with a link to the order | Email |
| Order delivered, with code or account details | Email and order page |
| Link to order history requested | Email |
| Price ready for a requested game (hidden feature) | WhatsApp |
| Sign-in code or more details needed | WhatsApp |

---

## Scope

**In scope:** redesign of every customer-facing screen, the changes approved from this document, and new policy and FAQ pages.

**Out of scope unless agreed:**

- Customer accounts with passwords
- Card payments or a payment gateway
- Mobile app
- Admin panel, which still needs to be reviewed with the client
- Urdu version, although the design should not make it hard to add later

---

## Questions for the Client

1. What does "in stock" mean in the current system, and how long does each type of order really take?
2. How are payments confirmed: automatically, by hand, or both?
3. How are products, prices, stock and orders managed today? Is there an admin panel, and should it be redesigned too?
4. Should we keep the current backend and replace only the website, or rebuild both? Who has the source code?
5. How are customers' game passwords stored, and when are they deleted?
6. Should price requests be switched on?
7. Are the mascot, aim game and order stages important to the brand?
8. Are the logo, colours and "Play more. Pay less." staying?
9. Are visitor statistics available, such as device types, top products and where people leave?
10. Which sites does the client like, and is there a deadline?

---

## Key Screens (for design reference)

1. Home
2. Search results and no results
3. Category
4. Brand page
5. Product page: region → option → pack
6. Product page with calculator
7. Valorant account list and filters
8. Valorant account detail (new)
9. Middleman service
10. Cart
11. Checkout: standard, and with account details
12. Payment: amount, bank details, QR code and countdown
13. Order status: checking, processing, wrong amount, not found
14. Order delivered
15. My orders and find my orders
16. Ask for a price, and quote page
17. FAQ, Terms, Privacy and Refund pages (new)
18. Loading, empty and error states

**Design note:** Every screen must be designed for mobile and desktop. Product screens must also work with one pack or thirty, and with long names.

---

## Appendix: Current Catalogue

Prices as shown on 19 December 2026. They change, so treat them as a guide.

| Product | Regions / consoles | Options | Packs | Price range (Rs.) |
|---|---|---|---|---|
| Valorant Points | Turkey; EU / Pakistan | | Turkey: 375 to 8,900 VP. EU / Pakistan: 240 to 8,700 VP. Prime Collection bundle in both | 680 to 23,000 |
| Valorant Accounts | Turkey; EU / Pakistan | | 39 individual accounts | 2,599 to 49,999 |
| PS Plus | Ukraine | New or existing account | Essential, Extra, Deluxe for 1, 3 or 12 months | 2,750 to 21,000 |
| PSN Wallet | USA; Turkey | | USA: $1 to $100, plus a COD: Modern Warfare 4 bundle. Turkey: 250 to 3,000 TL | 390 to 27,000 |
| Robux | | | 50 to 1,000 Robux | 400 to 2,900 |
| Xbox Game Pass | | New or existing account | Ultimate, PC, Premium, Essential, from 14 days to over 12 months | 650 to 28,000 |
| Xbox Games | | New or existing account | Red Dead Redemption 2, COD: Modern Warfare 4 | 4,200 to 17,800 |
| GTA VI | PlayStation (USA); Xbox | Xbox: new or existing account | Standard, Ultimate | 20,500 to 27,000 |
| ExitLag | | New account, or renew one bought from Playless | 1, 3 or 12 months | 1,600 to 15,500 |
| Steam Wallet | USA / Pakistan | | $5, $10, $15, $20 | 1,600 to 6,400 |
| Middleman Service | | | Arranged on WhatsApp | Not stated |

### Content errors to fix

- "Red Dead Redemptions 2" should be "Red Dead Redemption 2".
- "Prelude to Choas Vandal" should be "Prelude to Chaos Vandal" (Valorant account listing).
- ExitLag's 1-month renewal is set up as a code, while 3 and 12 months ask for the account login. This is probably a mistake.
