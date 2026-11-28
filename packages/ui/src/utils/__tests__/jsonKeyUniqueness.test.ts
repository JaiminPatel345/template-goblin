import { describe, expect, it } from 'vitest'
import type { FieldDefinition } from '@template-goblin/types'
import { createDefaultField } from '../defaults.js'
import { collectUsedJsonKeys, resolveUniqueJsonKey } from '../jsonKeyUniqueness.js'

function textField(id: string, jsonKey: string): FieldDefinition {
  const base = createDefaultField('text', {
    id,
    pageId: null,
    x: 0,
    y: 0,
    width: 100,
    height: 20,
    zIndex: 1,
  })
  return {
    ...base,
    label: id,
    source: { mode: 'dynamic', jsonKey, required: true, placeholder: null },
  }
}

function imageField(id: string, jsonKey: string, hyperlinkKey?: string): FieldDefinition {
  const base = createDefaultField('image', {
    id,
    pageId: null,
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    zIndex: 1,
  })
  return {
    ...base,
    label: id,
    source: { mode: 'dynamic', jsonKey, required: true, placeholder: null },
    ...(hyperlinkKey ? { hyperlink: { mode: 'dynamic', jsonKey: hyperlinkKey } } : {}),
  }
}

describe('jsonKeyUniqueness', () => {
  it('collects keys across all field types, header/footer bands, and dynamic hyperlinks', () => {
    const used = collectUsedJsonKeys(
      [textField('t1', 'title'), imageField('i1', 'logo', 'logo_url')],
      [textField('h1', 'header_note')],
      [textField('f1', 'footer_note')],
    )
    expect([...used.keys()]).toEqual(['title', 'logo', 'logo_url', 'header_note', 'footer_note'])
  })

  it('excludes only the specified field and kind when editing', () => {
    const used = collectUsedJsonKeys(
      [textField('t1', 'title'), imageField('i1', 'logo', 'logo_url')],
      [],
      [],
      { fieldId: 'i1', kind: 'hyperlink' },
    )
    expect(used.has('logo')).toBe(true)
    expect(used.has('logo_url')).toBe(false)
  })

  it('resolves colliding keys to the next available numeric suffix', () => {
    const used = new Set(['title', 'title1', 'title2'])
    expect(resolveUniqueJsonKey('title', used)).toBe('title3')
    expect(resolveUniqueJsonKey('name', used)).toBe('name1')
  })
})
