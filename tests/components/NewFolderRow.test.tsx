/// <reference types="jest" />

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewFolderRow from '../../src/renderer/src/components/NewFolderRow'

const baseProps = {
  onCreate: jest.fn(),
  onCancel: jest.fn()
}

describe('NewFolderRow', () => {
  it('focuses the input on mount', () => {
    render(<NewFolderRow {...baseProps} />)

    expect(screen.getByRole('textbox', { name: 'New folder name' })).toHaveFocus()
  })

  it('commits the trimmed name on Enter', async () => {
    const user = userEvent.setup()
    const onCreate = jest.fn()

    render(<NewFolderRow {...baseProps} onCreate={onCreate} />)
    await user.type(screen.getByRole('textbox', { name: 'New folder name' }), '  Notes  ')
    await user.keyboard('{Enter}')

    expect(onCreate).toHaveBeenCalledWith('Notes')
    expect(onCreate).toHaveBeenCalledTimes(1)
  })

  it('cancels on Enter when the name is blank', async () => {
    const user = userEvent.setup()
    const onCreate = jest.fn()
    const onCancel = jest.fn()

    render(<NewFolderRow {...baseProps} onCreate={onCreate} onCancel={onCancel} />)
    await user.type(screen.getByRole('textbox', { name: 'New folder name' }), '   ')
    await user.keyboard('{Enter}')

    expect(onCreate).not.toHaveBeenCalled()
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('cancels on Escape', async () => {
    const user = userEvent.setup()
    const onCancel = jest.fn()

    render(<NewFolderRow {...baseProps} onCancel={onCancel} />)
    await user.type(screen.getByRole('textbox', { name: 'New folder name' }), 'Notes')
    await user.keyboard('{Escape}')

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('cancels on blur', async () => {
    const user = userEvent.setup()
    const onCancel = jest.fn()

    render(
      <>
        <NewFolderRow {...baseProps} onCancel={onCancel} />
        <button type="button">Outside</button>
      </>
    )

    await user.click(screen.getByRole('button', { name: 'Outside' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('does not commit on Escape alone', async () => {
    const user = userEvent.setup()
    const onCreate = jest.fn()

    render(<NewFolderRow {...baseProps} onCreate={onCreate} />)
    await user.type(screen.getByRole('textbox', { name: 'New folder name' }), 'Notes')
    await user.keyboard('{Escape}')

    expect(onCreate).not.toHaveBeenCalled()
  })
})
