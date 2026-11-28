import type { ReactNode } from 'react'

/**
 * Single option item configuration for {@link OptionSelector}.
 */
export interface OptionItem<T extends string> {
  id: T
  label: string
  icon?: ReactNode
  badge?: string
  disabled?: boolean
  disabledBadge?: string
  description?: string
  testId?: string
  radioTestId?: string
}

/**
 * Props for {@link OptionSelector}.
 */
export interface OptionSelectorProps<T extends string> {
  options: readonly OptionItem<T>[]
  value: T | null | undefined
  onChange: (value: T) => void
  name: string
  /** Optional header label rendered above the option group. */
  label?: ReactNode
  /** Optional action element rendered opposite the header label (e.g. help/compare button). */
  headerAction?: ReactNode
  /** 'column' for full-width stacked cards (default); 'row' for horizontal side-by-side options. */
  layout?: 'column' | 'row'
  /** 'default' matches full card sizing; 'compact' fits tight sidebar or dialog rows. */
  size?: 'default' | 'compact'
  /** Show the custom circular radio indicator inside each option (default: true). */
  showRadio?: boolean
  /** Accessible group label. */
  ariaLabel?: string
  /** Group ARIA role. Defaults to 'radiogroup'. */
  groupRole?: 'radiogroup' | 'tablist' | 'group'
  /** Selection ARIA attribute placed on each option container for role/test compatibility. */
  ariaSelectionAttr?: 'checked' | 'selected' | 'pressed'
  /** Optional className for the outer group wrapper. */
  className?: string
  /** Optional data-testid for the group container. */
  groupTestId?: string
}

/**
 * Reusable single-selection button/card group matching the Table Height Mode
 * picker design. Adapts to light and dark themes with high-contrast selection
 * state, optional icons, badges, descriptions, and vertical or horizontal layout.
 */
export function OptionSelector<T extends string>({
  options,
  value,
  onChange,
  name,
  label,
  headerAction,
  layout = 'column',
  size = 'default',
  showRadio = true,
  ariaLabel,
  groupRole = 'radiogroup',
  ariaSelectionAttr = 'checked',
  className,
  groupTestId,
}: OptionSelectorProps<T>) {
  const isRow = layout === 'row'
  const isCompact = size === 'compact'
  const radioSize = isCompact ? 13 : 16
  const dotSize = isCompact ? 5 : 6

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: isCompact ? 6 : 8, width: '100%' }}
    >
      {(label || headerAction) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {label && (
            <span
              className="tg-field-label"
              style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}
            >
              {label}
            </span>
          )}
          {headerAction}
        </div>
      )}

      <div
        className={className ? `tg-option-selector-group ${className}` : 'tg-option-selector-group'}
        role={groupRole}
        aria-label={ariaLabel}
        data-testid={groupTestId}
        style={{
          display: 'flex',
          flexDirection: isRow ? 'row' : 'column',
          gap: isCompact ? 4 : 6,
          padding: isCompact ? 4 : 6,
          borderRadius: 8,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {options.map((opt) => {
          const isDisabled = Boolean(opt.disabled)
          const isSelected = value === opt.id
          const badgeText = isDisabled ? opt.disabledBadge : opt.badge

          return (
            <label
              key={opt.id}
              role={groupRole === 'tablist' ? 'tab' : undefined}
              aria-selected={ariaSelectionAttr === 'selected' ? isSelected : undefined}
              aria-pressed={ariaSelectionAttr === 'pressed' ? isSelected : undefined}
              data-testid={opt.testId}
              style={{
                position: 'relative',
                flex: isRow ? 1 : undefined,
                minWidth: isRow ? 0 : undefined,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 4,
                padding: isCompact ? '5px 8px' : '8px 10px',
                borderRadius: 6,
                border: isSelected ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                background: isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                opacity: isDisabled ? 0.45 : 1,
                boxShadow: isSelected ? '0 1px 3px rgba(0, 0, 0, 0.12)' : 'var(--shadow-xs)',
                transition: 'all 0.15s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: isRow && !opt.description && !badgeText ? 'center' : 'flex-start',
                  gap: isCompact ? 5 : 8,
                }}
              >
                {showRadio && (
                  <span
                    style={{
                      width: radioSize,
                      height: radioSize,
                      borderRadius: '50%',
                      border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-strong)'}`,
                      background: isSelected ? 'var(--accent)' : 'var(--bg-elevated)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {isSelected && (
                      <span
                        style={{
                          width: dotSize,
                          height: dotSize,
                          borderRadius: '50%',
                          background: '#ffffff',
                        }}
                      />
                    )}
                  </span>
                )}

                <input
                  type="radio"
                  name={name}
                  value={opt.id}
                  checked={isSelected}
                  disabled={isDisabled}
                  onChange={() => {
                    if (!isDisabled) onChange(opt.id)
                  }}
                  style={{
                    position: 'absolute',
                    opacity: 0,
                    pointerEvents: 'none',
                    width: 0,
                    height: 0,
                  }}
                  data-testid={opt.radioTestId}
                />

                {opt.icon && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                      flexShrink: 0,
                    }}
                  >
                    {opt.icon}
                  </span>
                )}

                <span
                  style={{
                    fontSize: isCompact ? 11 : 12,
                    fontWeight: isSelected ? 600 : 500,
                    color: 'var(--text-primary)',
                    flexGrow: !isRow ? 1 : undefined,
                    lineHeight: 1.25,
                  }}
                >
                  {opt.label}
                </span>

                {badgeText && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: isDisabled ? 500 : isSelected ? 600 : 500,
                      padding: isDisabled ? '1px 5px' : '1px 6px',
                      borderRadius: isDisabled ? 3 : 4,
                      background: isDisabled
                        ? 'var(--bg-tertiary)'
                        : isSelected
                          ? 'var(--accent)'
                          : 'var(--bg-tertiary)',
                      color: isDisabled
                        ? 'var(--text-muted)'
                        : isSelected
                          ? 'var(--text-on-accent)'
                          : 'var(--text-secondary)',
                      border: `1px solid ${!isDisabled && isSelected ? 'var(--accent)' : 'var(--border)'}`,
                      letterSpacing: isDisabled ? undefined : '0.02em',
                      flexShrink: 0,
                    }}
                  >
                    {badgeText}
                  </span>
                )}
              </div>

              {opt.description && (
                <span
                  style={{
                    fontSize: 11,
                    color: isSelected ? 'var(--text-secondary)' : 'var(--text-muted)',
                    lineHeight: 1.35,
                    paddingLeft: showRadio ? (isCompact ? 18 : 24) : 0,
                  }}
                >
                  {opt.description}
                </span>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}
