---
slug: wordpress-jquery-4-test-your-site
title: "jQuery 4 in WordPress 7.3: How to Test Your Site Now"
seoTitle: "jQuery 4 in WordPress: Test Your Site Now"
description: "jQuery 4 is tentatively planned for WordPress 7.3. See what 7.2 already ships, how to find JQMIGRATE warnings and how to fix old code before the change."
date: 2027-01-02T02:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - WordPress
  - jQuery 4
  - jQuery Migrate
  - WordPress 7.3
  - Website Development
  - Website Maintenance
image: /assets/blog/img/wordpress-jquery-4-test-your-site.webp
imageAlt: "Illustrated cover: jQuery 4 in WordPress 7.3: How to Test Your Site Now"
linkedin: "WordPress 7.2 is the warning stage for jQuery 4, which is tentatively planned for 7.3. Here is how to find old code on a site before it becomes a broken menu or form:"
---
WordPress is preparing to move to jQuery 4, a new major version of the JavaScript library that many themes and plugins still use. A major version can remove old features. Code that relies on them may stop working, and the first sign is often a menu, slider or form that no longer responds.

There is time to prepare. This guide covers what WordPress has said, how to find risky code, how to fix the common cases and what to check before the update. The facts were checked on 27 December 2026 against WordPress, jQuery and plugin directory pages. The plan is tentative, so check the sources again before acting on a date.

## What WordPress has announced

The WordPress core team set out its plan in a post on 17 November 2026. It has three steps.

| Step | What happens | Status |
|---|---|---|
| 1 | WordPress 7.2 ships jQuery Migrate 3.6.0 | Released in 7.2 |
| 2 | Update to the latest jQuery and jQuery Migrate in WordPress 7.3 | Tentative, depends on test results |
| 3 | Turn jQuery Migrate off by default at the end of 2027, in WordPress 7.5 or 7.6 | Tentative, depends on testing and research |

The team also plans to update jQuery UI, and other libraries that depend on jQuery, in 7.3.

The important word is "tentatively". Step 2 is a plan, not a promise. The sensible response is to use the current stage to find problems, without assuming a fixed release day.

## What jQuery Migrate does

jQuery Migrate is a companion script for upgrades. It warns when code uses deprecated or removed features, and it can restore some old behaviour so that a page keeps working while the code is fixed.

The versions are paired. Migrate 3.x works with jQuery 3.x, and Migrate 4.x works with jQuery 4.x. WordPress 7.2 includes Migrate 3.6.0, so it helps find old code that runs on jQuery 3. That is useful preparation, but it is not the same as running jQuery 4.

A quiet console on WordPress 7.2 therefore does not prove that a site is ready. Plan two rounds of testing: one with what 7.2 ships, and one with jQuery 4 itself.

## How to test a site step by step

### 1. Make a staging copy

Test on a copy of the site, never on the live one. Most hosts offer a staging option, and backup or migration tools can also create a copy. Bring the copy up to the latest WordPress, theme and plugin versions first. An update from a plugin author may already fix the problem.

### 2. Load the readable scripts

jQuery Migrate only prints detailed warnings in its uncompressed development version. The compressed production version stays almost silent. In WordPress, the SCRIPT_DEBUG constant forces core to load the development versions of its JavaScript and CSS files. Add this line to wp-config.php on the staging copy, above the line that says to stop editing:

```php
define( 'SCRIPT_DEBUG', true );
```

Remove it when testing is finished.

### 3. Open the browser console

Open the developer tools from the browser's menu (on many Windows browsers the F12 key also works). Select the Console tab, reload the page and use it as a visitor would.

Every warning from the plugin starts with the text JQMIGRATE, so type that into the console filter. Each message names the old feature. Expand it to see the trace, which usually points to the script file. A path containing a plugin or theme folder name shows who needs to fix it.

Warnings often appear only when code runs. Loading the home page is not enough. Click through menus, open pop-ups, submit forms and go through any checkout.

### 4. Cover the admin screens too

Plugins also run scripts inside the WordPress dashboard. Open the editor, each plugin's settings screens, media uploads and any page builder, with the console still open. A front end that looks fine can hide a broken settings screen.

### 5. Try jQuery 4 itself

The Test jQuery Updates plugin in the WordPress directory replaces the bundled jQuery with its own copy while it is active. Its page says it is meant for testing and not for production use.

Two limits matter. Version 3.0.3 updates the plugin for testing with jQuery 4.0.0-rc.1 and jQuery Migrate 4.0.0-beta.1, which are pre-release versions. Its page also lists it as tested up to WordPress 6.9, so confirm that it behaves correctly on 7.2 before trusting the results. Treat it as an early signal, not a final verdict. Deactivate it to return to the bundled version.

Some older guides suggest the Enable jQuery Migrate Helper plugin. Its directory page says it was closed on 20 May 2026 because of a security issue, so do not install an old copy.

## Removed functions and their replacements

The jQuery 4.0 upgrade guide lists functions that were deprecated earlier and are now removed. These are the ones most likely to appear in custom code.

