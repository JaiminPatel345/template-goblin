import { create } from 'zustand'

const MAX_RECENT_COLORS = 5
const HEX_RE = /^#[0-9a-fA-F]{6}$/

/**
 * Shared UI state for all {@link ColorPickerPopover} and {@link NullableColorInput}
 * instances across the playground. Keeps recently chosen colors synchronized
 * and ensures at most one color popover is open at any moment.
 */
export interface ColorStoreState {
  recentColors: string[]
  activePickerId: string | null
  addRecentColor: (hex: string) => void
  setActivePickerId: (id: string | null) => void
}

/**
 * Zustand store backing shared color selection state across the playground.
 */
export const useColorStore = create<ColorStoreState>((set) => ({
  recentColors: [],
  activePickerId: null,
  addRecentColor: (hex: string) => {
    const normalized = hex.trim().toLowerCase()
    if (!HEX_RE.test(normalized)) return
    set((state) => {
      if (state.recentColors[0] === normalized) return state
      const filtered = state.recentColors.filter((c) => c !== normalized)
      return { recentColors: [normalized, ...filtered].slice(0, MAX_RECENT_COLORS) }
    })
  },
  setActivePickerId: (id: string | null) => set({ activePickerId: id }),
}))
