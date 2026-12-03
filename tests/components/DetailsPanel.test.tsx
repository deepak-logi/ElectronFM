/// <reference types="jest" />

import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DetailsPanel from '../../src/renderer/src/components/DetailsPanel'
import type { FileEntry } from '../../src/shared/types'

const file: FileEntry = {
  name: 'notes.txt',
  path: '/a/notes.txt',
  isDirectory: false,
  size: 2048,
  modified: 0,
  extension: '.txt'
}

const folder: FileEntry = {
  name: 'Projects',
  path: '/a/Projects',
  isDirectory: true,
  size: 4096,
  modified: 0,
  extension: ''
}

describe('DetailsPanel', () => {
  it('shows a placeholder when nothing is selected', () => {
    render(<DetailsPanel item={null} onReveal={jest.fn()} />)

    expect(screen.getByText('Select a file to see its details.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Reveal in file manager' })).not.toBeInTheDocument()
  })

  it('shows the file name, type, size, date and path', () => {
    render(<DetailsPanel item={file} onReveal={jest.fn()} />)

    expect(screen.getByRole('heading', { name: 'notes.txt' })).toBeInTheDocument()
    expect(screen.getByText('TXT')).toBeInTheDocument()
    expect(screen.getByText('2.0 KB')).toBeInTheDocument()
    expect(screen.getByText(new Date(0).toLocaleString())).toBeInTheDocument()
    expect(screen.getByTitle(file.path)).toHaveTextContent(file.path)
  })

  it('shows Folder as the type and a dash for folder size', () => {
    render(<DetailsPanel item={folder} onReveal={jest.fn()} />)

    expect(screen.getByText('Folder')).toBeInTheDocument()
    expect(screen.getByText('-')).toBeInTheDocument()
  })

  it('reveals the selected path', async () => {
    const user = userEvent.setup()
    const onReveal = jest.fn()

    render(<DetailsPanel item={file} onReveal={onReveal} />)
    await user.click(screen.getByRole('button', { name: 'Reveal in file manager' }))

    expect(onReveal).toHaveBeenCalledWith(file.path)
  })
})
