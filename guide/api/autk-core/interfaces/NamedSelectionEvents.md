# Interface: NamedSelectionEvents

Defined in: [selection.ts:52](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/selection.ts#L52)

Events of a named selection.

## Extends

- `Record`\<`string`, `unknown`\>

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### change

> **change**: [`NamedSelection`](../classes/NamedSelection.md)

Defined in: [selection.ts:54](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/selection.ts#L54)

After every change: a place or flow added or removed, an undo, a clear, a new name or color.