| Removed in jQuery 4.0 | Use instead |
|---|---|
| `jQuery.isArray` | `Array.isArray` |
| `jQuery.isFunction` | `typeof value === "function"` |
| `jQuery.isNumeric` | `Number.isFinite`, or a custom check |
| `jQuery.now` | `Date.now` |
| `jQuery.parseJSON` | `JSON.parse` |
| `jQuery.trim` | `String.prototype.trim` |
| `jQuery.type` | `typeof`, `Array.isArray` or `instanceof` |
| `jQuery.nodeName` | `element.nodeName.toLowerCase()` |
| `jQuery.unique` | `jQuery.uniqueSort` |

The replacements are not always identical. For example, `Number.isFinite("5")` returns false because the value is text, so convert it to a number first if text input is expected.

### Other changes to watch

The guide lists more than removed functions. These deserve a manual check because they can change how a page behaves.

- **CSS values without units.** jQuery now adds px only to a limited set of properties. Write the unit in the code, such as `"20px"`.
- **toggleClass with true, false or nothing.** That form is removed. Name the classes to add or remove.
- **JSON requests that relied on JSONP.** jQuery no longer switches automatically. Set `dataType: "jsonp"` where JSONP is really intended.
- **Scripts fetched with Ajax.** They no longer run automatically unless `dataType: "script"` is set.
- **Content Security Policy.** Asynchronous script requests now use script tags, so test sites with strict security headers.
- **Older browsers.** Internet Explorer 10 and below are no longer supported.

## A worked example

This is an illustrative snippet, not taken from any real plugin. A theme shows a notice only when a saved list of messages is valid:

```js
var messages = jQuery.parseJSON( raw );

if ( jQuery.isArray( messages ) ) {
  var title = jQuery.trim( messages[0] );
  jQuery( '.notice' ).css( 'top', '20' ).text( title );
}
```

It uses three removed functions and one unitless CSS value. A safer version looks like this:

```js
var messages = JSON.parse( raw );

if ( Array.isArray( messages ) ) {
  var title = String( messages[0] ?? '' ).trim();
  jQuery( '.notice' ).css( 'top', '20px' ).text( title );
}
```

The `String( ... ?? '' )` part matters. Calling the native `trim` method on a missing value throws an error, so the code supplies an empty string first.

## How to search the code

Console testing finds code that runs while someone is clicking. A text search finds code that was never triggered. From the WordPress folder, this command lists likely uses in themes and plugins:

```bash
grep -rnE "(\\$|jQuery)\.((isArray|isFunction|isNumeric|isWindow|nodeName|now|parseJSON|trim|type|unique|camelCase)\(|cssProps|fx\.interval)" wp-content/themes wp-content/plugins --include="*.js" --include="*.php" --exclude="*.min.js"
```

Treat the results as a list to review, not a list of errors. The search misses code that gives jQuery another name, and it skips minified files. It can also match comments and bundled libraries that are never loaded.

## Who should fix what

| Where the warning comes from | Action |
|---|---|
| Custom theme or in-house plugin | Fix the code and retest |
| Actively maintained plugin or theme | Update it, then report the warning to its author |
| Abandoned plugin | Plan a replacement now |
| WordPress core file | Check for an existing report before filing one |
| Script added by an outside service | Contact the provider |

Keep a short log with the page, the message, the source file, the owner and the status. It turns a long console into a work list, and it makes the next test round much faster.

## Checklist before the update

- A recent backup exists and restoring it has been tried.
- Themes and plugins are current on the staging copy.
- Key visitor journeys have been tested with the console open.
- Admin and editor screens have been tested.
- A second round has been run with jQuery 4.
- Abandoned plugins have a replacement or a clear decision.
- SCRIPT_DEBUG and test plugins are removed from any place they should not be.
- Someone will recheck the site after WordPress 7.3 is released.

## Common mistakes

1. **Testing only the home page.** Most scripts run after a click.
2. **Reading a silent production build as success.** Without the development files, warnings may not appear.
3. **Stopping at Migrate 3.6.0.** It runs alongside jQuery 3, so jQuery 4 still needs its own test.
4. **Hiding warnings.** Muting messages removes the evidence and fixes nothing.
5. **Editing plugin files directly.** The next plugin update overwrites the change.
6. **Waiting for 7.3.** Plugin authors need time to respond to reports.

## FAQ

### Is jQuery 4 already in WordPress?

Not according to the announced plan. WordPress 7.2 ships the newer jQuery Migrate, and the jQuery update is tentatively planned for 7.3.

### Will an older site break?

It depends on the code. Sites that use none of the removed or changed behaviour may see no difference. Testing is the only way to know.

### Is jQuery Migrate a permanent fix?

No. The jQuery guidance treats relying on it in production as a short-term solution, and WordPress plans, tentatively, to turn it off by default at the end of 2027.

### Does a site without custom code need testing?

Yes. Themes and plugins bring their own scripts, so a site can depend on old jQuery features even if nobody there wrote any JavaScript.

## Sources

- [WordPress core: Preparing for jQuery 4 with WordPress 7.2](https://make.wordpress.org/core/2026/11/17/preparing-for-jquery-4-with-wordpress-7-2/)
- [jQuery Core 4.0 upgrade guide](https://jquery.com/upgrade-guide/4.0/)
- [jQuery Migrate documentation](https://github.com/jquery/jquery-migrate)
- [WordPress developer handbook: Debugging in WordPress](https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/)
- [Test jQuery Updates plugin](https://wordpress.org/plugins/wp-jquery-update-test/)
- [Enable jQuery Migrate Helper plugin page](https://wordpress.org/plugins/enable-jquery-migrate-helper/)
