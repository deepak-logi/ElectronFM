/// <reference types="jest" />

import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FileItem from '../../src/renderer/src/components/FileItem'
import type { FileEntry } from '../../src/shared/types'

const file: FileEntry = {
  name: 'notes.txt',
  path: '/a/notes.txt',
  isDirectory: false,
  size: 10,
  modified: 1,
  extension: '.txt'
}

const folder: FileEntry = {
  name: 'Projects',
  path: '/a/Projects',
  isDirectory: true,
  size: 0,
  modified: 1,
  extension: ''
}

const baseProps = {
  item: file,
  isSelected: false,
  onSelect: jest.fn(),
  onOpen: jest.fn(),
  onShowMenu: jest.fn()
}

describe('FileItem', () => {
  it('renders the item name as a listbox option', () => {
    render(<FileItem {...baseProps} />)

    const option = screen.getByRole('option', { name: 'notes.txt' })
    expect(option).toBeInTheDocument()
    expect(option).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByTitle('notes.txt')).toHaveTextContent('notes.txt')
  })

  it('reflects the selected state', () => {
    render(<FileItem {...baseProps} isSelected />)

    const option = screen.getByRole('option', { name: 'notes.txt' })
    expect(option).toHaveAttribute('aria-selected', 'true')
    expect(option).toHaveClass('file-item--selected')
  })

  it('selects on click', async () => {
    const user = userEvent.setup()
    const onSelect = jest.fn()

    render(<FileItem {...baseProps} onSelect={onSelect} />)
    await user.click(screen.getByRole('option', { name: 'notes.txt' }))

    expect(onSelect).toHaveBeenCalledWith(file)
  })

  it('opens on double click', async () => {
    const user = userEvent.setup()
    const onOpen = jest.fn()

    render(<FileItem {...baseProps} onOpen={onOpen} />)
    await user.dblClick(screen.getByRole('option', { name: 'notes.txt' }))

    expect(onOpen).toHaveBeenCalledWith(file)
  })

  it('opens on Enter', async () => {
    const user = userEvent.setup()
    const onOpen = jest.fn()

    render(<FileItem {...baseProps} onOpen={onOpen} />)
    const option = screen.getByRole('option', { name: 'notes.txt' })
    option.focus()
    await user.keyboard('{Enter}')

    expect(onOpen).toHaveBeenCalledWith(file)
  })

  it('opens folders on double click too', async () => {
    const user = userEvent.setup()
    const onOpen = jest.fn()

    render(<FileItem {...baseProps} item={folder} onOpen={onOpen} />)
    await user.dblClick(screen.getByRole('option', { name: 'Projects' }))

    expect(onOpen).toHaveBeenCalledWith(folder)
  })

  it('sends the context-menu target on right click', () => {
    const onShowMenu = jest.fn()

    render(<FileItem {...baseProps} onShowMenu={onShowMenu} />)
    fireEvent.contextMenu(screen.getByRole('option', { name: 'notes.txt' }))

    expect(onShowMenu).toHaveBeenCalledWith({ path: file.path, isDirectory: false })
  })

  it('marks folders as directories in the context-menu target', () => {
    const onShowMenu = jest.fn()

    render(<FileItem {...baseProps} item={folder} onShowMenu={onShowMenu} />)
    fireEvent.contextMenu(screen.getByRole('option', { name: 'Projects' }))

    expect(onShowMenu).toHaveBeenCalledWith({ path: folder.path, isDirectory: true })
  })
})
