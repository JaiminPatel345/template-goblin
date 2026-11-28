/**
 * PageNumberSection — right-panel editor for the page-number toggle (#61).
 *
 * Per user decision C, page number is a single toggle with placement /
 * alignment / colour / numeral-style options — NOT a placeable field
 * type. When enabled, the renderer stamps the formatted number into the
 * chosen band on every page (subject to `showOnFirstPage`).
 */
import type { PageNumberConfig } from '@template-goblin/types'
import { defaultPageNumberConfig } from '@template-goblin/types'
import { NumberInput } from '../NumberInput.js'
import { ColorPickerPopover } from '../ColorPickerPopover.js'
import { OptionSelector } from '../OptionSelector.js'
import { AlignButtonGroup } from './AlignButtonGroup.js'

interface Props {
  config: PageNumberConfig | undefined
  /**
   * Kept on the props for backwards compat with existing call sites, but
   * the section no longer disables Placement when a band is missing —
   * the store's `setPageNumber` / `setPageNumberConfig` auto-create the
   * targeted band, so the user can freely pick Header or Footer without
   * having to enable the band first.
   */
  hasHeader: boolean
  hasFooter: boolean
  onSet: (config: PageNumberConfig | undefined) => void
  onPatch: (patch: Partial<PageNumberConfig>) => void
}

export function PageNumberSection({ config, onSet, onPatch }: Props) {
  const enabled = !!config?.enabled

  return (
    <div className="tg-panel-section">
      <div className="tg-panel-section-title">Page Number</div>

      <div className="tg-toggle-row">
        <label>Show page number</label>
        <input
          type="checkbox"
          className="tg-checkbox"
          checked={enabled}
          onChange={(e) => {
            if (e.target.checked) {
              // The store auto-creates the placement band, so we can
              // honour whatever default the user previously chose (or the
              // built-in default of 'footer').
              const next = config ?? defaultPageNumberConfig()
              onSet({ ...next, enabled: true })
            } else {
              onPatch({ enabled: false })
            }
          }}
        />
      </div>

      {enabled && config && (
        <>
          <div className="tg-form-row">
            <label>Placement</label>
            {/*
              Placement buttons are NEVER disabled — picking Header or
              Footer auto-creates+enables the corresponding band via the
              store's `ensureBandForPageNumber` helper. Lets the user
              land page numbers in either band without manually
              enabling it first.
            */}
            <OptionSelector<'header' | 'footer'>
              name="pageNumberPlacement"
              layout="row"
              size="compact"
              groupRole="group"
              ariaLabel="Page number placement"
              ariaSelectionAttr="pressed"
              value={config.placement}
              onChange={(placement) => onPatch({ placement })}
              options={[
                { id: 'header', label: 'Header' },
                { id: 'footer', label: 'Footer' },
              ]}
            />
          </div>

          <div className="tg-form-row">
            <label>Alignment</label>
            <AlignButtonGroup
              options={['left', 'center', 'right'] as const}
              value={config.align}
              onChange={(v) => onPatch({ align: v })}
            />
          </div>

          <div className="tg-form-row">
            <label>Numeral style</label>
            <OptionSelector<'arabic' | 'roman'>
              name="pageNumberNumeralStyle"
              layout="row"
              size="compact"
              groupRole="group"
              ariaLabel="Page number numeral style"
              ariaSelectionAttr="pressed"
              value={config.numeralStyle}
              onChange={(numeralStyle) => onPatch({ numeralStyle })}
              options={[
                { id: 'arabic', label: 'Arabic (1, 2, 3)' },
                { id: 'roman', label: 'Roman (I, II, III)' },
              ]}
            />
          </div>

          <div className="tg-form-row">
            <label>Font size</label>
            <NumberInput
              value={config.fontSize}
              min={4}
              defaultValue={10}
              onChange={(v) => onPatch({ fontSize: v })}
            />
          </div>

          <div className="tg-form-row">
            <label>Colour</label>
            <ColorPickerPopover
              value={config.color}
              onChange={(c) => onPatch({ color: c })}
              ariaLabel="Page number colour"
            />
          </div>

          <div className="tg-toggle-row">
            <label>Show on first page</label>
            <input
              type="checkbox"
              className="tg-checkbox"
              checked={config.showOnFirstPage}
              onChange={(e) => onPatch({ showOnFirstPage: e.target.checked })}
            />
          </div>
        </>
      )}
    </div>
  )
}
