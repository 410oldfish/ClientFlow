import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import App from './App.tsx'

it(`shows that API is online when the health check succeeds`, async () => {
  vi.spyOn(globalThis, `fetch`).mockResolvedValue(
    new Response(null, { status: 200 }),
  )

  render(<App />)

  expect(screen.getByText(`正在检查 API`)).toBeInTheDocument()

  expect(await screen.findByText(`API 服务正常`)).toBeInTheDocument()

  expect(globalThis.fetch).toHaveBeenCalledWith(
    `http://localhost:3000/api/v1/health`,
  )
})

it('shows that the API is unavailable when the health check fails', async () => {
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(
    new Error('Network request failed'),
  )

  render(<App />)

  expect(await screen.findByText('API 服务不可用')).toBeInTheDocument()
})
