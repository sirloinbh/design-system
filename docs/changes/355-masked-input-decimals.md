# MaskedInput cuts pasted decimals and passes its ref on (#355)

- Issue: [#355](https://github.com/sirloinbh/design-system/issues/355)

Release: patch

- In whole-number mode the text now ends at the decimal point: a pasted `₩12,500.00` is 12500. Before, the decimals joined the number and made it 100 times too large, and a test had fixed that behaviour.
- The dot of an abbreviation before the number (`Rs. 1,200`) is skipped, not read as a decimal point.
- A dot typed into a whole number is still refused. Without that, a dot typed in the middle would now cut off the digits after it.
- A `ref` passed to `MaskedInput` reaches the input element, as in `Combobox`. Before, it was dropped.
