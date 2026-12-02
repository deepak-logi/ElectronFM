// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../../src/preload/index.d.ts" />
/// <reference types="jest" />

import { configureStore } from '@reduxjs/toolkit'
import filesReducer, {
  beginCreateFolder,
  createFolder,
  loadDirectory,
  reportError
} from '../../src/renderer/src/features/filesSlice'
import type { DirResult } from '../../src/shared/types'

const makeStore = () => configureStore({ reducer: { files: filesReducer } })

const dir: DirResult = {
  path: '/a',
  parent: '/',
  items: [],
  breadcrumbs: [{ name: '/', path: '/' }]
}

const oldDir: DirResult = {
  path: '/old',
  parent: '/',
  items: [],
  breadcrumbs: [{ name: 'old', path: '/old' }]
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((r) => {
    resolve = r
  })
  return { promise, resolve }
}

describe('loadDirectory thunk', () => {
  it('calls readDir and stores the result', async () => {
    const readDir = jest.mocked(window.fileApi.readDir)
    readDir.mockResolvedValueOnce(dir)

    const store = makeStore()
    const result = await store.dispatch(loadDirectory({ path: '/a', showHidden: false })).unwrap()

    expect(result).toEqual(dir)
    expect(readDir).toHaveBeenCalledWith('/a', false)
    expect(store.getState().files.items).toEqual(dir.items)
    expect(store.getState().files.loading).toBe(false)
    expect(store.getState().files.error).toBe('')
  })

  it('passes showHidden through to the bridge', async () => {
    const readDir = jest.mocked(window.fileApi.readDir)
    readDir.mockResolvedValueOnce(dir)

    const store = makeStore()
    await store.dispatch(loadDirectory({ path: '/a', showHidden: true }))

    expect(readDir).toHaveBeenCalledWith('/a', true)
  })

  it('marks loading while the read is in flight', async () => {
    const readDir = jest.mocked(window.fileApi.readDir)
    const pending = deferred<DirResult>()
    readDir.mockImplementationOnce(() => pending.promise)

    const store = makeStore()
    const result = store.dispatch(loadDirectory({ path: '/a', showHidden: false }))

    expect(store.getState().files.loading).toBe(true)
    expect(store.getState().files.items).toEqual([])

    pending.resolve(dir)
    await result

    expect(store.getState().files.loading).toBe(false)
  })

  it('exposes a failed read through unwrap and error state', async () => {
    const readDir = jest.mocked(window.fileApi.readDir)
    readDir.mockRejectedValueOnce(new Error('Permission denied'))

    const store = makeStore()
    await expect(
      store.dispatch(loadDirectory({ path: '/a', showHidden: false })).unwrap()
    ).rejects.toMatchObject({ message: 'Permission denied' })

    expect(store.getState().files.error).toBe('Permission denied')
    expect(store.getState().files.loading).toBe(false)
  })

  it('records a failed read in state even without unwrap', async () => {
    const readDir = jest.mocked(window.fileApi.readDir)
    readDir.mockRejectedValueOnce(new Error('Permission denied'))

    const store = makeStore()
    await store.dispatch(loadDirectory({ path: '/a', showHidden: false }))

    expect(store.getState().files.error).toBe('Permission denied')
  })

  it('keeps the newest result when an older read resolves late', async () => {
    const readDir = jest.mocked(window.fileApi.readDir)
    const slow = deferred<DirResult>()
    readDir.mockImplementationOnce(() => slow.promise).mockResolvedValueOnce(dir)

    const store = makeStore()
    const first = store.dispatch(loadDirectory({ path: '/old', showHidden: false }))
    const second = store.dispatch(loadDirectory({ path: '/a', showHidden: false }))

    await second
    expect(store.getState().files.items).toEqual(dir.items)

    slow.resolve(oldDir)
    await first

    expect(store.getState().files.items).toEqual(dir.items)
  })
})

describe('createFolder thunk', () => {
  it('calls createFolder and closes the input row', async () => {
    const create = jest.mocked(window.fileApi.createFolder)
    create.mockResolvedValueOnce('/a/Notes')

    const store = makeStore()
    store.dispatch(beginCreateFolder())
    const result = await store
      .dispatch(createFolder({ parentPath: '/a', name: 'Notes' }))
      .unwrap()

    expect(result).toBe('/a/Notes')
    expect(create).toHaveBeenCalledWith('/a', 'Notes')
    expect(store.getState().files.isCreatingFolder).toBe(false)
    expect(store.getState().files.error).toBe('')
  })

  it('clears a previous error while the request is in flight', async () => {
    const create = jest.mocked(window.fileApi.createFolder)
    const pending = deferred<string>()
    create.mockImplementationOnce(() => pending.promise)

    const store = makeStore()
    store.dispatch(beginCreateFolder())
    store.dispatch(reportError('old error'))

    const result = store.dispatch(createFolder({ parentPath: '/a', name: 'Notes' }))

    expect(store.getState().files.error).toBe('')
    expect(store.getState().files.isCreatingFolder).toBe(true)

    pending.resolve('/a/Notes')
    await result
  })

  it('keeps the input row open and records the error on failure', async () => {
    const create = jest.mocked(window.fileApi.createFolder)
    create.mockRejectedValueOnce(new Error('A folder with that name already exists'))

    const store = makeStore()
    store.dispatch(beginCreateFolder())

    await expect(
      store.dispatch(createFolder({ parentPath: '/a', name: 'Notes' })).unwrap()
    ).rejects.toMatchObject({ message: 'A folder with that name already exists' })

    expect(store.getState().files.error).toBe('A folder with that name already exists')
    expect(store.getState().files.isCreatingFolder).toBe(true)
  })
})
