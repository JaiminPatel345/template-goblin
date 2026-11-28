import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { OptionSelector } from '../OptionSelector.js'
import { OrientationToggle } from '../Canvas/OrientationToggle.js'
import { AlignButtonGroup } from '../RightPanel/AlignButtonGroup.js'

describe('OptionSelector', () => {
  it('renders column layout with icons, badges, descriptions, and disabled options', () => {
    const html = renderToStaticMarkup(
      <OptionSelector<'a' | 'b'>
        name="test-col"
        label="Mode"
        value="a"
        onChange={vi.fn()}
        options={[
          {
            id: 'a',
            label: 'Option A',
            badge: 'Fast',
            description: 'First choice',
            testId: 'opt-a',
            radioTestId: 'radio-a',
          },
          {
            id: 'b',
            label: 'Option B',
            disabled: true,
            disabledBadge: 'Locked',
            description: 'Second choice',
            testId: 'opt-b',
            radioTestId: 'radio-b',
          },
        ]}
      />,
    )

    expect(html).toContain('Mode')
    expect(html).toContain('Option A')
    expect(html).toContain('Fast')
    expect(html).toContain('First choice')
    expect(html).toContain('data-testid="opt-a"')
    expect(html).toContain('data-testid="radio-a"')
    expect(html).toContain('checked=""')
    expect(html).toContain('disabled=""')
    expect(html).toContain('Locked')
  })

  it('renders row layout with ariaSelectionAttr for OrientationToggle and AlignButtonGroup', () => {
    const orientationHtml = renderToStaticMarkup(
      <OrientationToggle width={595} height={842} onSwap={vi.fn()} />,
    )
    expect(orientationHtml).toContain('tg-option-selector-group')
    expect(orientationHtml).toContain('data-testid="orientation-portrait"')
    expect(orientationHtml).toContain('aria-pressed="true"')
    expect(orientationHtml).toContain('data-testid="orientation-landscape"')
    expect(orientationHtml).toContain('aria-pressed="false"')

    const alignHtml = renderToStaticMarkup(
      <AlignButtonGroup options={['left', 'center', 'right']} value="center" onChange={vi.fn()} />,
    )
    expect(alignHtml).toContain('tg-option-selector-group')
    expect(alignHtml).toContain('Left')
    expect(alignHtml).toContain('Center')
    expect(alignHtml).toContain('Right')
    expect(alignHtml).toContain('aria-pressed="true"')
  })
})
