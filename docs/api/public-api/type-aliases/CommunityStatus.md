[**@devvit/public-api v0.15.10-dev**](../README.md)

***

# Type Alias: CommunityStatus

> **CommunityStatus** = `object`

A subreddit's community status: an emoji with an optional short description.

## Properties

<a id="emojiname"></a>

### emojiName

> **emojiName**: `string`

Name of the subreddit emoji or snoomoji displayed with the status.

***

<a id="expiresat"></a>

### expiresAt?

> `optional` **expiresAt?**: `Date`

When the status expires. Undefined means it does not expire automatically.

***

<a id="richtext"></a>

### richtext?

> `optional` **richtext?**: `string`

Status description as a rich text JSON document, if one is set.
