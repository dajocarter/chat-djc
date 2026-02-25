import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import Sidebar from './index'
import useChatStore from '../../store'

describe('Sidebar', () => {
  beforeEach(() => {
    useChatStore.setState({
      activeConservationId: '1',
      conversations: [
        { id: '1', title: 'Chat One' },
        { id: '2', title: 'Chat Two' },
      ],
    })
  })

  it('renders conversation titles', () => {
    render(<Sidebar />)
    expect(screen.getByText('Chat One')).toBeInTheDocument()
    expect(screen.getByText('Chat Two')).toBeInTheDocument()
  })

  it('highlights the active conversation', () => {
    render(<Sidebar />)
    const chatOneBtn = screen.getByText('Chat One').closest('button')
    const chatTwoBtn = screen.getByText('Chat Two').closest('button')

    expect(chatOneBtn).toHaveClass('active')
    expect(chatTwoBtn).not.toHaveClass('active')
  })

  it('switches active conversation on click', () => {
    render(<Sidebar />)
    const chatTwoBtn = screen.getByText('Chat Two')

    fireEvent.click(chatTwoBtn)

    const activeId = useChatStore.getState().activeConservationId
    expect(activeId).toBe('2')
  })
})
