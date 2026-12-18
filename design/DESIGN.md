# Playless redesign: design direction

Based on [the business requirements](../docs/playless-brd.md). Open `index.html` in a browser to see phone and web side by side. There is no build step.

| File | What it is |
|---|---|
| `index.html` | Showcase: a 390 px phone frame, a 1440 px web frame and a button for every screen |
| `app.html`, `app.css` | The clickable prototype. Phone layout below 900 px, web layout above |
| `catalogue.js` | Packs, prices and accounts, copied from playless.pk on 19 December 2026 |
| `shop.js` | Product wording, region help and delivery times |
| `art.js` | Card patterns, brand logos, which artwork goes on which card, skin drawings, sample QR code |
| `brand/art/` | Game artwork, cropped and compressed from the images on the current playless.pk |
| `core.js`, `pages.js`, `checkout.js`, `app.js` | Shared parts, shop pages, checkout and orders, navigation and events |

Plain HTML, CSS and JavaScript, because this is a mockup to review and hand over. The live store should be server-rendered with real page addresses, which the BRD needs for search engines and old links.

## Concept

```
Idea:        Every product is a Playless scratch card.
Metaphor:    The prepaid mobile cards sold at phone shops across Pakistan. Buy it, scratch it, type the code.
Signature:   When an order is delivered, the customer scratches silver foil off their own code.
Emotion:     The small thrill of a fresh card, backed by very plain information.
Motion verb: Scratch. Buttons, page changes, checkout progress and order tracking all rub foil away.
Screenshot:  The rack of printed cards on the home page.
Anchor:      The store sells codes, in Pakistan, to people who grew up scratching for them.
```

The card also does the work the BRD asks for. Its core principle is that a customer always knows three things, and each has a fixed place on the card:

| Question | Place on the card |
|---|---|
| What am I buying? | The game artwork, then the brand logo beside the large number or name |
| Will it work on my account? | The region line below it |
| When do I get it? | The foil strip. Silver means in stock now, plain white shows a time |

Two other directions were dropped. A games-shop shelf of disc cases reminds people of pirated discs, which hurts trust. A bank-receipt theme suits payment but makes browsing dull, so only the torn edge survived, on order summaries.

## Visual system

**Colour**

| Role | Value |
|---|---|
| Ground, the green tint of cheque paper | `#DCE8E2` |
| Paper | `#F9FCFA` |
| Ink | `#10211F` |
| Secondary text | `#45605A` |
| Playless coral, from the current logo | `#F2464F` |
| Yellow, for the calculator and highlights | `#FFC629` |

Each product has its own ink pair and printed pattern, set in `art.js`, framing its game artwork and brand logo. Foil silver is reserved for delivery, progress and the L in the logo.

**Type:** Anybody for headlines and numbers. Its adjustable width lets every number stretch or squeeze to fill its card. Instrument Sans for reading, IBM Plex Mono for codes and account numbers. All three are open-licensed and stored in `fonts/`.

**Logo:** the P mark stays with a simpler outline. In the wordmark, the L is printed on foil. Rubbing it off in the footer turns PLAYLESS into PAYLESS. "Payless" is also the name of an American shoe retailer, so keep this as a joke in the footer and don't use it as a brand name.

**Motion:** one easing curve, 0.2 to 0.6 seconds. Foil on in-stock cards glints slowly and the light follows the pointer. Forms stay still. With reduced motion switched on, nothing moves and codes open with a button.

## What changed from the current site

