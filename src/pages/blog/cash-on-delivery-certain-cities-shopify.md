---
layout: ../../layouts/BlogLayout.astro
title: "How to offer Cash on Delivery only in certain cities on Shopify"
description: "Cash on Delivery works well where your courier is reliable and badly where it isn’t. Here is how to keep it to the cities or postcodes you choose."
pubDate: 2026-12-24
---

Cash on Delivery often depends on the courier. In one city they collect cash and settle quickly. In another they don't offer it, or parcels keep coming back. Shopify shows a payment method to everyone by default, so shoppers can pick COD in places where you can't fulfil it.

You can fix that with a list of the cities or postcodes where COD should appear.

## Decide between cities and postcodes

- **Postcodes** are more precise. Use them if your customers reliably enter one.
- **Cities** suit countries where people rarely use postcodes. The catch is spelling, because shoppers type the city themselves.

Start with the list your courier gives you for cash collection. If you don't have one, look at your past orders and note where COD parcels were delivered without trouble.

## How to set it up with PayShift

[PayShift](/products/payshift) can hide a payment method based on the shipping address. This rule uses a condition, so it needs the Pro plan ($3.99/month, with a 7-day free trial).

1. **Install PayShift** and open it from your Shopify admin.
2. **Create a payment rule** and choose **Hide**.
3. **Select Cash on Delivery** as the method.
4. **Add a condition** on the shipping city or the shipping postcode.
5. **Choose the option that matches none of your list,** then paste in the places where COD should stay available. Separate them with commas.
6. **Save.** COD now disappears for any address that isn't on the list.

To do the opposite and block COD in a few problem cities, choose the option that matches any of the list and paste in those cities instead.

## Get the spellings right

A list looks for the whole name, so "Karachi" and "Karachi City" count as different places. Before you save:

- **Look through past orders** and add the spellings customers really use.
- **Include versions with and without accents,** such as "Bogotá" and "Bogota".
- **Add local and English names** where people use both.

## Test it

Open your checkout and enter an address on your list. COD should show. Change to an address that isn't on the list and check that it's gone. Make sure at least one other payment method is still there, so every shopper has a way to pay.

If refusals are the real problem, you could also [charge a COD fee](/blog/add-cash-on-delivery-fee-shopify) or [hide COD on high-value orders](/blog/hide-cash-on-delivery-high-value-orders-shopify).

If you'd like help with your list, message us and we'll build the rule with you, free.

[Install PayShift](https://apps.shopify.com/payshift)
