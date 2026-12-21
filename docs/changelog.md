# Changelog

While we're always shipping fixes and improvements, our team bundles new features, breaking changes, and other user-facing updates into regular releases. This page logs the changes to each version of Devvit.

To use the latest version of Devvit:

1. Run `npm install devvit@latest` to update your CLI.
2. Run `npx devvit update app` to update your @devvit dependencies.

**Please note**: you may see features available across Devvit packages that are not documented or noted in our changelog. These are experimental features that are not stable and are subject to change, or removal, from the platform. Please use caution when testing or implementing experimental features.

## Release 0.15.9: Community Status APIs & Subreddit Improvements. 

**Release Date: December 21, 2026**

**Community Status Support**. 

Added new Community Status methods to the `reddit` package. Apps can now retrieve, update, and clear a subreddit's Community Status (the emoji displayed next to the subreddit’s name).

**Subreddit Settings Improvements**

Fixed an issue where `subreddit.updateSettings()` unintentionally reset certain subreddit settings to their default values. The method now preserves existing settings that aren't explicitly updated and only accepts fields that can be modified.  

**Wiki Rendering Fix**. 

Fixed an issue where V2 wiki pages displayed Markdown as raw text instead of rendering it as formatted content.  

## Release 0.15.8: Navigation & Engagement Analytics Improvements

**Release Date: December 14, 2026**. 

**More Flexible Post Navigation**

The `navigateToPost()` API now supports a custom `title` and allows you to specify a `path` for custom posts, giving you more control over the navigation experience within your app.

**Enhanced Engagement Analytics**

We've updated the engagement analytics graphs with a new time range selector. You can now view and download engagement data for 7-, 30-, 60-, or 90-day periods, making it easier to track engagement trends, measure the impact of app updates, and understand how users interact with your app over time.

## Release 0.15.7: Redis Storage Metrics, Bundle Size Validation, and a Game Score Commenting Guide

**Release Date: December 7, 2026**

**Redis Storage Metrics are Here!**

This release adds [Redis storage metrics](https://developers.reddit.com/docs/guides/best-practices/redis-storage-metrics) to your Performance Dashboard. Now you can track storage growth by installation, spot capacity pressure sooner, and make scaling decisions with a clear picture of how your app is using Redis.

**App Bundle Size Validation**

Now you’ll get early validation for the 32 MB app bundle size limit, helping you catch oversized bundles before they cause runtime failures. If your bundle exceeds the limit, Devvit now provides a detailed error message that includes your bundle size, a breakdown of its largest components, and actionable recommendations for reducing its size.

**New Guide: Commenting Game Scores**

A new [best practices guide](https://developers.reddit.com/docs/guides/best-practices/game-score-comments) will help you build game score-sharing experiences that encourage player engagement without cluttering community conversations.

This guide covers how to make score sharing an explicit player choice, organize score-only comments in a pinned thread, and allow players to add their own commentary. It also includes interactive examples, code samples, and a pre-submission checklist to help you meet app review requirements.

## Release 0.15.6: Faster App Load Times

**Release Date: November 23, 2026**

We've made behind-the-scenes improvements to reduce client load times, which helps apps load faster for users. These improvements are automatic, and no upgrade is required.

## Release 0.15.4: Direct Launch & Deeper Insights 

**Release Date: November 16, 2026**   

**Direct Launch is here!**

Make it easier for players to jump straight into your game with [Direct Launch](https://developers.reddit.com/docs/capabilities/server/launch_screen_and_entry_points/direct-launch-games). Games can now open directly in expanded mode when launched from supported discovery surfaces, including Daily Games, Featured, Play Again, and Category placements. This is currently supported for iOS and Android, with web support coming soon!  

Direct Launch requires Devvit CLI 0.14.6 or later, with 0.15.3 or later recommended.  You’ll need to make sure your game supports expanded mode before enabling it.  

**Devvit Journeys Progress Funnel**

Get a clearer picture of how players move through your app with the new [Progress Funnel](https://developers.reddit.com/docs/capabilities/analytics/journeys-dashboard#progress-funnel) in Devvit Journeys analytics.  The funnel shows you how many Journeys reach each progress milestone and where users drop off, helping you identify friction points and opportunities to improve engagement with your app.

**Mod Fix Permissions**  

Added a new Fix mod permissions button in the Developer Portal's App Permissions section. You can now restore an app account's moderator permissions directly from the Portal if they become misconfigured.

**CLI Requirement Update**

New app versions must now be uploaded using Devvit CLI 0.13.9 or later. Upgrade your CLI before publishing a new version of your app.


## Release 0.15.3: TypeScript Compatibility & API Fixes 

**Release Date: November 9, 2026** 

This release includes several API fixes, a performance improvement, and expanded TypeScript compatibility.

**Improvements**

- **TypeScript 7 compatibility:** Added initial support for TypeScript 7. The bare template is the first to incorporate compatibility updates, while remaining compatible with TypeScript 6 APIs.
- **Faster username retrieval:** Optimized `getCurrentUsername()` to retrieve the current username without an additional RPC lookup.

**Bug Fixes**

- **Custom post properties:** Fixed an issue where `flairId`, `flairText`, and `spoiler` were not correctly applied to posts created with `submitCustomPost()`.
- **Modmail conversations:** Fixed an issue where `modmail.getUserConversations()` always returned a 404 error.
- **Subreddit rules:** Fixed an issue where `subreddit.getRules()` threw an error when a rule had an empty description.

## Release 0.15.2: Community Engagement & Media Attribution

In this release, we've added a new [Community Engagement Playbook](https://developers.reddit.com/docs/guides/best-practices/community_games) to help game devs connect with the right communities and grow an engaged player base. The guide covers how to find relevant subreddits, work with moderators, create meaningful opportunities for players to participate, and build lasting relationships through feedback and community engagement.

**Other Improvements**

Images uploaded through `media.upload` are now attributed to the uploading user when possible, providing more accurate attribution for content safety and moderation.

## Devvit 0.15.1: Steady State

**Release Date: October 26, 2026** 

No user-facing changes this time around. This release focuses on behind-the-scenes maintenance to keep Devvit running smoothly.

## Release 0.15.0: API Updates & Expanded Mode Improvements

**Release Date: October 19, 2026** 

### Breaking Changes in Devvit 0.15.0

This release includes two breaking changes and a reminder about deprecated functionality. Review the following updates before upgrading.

**Breaking Changes**

- **`devvit.yaml` support removed:** Devvit no longer supports `devvit.yaml`. [Migrate to `devvit.json`](https://developers.reddit.com/docs/guides/migrate/devvit-singleton) before upgrading to 0.15.0.
  
- **`reddit.getWikiPage()` signature updated:** The `reddit.getWikiPage(subredditName, page, revisionId)` signature has been removed. Use `reddit.getWikiPage(subredditName, page, options)` instead.

**Deprecated Functionality** 

This is your reminder that `blocks` property in `devvit.json` and the `@devvit/public-api` package remain supported but deprecated. We recommend migrating to `@devvit/web` when possible.

**Other Improvements**

- **Custom expanded mode titles:** You can now specify a custom title when calling `requestExpandedMode()`, giving you more control over how your app appears in expanded mode.
- **Expanded mode navigation:** You can now call `requestExpandedMode()` while already in expanded mode, enabling more flexible navigation within your app.
