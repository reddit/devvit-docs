[**@devvit/public-api v0.15.10-dev**](../README.md)

***

# Type Alias: ScheduledJobType\<Data\>

> **ScheduledJobType**\<`Data`\> = `object`

## Type Parameters

<a id="data"></a>

### Data

`Data` *extends* [`JSONObject`](JSONObject.md) \| `undefined`

## Properties

<a id="name"></a>

### name

> **name**: `string`

The name of the scheduled job type

***

<a id="onrun"></a>

### onRun

> **onRun**: [`ScheduledJobHandler`](ScheduledJobHandler.md)\<`Data`\>

The function that will be called when the job is scheduled to run
