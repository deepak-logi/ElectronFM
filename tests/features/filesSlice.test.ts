/// <reference types="jest" />

import reducer, {
  beginCreateFolder,
  cancelCreateFolder,
  createFolder,
  loadDirectory,
  reportError,
  selectItem
} from '../../src/renderer/src/features/filesSlice'
import type { FilesState } from '../../src/renderer/src/features/filesSlice'
import type { DirResult, FileEntry } from '../../src/shared/types'

const item: FileEntry = {
  name: 'notes.txt',
  path: '/a/notes.txt',
  isDirectory: false,
  size: 10,
  modified: 1,
  extension: '.txt'
}

const otherItem: FileEntry = {
  name: 'old.txt',
  path: '/a/old.txt',
  isDirectory: false,
  size: 1,
  modified: 0,
  extension: '.txt'
}

const dir: DirResult = {
  path: '/a',
  parent: '/',
  items: [item],
  breadcrumbs: [{ name: '/', path: '/' }]
}

const loadArg = { path: '/a', showHidden: false }
const createArg = { parentPath: '/a', name: 'notes' }

const base: FilesState = {
  items: [],
  selected: null,
  loading: false,
  error: '',
  requestId: null,
  isCreatingFolder: false
}

describe('filesSlice', () => {
  it('returns the initial state for unknown actions', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual(base)
  })

  it('selects an item', () => {
    const next = reducer(base, selectItem(item))
    expect(next.selected).toEqual(item)
  })

  it('stores a reported error', () => {
    const next = reducer(base, reportError('boom'))
    expect(next.error).toBe('boom')
  })

  it('opens and closes the create-folder row', () => {
    const opened = reducer(base, beginCreateFolder())
    expect(opened.isCreatingFolder).toBe(true)

    const closed = reducer(opened, cancelCreateFolder())
    expect(closed.isCreatingFolder).toBe(false)
  })

  it('marks loadDirectory pending and clears stale view state', () => {
    const prev: FilesState = {
      ...base,
      items: [otherItem],
      selected: otherItem,
      error: 'old error',
      loading: false,
      requestId: 'old'
    }

    const next = reducer(prev, loadDirectory.pending('req-1', loadArg))

    expect(next.loading).toBe(true)
    expect(next.error).toBe('')
    expect(next.selected).toBeNull()
    expect(next.items).toEqual([])
    expect(next.requestId).toBe('req-1')
  })

  it('stores items when loadDirectory fulfills for the active request', () => {
    const prev: FilesState = { ...base, loading: true, requestId: 'req-1' }
    const next = reducer(prev, loadDirectory.fulfilled(dir, 'req-1', loadArg))

    expect(next.items).toEqual(dir.items)
    expect(next.loading).toBe(false)
  })

  it('ignores a stale loadDirectory fulfillment', () => {
    const prev: FilesState = { ...base, loading: true, requestId: 'req-new', items: [otherItem] }
    const next = reducer(prev, loadDirectory.fulfilled(dir, 'req-old', loadArg))

    expect(next).toEqual(prev)
  })

  it('stores the error when loadDirectory rejects for the active request', () => {
    const prev: FilesState = { ...base, loading: true, requestId: 'req-1' }
    const next = reducer(
      prev,
      loadDirectory.rejected(new Error('Permission denied'), 'req-1', loadArg)
    )

    expect(next.error).toBe('Permission denied')
    expect(next.loading).toBe(false)
  })

  it('falls back to Unknown error when a rejection has no message', () => {
    const prev: FilesState = { ...base, loading: true, requestId: 'req-1' }
    const action = loadDirectory.rejected(new Error(), 'req-1', loadArg)
    action.error.message = undefined

    const next = reducer(prev, action)
    expect(next.error).toBe('Unknown error')
  })

  it('ignores a stale loadDirectory rejection', () => {
    const prev: FilesState = { ...base, loading: true, requestId: 'req-new', error: '' }
    const next = reducer(
      prev,
      loadDirectory.rejected(new Error('Permission denied'), 'req-old', loadArg)
    )

    expect(next).toEqual(prev)
  })

  it('clears the error when createFolder is pending', () => {
    const prev: FilesState = { ...base, error: 'old error', isCreatingFolder: true }
    const next = reducer(prev, createFolder.pending('req-1', createArg))

    expect(next.error).toBe('')
    expect(next.isCreatingFolder).toBe(true)
  })

  it('closes the create-folder row when createFolder fulfills', () => {
    const prev: FilesState = { ...base, isCreatingFolder: true }
    const next = reducer(prev, createFolder.fulfilled('/a/notes', 'req-1', createArg))

    expect(next.isCreatingFolder).toBe(false)
  })

  it('keeps the create-folder row open when createFolder rejects', () => {
    const prev: FilesState = { ...base, isCreatingFolder: true }
    const next = reducer(
      prev,
      createFolder.rejected(new Error('A folder with that name already exists'), 'req-1', createArg)
    )

    expect(next.error).toBe('A folder with that name already exists')
    expect(next.isCreatingFolder).toBe(true)
  })
})
