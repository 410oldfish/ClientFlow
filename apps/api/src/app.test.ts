import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from './app.ts'

describe('Get /api/v1/health', () => {
  it('returns the API health status', async () => {
    const response = await request(app)
      .get('/api/v1/health')
      .set('Origin', 'http://localhost:5173')

    expect(response.status).toBe(200)
    expect(response.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    )
    expect(response.headers['content-type']).toContain('application/json')
    expect(response.body).toEqual({
      data: {
        status: 'ok',
        service: 'clientflow-api',
      },
    })
  })
})
