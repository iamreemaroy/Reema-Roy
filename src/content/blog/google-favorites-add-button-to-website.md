---
slug: google-favorites-add-button-to-website
title: "Google Favorites: How to Add the Favorite Button to a Website"
seoTitle: "Google Favorites Button: How to Add It"
description: "Preferred Sources is now Google Favorites. Learn who is eligible, how to add the Add to favorites button or link, and what to update on an existing site."
date: 2027-01-01T02:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - Google Favorites
  - Preferred Sources
  - Google Search
  - SEO
  - AI Overviews
  - Website Development
image: /assets/blog/img/google-favorites-add-button-to-website.webp
imageAlt: "Illustrated cover: Google Favorites: How to Add the Favorite Button to a Website"
linkedin: "Preferred Sources is now called Favorites, and website owners can invite readers to add their site. Here is who is eligible and how to set up the button:"
---
Google has folded two features into one. On 1 December 2026 it announced Favorites, which combines Preferred Sources in Search with Follows in Google Discover. Readers choose the sites and creators they want to see more of, and website owners can put a button on their pages to make that choice easy.

This guide explains what changes, which sites can take part, how to add the button or a plain link, and what to check if a Preferred Sources button is already in place. The facts come from Google's announcement, developer documentation and help pages, checked on 26 December 2026. Features like this can change, so check the sources before building.

## What is Google Favorites?

A favorite is a source that a person has picked for themselves. Google says the choice applies across Top Stories, AI features in Search, and Discover.

| Before | Now |
|---|---|
| Preferred Sources, chosen for Top Stories in Search | Favorites |
| Follows, chosen in Discover | Favorites |

Nobody has to start again. Google says people who had already followed publishers or creators in Discover, or selected Preferred Sources in Search, will have those choices turned into Favorites automatically.

## Why it matters to a website owner

According to Google's developer documentation, when someone adds a site to their favorites:

- Content from that site is more likely to appear in **Top Stories** for that person, marked with a "Favorite" badge.
- In **AI Mode** and **AI Overviews**, the site is more likely to appear as a supporting link, also marked with the badge.

Google also reported in its announcement that use of Preferred Sources grew more than seven times during 2026, and that people are twice as likely to click through to sites they selected. These are Google's own figures, not a promise about any one website.

Keep the limits in mind. A favorite raises the chance of being shown to the person who picked the site. It does not guarantee a place, and it says nothing about how the site appears to everyone else.

## Is a website eligible?

Work through these checks before touching any code.

| Check | What Google says | What to do |
|---|---|---|
| Level of the site | Only domain-level and subdomain-level sites can appear | Promote the domain or subdomain, not a folder |
| Listed in the favorites tool | The methods below are for sites that appear there | Search for the domain in the tool |
| AI features | The site must be included in Search generative AI features in Search Console | Review the setting in Search Console |
| Fresh content | Google's help page says sources that are not updated regularly may not be available | Keep publishing and updating |

The first row is easy to get wrong. A blog at `www.example.com/blog` is a folder, so it cannot be a separate favorite, while `www.example.com` can. A subdomain such as `code.example.com` can also qualify.

To look up a site, open this address in a browser and replace the last part with the real domain:

```
https://www.google.com/preferences/favorites?q=example.com
```

If the site does not come up, a button will not help yet.

### The AI setting

Top Stories favorites are available in every language where Google Search is available. Favorites in AI Mode and AI Overviews work wherever those features are available, but only for sites that have not been excluded from Search generative AI features.

The control sits in Search Console settings. It decides whether a site's content and links can be used and shown in those features. Google says it has no effect on model training and is not used as a ranking signal for the rest of Search. A related token, Google-Extended, does a different job, explained in [Google-Extended: what it controls](https://www.reemaroy.com/blog/google-extended-ai-controls-explained/).

## Three ways to invite readers

Google describes three methods. None of them is required to appear as a favorite. They only make it easier for readers to make the choice.

| Method | Best for | Effort |
|---|---|---|
| Standard JavaScript button | Most websites that allow scripts | Two lines of code |
| Advanced JavaScript | Custom designs or app-style sites | Developer work |
| Deeplink | Platforms that block scripts, emails, social posts | One link |

## Method 1: the standard button

Google recommends this one. The button is translated automatically and returns the reader to the page after they choose.

First, add the library, ideally inside the page head:

```html
<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>
```

Then place this element where the button should appear:

```html
<div google-favorites-btn></div>
```

Three optional settings change how it looks:

| Setting | Values | Default |
|---|---|---|
| `data-theme` | `light` or `dark` | Light |
| `data-lang` | A supported language code | The reader's browser language |
| `data-label` | `default`, `source` or `creator` | "Add to favorites" |

The `source` label reads "Add source to favorites", and `creator` reads "Add creator to favorites". A company publication may prefer the first, while a personal channel or author site may prefer the second.