| BRD request | In the design |
|---|---|
| Products visible sooner on mobile | Launch offer, category chips and the first cards fit on the first phone screen. GTA VI appears once |
| Delivery time on each pack | Shown on every pack, in search, in the cart and in the order summary |
| Calculator deserves a better place | Its own section on the home page with a worked example. Also on the product page |
| Skins shown visually | Every account has pictures, and its own page and link |
| Shorter account list | Identical fresh accounts are grouped ("5 available") and 8 load at a time |
| Missing step 1, repeated notes | Answered steps collapse into one line with "Change". The region note appears once |
| Instructions per option | A new account and the customer's own account get different steps |
| Checkout too long | Three short screens, with a fourth only when a login is needed |
| Auto-playing tutorial | Opens only when asked for |
| "Buy now" took the whole cart | It now checks out only that item, and the cart is kept |
| First orders checked by hand | Said before payment, on the home page and in the last checkout step |
| Passwords | The login step offers a new account instead, and says who sees the password |
| No search results | Offers the price request form with the search text filled in |
| Mascot | Removed. The aim game stays as a small optional extra while waiting |
| Policies, FAQ, About | Added |
| Header cut off at 1,024 px | Fixed and checked at that width |

## Screens

All 18 key screens in the BRD are covered, on phone and web.

| BRD screen | Address in the prototype |
|---|---|
| 1 Home | `#/home` |
| 2 Search, no results | `#/search?q=1700`, `#/search?q=Forza` |
| 3 Category | `#/shop/top-ups` |
| 4 Brand | `#/brand/valorant` |
| 5, 6 Product and calculator | `#/p/valorant`, `#/p/valorant?r=turkey&calc=1` |
| 7, 8 Accounts | `#/accounts`, `#/account/S-19` |
| 9 Middleman | `#/middleman` |
| 10 Cart | `#/cart?demo=1` |
| 11 Checkout | `#/checkout/payer`, `contact`, `login`, `confirm` (add `?demo=1`) |
| 12 Payment | `#/order/pay?demo=1` |
| 13 Order status | `#/order/checking`, `processing`, `manual`, `wrong`, `notfound` (add `?demo=1`) |
| 14 Delivered | `#/order/delivered?demo=1` |
| 15 My orders | `#/orders`, `#/orders/all` |
| 16 Price request and quote | `#/request`, `#/quote` |
| 17 Help and policies | `#/help`, `#/about`, `#/legal/terms`, `privacy`, `refunds` |
| 18 Loading, empty, error | `#/loading`, `#/cart`, `#/offline`, any unknown address |

## Placeholders to replace

1. **Delivery times.** "Within 2 hours", "Within 3 hours", "Same day" and "Within 1 hour" are guesses. "Instant" follows the site's own stock data, which marked one Valorant pack as in stock.
2. **Password handling.** The promise about who sees passwords and when they are deleted must be true before it is published.
3. **Skin drawings.** They stand in for real screenshots of each account.
4. **Bank details, QR code, codes, logins, order numbers and the invite link.** All samples. The real bank details were left out on purpose.
5. **Promo discount.** Any code gives Rs. 100 off in the prototype.
6. **Policies and FAQ.** Drafts based on the five rules on the current site. The line about returning overpayments needs approval.
7. **Middleman commission.** Still not stated, because the rate is unknown.
8. **The sample quote** for Forza Horizon 6 is invented.

9. **Game logos and artwork.** Taken from the current site and owned by their publishers. The BRD asks for permission to be checked, and that now applies to this design. Most originals are only 640 px wide, so larger files are needed for sharp brand pages. The Middleman and "Another game" cards have no artwork, and Red Dead Redemption 2 falls back to the Xbox logo.

## Checks

The results below are from before the logos and artwork were added.

Checked in Chromium on 19 December 2026, on a local copy:

- 39 screen states at 390, 1,024 and 1,440 px: no sideways scrolling and no console errors.
- Automated accessibility scan at 390 and 1,440 px: no violations left.
- Full purchase on phone and web, including form errors, email typo, region tick, reminder bar and scratching.
- Calculator compared with a brute-force search on 24 amounts: same price every time.
- Home page on a slowed-down phone: main content in 1.4 seconds, with almost no layout shift.

Not checked: real phones, Safari, Firefox or a screen reader.
