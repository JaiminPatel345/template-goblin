import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { JsonKeyInput } from '../JsonKeyInput.js'

describe('JsonKeyInput', () => {
  it('renders prefix and current key value', () => {
    const html = renderToStaticMarkup(
      <JsonKeyInput
        prefix="texts."
        value="student_name"
        fieldId="f1"
        kind="source"
        testId="text-json-key"
        onCommit={vi.fn()}
      />,
    )
    expect(html).toContain('texts.')
    expect(html).toContain('value="student_name"')
    expect(html).toContain('data-testid="text-json-key"')
  })
})
