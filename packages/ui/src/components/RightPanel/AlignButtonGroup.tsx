import { OptionSelector } from '../OptionSelector.js'

/**
 * AlignButtonGroup — single-selection button group used by TextFieldProps
 * and PageNumberSection for horizontal + vertical alignment.
 */
export function AlignButtonGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <OptionSelector<T>
      name={`align-${options.join('-')}`}
      layout="row"
      size="compact"
      groupRole="group"
      ariaSelectionAttr="pressed"
      value={value}
      onChange={onChange}
      options={options.map((opt) => ({
        id: opt,
        label: opt.charAt(0).toUpperCase() + opt.slice(1),
      }))}
    />
  )
}
