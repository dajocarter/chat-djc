import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Composer from './index'
import useChatStore from '../../store'

describe('Composer', () => {
  it('renders the input field', () => {
    render(<Composer />)
    expect(
      screen.getByPlaceholderText("What's on your mind?"),
    ).toBeInTheDocument()
  })

  it('updates input value when typing', () => {
    render(<Composer />)
    const input = screen.getByPlaceholderText("What's on your mind?")
    fireEvent.change(input, { target: { value: 'Hello AI' } })
    expect(input.value).toBe('Hello AI')
  })

  it('sends a message on Enter and clears input', async () => {
    render(<Composer />)
    const input = screen.getByPlaceholderText("What's on your mind?")

    fireEvent.change(input, { target: { value: 'Test Message' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 })

    expect(input.value).toBe('')

    // Check if user message was added to store
    const messages = useChatStore.getState().messages
    expect(messages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ role: 'user', content: 'Test Message' }),
      ]),
    )
  })

  it('receives streaming response from assistant', async () => {
    render(<Composer />)
    const input = screen.getByPlaceholderText("What's on your mind?")

    fireEvent.change(input, { target: { value: 'Hello' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 })

    // Wait for the assistant message to be populated by the stream
    await waitFor(() => {
      const messages = useChatStore.getState().messages
      const assistantMessage = messages.find((m) => m.role === 'assistant')
      expect(assistantMessage).toBeDefined()
      // The mock handler returns "Hello World" in chunks
      expect(assistantMessage.content).toContain('Hello World')
    })
  })
})
