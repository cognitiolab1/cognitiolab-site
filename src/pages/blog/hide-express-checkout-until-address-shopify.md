---
layout: ../../layouts/BlogLayout.astro
title: "How to hide Apple Pay and Google Pay until the shopper enters an address on Shopify"
description: "Express buttons let shoppers pay before they’ve given an address, which causes trouble when your delivery options depend on it. Here is how to hold them back until there is one."
pubDate: 2026-12-24
---

Express buttons such as Apple Pay, Google Pay and Shop Pay are quick, and for most stores that's a good thing. They become a problem when your prices or delivery options depend on where the order is going. A shopper can start paying before they've seen that you don't deliver to them, or that a different rate applies.

You don't have to remove express payment for everyone. You can hide it until the shopper has entered a shipping address, then bring it back.

## When this helps

- **You deliver locally** and offer different options inside and outside your area.
- **You sell bulky or fragile goods** and the delivery rate changes a lot by region.
- **You limit payment methods by location,** such as Cash on Delivery only in certain cities.

If you ship everywhere at one rate, leave the express buttons alone. They'd only get slower for your customers.

## How to set it up with PayShift

[PayShift](/products/payshift) hides, renames and reorders payment methods at checkout. This rule uses a condition, so it needs the Pro plan ($3.99/month, with a 7-day free trial).

1. **Install PayShift** and open it from your Shopify admin.
2. **Create a payment rule** and choose **Hide**.
3. **Select the wallets** you want to hold back: Apple Pay, Google Pay and Shop Pay.
4. **Add the condition** "Shipping address entered" and set it to false.
5. **Save,** then open your own checkout to test it.

## What your customers see

Before there's an address, the wallets are hidden in two places: the express buttons at the top of checkout and the payment list further down. Once the shopper enters an address, the rule stops applying and the wallets come back. They can still pay with Apple Pay, just a step later.

## Limits to know about

- **Product and cart pages aren't covered.** Checkout rules only run in checkout. To remove express buttons from those pages, turn off accelerated checkout buttons in your theme editor.
- **US and Canadian stores that aren't on Shopify Plus** can't use apps to hide, rename or reorder credit card payments, and express wallets can be affected too. Test the rule during your trial before relying on it.
- **Returning shoppers** may have an address filled in already, so they can see the wallets straight away. That's fine, because checkout already knows where the order is going.

If you'd like help building the rule, message us and we'll set it up with you, free.

[Install PayShift](https://apps.shopify.com/payshift)
