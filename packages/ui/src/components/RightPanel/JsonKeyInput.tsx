import { useEffect, useMemo, useRef, useState } from 'react'
import { isSafeKey } from '@template-goblin/types'
import { useTemplateStore } from '../../store/templateStore.js'
import { collectUsedJsonKeys, resolveUniqueJsonKey } from '../../utils/jsonKeyUniqueness.js'
import { showToast } from '../../utils/toast.js'

export interface JsonKeyInputProps {
  id?: string
  prefix?: string
  value: string
  fieldId: string
  kind: 'source' | 'hyperlink'
  onCommit: (nextKey: string) => void
  onClear?: () => void
  placeholder?: string
  testId?: string
  errorTestId?: string
}

/**
 * Reusable JSON Key input with global uniqueness validation across all field
 * types, header/footer bands, and dynamic hyperlinks (#205).
 *
 * Allows free typing while showing an inline warning on collision, and
 * auto-resolves to `<typedKey><n>` with a floating `.tg-toast` on blur if
 * left unresolved.
 */
export function JsonKeyInput({
  id,
  prefix,
  value,
  fieldId,
  kind,
  onCommit,
  onClear,
  placeholder,
  testId,
  errorTestId = 'jsonkey-warning',
}: JsonKeyInputProps) {
  const fields = useTemplateStore((s) => s.fields)
  const headerFields = useTemplateStore((s) => s.header?.fields)
  const footerFields = useTemplateStore((s) => s.footer?.fields)

  const [draft, setDraft] = useState(value)
  const [warning, setWarning] = useState<string | null>(null)
  const isFocusedRef = useRef(false)

  useEffect(() => {
    if (!isFocusedRef.current) {
      setDraft(value)
      setWarning(null)
    }
  }, [value, fieldId])

  const usedKeys = useMemo(
    () => collectUsedJsonKeys(fields, headerFields ?? [], footerFields ?? [], { fieldId, kind }),
    [fields, headerFields, footerFields, fieldId, kind],
  )

  function stripPrefix(raw: string): string {
    if (prefix && raw.startsWith(prefix)) {
      return raw.slice(prefix.length)
    }
    return raw
  }

  function handleChange(raw: string) {
    const cleaned = stripPrefix(raw)
    setDraft(cleaned)

    const trimmed = cleaned.trim()
    if (trimmed === '') {
      setWarning(onClear ? null : 'JSON key cannot be empty.')
      return
    }
    if (!isSafeKey(trimmed)) {
      setWarning('Key must match /^[A-Za-z_][A-Za-z0-9_]*$/ and not be a reserved name.')
      return
    }
    const existingOwner = usedKeys.get(trimmed)
    if (existingOwner) {
      const nextAvailable = resolveUniqueJsonKey(trimmed, usedKeys)
      setWarning(
        `Key "${trimmed}" is already used by ${existingOwner}. Change it or it will be updated to "${nextAvailable}".`,
      )
      return
    }

    setWarning(null)
    onCommit(trimmed)
  }

  function handleBlur() {
    isFocusedRef.current = false
    const trimmed = draft.trim()
    if (trimmed === '') {
      if (onClear) {
        setWarning(null)
        onClear()
      } else {
        setDraft(value)
        setWarning(null)
      }
      return
    }
    if (!isSafeKey(trimmed)) {
      if (!onClear) {
        setDraft(value)
        setWarning(null)
      }
      return
    }
    if (usedKeys.has(trimmed)) {
      const resolved = resolveUniqueJsonKey(trimmed, usedKeys)
      setDraft(resolved)
      setWarning(null)
      onCommit(resolved)
      showToast(`Key "${trimmed}" already exists — your key is "${resolved}".`, 'info')
      return
    }
    setWarning(null)
    if (trimmed !== value) {
      onCommit(trimmed)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {prefix && (
          <span style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>{prefix}</span>
        )}
        <input
          id={id}
          className="tg-input"
          type="text"
          value={draft}
          placeholder={placeholder}
          spellCheck={false}
          data-testid={testId}
          onFocus={() => {
            isFocusedRef.current = true
          }}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
        />
      </div>
      {warning && (
        <div
          role="alert"
          data-testid={errorTestId}
          style={{ fontSize: 11, color: 'var(--error)', lineHeight: 1.35 }}
        >
          {warning}
        </div>
      )}
    </div>
  )
}
