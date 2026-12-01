// Loads the window.fileApi declaration; needed because the editor doesn't see tsconfig.test.json.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./src/preload/index.d.ts" />
import '@testing-library/jest-dom'

beforeEach(() => {
  const unsub = () => () => {}
  window.fileApi = {
    getHomeDir: jest.fn().mockResolvedValue('/Users/test'),
    readDir: jest.fn().mockResolvedValue({
      path: '/Users/test',
      parent: '/Users',
      items: [],
      breadcrumbs: []
    }),
    openPath: jest.fn().mockResolvedValue(undefined),
    getAccentColor: jest.fn().mockResolvedValue(null),
    onAccentColorChanged: jest.fn(unsub),
    showItemInFolder: jest.fn().mockResolvedValue(undefined),
    showContextMenu: jest.fn().mockResolvedValue(undefined),
    createFolder: jest.fn().mockResolvedValue('/Users/test/New Folder'),
    onNewFolderRequested: jest.fn(unsub)
  } as Window['fileApi']
  localStorage.clear()
})
