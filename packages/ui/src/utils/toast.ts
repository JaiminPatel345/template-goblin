const TOAST_ELEMENT_ID = 'tg-floating-toast'
const DEFAULT_TOAST_DURATION_MS = 4500

export type ToastVariant = 'error' | 'success' | 'info'

let dismissTimer: ReturnType<typeof setTimeout> | null = null

/**
 * Show a floating notification using the `.tg-toast` styles in `App.css`.
 * Safe to call in SSR/Node unit-test environments (no-op when `document` is absent).
 */
export function showToast(
  message: string,
  variant: ToastVariant = 'error',
  durationMs: number = DEFAULT_TOAST_DURATION_MS,
): void {
  if (typeof document === 'undefined' || !document.body) return

  if (dismissTimer !== null) {
    clearTimeout(dismissTimer)
    dismissTimer = null
  }
  document.getElementById(TOAST_ELEMENT_ID)?.remove()

  const toast = document.createElement('div')
  toast.id = TOAST_ELEMENT_ID
  const variantClass =
    variant === 'error' ? ' tg-toast--error' : variant === 'success' ? ' tg-toast--success' : ''
  toast.className = `tg-toast${variantClass}`
  toast.setAttribute('role', variant === 'error' ? 'alert' : 'status')
  toast.setAttribute('data-testid', 'floating-toast')
  toast.style.display = 'flex'
  toast.style.alignItems = 'center'
  toast.style.gap = '10px'
  toast.style.maxWidth = '380px'
  toast.style.color = 'var(--text-primary)'

  const text = document.createElement('span')
  text.textContent = message
  text.style.flex = '1'

  const close = document.createElement('button')
  close.type = 'button'
  close.textContent = '×'
  close.setAttribute('aria-label', 'Dismiss notification')
  close.style.cssText =
    'background:transparent;border:none;color:inherit;font-size:16px;line-height:1;cursor:pointer;padding:0 2px;'
  close.onclick = () => {
    if (dismissTimer !== null) {
      clearTimeout(dismissTimer)
      dismissTimer = null
    }
    toast.remove()
  }

  toast.append(text, close)
  document.body.appendChild(toast)

  dismissTimer = setTimeout(() => {
    dismissTimer = null
    toast.remove()
  }, durationMs)
}
