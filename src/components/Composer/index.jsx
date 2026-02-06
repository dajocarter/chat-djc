import { useState } from 'react'
import useChatStore from '../../store'
import { useChatStream } from '../../hooks/useChatStream'

export default function Composer() {
  const [value, setValue] = useState('')
  const addMessage = useChatStore((state) => state.addMessage)
  const appendMessageContent = useChatStore(
    (state) => state.appendMessageContent,
  )
  const activeConversationId = useChatStore(
    (state) => state.activeConservationId,
  )
  const { sendMessage, isStreaming } = useChatStream()

  const handleKeyDown = async (e) => {
    if (e.key === 'Enter' && value.trim() && !isStreaming) {
      const content = value
      setValue('')
      addMessage({
        id: Date.now().toString(),
        conversationId: activeConversationId,
        role: 'user',
        content,
      })
      const assistantId = (Date.now() + 1).toString()
      addMessage({
        id: assistantId,
        conversationId: activeConversationId,
        role: 'assistant',
        content: '',
      })
      await sendMessage(content, (chunk) => {
        appendMessageContent(assistantId, chunk)
      })
    }
  }

  return (
    <div className='composer'>
      <input
        className='prompt'
        type='text'
        placeholder="What's on your mind?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isStreaming}
      />
    </div>
  )
}
