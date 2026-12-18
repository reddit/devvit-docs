[**@devvit/public-api v0.15.10-dev**](../README.md)

***

# Type Alias: ScheduledJobHandler\<Data\>

> **ScheduledJobHandler**\<`Data`\> = (`event`, `context`) => `void` \| `Promise`\<`void`\>

## Type Parameters

<a id="data"></a>

### Data

`Data` *extends* [`JSONObject`](JSONObject.md) \| `undefined` = [`JSONObject`](JSONObject.md) \| `undefined`

## Parameters

### event

[`ScheduledJobEvent`](ScheduledJobEvent.md)\<`Data`\>

### context

[`JobContext`](JobContext.md)

## Returns

`void` \| `Promise`\<`void`\>
