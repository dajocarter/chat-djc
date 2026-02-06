import { useState } from 'react'

export function useChatStream() {
  const [isStreaming, setIsStreaming] = useState(false)

  async function sendMessage(message, onChunk) {
    setIsStreaming(true)

    const res = await fetch('http://localhost:3001/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    })

    const reader = res.body?.getReader()
    const decoder = new TextDecoder('utf-8')

    if (!reader) return

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const text = decoder.decode(value)
      onChunk(text)
    }

    setIsStreaming(false)
  }

  return { sendMessage, isStreaming }
}
