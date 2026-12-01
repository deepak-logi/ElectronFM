/// <reference types="jest" />
import reducer, {
  goBack,
  navigate,
  selectCanGoBack,
  selectCanGoUp,
  setCurrentPath
} from '../../src/renderer/src/features/navigationSlice'
import type { NavigationState } from '../../src/renderer/src/features/navigationSlice'
import { loadDirectory } from '../../src/renderer/src/features/filesSlice'
import type { DirResult } from '../../src/shared/types'

const dir: DirResult = {
  path: '/a',
  parent: '/',
  items: [],
  breadcrumbs: [
    { name: '/', path: '/' },
    { name: 'a', path: '/a' }
  ]
}

const loadArg = { path: '/a', showHidden: false }

const base: NavigationState = {
  currentPath: '',
  parentPath: null,
  history: [],
  breadcrumbs: [],
  requestId: null
}

describe('navigationSlice', () => {
  it('returns the initial state for unknown actions', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual(base)
  })

  it('sets the current path without touching history', () => {
    const prev: NavigationState = { ...base, currentPath: '/old', history: ['/prev'] }
    const next = reducer(prev, setCurrentPath('/a'))

    expect(next.currentPath).toBe('/a')
    expect(next.history).toEqual(['/prev'])
  })

  it('navigates by pushing the current path into history', () => {
    const prev: NavigationState = { ...base, currentPath: '/a' }
    const next = reducer(prev, navigate('/b'))

    expect(next.currentPath).toBe('/b')
    expect(next.history).toEqual(['/a'])
  })

  it('does not push empty currentPath into history on first navigate', () => {
    const next = reducer(base, navigate('/a'))

    expect(next.currentPath).toBe('/a')
    expect(next.history).toEqual([])
  })

  it('goes back by popping the last history entry', () => {
    const prev: NavigationState = { ...base, currentPath: '/b', history: ['/', '/a'] }
    const next = reducer(prev, goBack())

    expect(next.currentPath).toBe('/a')
    expect(next.history).toEqual(['/'])
  })

  it('does nothing when going back with empty history', () => {
    const prev: NavigationState = { ...base, currentPath: '/a' }
    const next = reducer(prev, goBack())

    expect(next).toEqual(prev)
  })

  it('selectCanGoBack reflects history', () => {
    expect(selectCanGoBack({ navigation: base })).toBe(false)
    expect(selectCanGoBack({ navigation: { ...base, history: ['/a'] } })).toBe(true)
  })

  it('selectCanGoUp reflects parentPath', () => {
    expect(selectCanGoUp({ navigation: base })).toBe(false)
    expect(selectCanGoUp({ navigation: { ...base, parentPath: '/' } })).toBe(true)
  })

  it('clears breadcrumbs and records requestId on loadDirectory.pending', () => {
    const prev: NavigationState = {
      ...base,
      breadcrumbs: [{ name: 'old', path: '/old' }]
    }
    const next = reducer(prev, loadDirectory.pending('req-1', loadArg))

    expect(next.requestId).toBe('req-1')
    expect(next.breadcrumbs).toEqual([])
  })

  it('stores parent and breadcrumbs on matching loadDirectory.fulfilled', () => {
    const prev: NavigationState = { ...base, requestId: 'req-1' }
    const next = reducer(prev, loadDirectory.fulfilled(dir, 'req-1', loadArg))

    expect(next.parentPath).toBe('/')
    expect(next.breadcrumbs).toEqual(dir.breadcrumbs)
  })

  it('ignores stale loadDirectory.fulfilled responses', () => {
    const prev: NavigationState = {
      ...base,
      requestId: 'req-new',
      parentPath: '/old-parent',
      breadcrumbs: [{ name: 'old', path: '/old' }]
    }
    const next = reducer(prev, loadDirectory.fulfilled(dir, 'req-old', loadArg))

    expect(next).toEqual(prev)
  })
})
