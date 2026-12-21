[**@devvit/public-api v0.15.10-dev**](../README.md)

***

# Type Alias: SubmitLinkOptions

> **SubmitLinkOptions** = [`CommonSubmitPostOptions`](CommonSubmitPostOptions.md) & `object` & (\{ `richtext?`: `never`; `text?`: `string`; \} \| \{ `richtext?`: `object` \| [`RichTextBuilder`](../classes/RichTextBuilder.md); `text?`: `never`; \})

Options for a link post. A link post may optionally include a body as
Markdown `text` or `richtext`, but not both.

## Type Declaration

### ~~resubmit?~~

> `optional` **resubmit?**: `boolean`

#### Deprecated

Unsupported. This property is for backwards compatibility and
has no effect. It will removed in a future version. New code should not
use it.

### url

> **url**: `string`
