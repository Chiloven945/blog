import {fileURLToPath} from 'node:url'
import {siteConfig} from './shared/config/site'
import {discoverNsfwOnlyTagRoutes, discoverNsfwRoutes} from './tools/discover-nsfw-routes'

const localeCodes = ['en', 'zh-cn', 'zh-tw'] as const
const ipxCommaProvider = fileURLToPath(new URL(
    './app/image-providers/ipx-comma.ts',
    import.meta.url
))

// Tag pages that only exist in opt-in NSFW content resolve while the
// preference is off, but must not be listed in the public sitemap. Both the
// encoded and decoded forms are excluded because the sitemap matcher may see
// either one.
const nsfwOnlyTagExcludes = [
    ...discoverNsfwOnlyTagRoutes(),
    ...discoverNsfwOnlyTagRoutes().map(path => decodeURIComponent(path)),
]

// Every indexable page is prerendered to a static file. The feeds and the
// static search indexes have no inbound links during the crawl, so they are
// listed explicitly.
const prerenderSeeds = [
    ...localeCodes.flatMap(locale => [
        `/${locale}`,
        `/${locale}/articles`,
        `/${locale}/novels`,
        `/${locale}/tags`,
        `/${locale}/archives`,
        `/${locale}/friends`,
        `/${locale}/search`,
        `/${locale}/dev/style`,
        `/${locale}/rss.xml`,
        `/search-index/${locale}.json`,
    ]),
    // NSFW pages are not linked from normal HTML while the preference is off,
    // so `crawlLinks` cannot discover them.
    ...discoverNsfwRoutes(),
    // NSFW data endpoints are fetched only after opt-in, but they are still
    // emitted as static JSON and gated by the edge Worker.
    ...localeCodes.flatMap(locale => [
        `/nsfw-data/content/${locale}.json`,
        `/nsfw-data/search/${locale}.json`,
    ]),
]

