---
layout: ../../layouts/BlogLayout.astro
title: "How to hide a shipping rate when local delivery is available on Shopify"
description: "If shoppers near you can choose both local delivery and a standard rate, some will pick the wrong one. Here is how to show the standard rate only when local delivery isn’t offered."
pubDate: 2026-12-24
---

Many stores deliver nearby orders themselves and send the rest by courier. Shopify can offer both options to the same shopper, because an address inside your local delivery area can also sit inside a normal shipping zone. Some shoppers then choose the courier rate, and you end up shipping a parcel a few streets away.

You could redraw your shipping zones by hand. It's often easier to hide one rate whenever the other is on offer.

## How to set it up with PayShift

[PayShift](/products/payshift) hides, renames and reorders shipping methods as well as payment methods. This rule uses a condition, so it needs the Pro plan ($3.99/month, with a 7-day free trial).

1. **Install PayShift** and open it from your Shopify admin.
2. **Create a shipping rule** and choose **Hide**.
3. **Select the rate to hide,** such as "Standard shipping".
4. **Add the condition** "Available delivery option contains" and enter the name of your local option, such as "Local delivery".
5. **Save.**

The rule reads the options Shopify is offering for that address. If local delivery is one of them, the standard rate is hidden. If it isn't, nothing changes.

## Check the name first

The condition looks for the text you enter in the option's name, so it has to match what checkout really shows. Open your checkout with a local address and copy the name from there. If you've used PayShift to rename the option, test with both an address inside your area and one outside it.

## Other ways to use it

- **Hide a fallback rate.** Keep a flat backup rate for unusual addresses and hide it whenever a proper rate is available.
- **Hide international shipping** when a domestic option is offered.
- **Hide a slower paid rate** when free shipping is available.

## Test both sides

Enter an address inside your delivery area and check that only the right options are left. Then enter one outside it and check that the standard rate is still there. A shopper with no delivery option can't finish the order, so this second test matters most.

If you'd like help setting it up, message us and we'll build the rule with you, free.

[Install PayShift](https://apps.shopify.com/payshift)
