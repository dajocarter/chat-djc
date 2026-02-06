import useChatStore from '../../store'

export default function Sidebar() {
  const conversations = useChatStore((state) => state.conversations)
  const activeId = useChatStore((state) => state.activeConservationId)
  const setActiveConversation = useChatStore(
    (state) => state.setActiveConversation,
  )

  return (
    <aside className='sidebar'>
      <button className='new-chat-btn'>+ New Chat</button>
      <div className='sidebar-title'>Your Chats</div>
      {conversations.map((c) => (
        <button
          className={`chat-link${activeId === c.id ? ' active' : ''}`}
          key={c.id}
          onClick={() => setActiveConversation(c.id)}
        >
          {c.title}
        </button>
      ))}
    </aside>
  )
}
