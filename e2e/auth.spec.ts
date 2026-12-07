import { expect, test } from '@playwright/test'

test('refuse une session anonyme, puis ouvre et ferme une session', async ({ request }) => {
  const anonymous = await request.get('/api/v1/auth/me')
  expect(anonymous.status()).toBe(401)

  const login = await request.post('/api/v1/auth/sessions', {
    data: { username: 'admin', password: process.env.SEED_PASSWORD },
  })
  expect(login.status()).toBe(201)
  expect(login.headers()['set-cookie']).toContain('HttpOnly')
  expect(login.headers()['set-cookie']).not.toContain('"token"')

  const current = await request.get('/api/v1/auth/me')
  expect(current.status()).toBe(200)
  expect((await current.json()).user.role).toBe('admin')

  expect((await request.delete('/api/v1/auth/sessions/current')).status()).toBe(204)
  expect((await request.get('/api/v1/auth/me')).status()).toBe(401)
})
