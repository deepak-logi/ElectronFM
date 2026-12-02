/// <reference types="jest" />

import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FileList from '../../src/renderer/src/components/FileList'
import type { FileEntry } from '../../src/shared/types'

const first: FileEntry = {
  name: 'notes.txt',
  path: '/a/notes.txt',
  isDirectory: false,
  size: 10,
  modified: 1,
  extension: '.txt'
}

const second: FileEntry = {
  name: 'Projects',
  path: '/a/Projects',
  isDirectory: true,
  size: 0,
  modified: 1,
  extension: ''
}

const baseProps = {
  items: [first, second],
  selected: null,
  isCreating: false,
  onCreate: jest.fn(),
  onCancel: jest.fn(),
  onSelect: jest.fn(),
  onOpen: jest.fn(),
  onShowMenu: jest.fn()
}

describe('FileList', () => {
  it('renders every item as a listbox option', () => {
    render(<FileList {...baseProps} />)

    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(2)
    expect(screen.getByRole('option', { name: 'notes.txt' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Projects' })).toBeInTheDocument()
  })

  it('shows the empty state for an empty folder', () => {
    render(<FileList {...baseProps} items={[]} />)

    expect(screen.getByText('This folder is empty.')).toBeInTheDocument()
    expect(screen.queryAllByRole('option')).toHaveLength(0)
  })

  it('shows the new-folder input in an empty folder while creating', () => {
    render(<FileList {...baseProps} items={[]} isCreating />)

    expect(screen.getByRole('textbox', { name: 'New folder name' })).toBeInTheDocument()
    expect(screen.queryByText('This folder is empty.')).not.toBeInTheDocument()
  })

  it('marks only the selected item', () => {
    render(<FileList {...baseProps} selected={first} />)

    expect(screen.getByRole('option', { name: 'notes.txt' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(screen.getByRole('option', { name: 'Projects' })).toHaveAttribute(
      'aria-selected',
      'false'
    )
  })

  it('forwards selection, open and context-menu events', async () => {
    const user = userEvent.setup()
    const onSelect = jest.fn()
    const onOpen = jest.fn()
    const onShowMenu = jest.fn()

    render(
      <FileList
        {...baseProps}
        onSelect={onSelect}
        onOpen={onOpen}
        onShowMenu={onShowMenu}
      />
    )

    await user.click(screen.getByRole('option', { name: 'notes.txt' }))
    await user.dblClick(screen.getByRole('option', { name: 'Projects' }))
    fireEvent.contextMenu(screen.getByRole('option', { name: 'notes.txt' }))

    expect(onSelect).toHaveBeenCalledWith(first)
    expect(onOpen).toHaveBeenCalledWith(second)
    expect(onShowMenu).toHaveBeenCalledWith({ path: first.path, isDirectory: false })
  })

  it('forwards create and cancel events from the new-folder row', async () => {
    const user = userEvent.setup()
    const onCreate = jest.fn()
    const onCancel = jest.fn()

    render(
      <FileList {...baseProps} items={[]} isCreating onCreate={onCreate} onCancel={onCancel} />
    )

    const input = screen.getByRole('textbox', { name: 'New folder name' })
    await user.type(input, 'Notes{Enter}')

    expect(onCreate).toHaveBeenCalledWith('Notes')

    await user.type(input, '{Escape}')
    expect(onCancel).toHaveBeenCalled()
  })
})
