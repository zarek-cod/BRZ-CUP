import AxeBuilder from '@axe-core/playwright'
import { devices, expect, test } from '@playwright/test'

const views = [
  ['/', 'BRZ CUP'],
  ['/inscripcion', 'Inscripción de equipos'],
  ['/consulta', 'Consultar inscripción'],
  ['/reglamento', 'Reglamento del torneo'],
  ['/admin/login', 'Acceso administrativo'],
  ['/admin', 'Administración'],
  ['/desconocida', 'Página no encontrada'],
] as const

for (const [path, title] of views) {
  test(`${title}: lectura responsive y accesibilidad`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 })
    await page.goto(path)
    const heading = page.getByRole('heading', {
      level: 1,
      name: title,
      exact: true,
    })
    await expect(heading).toBeVisible()

    for (const viewport of [
      { width: 320, height: 740 },
      { width: 844, height: 390 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport)
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(viewport.width)
      const titleInside = await heading.evaluate(
        (element) =>
          element.scrollWidth <= element.clientWidth + 1 &&
          element.getBoundingClientRect().right <= window.innerWidth,
      )
      expect(titleInside).toBe(true)
    }

    await page.setViewportSize({ width: 390, height: 844 })
    const report = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(
      report.violations,
      JSON.stringify(
        report.violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map((node) => node.target),
        })),
      ),
    ).toEqual([])
  })
}

test('navegación móvil por teclado y retorno a requisitos', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/reglamento')
  const menu = page.locator('summary', { hasText: 'Menú' })
  await menu.focus()
  await page.keyboard.press('Enter')
  const nav = page.getByRole('navigation', { name: 'Principal móvil' })
  await expect(nav).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(nav).not.toBeVisible()
  await expect(menu).toBeFocused()
  await menu.click()
  await nav.getByRole('link', { name: 'Requisitos' }).click()
  await expect(page).toHaveURL(/#requisitos$/)
  await expect(page.locator('#requisitos')).toBeFocused()
  await expect(nav).not.toBeVisible()
})

test('las cuatro etapas son navegables y el envío queda inhabilitado', async ({
  page,
}) => {
  await page.goto('/inscripcion')
  for (const stage of ['Equipo y logo', 'Jugadores', 'Contacto', 'Revisión']) {
    await expect(
      page.getByRole('heading', { name: stage, exact: true }),
    ).toBeVisible()
    if (stage !== 'Revisión')
      await page.getByRole('button', { name: 'Siguiente' }).click()
  }
  await expect(
    page.getByRole('button', { name: 'Enviar inscripción' }),
  ).toBeDisabled()
  await page.goto('/consulta')
  await expect(
    page.getByRole('textbox', { name: 'Código de consulta' }),
  ).toBeDisabled()
  const help = page.getByRole('button', { name: 'Ayuda del código' })
  await help.focus()
  await expect(page.getByRole('tooltip')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('tooltip')).not.toBeVisible()
  await page.goto('/admin/login')
  await expect(
    page.getByRole('button', { name: 'Iniciar sesión' }),
  ).toBeDisabled()
})

test('el ajuste local, el filtro vacío y el diálogo responden sin datos del torneo', async ({
  page,
}) => {
  await page.goto('/admin')
  await page.getByRole('link', { name: 'Equipos' }).click()
  await expect(page.locator('#equipos')).toBeFocused()
  await page
    .getByRole('searchbox', { name: 'Buscar equipo' })
    .fill('Equipo de prueba')
  await expect(page.getByText('Sin coincidencias')).toBeVisible()
  await page.getByRole('button', { name: 'Limpiar filtros' }).click()
  await expect(page.getByText('Aún no hay equipos')).toBeVisible()
  await page.getByLabel('Nivel de efectos').selectOption('off')
  await expect(page.getByRole('status')).toHaveText(
    'Preferencia guardada en este navegador.',
  )
  await page.getByRole('link', { name: 'Volver al inicio' }).click()
  await expect(page.locator('[data-effects]')).toHaveAttribute(
    'data-effects',
    'off',
  )
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.goto('/admin#ajustes')
  await expect(page.locator('#ajustes')).toBeFocused()
  await expect(page.getByLabel('Nivel de efectos')).toHaveValue('off')
  const reset = page.getByRole('button', { name: 'Restablecer efectos' })
  await reset.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(reset).toBeFocused()
  await reset.click()
  await dialog.getByRole('button', { name: 'Restablecer', exact: true }).click()
  await expect(page.getByLabel('Nivel de efectos')).toHaveValue('full')
  await expect(page.getByLabel('Nivel de efectos')).toBeFocused()
})

test('respeta el movimiento reducido y suspende partículas fuera de vista', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('[data-effects]')).toHaveAttribute(
    'data-effects',
    'reduced',
  )
  await expect(page.locator('.hero-logo')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('[data-effects]')).toHaveAttribute(
    'data-effects',
    'full',
  )
  await expect(page.locator('.particle-field')).toBeVisible()
  await page.getByRole('contentinfo').scrollIntoViewIfNeeded()
  await expect(page.locator('.particle-field')).toHaveCount(0)
})

test('WebKit en emulación de iPhone mantiene los controles en horizontal', async ({
  browser,
  browserName,
  baseURL,
}) => {
  test.skip(
    browserName !== 'webkit',
    'La emulación iOS de esta prueba usa WebKit',
  )
  const { viewport, userAgent, deviceScaleFactor, hasTouch, isMobile } =
    devices['iPhone 13']
  const context = await browser.newContext({
    userAgent,
    deviceScaleFactor,
    hasTouch,
    isMobile,
    viewport: { width: viewport.height, height: viewport.width },
    ...(baseURL && { baseURL }),
  })
  try {
    const page = await context.newPage()
    await page.goto('/inscripcion')
    await expect(
      page.getByRole('heading', {
        name: 'Inscripción de equipos',
        exact: true,
      }),
    ).toBeVisible()
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(viewport.height)
    const next = page.getByRole('button', { name: 'Siguiente' })
    await next.tap()
    await expect(
      page.getByRole('heading', { name: 'Jugadores', exact: true }),
    ).toBeVisible()
  } finally {
    await context.close()
  }
})
