# Function: numberOfKey()

> **numberOfKey**(`key`): `number` \| `undefined`

Defined in: [number-format.ts:49](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/number-format.ts#L49)

Reads a category or bucket key as the number it writes: "3" and "0.5" are numbers, while "00501",
"3.0", "1e3" and "" are names and stay as they are, since a format would not give them back.

## Parameters

### key

`string`

Category or bucket key.

## Returns

`number` \| `undefined`

The number, or `undefined` for a key that does not write one.
