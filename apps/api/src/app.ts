import express from 'express'
import cors from 'cors'

export const app = express()

const webOrigin = process.env.WEB_ORIGIN ?? 'http://localhost:5173'
app.use(
  cors({
    origin: webOrigin,
  }),
)

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    data: {
      status: 'ok',
      service: 'clientflow-api',
    },
  })
})
