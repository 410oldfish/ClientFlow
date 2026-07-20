import express from 'express'

export const app = express()

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    data : {
        status: 'ok',
        service: 'clientflow-api',
        }
    })
})