import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { InfoTip } from '../InfoTip.js'

describe('InfoTip', () => {
  it('renders an accessible info trigger icon', () => {
    const html = renderToStaticMarkup(<InfoTip text="Resize the field rectangle on the canvas." />)
    expect(html).toContain('aria-label="More information"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('<svg')
  })
})
