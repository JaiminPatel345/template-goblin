import { OptionSelector } from '../OptionSelector.js'

/**
 * Portrait / Landscape orientation toggle for the page-size step (#119).
 *
 * Orientation is *derived* from the page dimensions — landscape when the page
 * is wider than it is tall — so the control needs no extra state and stays in
 * sync with whatever size the user picked. Choosing the opposite orientation
 * swaps width and height via the `onSwap` callback; choosing the current one
 * is a no-op.
 */
export type Orientation = 'portrait' | 'landscape'

/** Landscape when strictly wider than tall; portrait otherwise (square → portrait). */
export function orientationOf(width: number, height: number): Orientation {
  return width > height ? 'landscape' : 'portrait'
}

/** Swap a dimension pair — the operation a landscape⇄portrait flip performs. */
export function swapDimensions(width: number, height: number): { width: number; height: number } {
  return { width: height, height: width }
}

export interface OrientationToggleProps {
  /** Current effective page width (pt). */
  width: number
  /** Current effective page height (pt). */
  height: number
  /** Called when the user picks the opposite orientation — swap w↔h. */
  onSwap: () => void
}

export function OrientationToggle({ width, height, onSwap }: OrientationToggleProps) {
  const current = orientationOf(width, height)
  const select = (target: Orientation) => {
    if (target !== current) onSwap()
  }
  return (
    <OptionSelector<Orientation>
      name="pageOrientation"
      label="Orientation"
      layout="row"
      size="compact"
      groupRole="group"
      ariaLabel="Page orientation"
      ariaSelectionAttr="pressed"
      value={current}
      onChange={select}
      options={[
        {
          id: 'portrait',
          label: 'Portrait',
          icon: <PageGlyph landscape={false} />,
          testId: 'orientation-portrait',
        },
        {
          id: 'landscape',
          label: 'Landscape',
          icon: <PageGlyph landscape={true} />,
          testId: 'orientation-landscape',
        },
      ]}
    />
  )
}

/** A tiny page outline — tall for portrait, wide for landscape. */
function PageGlyph({ landscape }: { landscape: boolean }) {
  const w = landscape ? 18 : 13
  const h = landscape ? 13 : 18
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <rect
        x={(20 - w) / 2}
        y={(20 - h) / 2}
        width={w}
        height={h}
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}
