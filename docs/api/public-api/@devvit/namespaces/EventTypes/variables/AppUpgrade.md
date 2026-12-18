[**@devvit/public-api v0.15.10-dev**](../../../../README.md)

***

# Variable: AppUpgrade

> **AppUpgrade**: `object`

## Type Declaration

<a id="type"></a>

### $type

> **$type**: `"devvit.events.v1alpha.AppUpgrade"`

<a id="create"></a>

### create()

> **create**(`base?`): [`AppUpgrade`](../interfaces/AppUpgrade.md)

#### Parameters

##### base?

###### installer?

\{ `accountType?`: `AccountTypeV2`; `banned?`: `boolean`; `description?`: `string`; `flair?`: \{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}; `iconImage?`: `string`; `id?`: `string`; `isGold?`: `boolean`; `karma?`: `number`; `name?`: `string`; `snoovatarImage?`: `string`; `spam?`: `boolean`; `suspended?`: `boolean`; `url?`: `string`; \}

###### installer.accountType?

`AccountTypeV2`

###### installer.banned?

`boolean`

###### installer.description?

`string`

###### installer.flair?

\{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}

###### installer.flair.backgroundColor?

`string`

###### installer.flair.cssClass?

`string`

###### installer.flair.enabled?

`boolean`

###### installer.flair.subredditId?

`string`

###### installer.flair.templateId?

`string`

###### installer.flair.text?

`string`

###### installer.flair.textColor?

`string`

###### installer.flair.userId?

`string`

###### installer.iconImage?

`string`

###### installer.id?

`string`

###### installer.isGold?

`boolean`

###### installer.karma?

`number`

###### installer.name?

`string`

###### installer.snoovatarImage?

`string`

###### installer.spam?

`boolean`

###### installer.suspended?

`boolean`

###### installer.url?

`string`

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

[`AppUpgrade`](../interfaces/AppUpgrade.md)

<a id="decode"></a>

### decode()

> **decode**(`input`, `length?`): [`AppUpgrade`](../interfaces/AppUpgrade.md)

#### Parameters

##### input

`Reader` \| `Uint8Array`\<`ArrayBufferLike`\>

##### length?

`number`

#### Returns

[`AppUpgrade`](../interfaces/AppUpgrade.md)

<a id="encode"></a>

### encode()

> **encode**(`message`, `writer?`): `Writer`

#### Parameters

##### message

[`AppUpgrade`](../interfaces/AppUpgrade.md)

##### writer?

`Writer`

#### Returns

`Writer`

<a id="fromjson"></a>

### fromJSON()

> **fromJSON**(`object`): [`AppUpgrade`](../interfaces/AppUpgrade.md)

#### Parameters

##### object

`any`

#### Returns

[`AppUpgrade`](../interfaces/AppUpgrade.md)

<a id="frompartial"></a>

### fromPartial()

> **fromPartial**(`object`): [`AppUpgrade`](../interfaces/AppUpgrade.md)

#### Parameters

##### object

###### installer?

\{ `accountType?`: `AccountTypeV2`; `banned?`: `boolean`; `description?`: `string`; `flair?`: \{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}; `iconImage?`: `string`; `id?`: `string`; `isGold?`: `boolean`; `karma?`: `number`; `name?`: `string`; `snoovatarImage?`: `string`; `spam?`: `boolean`; `suspended?`: `boolean`; `url?`: `string`; \}

###### installer.accountType?

`AccountTypeV2`

###### installer.banned?

`boolean`

###### installer.description?

`string`

###### installer.flair?

\{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}

###### installer.flair.backgroundColor?

`string`

###### installer.flair.cssClass?

`string`

###### installer.flair.enabled?

`boolean`

###### installer.flair.subredditId?

`string`

###### installer.flair.templateId?

`string`

###### installer.flair.text?

`string`

###### installer.flair.textColor?

`string`

###### installer.flair.userId?

`string`

###### installer.iconImage?

`string`

###### installer.id?

`string`

###### installer.isGold?

`boolean`

###### installer.karma?

`number`

###### installer.name?

`string`

###### installer.snoovatarImage?

`string`

###### installer.spam?

`boolean`

###### installer.suspended?

`boolean`

###### installer.url?

`string`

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

[`AppUpgrade`](../interfaces/AppUpgrade.md)

<a id="tojson"></a>

### toJSON()

> **toJSON**(`message`): `unknown`

#### Parameters

##### message

[`AppUpgrade`](../interfaces/AppUpgrade.md)

#### Returns

`unknown`
