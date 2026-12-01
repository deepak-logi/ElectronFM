import { formatSize } from '../../src/renderer/src/utils/format'

describe('formatSize', () => {
  it('keeps sub-KB values unchanged', () => {
    expect(formatSize(0)).toBe('0 B')
    expect(formatSize(1023)).toBe('1023 B')
  })
  it('uses one decimal place for KB', () => {
    expect(formatSize(1024)).toBe('1.0 KB')
    expect(formatSize(1536)).toBe('1.5 KB')
  })
  it('walks up to MB', () => {
    expect(formatSize(1024 * 1024)).toBe('1.0 MB')
  })
})
