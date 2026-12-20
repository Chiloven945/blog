import {expect, test} from '@playwright/test'
import {gotoHydrated} from './helpers'

const desktop = {width: 1440, height: 900}
const mobile = {width: 390, height: 844}

test('returning from the footer replays the homepage entrance', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'no-preference'})
    await gotoHydrated(page, '/zh-cn')

    const portrait = page.locator('#identity img')
    await expect(portrait).toBeInViewport()
    await page.locator('.app-footer').scrollIntoViewIfNeeded()
    await expect(page.locator('#identity')).not.toBeInViewport()

    await portrait.evaluate(image => new Promise<void>(resolve => {
        image.addEventListener('animationstart', () => resolve(), {once: true})
        window.scrollTo({top: 0, behavior: 'instant'})
    }))
    await expect(portrait).toBeInViewport()
})

test(
    'keyboard focus shows the matching novel preview and Enter opens that novel',
    async ({page}) => {
        await page.setViewportSize(mobile)
        await gotoHydrated(page, '/en')

        const fiction = page.locator('#fiction')
        const book = fiction.locator('ol a').nth(1)
        const title = await book.getByRole('heading').innerText()
        await book.focus()
        await expect(fiction.locator('header').getByText(title, {exact: true})).toBeVisible()
        await page.keyboard.press('Enter')
        await expect(page.getByRole('heading', {level: 1})).toHaveText(title)
    }
)

test.describe(
    'navigation',
    () => {
        test(
            'the desktop rail moves between the primary sections',
            async ({page}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en')

                const nav = page.locator('.site-nav:visible')

                await nav.getByRole('link', {name: 'Articles'}).click()
                await expect(page).toHaveURL(/\/en\/articles$/)

                await nav.getByRole('link', {name: 'Novels'}).click()
                await expect(page).toHaveURL(/\/en\/novels$/)

                await nav.getByRole('link', {name: 'Tags'}).click()
                await expect(page).toHaveURL(/\/en\/tags$/)
            }
        )

        test(
            'mobile keeps a bottom dock and a More sheet',
            async ({page}) => {
                await page.setViewportSize(mobile)
                await gotoHydrated(page, '/en')

                const dock = page.locator('.site-nav:visible')
                await expect(dock.getByRole('link', {name: 'Friends'})).toBeVisible()

                await dock.getByRole('button', {name: 'More'}).click()

                const sheet = page.getByRole('dialog')
                await expect(sheet.getByRole('link', {name: 'Archives'})).toBeVisible()

                await sheet.getByRole('link', {name: 'Archives'}).click()
                await expect(page).toHaveURL(/\/en\/archives$/)
            }
        )
    }
)

test.describe(
    'language entry',
    () => {
        test(
            'keeps the explicit English prefix',
            async ({page}) => {
                await gotoHydrated(page, '/en/articles')
                await expect(page).toHaveURL(/\/en\/articles$/)
            }
        )

        test(
            'switching language updates the URL and the stored preference',
            async ({page, context}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en/articles/jep-512')

                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'Language'})
                    .click()
                await page.getByRole('menuitemcheckbox', {name: '简体中文'}).click()

                await expect(page).toHaveURL(/\/zh-cn\/articles\/jep-512$/)
                await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')

                const cookie = (await context.cookies()).find(item => item.name === 'blog_locale')
                expect(cookie?.value).toBe('zh-cn')

                await page.goto('/')
                await expect(page).toHaveURL(/\/zh-cn$/)
            }
        )

        test(
            'an explicit locale URL is not rewritten by the stored preference',
            async ({page, context}) => {
                await context.addCookies([
                    {name: 'blog_locale', value: 'en', url: 'http://localhost:8787/'},
                ])

                await gotoHydrated(page, '/zh-tw/articles/jep-512')
                await expect(page).toHaveURL(/\/zh-tw\/articles\/jep-512$/)
                await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW')
            }
        )

        test(
            'an unprefixed content path redirects into the detected locale',
            async ({page}) => {
                await page.goto('/articles/jep-512')

                await expect(page).toHaveURL(/\/en\/articles\/jep-512$/)
                await expect(page.locator('main h1').first()).toBeVisible()
            }
        )

        test(
            'a tag detail page switches to the target tag index',
            async ({page, context}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en/tags/java')

                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'Language'})
                    .click()
                await page.getByRole('menuitemcheckbox', {name: '简体中文'}).click()

                await expect(page).toHaveURL(/\/zh-cn\/tags$/)
                await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')

                const cookie = (await context.cookies()).find(item => item.name === 'blog_locale')
                expect(cookie?.value).toBe('zh-cn')
            }
        )
    }
)

