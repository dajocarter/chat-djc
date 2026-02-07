import { create } from 'zustand'

const useChatStore = create((set) => ({
  conversations: [
    { id: '1', title: 'React Layout Help' },
    { id: '2', title: 'CSS Grid vs Flexbox' },
    { id: '3', title: 'Life Advice' },
  ],
  addConversation: (conversation) =>
    set((state) => ({ conversations: [...state.conversations, conversation] })),
  messages: [
    {
      id: '1',
      conversationId: '1',
      role: 'user',
      content: 'How do I center a div?',
    },
    {
      id: '2',
      conversationId: '1',
      role: 'assistant',
      content:
        'You can use flexbox. Set display: flex, justify-content: center, and align-items: center on the parent.',
    },
    {
      id: '3',
      conversationId: '1',
      role: 'user',
      content: 'Thanks! What about grid?',
    },
    {
      id: '4',
      conversationId: '1',
      role: 'assistant',
      content:
        'For grid, you can use place-items: center on the grid container.',
    },
    {
      id: '5',
      conversationId: '2',
      role: 'user',
      content: 'Which is better, grid or flex?',
    },
  ],
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  appendMessageContent: (id, content) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, content: (m.content || '') + content } : m,
      ),
    })),
  setError: (id, isError) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, isError } : m,
      ),
    })),
  activeConservationId: '1',
  setActiveConversation: (id) => set(() => ({ activeConservationId: id })),
}))

export default useChatStore
