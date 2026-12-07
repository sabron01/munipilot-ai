import { expect, test } from '@playwright/test'

/**
 * Socle technique — sonde de santé.
 *
 * Couvre le critère d'acceptation CA-03 du ticket DEV-000
 * (docs/ticket-demarrage.md) et prépare TC-TEC-01.
 *
 * La CI démarre la pile Compose avant de lancer ce test.
 */

test.describe('socle technique', () => {
  test('GET /api/v1/health répond 200', async ({ request }) => {
    const response = await request.get('/api/v1/health')

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/json')
  })
})
