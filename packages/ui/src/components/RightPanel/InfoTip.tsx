/**
 * InfoTip — hover/click tooltip used across the right-panel forms.
 * Portaled to `document.body` with viewport-clamped positioning, a wider
 * reading box, and conditional scroll buttons shown only when the text
 * exceeds the available viewport height.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const BOX_WIDTH = 340
const VIEWPORT_PADDING = 8
const CLOSE_DELAY_MS = 120

interface AnchorPos {
  top: number
  left: number
  maxHeight: number
  width: number
}

/**
 * Renders an inline info icon whose tooltip adapts to viewport bounds and
 * displays scroll controls only when its text overflows the available height.
 */
export function InfoTip({ text }: { text: string }) {
  const [hoverOpen, setHoverOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [pos, setPos] = useState<AnchorPos | null>(null)
  const [isOverflowing, setIsOverflowing] = useState(false)

  const triggerRef = useRef<HTMLSpanElement | null>(null)
  const boxRef = useRef<HTMLDivElement | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)

  const show = hoverOpen || pinned

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setHoverOpen(false)
    }, CLOSE_DELAY_MS)
  }

  useEffect(() => () => clearCloseTimer(), [])

  useIsomorphicLayoutEffect(() => {
    if (!show || !triggerRef.current || typeof window === 'undefined') return
    const rect = triggerRef.current.getBoundingClientRect()
    const width = Math.min(BOX_WIDTH, Math.max(200, window.innerWidth - VIEWPORT_PADDING * 2))
    const left = Math.min(
      window.innerWidth - width - VIEWPORT_PADDING,
      Math.max(VIEWPORT_PADDING, rect.left + rect.width / 2 - width / 2),
    )

    const spaceAbove = rect.top - VIEWPORT_PADDING - 6
    const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PADDING - 6
    const openAbove = spaceAbove >= spaceBelow

    const availableHeight = Math.max(100, openAbove ? spaceAbove : spaceBelow)
    const maxHeight = Math.min(360, availableHeight)
    const boxHeight = boxRef.current ? Math.min(boxRef.current.scrollHeight, maxHeight) : maxHeight
    const top = openAbove
      ? Math.max(VIEWPORT_PADDING, rect.top - 6 - boxHeight)
      : Math.min(window.innerHeight - VIEWPORT_PADDING - boxHeight, rect.bottom + 6)

    setPos({ top, left, maxHeight, width })
  }, [show, text])

  useIsomorphicLayoutEffect(() => {
    if (!show || !scrollRef.current) {
      setIsOverflowing(false)
      return
    }
    const el = scrollRef.current
    setIsOverflowing(el.scrollHeight > el.clientHeight + 1)
  }, [show, pos, text])

  useEffect(() => {
    if (!show) return
    function onDocDown(e: MouseEvent) {
      const target = e.target as Node | null
      if (!target) return
      if (triggerRef.current?.contains(target) || boxRef.current?.contains(target)) return
      setPinned(false)
      setHoverOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setPinned(false)
        setHoverOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [show])

  const scrollBy = (delta: number) => {
    scrollRef.current?.scrollBy({ top: delta, behavior: 'smooth' })
  }

  const popup =
    show && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={boxRef}
            role="tooltip"
            data-testid="infotip-popover"
            onMouseEnter={() => {
              clearCloseTimer()
              setHoverOpen(true)
            }}
            onMouseLeave={scheduleClose}
            style={{
              position: 'fixed',
              top: pos?.top ?? -9999,
              left: pos?.left ?? -9999,
              width: pos?.width ?? BOX_WIDTH,
              maxHeight: pos?.maxHeight ?? 360,
              display: 'flex',
              flexDirection: 'column',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 8,
              boxShadow: 'var(--shadow-lg)',
              zIndex: 2500,
              color: 'var(--text-primary)',
              fontSize: 12,
              lineHeight: 1.45,
            }}
          >
            <div
              ref={scrollRef}
              data-testid="infotip-scroll-area"
              style={{
                padding: '8px 12px',
                overflowY: 'auto',
                maxHeight: pos ? Math.max(68, pos.maxHeight - (isOverflowing ? 32 : 0)) : 320,
                whiteSpace: 'normal',
                wordBreak: 'break-word',
              }}
            >
              {text}
            </div>
            {isOverflowing && (
              <div
                data-testid="infotip-scroll-controls"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 6,
                  padding: '4px 8px',
                  borderTop: '1px solid var(--border)',
                  background: 'var(--bg-surface)',
                  borderBottomLeftRadius: 8,
                  borderBottomRightRadius: 8,
                  flexShrink: 0,
                }}
              >
                <button
                  type="button"
                  className="tg-btn"
                  aria-label="Scroll tooltip up"
                  data-testid="infotip-scroll-up"
                  onClick={() => scrollBy(-72)}
                  style={{ padding: '2px 8px', fontSize: 11 }}
                >
                  ▲ Up
                </button>
                <button
                  type="button"
                  className="tg-btn"
                  aria-label="Scroll tooltip down"
                  data-testid="infotip-scroll-down"
                  onClick={() => scrollBy(72)}
                  style={{ padding: '2px 8px', fontSize: 11 }}
                >
                  ▼ Down
                </button>
              </div>
            )}
          </div>,
          document.body,
        )
      : null

  return (
    <span
      ref={triggerRef}
      role="button"
      tabIndex={0}
      aria-label="More information"
      aria-expanded={show}
      style={{
        cursor: 'help',
        marginLeft: 4,
        color: 'var(--text-muted)',
        fontSize: 11,
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
      }}
      onMouseEnter={() => {
        clearCloseTimer()
        setHoverOpen(true)
      }}
      onMouseLeave={scheduleClose}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        setPinned((p) => !p)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setPinned((p) => !p)
        }
      }}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
      {popup}
    </span>
  )
}
