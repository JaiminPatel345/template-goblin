import { expect, test } from '@playwright/test'

test('only the page targeted for removal is highlighted', async ({ page }) => {
  await page.addInitScript(() => {
    // Keep the page bar accessible on narrow screens.
    if (window.innerWidth < 768) {
      localStorage.setItem(
        'template-goblin-ui',
        JSON.stringify({ version: 4, state: { showLeftPanel: false, showRightPanel: false } }),
      )
    }
    localStorage.setItem(
      'template-goblin-template',
      JSON.stringify({
        version: 2,
        state: {
          meta: { name: 'page-highlight', width: 1000, height: 800, locked: false },
          fields: [],
          pages: [0, 1].map((index) => ({
            id: `p${index}`,
            index,
            backgroundType: 'color',
            backgroundColor: '#ffffff',
            backgroundFilename: null,
          })),
        },
      }),
    )
  })
  await page.goto('/')
  const first = page.getByRole('button', { name: 'Page 1', exact: true })
  const second = page.getByRole('button', { name: 'Page 2', exact: true })
  const remove = page.getByTestId('page-tab-wrapper-1').getByTitle('Remove this page')
  await expect(second).toBeVisible()
  const firstColor = await first.evaluate((el) => getComputedStyle(el).backgroundColor)
  const secondColor = await second.evaluate((el) => getComputedStyle(el).backgroundColor)
  await remove.hover()
  await expect(second).not.toHaveCSS('background-color', secondColor)
  await expect
    .poll(async () => {
      const label = await second.evaluate((el) => getComputedStyle(el).backgroundColor)
      const button = await remove.evaluate((el) => getComputedStyle(el).backgroundColor)
      return label === button
    })
    .toBe(true)
  await expect(first).toHaveCSS('background-color', firstColor)
  await first.hover()
  await expect(second).toHaveCSS('background-color', secondColor)
  await second.focus()
  await page.keyboard.press('Tab')
  await expect(remove).toBeFocused()
  await expect(second).not.toHaveCSS('background-color', secondColor)
})
