import { describe, it, expect, beforeEach } from 'vitest'
import { useColorStore } from '../colorStore.js'

describe('useColorStore', () => {
  beforeEach(() => {
    useColorStore.setState({ recentColors: [], activePickerId: null })
  })

  it('tracks up to 5 normalized recent colors in most-recent-first order', () => {
    const { addRecentColor } = useColorStore.getState()
    addRecentColor('#FF0000')
    addRecentColor('#00FF00')
    addRecentColor('#0000FF')
    addRecentColor('#112233')
    addRecentColor('#445566')
    addRecentColor('#778899')

    expect(useColorStore.getState().recentColors).toEqual([
      '#778899',
      '#445566',
      '#112233',
      '#0000ff',
      '#00ff00',
    ])

    // Re-selecting an existing color promotes it to the front without duplicating
    addRecentColor('#112233')
    expect(useColorStore.getState().recentColors).toEqual([
      '#112233',
      '#778899',
      '#445566',
      '#0000ff',
      '#00ff00',
    ])
  })

  it('ignores invalid hex strings', () => {
    const { addRecentColor } = useColorStore.getState()
    addRecentColor('not-a-hex')
    addRecentColor('#123')
    expect(useColorStore.getState().recentColors).toEqual([])
  })

  it('shares activePickerId so only one popover is open at a time', () => {
    const { setActivePickerId } = useColorStore.getState()
    setActivePickerId('picker-1')
    expect(useColorStore.getState().activePickerId).toBe('picker-1')
    setActivePickerId('picker-2')
    expect(useColorStore.getState().activePickerId).toBe('picker-2')
    setActivePickerId(null)
    expect(useColorStore.getState().activePickerId).toBeNull()
  })
})