test.describe(
    'language detection',
    () => {
        test.use({locale: 'zh-TW'})

        test(
            'uses the browser language when the URL has no prefix',
            async ({page}) => {
                await page.goto('/')
                await expect(page).toHaveURL(/\/zh-tw$/)
                await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW')
            }
        )
    }
)

test.describe(
    'language fallback',
    () => {
        test.use({locale: 'fr-FR'})

        test(
            'falls back to English',
            async ({page}) => {
                await page.goto('/')
                await expect(page).toHaveURL(/\/en$/)
                await expect(page.locator('html')).toHaveAttribute('lang', 'en')
            }
        )
    }
)

test.describe(
    'saved preference',
    () => {
        test.use({locale: 'fr-FR'})

        test(
            'a stored preference wins over the browser language',
            async ({page, context}) => {
                await context.addCookies([
                    {name: 'blog_locale', value: 'zh-tw', url: 'http://localhost:8787/'},
                ])

                await page.goto('/')
                await expect(page).toHaveURL(/\/zh-tw$/)
                await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW')
            }
        )
    }
)

test.describe(
    'theme',
    () => {
        test(
            'dark mode survives a reload',
            async ({page}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en')

                const html = page.locator('html')
                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'Toggle theme'})
                    .click()
                await expect(html).toHaveClass(/\bdark\b/)

                await page.reload()
                await expect(html).toHaveClass(/\bdark\b/)
            }
        )
    }
)

test.describe(
    'search',
    () => {
        test(
            'Ctrl+K opens the palette and the keyboard drives it',
            async ({page}) => {
                await gotoHydrated(page, '/en')

                const dialog = page.getByRole('dialog')
                await page.keyboard.press('Control+k')

                try {
                    await expect(dialog).toBeVisible({timeout: 2_500})
                } catch {
                    await page.keyboard.press('Control+k')
                    await expect(dialog).toBeVisible()
                }

                await dialog.getByRole('combobox').fill('jep')
                await expect(dialog.getByRole('option').first()).toBeVisible()

                await page.keyboard.press('ArrowDown')
                await page.keyboard.press('Enter')

                await expect(dialog).toBeHidden()
                await expect(page).toHaveURL(/\/en\/(articles|novels)\/.+/)
            }
        )

        test(
            'Escape closes the palette',
            async ({page}) => {
                await gotoHydrated(page, '/en')

                const dialog = page.getByRole('dialog')
                await page.keyboard.press('Control+k')

                try {
                    await expect(dialog).toBeVisible({timeout: 2_500})
                } catch {
                    await page.keyboard.press('Control+k')
                    await expect(dialog).toBeVisible()
                }

                await page.keyboard.press('Escape')
                await expect(dialog).toBeHidden()
            }
        )

        test(
            'search stays within the page language',
            async ({page}) => {
                await gotoHydrated(page, '/en/search?q=jep')

                const first = page.locator('[data-testid="search-result"]').first()
                await expect(first).toBeVisible({timeout: 20_000})
                await first.click()
                await expect(page).toHaveURL(url => url.pathname.startsWith('/en/articles/'))
            }
        )

        test(
            'loads the static search index instead of scanning the content database',
            async ({page}) => {
                const requested: string[] = []
                page.on('request', request => requested.push(request.url()))

                await gotoHydrated(page, '/en')
                await page.keyboard.press('Control+k')

                const dialog = page.getByRole('dialog')

                try {
                    await expect(dialog).toBeVisible({timeout: 2_500})
                } catch {
                    await page.keyboard.press('Control+k')
                    await expect(dialog).toBeVisible()
                }

                await dialog.getByRole('combobox').fill('jep')
                await expect(dialog.getByRole('option').first()).toBeVisible()

                expect(
                    requested.some(url => url.endsWith('/search-index/en.json')),
                    'static search index request',
                ).toBe(true)
            }
        )
    }
)

test.describe(
    'filters',
    () => {
        test(
            'the article subtype filter drives the URL and history',
            async ({page}) => {
                await gotoHydrated(page, '/en/articles')

                await page.getByRole('button', {name: /Translation/}).click()
                await expect(page).toHaveURL(/\?type=translation/)

                await page.goBack()
                await expect(page).toHaveURL(/\/en\/articles$/)
            }
        )

        test(
            'the novel status filter drives the URL',
            async ({page}) => {
                await gotoHydrated(page, '/en/novels')

                await page.getByRole('button', {name: /Complete/}).click()
                await expect(page).toHaveURL(/\?status=complete/)
            }
        )
    }
)

