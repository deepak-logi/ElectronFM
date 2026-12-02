/// <reference types="jest" />

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Toolbar from '../../src/renderer/src/components/Toolbar'
import type { Crumb } from '../../src/shared/types'

const crumbs: Crumb[] = [
  { name: '/', path: '/' },
  { name: 'Users', path: '/Users' },
  { name: 'test', path: '/Users/test' }
]

const baseProps = {
  currentPath: '/Users/test',
  canGoBack: true,
  canGoUp: true,
  onBack: jest.fn(),
  onUp: jest.fn(),
  showHidden: false,
  onToggleHidden: jest.fn(),
  themeFamily: 'default' as const,
  onToggleTheme: jest.fn(),
  breadcrumbs: [] as Crumb[],
  onNavigate: jest.fn(),
  onNewFolder: jest.fn()
}

describe('Toolbar', () => {
  it('disables Back and Up when navigation is not possible', () => {
    render(<Toolbar {...baseProps} canGoBack={false} canGoUp={false} />)

    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Up' })).toBeDisabled()
  })

  it('calls navigation callbacks from the labelled buttons', async () => {
    const user = userEvent.setup()
    const onBack = jest.fn()
    const onUp = jest.fn()
    const onNewFolder = jest.fn()

    render(<Toolbar {...baseProps} onBack={onBack} onUp={onUp} onNewFolder={onNewFolder} />)

    await user.click(screen.getByRole('button', { name: 'Back' }))
    await user.click(screen.getByRole('button', { name: 'Up' }))
    await user.click(screen.getByRole('button', { name: 'New Folder' }))

    expect(onBack).toHaveBeenCalledTimes(1)
    expect(onUp).toHaveBeenCalledTimes(1)
    expect(onNewFolder).toHaveBeenCalledTimes(1)
  })

  it('toggles the hidden-files label and pressed state', async () => {
    const user = userEvent.setup()
    const onToggleHidden = jest.fn()

    const { rerender } = render(
      <Toolbar {...baseProps} showHidden={false} onToggleHidden={onToggleHidden} />
    )

    const hiddenButton = screen.getByRole('button', { name: 'Show hidden files' })
    expect(hiddenButton).toHaveAttribute('aria-pressed', 'false')
    await user.click(hiddenButton)
    expect(onToggleHidden).toHaveBeenCalledTimes(1)

    rerender(<Toolbar {...baseProps} showHidden onToggleHidden={onToggleHidden} />)
    expect(screen.getByRole('button', { name: 'Hide hidden files' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('toggles the theme label and pressed state', async () => {
    const user = userEvent.setup()
    const onToggleTheme = jest.fn()

    const { rerender } = render(
      <Toolbar {...baseProps} themeFamily="default" onToggleTheme={onToggleTheme} />
    )

    const themeButton = screen.getByRole('button', { name: 'Switch to Catppuccin theme' })
    expect(themeButton).toHaveAttribute('aria-pressed', 'false')
    await user.click(themeButton)
    expect(onToggleTheme).toHaveBeenCalledTimes(1)

    rerender(<Toolbar {...baseProps} themeFamily="catppuccin" onToggleTheme={onToggleTheme} />)
    expect(screen.getByRole('button', { name: 'Switch to Default theme' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('shows the raw path when there are no breadcrumbs', () => {
    render(<Toolbar {...baseProps} currentPath="/Users/test" breadcrumbs={[]} />)

    expect(screen.getByTitle('/Users/test')).toHaveTextContent('/Users/test')
    expect(screen.queryByRole('navigation', { name: 'Breadcrumb' })).not.toBeInTheDocument()
  })

  it('renders breadcrumbs, marks the current one, and navigates via the others', async () => {
    const user = userEvent.setup()
    const onNavigate = jest.fn()

    render(<Toolbar {...baseProps} breadcrumbs={crumbs} onNavigate={onNavigate} />)

    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(nav).toBeInTheDocument()

    expect(screen.getByText('test')).toHaveAttribute('aria-current', 'page')
    await user.click(screen.getByRole('button', { name: 'Users' }))
    await user.click(screen.getByRole('button', { name: '/' }))

    expect(onNavigate).toHaveBeenNthCalledWith(1, '/Users')
    expect(onNavigate).toHaveBeenNthCalledWith(2, '/')
  })
})
