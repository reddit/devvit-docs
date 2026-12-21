[**@devvit/public-api v0.15.10-dev**](../../../../README.md)

***

# Variable: AccountDelete

> **AccountDelete**: `object`

## Type Declaration

<a id="type"></a>

### $type

> **$type**: `"devvit.events.v1alpha.AccountDelete"`

<a id="create"></a>

### create()

> **create**(`base?`): [`AccountDelete`](../interfaces/AccountDelete.md)

#### Parameters

##### base?

###### deletedAt?

`Date`

###### user?

\{ `accountType?`: `AccountTypeV2`; `banned?`: `boolean`; `description?`: `string`; `flair?`: \{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}; `iconImage?`: `string`; `id?`: `string`; `isGold?`: `boolean`; `karma?`: `number`; `name?`: `string`; `snoovatarImage?`: `string`; `spam?`: `boolean`; `suspended?`: `boolean`; `url?`: `string`; \}

###### user.accountType?

`AccountTypeV2`

###### user.banned?

`boolean`

###### user.description?

`string`

###### user.flair?

\{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}

###### user.flair.backgroundColor?

`string`

###### user.flair.cssClass?

`string`

###### user.flair.enabled?

`boolean`

###### user.flair.subredditId?

`string`

###### user.flair.templateId?

`string`

###### user.flair.text?

`string`

###### user.flair.textColor?

`string`

###### user.flair.userId?

`string`

###### user.iconImage?

`string`

###### user.id?

`string`

###### user.isGold?

`boolean`

###### user.karma?

`number`

###### user.name?

`string`

###### user.snoovatarImage?

`string`

###### user.spam?

`boolean`

###### user.suspended?

`boolean`

###### user.url?

`string`

###### userId?

`string`

#### Returns

[`AccountDelete`](../interfaces/AccountDelete.md)

<a id="decode"></a>

### decode()

> **decode**(`input`, `length?`): [`AccountDelete`](../interfaces/AccountDelete.md)

#### Parameters

##### input

`Reader` \| `Uint8Array`\<`ArrayBufferLike`\>

##### length?

`number`

#### Returns

[`AccountDelete`](../interfaces/AccountDelete.md)

<a id="encode"></a>

### encode()

> **encode**(`message`, `writer?`): `Writer`

#### Parameters

##### message

[`AccountDelete`](../interfaces/AccountDelete.md)

##### writer?

`Writer`

#### Returns

`Writer`

<a id="fromjson"></a>

### fromJSON()

> **fromJSON**(`object`): [`AccountDelete`](../interfaces/AccountDelete.md)

#### Parameters

##### object

`any`

#### Returns

[`AccountDelete`](../interfaces/AccountDelete.md)

<a id="frompartial"></a>

### fromPartial()

> **fromPartial**(`object`): [`AccountDelete`](../interfaces/AccountDelete.md)

#### Parameters

##### object

###### deletedAt?

`Date`

###### user?

\{ `accountType?`: `AccountTypeV2`; `banned?`: `boolean`; `description?`: `string`; `flair?`: \{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}; `iconImage?`: `string`; `id?`: `string`; `isGold?`: `boolean`; `karma?`: `number`; `name?`: `string`; `snoovatarImage?`: `string`; `spam?`: `boolean`; `suspended?`: `boolean`; `url?`: `string`; \}

###### user.accountType?

`AccountTypeV2`

###### user.banned?

`boolean`

###### user.description?

`string`

###### user.flair?

\{ `backgroundColor?`: `string`; `cssClass?`: `string`; `enabled?`: `boolean`; `subredditId?`: `string`; `templateId?`: `string`; `text?`: `string`; `textColor?`: `string`; `userId?`: `string`; \}

###### user.flair.backgroundColor?

`string`

###### user.flair.cssClass?

`string`

###### user.flair.enabled?

`boolean`

###### user.flair.subredditId?

`string`

###### user.flair.templateId?

`string`

###### user.flair.text?

`string`

###### user.flair.textColor?

`string`

###### user.flair.userId?

`string`

###### user.iconImage?

`string`

###### user.id?

`string`

###### user.isGold?

`boolean`

###### user.karma?

`number`

###### user.name?

`string`

###### user.snoovatarImage?

`string`

###### user.spam?

`boolean`

###### user.suspended?

`boolean`

###### user.url?

`string`

###### userId?

`string`

#### Returns

[`AccountDelete`](../interfaces/AccountDelete.md)

<a id="tojson"></a>

### toJSON()

> **toJSON**(`message`): `unknown`

#### Parameters

##### message

[`AccountDelete`](../interfaces/AccountDelete.md)

#### Returns

`unknown`
