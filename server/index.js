import express from 'express'
import cors from 'cors'
import OpenAI from 'openai'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body

    const stream = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      stream: true,
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: message },
      ],
    })

    // important for streaming
    res.setHeader('Content-Type', 'text/plain')
    res.setHeader('Transfer-Encoding', 'chunked')

    for await (const chunk of stream) {
      const content = chunk.choices?.[0]?.delta?.content
      if (content) {
        res.write(content)
      }
    }

    res.end()
  } catch (err) {
    console.error(err)
    res.status(500).send('Error generating response')
  }
})

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})
