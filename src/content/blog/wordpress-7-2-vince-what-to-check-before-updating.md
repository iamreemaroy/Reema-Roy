---
slug: wordpress-7-2-vince-what-to-check-before-updating
title: "WordPress 7.2 Vince: What Is New and What to Check Before You Update"
seoTitle: "WordPress 7.2 Vince: Check This Before Updating"
description: "WordPress 7.2 Vince is out. See the main changes, what the official release page does not say, and a short checklist to run before you update a live site."
date: 2026-12-29T07:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - WordPress 7.2
  - WordPress update
  - Ipsum theme
  - Website maintenance
  - CMS
linkedin: "WordPress 7.2 \"Vince\" has been out since 8 December. A quick look at what changed, what the release page leaves out, and what to test before updating a live site:"
image: /assets/blog/img/wordpress-7-2-vince-what-to-check-before-updating.webp
imageAlt: "Illustrated cover: WordPress 7.2 Vince: What Is New and What to Check Before You Update"
---

WordPress 7.2, codenamed "Vince", was released on 8 December 2026. If a site runs WordPress, the update will show up in the dashboard sooner or later, and the usual question follows: is it safe to click the button now, or should it wait?

This guide sticks to what the official WordPress pages say, points out what they do not say, and ends with a short checklist for updating a live site without surprises. Facts were checked against the official release page and the release announcement on 29 December 2026.

## What WordPress 7.2 includes

The official release page for 7.2 groups the changes into a few areas. Here is the short version.

| Area | What the release page lists |
|---|---|
| Default theme | A new default theme called Ipsum, described as "agentic-ready from the start" |
| Design tools | Consistent form styling in Global Styles, gradients on text, text shadow, editable duotone palettes |
| Blocks and media | Swipeable gallery images on mobile, a gallery grid toggle, responsive custom block controls |
| Editor | Clearer error messages that can be copied |
| Admin speed | Scripts and stylesheets load individually, and WordPress prefetches the screen you are likely to open next |
| Images | Browser-side image processing now reaches the Media Library |
| Accessibility | Clearer keyboard focus in Windows High Contrast mode, better keyboard navigation in the admin toolbar, and an option to turn off metabox rearranging |
| Small extras | A /?random link that shows a randomly chosen published post, emoji reactions in Notes, refreshed dashboard icons |
| Developers | Support for PHP 8.6, plus new and expanded APIs such as Entity Fields, Entity Actions and Abilities |

The page also says 7.2 has more than twice the commits of 7.1 and more than 800 contributors. That says something about how much changed under the hood, but not what it means for any single site.

## What matters most for a typical site owner

Most site owners do not need every item above. Three groups of changes deserve a closer look.

**The default theme.** Ipsum is a new default theme. Neither WordPress page says that existing sites are switched to Ipsum. A site that still runs a default theme should look at how Ipsum behaves before switching, because a theme change alters the look of every page.

**Image handling.** The release page says image resizing, compression and conversion in the browser now extend to the Media Library, which eases the load on the server during uploads. Because upload handling changed, test an upload or two after updating, especially large photos.

**Admin speed.** Loading scripts and stylesheets individually and prefetching the next screen are changes aimed at the dashboard, not the public pages. The release page presents these as improvements to the admin.

## What the release page does not say

Two gaps are worth naming, because they affect the decision to update.

First, neither the release page nor the announcement post lists minimum PHP or database versions. The announcement only says that 7.2 adds support for PHP 8.6. Hosting panels usually show the current PHP version, so check it, and check WordPress's own requirements, before updating rather than assuming an older hosting plan can run 7.2.

Second, the page does not say how any particular plugin or theme behaves. That is normal, since WordPress cannot test every third-party product. It does mean the compatibility check is the site owner's job.

## A related change to plan for: jQuery 4

WordPress core posted a note about preparing for jQuery 4 with 7.2. It says 7.2 ships jQuery Migrate 3.6.0, which helps extension authors catch deprecation notices in code that may not work in jQuery 4. The jQuery update itself is tentatively planned for 7.3, depending on test results, and disabling Migrate by default is planned for the end of 2027, also depending on testing. That is a good reason to look at the browser console for warnings after updating. A separate guide on this site covers how to find and fix that old code.

## A short checklist before updating

These steps are general good practice for any WordPress update, not a list taken from the release page.

1. **Back up first.** Take a full backup of files and the database, and confirm that it can be restored.
2. **Check the hosting basics.** Note the current PHP version and make sure the host supports what 7.2 needs. If the requirements are not clear, ask the host.
3. **Update on a copy if possible.** A staging copy lets you test without risk. If the host offers one, use it.
4. **Review plugins and themes.** Look for pending updates and for anything that has not been updated in a long time. Old plugins are the most common cause of trouble after a core update.
5. **Update, then test the pages that earn money or leads.** Open the contact form, the checkout or booking flow, the search box and the main menu on a phone and a computer.
6. **Open the browser console.** Warnings about old scripts are an early sign of future problems, particularly with jQuery.
7. **Look at the site again a day later.** Problems do not always show up in the first few minutes.

## Common mistakes

- Updating on a busy day, such as during a sale or a campaign, with no backup.
- Switching to the new default theme on a live site just because it is new.
- Skipping the phone test, since many visitors use phones.
- Assuming the update is risky because it is a big release, or assuming it is safe because it is official. Neither is a substitute for testing.

## Should you update now?

For a site with a staging copy and a current backup, updating soon is reasonable, since the official page names the version as the latest and says only the most recent release in a series is safe to use and actively maintained. For a business site with many custom plugins and no staging copy, a short test on a copy first is the safer route.

## Frequently asked questions

**When was WordPress 7.2 released?**
On 8 December 2026, according to the official WordPress release pages.

**What is the new default theme?**
Ipsum, which the release page describes as agentic-ready from the start.

**Will 7.2 change how a site looks?**
The pages do not say that an update changes a site's active theme. Design tools such as form styling in Global Styles are options that someone has to use.

**Does a site need a new PHP version?**
Neither the release page nor the announcement lists minimum requirements. The announcement says 7.2 adds support for PHP 8.6. Check WordPress's own requirements and the hosting panel before updating.

**Is jQuery 4 part of 7.2?**
No. 7.2 ships jQuery Migrate 3.6.0 to help find old code. Updating jQuery itself is tentatively planned for 7.3.

## Sources

- [WordPress 7.2 release page](https://wordpress.org/download/releases/7-2/)
- [WordPress releases](https://wordpress.org/download/releases/)
- [WordPress 7.2 "Vince" release announcement](https://wordpress.org/news/2026/12/vince/)
- [Preparing for jQuery 4 with WordPress 7.2](https://make.wordpress.org/core/2026/11/17/preparing-for-jquery-4-with-wordpress-7-2/)