A dark button for an individual writer looks like this:

```html
<div google-favorites-btn data-theme="dark" data-label="creator"></div>
```

## Method 2: a custom design

Sites with their own design system can trigger the same flow from their own button. Google offers an ES module version and a script callback version, with the same options. A short module example:

```js
import { preferredSource } from
  "https://news.google.com/swg/js/v1/publisher.mjs";

preferredSource.init({ theme: "light", label: "default" });

document.querySelector("#myButton").onclick = () => {
  preferredSource.addPreferredSource();
};
```

The names in the code still say "preferred source". That is how Google's current examples are written, so do not rename them.

If using the classic script with a custom button, add the `preferred-sources-control="manual"` attribute to the script element. Without it, the library looks for button elements and draws them on its own.

## Method 3: a plain link

If the content management system does not allow scripts, link straight to the tool:

```
https://www.google.com/preferences/favorites?q=example.com
```

The link text can simply be "Add to favorites". It also works in email newsletters, social posts and promotions. Google provides downloadable button graphics in several languages for anyone who wants an image.

A link also loads nothing from Google until the reader clicks. That can make it the simpler choice for a site that wants to keep third-party scripts to a minimum. Where the script is used, check that it fits the site's privacy and cookie setup.

## Already using a Preferred Sources button?

The right action depends on how it was built.

| Current setup | Action needed |
|---|---|
| Standard button with `google-add-preferred-source-btn` | None required. It keeps working and shows the new branding |
| Custom design that says "Preferred Sources" | Change the text to "Add to favorites" |
| Text or image link using the old wording | Update the wording and any old graphic |
| Newsletter templates and social bios | Search for the old name and replace it |

The last row is easy to miss. A site can have a new button on its pages and still ask for a "preferred source" in an automated email written months ago.

## Worked example

Consider a small site at `www.example.com` that publishes practical guides under `/blog` and sends a monthly newsletter.

1. The owner searches `example.com` in the favorites tool and finds it listed.
2. In Search Console, the owner confirms that the site is not excluded from Search generative AI features.
3. The script goes into the shared page template, and the button element goes at the end of each article, after the reader has had a chance to judge the content.
4. The button uses the `source` label, because the site is a publication rather than one person.
5. The newsletter footer gets a plain "Add to favorites" link with the same domain.
6. The owner tests on a phone and a computer, signed in to a Google account, and confirms that the reader returns to the article afterwards.

The button points to the domain even though the guides live under `/blog`, because a folder cannot be a favorite on its own.

## How readers add a favorite themselves

It helps to know the reader's side, for support questions.

- **For AI features:** go to google.com or open the Google app, select the profile picture, then choose Search personalization and Favorites. Search for the source and tick its box.
- **From Top Stories:** when a news search shows Top Stories, use the Customize option beside the heading, pick sources and reload the results.

Google's help page notes that a choice made in either place also shapes the other. When the reader is signed in, the settings follow them across browsers.

## Common mistakes

- **Promoting a folder.** Only a domain or subdomain can be a favorite.
- **Adding the button before checking the tool.** Unlisted sites gain nothing from it yet.
- **Promising rankings.** A favorite affects what the person who chose the site is likely to see, not general ranking.
- **Loading the script twice.** A theme and a plugin can both add it. Check the page source.
- **Asking too early.** A request at the top of a first visit is easy to ignore. After a useful article is a more natural moment.
- **Offering rewards or blocking content.** Keep it an honest invitation that readers can skip.

## Measuring the effect

Google's documentation does not describe a report that counts favorites, so do not expect a follower number from the button itself. Search Console did gain clicks and click-through rates for AI features on 1 December 2026. Those show traffic from AI features as a whole, not from favorites alone.

A simple approach is to count clicks on the button or link with whatever analytics tool the site already uses, within its consent rules. That measures interest, not completed selections.

## FAQ

**Is the button required to appear as a favorite?**
No. Google says the methods are ways to help people find a site, not a requirement.

**Do old Preferred Sources selections disappear?**
No. Google says existing selections and Discover follows become Favorites automatically.

**Can a small blog use it?**
Google's documentation is addressed to website owners and does not set out a size threshold. The site does need to be at domain or subdomain level and to appear in the tool.

**Does excluding a site from AI features remove the button?**
The exclusion affects eligibility in AI features. Google lists Top Stories availability separately.

## Sources

- [Google: Build your audience and measure performance with new Search updates](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [Google Search Central: favorites guide for web publishers](https://developers.google.com/search/docs/appearance/favorites)
- [Google Search Central: control how content is used for generative AI](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
- [Google Search Help: Favorites in Google Search](https://support.google.com/websearch/answer/16379181?hl=en)
- [Google Search Central: latest documentation updates](https://developers.google.com/search/updates)
