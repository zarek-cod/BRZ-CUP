import { healthPath, healthResponseSchema } from '@brz-cup/contracts'
import { expect, test } from '@playwright/test'

for (const width of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440]) {
  test(`la portada conecta con la API y se adapta a ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: 'BRZ CUP', exact: true }),
    ).toBeVisible()
    await expect(page.getByRole('status')).toHaveText('API disponible')
    await expect(page.getByRole('img', { name: 'BRZ SPORT' })).toHaveJSProperty(
      'naturalWidth',
      2048,
    )
    await expect(
      page
        .getByRole('contentinfo')
        .getByText('Software © 2027 ZAREK DEV · BRZ CUP', { exact: true }),
    ).toBeVisible()
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width)
    const button = await page
      .getByRole('button', { name: 'Comprobar API' })
      .boundingBox()
    expect(button?.height).toBeGreaterThanOrEqual(44)
    for (const name of ['Inscripción de equipos', 'Consultar con código']) {
      const link = await page
        .locator('.hero-actions')
        .getByRole('link', { name })
        .boundingBox()
      expect(link?.height).toBeGreaterThanOrEqual(44)
      expect(link?.x).toBeGreaterThanOrEqual(0)
      expect((link?.x ?? 0) + (link?.width ?? 0)).toBeLessThanOrEqual(width)
    }
    await expect(page.getByRole('timer')).toHaveText('Fecha por anunciar')
  })
}

test('la vista muestra carga, error y recuperación', async ({
  page,
  request,
}) => {
  const path = `**${healthPath}`
  const gate = Promise.withResolvers<void>()
  await page.route(path, async (route) => {
    await gate.promise
    await route.fulfill({ json: { ok: false } })
  })

  await page.goto('/')
  try {
    await expect(page.getByRole('status')).toHaveText('Comprobando la API…')
  } finally {
    gate.resolve()
  }
  await expect(page.getByRole('status')).toContainText('API no disponible')
  await page.unroute(path)
  await page.getByRole('button', { name: 'Comprobar API' }).click()
  await expect(page.getByRole('status')).toHaveText('API disponible')

  const response = await request.get(healthPath)
  expect(response.status()).toBe(200)
  expect(healthResponseSchema.safeParse(await response.json()).success).toBe(
    true,
  )
})

test('las rutas reservada y desconocida ofrecen volver al inicio', async ({
  page,
}) => {
  await page.goto('/admin')
  await expect(
    page.getByRole('heading', { name: 'Administración' }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Volver al inicio' }).click()
  await expect(
    page.getByRole('heading', { name: 'BRZ CUP', exact: true }),
  ).toBeVisible()
  await page.goto('/desconocida')
  await expect(
    page.getByRole('heading', { name: 'Página no encontrada' }),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Volver al inicio' }),
  ).toBeVisible()
})

test('la comprobación funciona sin los métodos nuevos de AbortSignal', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(AbortSignal, 'any', {
      configurable: true,
      value: undefined,
    })
    Object.defineProperty(AbortSignal, 'timeout', {
      configurable: true,
      value: undefined,
    })
  })
  await page.goto('/')
  await expect(page.locator('.api-status').getByRole('status')).toHaveText(
    'API disponible',
  )
})
