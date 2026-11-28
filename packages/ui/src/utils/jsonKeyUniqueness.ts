import type { FieldDefinition } from '@template-goblin/types'
import { isSafeKey } from '@template-goblin/types'

export interface JsonKeyExclude {
  fieldId: string
  kind: 'source' | 'hyperlink'
}

/**
 * Collect all dynamic `jsonKey`s currently in use across body, header, and
 * footer fields (covering both `field.source.jsonKey` and dynamic
 * `field.hyperlink.jsonKey`).
 *
 * Returns a map from `jsonKey` to a human-readable owner label so inline
 * collision warnings can identify which element already owns the key.
 */
export function collectUsedJsonKeys(
  fields: readonly FieldDefinition[],
  headerFields: readonly FieldDefinition[] = [],
  footerFields: readonly FieldDefinition[] = [],
  exclude?: JsonKeyExclude,
): Map<string, string> {
  const used = new Map<string, string>()
  const all = [...fields, ...headerFields, ...footerFields]

  for (const field of all) {
    const rawLabel = field.label?.trim() ?? ''
    const hasCustomLabel = rawLabel.length > 0 && rawLabel.toLowerCase() !== field.type
    const elementDesc = hasCustomLabel ? `"${rawLabel}" (${field.type})` : `a ${field.type} element`
    if (
      field.source?.mode === 'dynamic' &&
      field.source.jsonKey &&
      !(exclude && exclude.fieldId === field.id && exclude.kind === 'source')
    ) {
      if (!used.has(field.source.jsonKey)) {
        used.set(field.source.jsonKey, elementDesc)
      }
    }
    if (
      field.hyperlink?.mode === 'dynamic' &&
      field.hyperlink.jsonKey &&
      !(exclude && exclude.fieldId === field.id && exclude.kind === 'hyperlink')
    ) {
      if (!used.has(field.hyperlink.jsonKey)) {
        used.set(field.hyperlink.jsonKey, `a link on ${elementDesc}`)
      }
    }
  }

  return used
}

/**
 * Resolve a colliding `baseKey` to the lowest available `<baseKey><n>`
 * (`n = 1, 2, 3, ...`) that is not present in `usedKeys` and passes `isSafeKey`.
 */
export function resolveUniqueJsonKey(
  baseKey: string,
  usedKeys: ReadonlyMap<string, unknown> | ReadonlySet<string>,
): string {
  const trimmed = baseKey.trim()
  const prefix = trimmed || 'key'
  let n = 1
  while (usedKeys.has(`${prefix}${n}`) || !isSafeKey(`${prefix}${n}`)) {
    n++
  }
  return `${prefix}${n}`
}