export default defineNuxtConfig({
    compatibilityDate: '2026-09-11',
    devtools: {enabled: true},

    modules: [
        '@nuxt/ui',
        '@nuxt/content',
        '@nuxt/image',
        '@nuxtjs/i18n',
        '@nuxtjs/sitemap',
        '@nuxtjs/robots',
        '@nuxt/eslint',
    ],

    css: ['~/assets/css/main.css'],

    hooks: {
        'build:manifest'(manifest) {
            for (const chunk of Object.values(manifest)) {
                if (chunk.resourceType === 'script') {
                    chunk.prefetch = false
                } else if (chunk.file.startsWith('fallback-fonts.')) {
                    chunk.preload = false
                    chunk.prefetch = false
                }
            }
        },
    },

    experimental: {
        defaults: {
            nuxtLink: {prefetchOn: {visibility: false, interaction: true}},
        },
    },

    content: {
        renderer: {
            alias: {
                // Nuxt UI maps `::callout` to ProseCallout; use our own
                // component so `type`/`title` match the callout API.
                callout: 'Callout',
            },
        },

        build: {
            markdown: {
                // Light + dark Shiki themes. The `dark` key
                // matches Nuxt UI's `.dark` class on <html>.
                highlight: {
                    theme: {
                        default: 'github-light-high-contrast',
                        light: 'github-light-high-contrast',
                        dark: 'github-dark-high-contrast',
                    },
                    langs: [
                        'java',
                        'kotlin',
                        'groovy',
                        'javascript',
                        'jsx',
                        'tsx',
                        'json',
                        'css',
                        'markdown',
                        'yaml',
                        'xml',
                        'sql',
                        'python',
                        'diff',
                        'shell',
                        'toml',
                    ],
                },
                // GFM is declared explicitly (tables, task lists, and the
                // `[^1]` footnote pipeline) instead of relying on the
                // renderer's transitive defaults.
                remarkPlugins: {
                    'remark-gfm': {},
                    // Math: $inline$ / $$block$$ → KaTeX.
                    'remark-math': {},
                },
                rehypePlugins: {
                    'rehype-katex': {},
                    // External link target/rel is handled by ProseA so the
                    // attributes stay valid (`rel` as a space-separated list).
                    'rehype-external-links': false,
                },
            },
        },
    },

    ui: {
        theme: {
            colors: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'],
        },
    },

    // Icons are bundled at build time. Without this, @nuxt/icon falls back to
    // the Iconify API at runtime (an extra third-party request that is slow or
    // unavailable in some regions).
    icon: {
        serverBundle: {
            collections: ['lucide', 'simple-icons'],
            remote: false,
        },
        clientBundle: {
            scan: true,
            // Icons referenced through data (`item.icon`, links.yml) are not
            // literal usages, so list them explicitly. Otherwise the client
            // falls back to the Iconify API at runtime.
            icons: [
                'lucide:archive',
                'lucide:book-open',
                'lucide:file-text',
                'lucide:house',
                'lucide:rss',
                'lucide:tag',
                'lucide:users',
                'simple-icons:github',
            ],
            sizeLimitKb: 512,
        },
    },

    site: {
        url: siteConfig.domain,
        name: siteConfig.name,
    },

    image: {
        // Cloudflare redirects literal separators in asset paths to their encoded form.
        provider: 'ipxComma',
        providers: {
            ipxComma: {provider: ipxCommaProvider},
        },
        // Register the built-in IPX static route (the custom provider only
        // changes URL formatting; the image transformation is still IPX).
        ipx: {},
        // Third-party friend avatars stay remote. Add their
        // hosts here to route them through Nuxt Image; other remote avatars
        // are rendered with <img> so nothing is mirrored without permission.
        domains: [],
    },

    sitemap: {
        // Search results are query-driven, /dev/* is a design reference, and
        // NSFW pages are never part of the public sitemap.
        exclude: [
            '/search',
            '/en/search',
            '/zh-cn/search',
            '/zh-tw/search',
            '/dev/**',
            '/en/dev/**',
            '/zh-cn/dev/**',
            '/zh-tw/dev/**',
            '/en/nsfw/**',
            '/zh-cn/nsfw/**',
            '/zh-tw/nsfw/**',
            '/nsfw-data/**',
            '/nsfw-assets/**',
            ...nsfwOnlyTagExcludes,
        ],
    },

    nitro: {
        hooks: {
            async 'prerender:generate'(route, nitro) {
                if (!route.fileName?.endsWith('.html') || route.error || !route.contents) {
                    return
                }

                // IPX parses literal commas during generation. Cloudflare serves the encoded URL.
                route.contents = route.contents.replace(
                    /\/_ipx\/[^/"\s]+/g,
                    path => path.replaceAll(',', '%2C')
                )

                const locale = localeCodes.find(code => route.route === `/${code}`)
                if (locale) {
                    try {
                        const {generateHomeFonts} = await import('./tools/home-fonts')
                        await generateHomeFonts(
                            route.contents,
                            locale,
                            nitro.options.output.publicDir
                        )
                    } catch (error) {
                        route.error = Object.assign(new Error(
                            'Failed to generate home fonts',
                            {cause: error}
                        ), {
                            statusCode: 500,
                            statusMessage: 'Home font generation failed',
                        })
                    }
                }
            },
        },
        // No Cloudflare SSR preset: production is fully prerendered static
        // assets, and a tiny Worker only handles unprefixed entry redirects.
        prerender: {
            crawlLinks: true,
            routes: [
                ...prerenderSeeds,
                '/sitemap.xml',
                '/robots.txt',
            ],
            ignore: [
                // Unprefixed paths are language-entry redirectors only and
                // must never be generated as standalone pages. Nitro matches
                // string ignore entries as path prefixes (a bare '/' would
                // skip every route), so regexes are used to target only the
                // unprefixed page paths without catching /search-index/*,
                // /sitemap.xml or /robots.txt.
                /^\/$/,
                /^\/(articles|novels|tags|archives|friends|dev|nsfw)(\/|$)/,
                /^\/search$/,
            ],
        },
    },

    i18n: {
        // Every locale carries an explicit URL prefix, including the default
        // (English). Unprefixed paths are language-entry redirectors only.
        strategy: 'prefix',
        defaultLocale: 'en',
        baseUrl: siteConfig.domain,
        locales: [
            {
                code: 'en',
                language: 'en',
                name: 'English',
                file: 'en.json'
            },
            {
                code: 'zh-cn',
                language: 'zh-CN',
                name: '简体中文',
                file: 'zh-cn.json'
            },
            {
                code: 'zh-tw',
                language: 'zh-TW',
                name: '繁體中文',
                file: 'zh-tw.json'
            },
        ],
        // Browser/system language is only consulted for unprefixed entry URLs,
        // where the saved preference wins; explicit locale URLs never change.
        // `alwaysRedirect` must stay false: Nuxt i18n uses it to skip
        // detection on already-prefixed paths, and enabling it makes the
        // client locale middleware rewrite explicit /en|/zh-cn|/zh-tw URLs
        // from the cookie. `redirectOn` is 'root' rather than 'no prefix'
        // because the static 404.html/200.html fallbacks are unprefixed and
        // 'no prefix' turns them into redirect stubs.
        detectBrowserLanguage: {
            useCookie: true,
            cookieKey: 'blog_locale',
            alwaysRedirect: false,
            redirectOn: 'root',
            fallbackLocale: 'en',
        },
    },
})
