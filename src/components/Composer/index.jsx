import { useState } from 'react'
import useChatStore from '../../store'

export default function Composer() {
  const [value, setValue] = useState('')
  const addMessage = useChatStore((state) => state.addMessage)
  const activeConversationId = useChatStore(
    (state) => state.activeConservationId,
  )

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && value.trim()) {
      addMessage({
        id: Date.now().toString(),
        conversationId: activeConversationId,
        role: 'user',
        content: value,
      })
      setValue('')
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
      />
    </div>
  )
}
