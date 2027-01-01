---
slug: shopify-app-deadlines-january-2027-store-owners
title: "Shopify's January 2027 App Deadlines: What Store Owners Should Check"
seoTitle: "Shopify Jan 2027 App Deadlines: Store Checklist"
description: "Shopify public apps faced January 2027 security deadlines, with removals set for 15 January. Here is what changed and what store owners should check now."
date: 2027-01-02T05:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - Shopify
  - Shopify apps
  - E-commerce
  - App security
  - Website maintenance
linkedin: "Shopify set January 2027 security deadlines for public apps, with removals from 15 January. What changed and what store owners should check:"
image: /assets/blog/img/shopify-app-deadlines-january-2027-store-owners.webp
imageAlt: "Illustrated cover: Shopify's January 2027 App Deadlines: What Store Owners Should Check"
---

Shopify store owners rarely read developer changelogs, but one of them matters to anyone who uses apps from the Shopify App Store. Shopify set security deadlines for public apps that fall on 1 January 2027 and 15 January 2027. Apps that miss them can be delisted, blocked from new installs and, in one case, uninstalled from stores.

This guide explains the changes in plain terms and gives store owners a short checklist. Facts were checked on 2 January 2027 against two Shopify developer changelog posts dated 11 December 2026 and Shopify's developer community announcement about expiring tokens. The situation may have moved since those posts, so confirm the current status in the Shopify admin and with each app's vendor.

## What Shopify announced

The 11 December changelog post says that public apps that do not meet the requirements will be delisted from the Shopify App Store and blocked from new installs. The January 1, 2027 deadlines named in the post are:

- Declare the app's network access.
- Move to expiring access tokens.

A second changelog post, also dated 11 December, is about IP allowlists. It says public apps that were not enforcing an IP allowlist had been delisted and blocked from new installs since 20 November 2026, and would be uninstalled from all merchant stores and permanently removed from the App Store unless they turned on enforcement.

## The IP allowlist timeline

| Date | What Shopify said would happen |
|---|---|
| 20 November 2026 | Apps not enforcing an IP allowlist are delisted and blocked from new installs |
| 14 December 2026, 11:59 PM ET | Last time to turn on enforcement and avoid merchant notifications |
| 15 December 2026 | Merchants with the app installed are told it will be removed from their store in 30 days |
| 15 January 2027 | Shopify revokes the app's API access, uninstalls it from all merchant stores and permanently removes it from the App Store |

If a developer turns on enforcement between 15 December and 14 January, the app stays installed and the notice is removed from the merchant's Shopify admin. Shopify notes that some merchants may have already uninstalled the app after seeing the notice.

## What an IP allowlist is

An IP allowlist lists the network addresses an app is allowed to use when it talks to Shopify. Shopify's post says apps that call Shopify from static addresses should list them, and apps with changing addresses should allow their hosting provider's network numbers and list the countries they run in. Store owners do not configure this. It is the app developer's job.

## What expiring tokens mean

An access token is the credential an app uses to work with a store's data. Shopify's developer community announcement says non-expiring tokens stay valid forever if they leak, while expiring tokens stop working after 60 minutes and are replaced automatically. It says this matches modern sign-in practice.

The same announcement says that after 1 January 2027, Admin API calls that still use non-expiring offline tokens would receive authentication errors. It says merchants do not need to reinstall apps, because the switch is made in the app's own code. It also says custom apps and apps created by merchants are not affected, and that the change applies to the Admin API, not to the Storefront API.

## What store owners should check

These steps are general good practice, not instructions from Shopify.

1. **List the apps installed on the store.** Note which came from the Shopify App Store and which were custom-built.
2. **Look for notices in the Shopify admin.** Shopify said it would notify merchants whose apps faced removal.
3. **Ask the vendor of each important app.** Questions worth asking: has the app declared its network access, enforced an IP allowlist and moved to expiring tokens?
4. **Rank apps by how much the store depends on them.** Checkout, shipping, inventory and email apps come first.
5. **Test the store after any app change.** Place a test order, check shipping rates and confirm that emails send.
6. **Have a fallback.** If a vendor gives no clear answer, find an alternative before the app is removed.
7. **Keep a record.** Note who was asked, what they said and when.

## Common mistakes

- Assuming that an app from the App Store is automatically compliant.
- Ignoring an app notice in the admin because it looks routine.
- Waiting until an app stops working during a busy sales period.
- Uninstalling an app without exporting the data it holds.

## Frequently asked questions

**Does this apply to every Shopify app?**
The deadlines apply to public apps on the Shopify App Store. Shopify's announcement says custom apps and merchant-built apps are not affected by the expiring tokens change, though other security requirements apply to them.

**What happens on 15 January 2027?**
According to Shopify's post, apps still not enforcing an IP allowlist lose API access, are uninstalled from all merchant stores and are removed from the App Store.

**Do store owners need to reinstall apps?**
For the token change, Shopify says no. The migration happens in the app's code.

**How can a store owner tell whether an app is affected?**
Check for notices in the Shopify admin and ask the app's vendor directly. Shopify's post says developers can filter their dashboard for apps with missing requirements.

## Sources

- [App security updates: Patch your ID token validation (Shopify changelog, 11 December 2026)](https://shopify.dev/changelog/blog/app-security-updates-patch-your-id-token-validation)
- [Public apps without an IP allowlist will be uninstalled (Shopify changelog, 11 December 2026)](https://shopify.dev/changelog/posts/public-apps-without-an-ip-allowlist-will-be-uninstalled)
- [Action required: existing public apps must use expiring offline access tokens by January 1, 2027 (Shopify developer community)](https://community.shopify.dev/t/action-required-existing-public-apps-must-use-expiring-offline-access-tokens-by-january-1-2027/34527)
