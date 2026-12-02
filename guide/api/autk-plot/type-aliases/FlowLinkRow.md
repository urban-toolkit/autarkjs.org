# Type Alias: FlowLinkRow

> **FlowLinkRow** = `object`

Defined in: transforms/presets/flows.ts:51

A step between categories of two consecutive columns.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/presets/flows.ts:69

Merged source feature ids taking this step, used for selection linking.

***

### column

> **column**: `number`

Defined in: transforms/presets/flows.ts:57

Column index of the source node.

***

### count

> **count**: `number`

Defined in: transforms/presets/flows.ts:67

How many rows take this step.

***

### key

> **key**: `string`

Defined in: transforms/presets/flows.ts:55

Link key, `JSON.stringify([column, source category, target category])`.

***

### kind

> **kind**: `"link"`

Defined in: transforms/presets/flows.ts:53

Row kind discriminator.

***

### label

> **label**: `string`

Defined in: transforms/presets/flows.ts:59

Readable label, `"<source> → <target>"`.

***

### source

> **source**: `string`

Defined in: transforms/presets/flows.ts:61

Key of the source node.

***

### target

> **target**: `string`

Defined in: transforms/presets/flows.ts:63

Key of the target node.

***

### value

> **value**: `number`

Defined in: transforms/presets/flows.ts:65

Reduced numeric result over the rows that take this step.
