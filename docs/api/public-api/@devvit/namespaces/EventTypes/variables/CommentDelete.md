[**@devvit/public-api v0.15.10-dev**](../../../../README.md)

***

# Variable: CommentDelete

> **CommentDelete**: `object`

## Type Declaration

<a id="type"></a>

### $type

> **$type**: `"devvit.events.v1alpha.CommentDelete"`

<a id="create"></a>

### create()

> **create**(`base?`): [`CommentDelete`](../interfaces/CommentDelete.md)

#### Parameters

##### base?

###### author?

\{ `accountType?`: `AccountTypeV2`; `banned?`: `boolean`; `description?`: `string`; `flair?`: \{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}; `iconImage?`: `string`; `id?`: `string`; `isGold?`: `boolean`; `karma?`: `number`; `name?`: `string`; `snoovatarImage?`: `string`; `spam?`: `boolean`; `suspended?`: `boolean`; `url?`: `string`; \}

###### author.accountType?

`AccountTypeV2`

###### author.banned?

`boolean`

###### author.description?

`string`

###### author.flair?

\{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}

###### author.flair.backgroundColor?

`string`

###### author.flair.cssClass?

`string`

###### author.flair.enabled?

`boolean`

###### author.flair.subredditId?

`string`

###### author.flair.templateId?

`string`

###### author.flair.text?

`string`

###### author.flair.textColor?

`string`

###### author.flair.userId?

`string`

###### author.iconImage?

`string`

###### author.id?

`string`

###### author.isGold?

`boolean`

###### author.karma?

`number`

###### author.name?

`string`

###### author.snoovatarImage?

`string`

###### author.spam?

`boolean`

###### author.suspended?

`boolean`

###### author.url?

`string`

###### commentId?

`string`

###### createdAt?

`Date`

###### deletedAt?

`Date`

###### parentId?

`string`

###### postId?

`string`

###### reason?

[`DeletionReason`](../enumerations/DeletionReason.md)

###### source?

[`EventSource`](../enumerations/EventSource.md)

###### subreddit?

\{ `description?`: `string`; `id?`: `string`; `name?`: `string`; `nsfw?`: `boolean`; `permalink?`: `string`; `quarantined?`: `boolean`; `rating?`: `SubredditRating`; `spam?`: `boolean`; `subscribersCount?`: `number`; `title?`: `string`; `topics?`: `string`[]; `type?`: `SubredditType`; \}

###### subreddit.description?

`string`

###### subreddit.id?

`string`

###### subreddit.name?

`string`

###### subreddit.nsfw?

`boolean`

###### subreddit.permalink?

`string`

###### subreddit.quarantined?

`boolean`

###### subreddit.rating?

`SubredditRating`

###### subreddit.spam?

`boolean`

###### subreddit.subscribersCount?

`number`

###### subreddit.title?

`string`

###### subreddit.topics?

`string`[]

###### subreddit.type?

`SubredditType`

#### Returns

[`CommentDelete`](../interfaces/CommentDelete.md)

<a id="decode"></a>

### decode()

> **decode**(`input`, `length?`): [`CommentDelete`](../interfaces/CommentDelete.md)

#### Parameters

##### input

`Reader` \| `Uint8Array`\<`ArrayBufferLike`\>

##### length?

`number`

#### Returns

[`CommentDelete`](../interfaces/CommentDelete.md)

<a id="encode"></a>

### encode()

> **encode**(`message`, `writer?`): `Writer`

#### Parameters

##### message

[`CommentDelete`](../interfaces/CommentDelete.md)

##### writer?

`Writer`

#### Returns

`Writer`

<a id="fromjson"></a>

### fromJSON()

> **fromJSON**(`object`): [`CommentDelete`](../interfaces/CommentDelete.md)

#### Parameters

##### object

`any`

#### Returns

[`CommentDelete`](../interfaces/CommentDelete.md)

<a id="frompartial"></a>

### fromPartial()

> **fromPartial**(`object`): [`CommentDelete`](../interfaces/CommentDelete.md)

#### Parameters

##### object

###### author?

\{ `accountType?`: `AccountTypeV2`; `banned?`: `boolean`; `description?`: `string`; `flair?`: \{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}; `iconImage?`: `string`; `id?`: `string`; `isGold?`: `boolean`; `karma?`: `number`; `name?`: `string`; `snoovatarImage?`: `string`; `spam?`: `boolean`; `suspended?`: `boolean`; `url?`: `string`; \}

###### author.accountType?

`AccountTypeV2`

###### author.banned?

`boolean`

###### author.description?

`string`

###### author.flair?

\{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}

###### author.flair.backgroundColor?

`string`

###### author.flair.cssClass?

`string`

###### author.flair.enabled?

`boolean`

###### author.flair.subredditId?

`string`

###### author.flair.templateId?

`string`

###### author.flair.text?

`string`

###### author.flair.textColor?

`string`

###### author.flair.userId?

`string`

###### author.iconImage?

`string`

###### author.id?

`string`

###### author.isGold?

`boolean`

###### author.karma?

`number`

###### author.name?

`string`

###### author.snoovatarImage?

`string`

###### author.spam?

`boolean`

###### author.suspended?

`boolean`

###### author.url?

`string`

###### commentId?

`string`

###### createdAt?

`Date`

###### deletedAt?

`Date`

###### parentId?

`string`

###### postId?

`string`

###### reason?

[`DeletionReason`](../enumerations/DeletionReason.md)

###### source?

[`EventSource`](../enumerations/EventSource.md)

###### subreddit?

\{ `description?`: `string`; `id?`: `string`; `name?`: `string`; `nsfw?`: `boolean`; `permalink?`: `string`; `quarantined?`: `boolean`; `rating?`: `SubredditRating`; `spam?`: `boolean`; `subscribersCount?`: `number`; `title?`: `string`; `topics?`: `string`[]; `type?`: `SubredditType`; \}

###### subreddit.description?

`string`

###### subreddit.id?

`string`

###### subreddit.name?

`string`

###### subreddit.nsfw?

`boolean`

###### subreddit.permalink?

`string`

###### subreddit.quarantined?

`boolean`

###### subreddit.rating?

`SubredditRating`

###### subreddit.spam?

`boolean`

###### subreddit.subscribersCount?

`number`

###### subreddit.title?

`string`

###### subreddit.topics?

`string`[]

###### subreddit.type?

`SubredditType`

#### Returns

[`CommentDelete`](../interfaces/CommentDelete.md)

<a id="tojson"></a>

### toJSON()

> **toJSON**(`message`): `unknown`

#### Parameters

##### message

[`CommentDelete`](../interfaces/CommentDelete.md)

#### Returns

`unknown`