test.describe(
    'novel reader',
    () => {
        test(
            'desktop offers reading settings and Escape exits reading mode',
            async ({page}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en/novels/causerie-2')

                await page.getByRole('button', {name: 'Reading settings'}).click()

                const panel = page.getByRole('dialog')
                await expect(panel.getByRole('group', {name: 'Text size'})).toBeVisible()
                await expect(panel.getByRole('group', {name: 'Line spacing'})).toBeVisible()
                await expect(panel.getByRole('group', {name: 'Column width'})).toBeVisible()

                await panel.getByRole('switch', {name: 'Reading mode'}).click()
                await expect(page.locator('html')).toHaveClass(/reading-mode/)

                await page.keyboard.press('Escape')
                await expect(page.locator('html')).not.toHaveClass(/reading-mode/)
            }
        )

        test(
            'mobile opens the settings sheet',
            async ({page}) => {
                await page.setViewportSize(mobile)
                await gotoHydrated(page, '/en/novels/causerie-2')

                await page.getByRole('button', {name: 'Reading settings'}).click()

                const sheet = page.getByRole('dialog')
                await expect(sheet.getByRole('group', {name: 'Text size'})).toBeVisible()
                await expect(sheet.getByRole('group', {name: 'Line spacing'})).toBeVisible()
                await expect(sheet.getByRole('switch', {name: 'Reading mode'})).toBeVisible()
                await expect(sheet.getByRole('group', {name: 'Column width'})).toHaveCount(0)
            }
        )
    }
)

test.describe(
    'global settings',
    () => {
        test(
            'changes the color mode and language from the panel',
            async ({page}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en')

                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'Settings'})
                    .click()

                const dialog = page.getByRole('dialog')
                await expect(dialog.getByRole('tab', {name: /General/}))
                    .toHaveAttribute('aria-selected', 'true')

                await dialog.getByRole('group', {name: 'Color mode'})
                    .getByRole('tab', {name: 'Dark'})
                    .click()
                await expect(page.locator('html')).toHaveClass(/dark/)

                await dialog.getByRole('group', {name: 'Language'})
                    .getByRole('tab', {name: '简体中文'})
                    .click()
                await expect(page).toHaveURL(/\/zh-cn$/)
            }
        )

        test(
            'enabling NSFW confirms, and disabling from a detail route exits',
            async ({page}) => {
                await page.setViewportSize(desktop)
                await gotoHydrated(page, '/en')

                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'Settings'})
                    .click()
                await page.getByRole('tab', {name: /Content/}).click()

                await page.getByRole('switch', {name: 'Show NSFW content'}).click()
                await page.getByTestId('nsfw-consent').check()
                await page.getByRole('button', {name: 'Enable'}).click()
                await expect(page.getByRole('switch', {name: 'Show NSFW content'}))
                    .toHaveAttribute('aria-checked', 'true')

                const cookies = await page.context().cookies()
                expect(cookies.find(cookie => cookie.name === 'blog_nsfw')?.value).toBe('1')

                await gotoHydrated(page, '/en/nsfw/articles/nsfw-note')
                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'Settings'})
                    .click()
                await page.getByRole('tab', {name: /Content/}).click()
                await page.getByRole('switch', {name: 'Show NSFW content'}).click()

                await expect(page).toHaveURL(/\/en\/articles$/)
            }
        )

        test(
            'mobile is full screen and hides the novel width control',
            async ({page}) => {
                await page.setViewportSize(mobile)
                await gotoHydrated(page, '/en')

                await page.locator('.site-nav:visible')
                    .getByRole('button', {name: 'More'})
                    .click()
                await page.getByRole('dialog').getByRole('button', {name: 'Settings'}).click()

                const dialog = page.getByRole('dialog', {name: 'Settings'})
                await expect.poll(async () => (await dialog.boundingBox())?.width)
                    .toBe(mobile.width)

                await dialog.getByRole('tab', {name: /Features/}).click()
                await expect(dialog.getByRole('group', {name: 'Text size'})).toBeVisible()
                await expect(dialog.getByRole('group', {name: 'Column width'})).toHaveCount(0)
            }
        )
    }
)
