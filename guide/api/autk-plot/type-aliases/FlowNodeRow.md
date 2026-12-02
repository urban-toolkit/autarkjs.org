# Type Alias: FlowNodeRow

> **FlowNodeRow** = `object`

Defined in: transforms/presets/flows.ts:33

A category of one column.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/presets/flows.ts:47

Merged source feature ids of the category, used for selection linking.

***

### column

> **column**: `number`

Defined in: transforms/presets/flows.ts:39

Column index, `0` for the first column.

***

### count

> **count**: `number`

Defined in: transforms/presets/flows.ts:45

How many rows are in the category.

***

### key

> **key**: `string`

Defined in: transforms/presets/flows.ts:37

Node key, `<column>:<category>`.

***

### kind

> **kind**: `"node"`

Defined in: transforms/presets/flows.ts:35

Row kind discriminator.

***

### label

> **label**: `string`

Defined in: transforms/presets/flows.ts:41

Category label.

***

### value

> **value**: `number`

Defined in: transforms/presets/flows.ts:43

Reduced numeric result over the rows in the category.
