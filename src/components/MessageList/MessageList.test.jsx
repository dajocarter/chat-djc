import { render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import MessageList from './index'
import useChatStore from '../../store'

describe('MessageList', () => {
  beforeEach(() => {
    useChatStore.setState({
      activeConservationId: '1',
      messages: [
        { id: '1', conversationId: '1', role: 'user', content: 'User Msg 1' },
        {
          id: '2',
          conversationId: '1',
          role: 'assistant',
          content: 'AI Msg 1',
        },
        { id: '3', conversationId: '2', role: 'user', content: 'User Msg 2' },
      ],
    })
  })

  it('renders messages for the active conversation', () => {
    render(<MessageList />)

    expect(screen.getByText('User Msg 1')).toBeInTheDocument()
    expect(screen.getByText('AI Msg 1')).toBeInTheDocument()
    expect(screen.queryByText('User Msg 2')).not.toBeInTheDocument()
  })

  it('applies correct classes for roles', () => {
    render(<MessageList />)

    const userMsg = screen.getByText('User Msg 1')
    const aiMsg = screen.getByText('AI Msg 1')

    expect(userMsg).toHaveClass('message', 'user')
    expect(aiMsg).toHaveClass('message', 'assistant')
  })

  it('renders error state correctly', () => {
    useChatStore.setState({
      messages: [
        {
          id: '4',
          conversationId: '1',
          role: 'assistant',
          content: 'Error occurred',
          isError: true,
        },
      ],
    })

    render(<MessageList />)
    const errorMsg = screen.getByText('Error occurred')
    expect(errorMsg).toHaveClass('message', 'assistant', 'error')
  })
})
