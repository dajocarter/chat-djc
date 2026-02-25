import '@testing-library/jest-dom'
import { beforeAll, afterEach, afterAll } from 'vitest'
import { cleanup } from '@testing-library/react'
import { server } from './mocks/server'
import useChatStore from './store'

// Polyfill TextEncoder/Decoder for JSDOM if needed (usually handled by environment, but good for safety)
import { TextEncoder, TextDecoder } from 'util'
global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder

beforeAll(() => server.listen())

afterEach(() => {
  server.resetHandlers()
  cleanup()
  useChatStore.setState({
    conversations: [],
    messages: [],
    activeConservationId: '1',
    isTyping: false,
  })
})

afterAll(() => server.close())
