import { http, HttpResponse } from 'msw'

export const handlers = [
  http.post('http://localhost:3001/chat', () => {
    const stream = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder()
        controller.enqueue(encoder.encode('Hello '))
        controller.enqueue(encoder.encode('World'))
        controller.close()
      },
    })

    return new HttpResponse(stream, {
      headers: { 'Content-Type': 'text/plain' },
    })
  }),
]
