[**@devvit/public-api v0.15.10-dev**](../README.md)

***

# Type Alias: SetCommunityStatusOptions

> **SetCommunityStatusOptions** = `object`

Options for setting a subreddit's community status. The description can be
given as `text` or `richtext`, but not both, and its text can be at most 250
characters.

## Properties

<a id="emojiname"></a>

### emojiName

> **emojiName**: `string`

Name of the subreddit emoji or snoomoji to display with the status.

***

<a id="expiresat"></a>

### expiresAt?

> `optional` **expiresAt?**: `Date`

When the status expires. If omitted, it remains until replaced or cleared.

***

<a id="richtext"></a>

### richtext?

> `optional` **richtext?**: `object` \| [`RichTextBuilder`](../classes/RichTextBuilder.md)

Status description as a rich text document or builder.

***

<a id="text"></a>

### text?

> `optional` **text?**: `string`

Status description as plain text.
