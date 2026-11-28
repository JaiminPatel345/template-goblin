import { useState } from 'react'
import type { ReactNode } from 'react'
import type { TableHeightMode } from '@template-goblin/types'
import { OptionSelector } from '../OptionSelector.js'
import { TableHeightHelpModal } from './TableHeightHelpModal.js'
import {
  FixedHeightIcon,
  SinglePageDynamicIcon,
  MultiPageDynamicIcon,
  TableHeightHelpIcon,
} from './tableHeightIcons.js'

export interface TableHeightModePickerProps {
  sourceMode: 'static' | 'dynamic'
  selected: TableHeightMode | null
  onChange: (mode: TableHeightMode) => void
}

interface OptionConfig {
  id: TableHeightMode
  title: string
  badge: string
  description: string
  disabledForStatic?: boolean
  icon: ReactNode
}

const OPTIONS: OptionConfig[] = [
  {
    id: 'fixed',
    title: 'Fixed Height',
    badge: 'Clipped',
    description: 'Table stays strictly within drawn boundary; extra rows are clipped.',
    icon: <FixedHeightIcon />,
  },
  {
    id: 'single_page_dynamic',
    title: 'Single Page Dynamic',
    badge: 'Auto-expands',
    description:
      'Table and page expand vertically to fit all rows on one page, pushing content below down.',
    disabledForStatic: true,
    icon: <SinglePageDynamicIcon />,
  },
  {
    id: 'multipage',
    title: 'Multi-Page Dynamic',
    badge: 'Continuation',
    description:
      'Table splits and flows across continuation pages when rows exceed boundary (e.g. statements).',
    disabledForStatic: true,
    icon: <MultiPageDynamicIcon />,
  },
]

/**
 * Picker for Table height and overflow mode shown in FieldCreationPopup and RightPanel.
 * Uses {@link OptionSelector} for theme-adapted high-contrast selection styling.
 */
export function TableHeightModePicker({
  sourceMode,
  selected,
  onChange,
}: TableHeightModePickerProps) {
  const [showHelp, setShowHelp] = useState(false)

  return (
    <div className="tg-field-row" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <OptionSelector<TableHeightMode>
        name="tableHeightMode"
        label="Height Mode"
        className="tg-table-mode-picker-group"
        value={selected}
        onChange={onChange}
        headerAction={
          <button
            type="button"
            className="tg-btn"
            onClick={() => setShowHelp(true)}
            title="Compare Table Height Modes"
            data-testid="table-height-mode-help-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              height: 22,
              padding: '0 8px',
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--text-secondary)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-xs)',
              transition: 'all 0.15s ease',
            }}
          >
            <TableHeightHelpIcon />
            <span>Compare</span>
          </button>
        }
        options={OPTIONS.map((opt) => ({
          id: opt.id,
          label: opt.title,
          icon: opt.icon,
          badge: opt.badge,
          disabled: sourceMode === 'static' && opt.disabledForStatic,
          disabledBadge: 'Dynamic only',
          description: opt.description,
          testId: `table-height-option-${opt.id}`,
          radioTestId: `table-height-radio-${opt.id}`,
        }))}
      />

      {showHelp && <TableHeightHelpModal onClose={() => setShowHelp(false)} />}
    </div>
  )
}
