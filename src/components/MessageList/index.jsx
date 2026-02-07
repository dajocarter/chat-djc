import useChatStore from '../../store'

export default function MessageList() {
  const messages = useChatStore((state) => state.messages)
  const activeId = useChatStore((state) => state.activeConservationId)
  const filteredMessages = messages.filter((m) => m.conversationId === activeId)

  return (
    <div className='messages'>
      {filteredMessages.map((message) => (
        <div
          key={message.id}
          className={`message ${message.role}${message.isError ? ' error' : ''}`}
        >
          {message.content}
        </div>
      ))}
    </div>
  )
}
