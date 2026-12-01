/// <reference types="jest" />

import reducer, {
  setSystemAccent,
  setThemeFamily,
  toggleHidden
} from '../../src/renderer/src/features/settingsSlice'
import type { SettingsState } from '../../src/renderer/src/features/settingsSlice'

const base: SettingsState = {
  showHidden: false,
  themeFamily: 'default',
  systemAccent: null
}

describe('settingsSlice', () => {
  it('returns the initial state for unknown actions', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual(base)
  })

  it('toggles showHidden on and off', () => {
    const shown = reducer(base, toggleHidden())
    expect(shown.showHidden).toBe(true)

    const hidden = reducer(shown, toggleHidden())
    expect(hidden.showHidden).toBe(false)
  })

  it('sets themeFamily', () => {
    const next = reducer(base, setThemeFamily('catppuccin'))
    expect(next.themeFamily).toBe('catppuccin')
  })

  it('sets and clears systemAccent', () => {
    const set = reducer(base, setSystemAccent('#ff0000'))
    expect(set.systemAccent).toBe('#ff0000')

    const cleared = reducer(set, setSystemAccent(null))
    expect(cleared.systemAccent).toBeNull()
  })
})
