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

This guide sticks to what the official WordPress pages say, points out what they do not say, and ends with a short checklist for updating a live site without surprises. Facts were checked against the official release page on 29 December 2026.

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
| Small extras | A /?random link, emoji reactions in Notes, refreshed dashboard icons |

The page also says 7.2 has more than twice the commits of 7.1 and more than 800 contributors. That says something about how much changed under the hood, but not what it means for any single site.

## What matters most for a typical site owner

Most site owners do not need every item above. Three groups of changes deserve a closer look.

**The default theme.** Ipsum is a new default theme. A site that already uses its own theme or a paid one will not change. A site that still runs a default theme should look at how Ipsum behaves before switching, because a theme change alters the look of every page.

**Image handling.** Moving more image processing into the browser can make uploads feel quicker. It also means the Media Library behaves a little differently, so test an upload or two after updating, especially large photos.

**Admin speed.** Loading scripts and stylesheets individually and prefetching the next screen are changes aimed at the dashboard, not the public pages. Visitors will not notice them directly. Anyone who edits content all day may.

## What the release page does not say

Two gaps are worth naming, because they affect the decision to update.

First, the release page has no upgrade or compatibility section. It does not list minimum PHP or database versions. Those details sit elsewhere in the official documentation, and hosting panels usually show the current PHP version. Check both before updating, rather than assuming an older hosting plan can run 7.2.

Second, the page does not say how any particular plugin or theme behaves. That is normal, since WordPress cannot test every third-party product. It does mean the compatibility check is the site owner's job.

## A related change to plan for: jQuery 4

WordPress core posted a note about preparing for jQuery 4 with 7.2. In short, 7.2 ships a newer jQuery Migrate that helps find old code. The jQuery 4 update itself is tentatively planned for 7.3, so nothing breaks because of it in 7.2. It is still a good reason to look at the browser console for warnings after updating. A separate guide on this site covers how to find and fix that old code.

## A short checklist before updating

These steps are general good practice for any WordPress update, not a list taken from the release page.

1. **Back up first.** Take a full backup of files and the database, and confirm that it can be restored.
2. **Check the hosting basics.** Note the current PHP version and make sure the host supports what 7.2 needs. If the requirements are not clear, ask the host.
3. **Update on a copy if possible.** A staging copy lets you test without risk. If the host offers one, use it.
4. **Review plugins and themes.** Look for pending updates and for anything that has not been updated in a long time. Old plugins are the most common cause of trouble after a core update.
5. **Update, then test the pages that earn money or leads.** Open the contact form, the checkout or booking flow, the search box and the main menu on a phone and a computer.
6. **Open the browser console.** Warnings about old scripts are an early sign of future problems, particularly with jQuery.
7. **Check the dashboard once more a day later.** Some issues show up only after a scheduled task runs.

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
Not by itself. A site keeps its active theme. Design tools such as form styling in Global Styles only apply when someone uses them.

**Does a site need a new PHP version?**
The release page does not list requirements. Check the official documentation and the hosting panel before updating.

**Is jQuery 4 part of 7.2?**
No. 7.2 ships jQuery Migrate to help find old code. The jQuery 4 change is tentatively planned for 7.3.

## Sources

- [WordPress 7.2 release page](https://wordpress.org/download/releases/7-2/)
- [WordPress releases](https://wordpress.org/download/releases/)
- [WordPress News](https://wordpress.org/news/)
- [WordPress 7.2 Release Retrospective (Make WordPress Core)](https://make.wordpress.org/core/2026/12/15/wordpress-7-2-release-retrospective/)
- [Preparing for jQuery 4 with WordPress 7.2](https://make.wordpress.org/core/2026/11/17/preparing-for-jquery-4-with-wordpress-7-2/)
