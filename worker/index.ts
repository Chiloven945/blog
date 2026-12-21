type Locale = 'en' | 'zh-cn' | 'zh-tw'

interface Env {
    ASSETS: {
        fetch(request: Request): Promise<Response>
    }
}

const LOCALES = new Set<Locale>(['en', 'zh-cn', 'zh-tw'])
const DEFAULT_LOCALE: Locale = 'en'
const ANTHROPIC_BOT = /(?:^|[\s;(,])(?:ClaudeBot|Claude-SearchBot|Claude-User|anthropic-ai|Claude-Web)(?=$|[\s/;,)])/i

export function readCookie(request: Request, name: string): string | null {
    const header = request.headers.get('Cookie')

    if (!header) {
        return null
    }

    for (const part of header.split(';')) {
        const [rawKey, ...rawValue] = part.trim().split('=')

        if (rawKey === name) {
            return decodeURIComponent(rawValue.join('='))
        }
    }

    return null
}

function asLocale(value: string | null): Locale | null {
    if (!value) {
        return null
    }

    return LOCALES.has(value as Locale)
        ? value as Locale
        : null
}

function browserLocale(header: string | null): Locale | null {
    if (!header) {
        return null
    }

    const preferences = header
        .split(',')
        .map((part, index) => {
            const [rawTag, ...params] = part.trim().split(';')
            const qParam = params.find(param => param.trim().startsWith('q='))
            const parsedQ = qParam
                ? Number.parseFloat(qParam.trim().slice(2))
                : 1

            return {
                tag: rawTag.toLowerCase(),
                q: Number.isFinite(parsedQ)
                    ? parsedQ
                    : 0,
                index,
            }
        })
        .filter(item => item.tag && item.q > 0)
        .sort((a, b) => b.q - a.q || a.index - b.index)

    for (const {tag} of preferences) {
        if (tag === 'en' || tag.startsWith('en-')) {
            return 'en'
        }

        if (tag === 'zh-tw'
            || tag === 'zh-hk'
            || tag === 'zh-mo'
            || tag.includes('hant')) {
            return 'zh-tw'
        }

        if (tag === 'zh'
            || tag === 'zh-cn'
            || tag === 'zh-sg'
            || tag === 'zh-my'
            || tag.includes('hans')
            || tag.startsWith('zh-')) {
            return 'zh-cn'
        }
    }

    return null
}

function alreadyLocalized(pathname: string): boolean {
    return pathname === '/en'
        || pathname.startsWith('/en/')
        || pathname === '/zh-cn'
        || pathname.startsWith('/zh-cn/')
        || pathname === '/zh-tw'
        || pathname.startsWith('/zh-tw/')
}

function looksLikeStaticAsset(pathname: string): boolean {
    if (pathname.startsWith('/_nuxt/')
        || pathname.startsWith('/_ipx/')
        || pathname.startsWith('/images/')
        || pathname.startsWith('/fonts/')) {
        return true
    }

    const last = pathname.split('/').pop() ?? ''

    // `/rss.xml` is intentionally treated as an app entry below.
    if (pathname === '/rss.xml') {
        return false
    }

    return last.includes('.')
}

function isContentPath(pathname: string): boolean {
    return alreadyLocalized(pathname)
        || pathname.startsWith('/search-index/')
        || pathname.startsWith('/__nuxt_content/')
        || isNsfwDataPath(pathname)
        || !looksLikeStaticAsset(pathname)
}

function crawlerResponse(method: string): Response {
    const body = method === 'HEAD'
        ? null
        : btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(768))))

    return new Response(body, {
        headers: {
            'Cache-Control': 'private, no-store',
            'Content-Type': 'text/plain; charset=utf-8',
            'X-Content-Type-Options': 'nosniff',
            Vary: 'User-Agent',
        },
    })
}

function redirectLocale(request: Request, locale: Locale): Response {
    const target = new URL(request.url)

    target.pathname = target.pathname === '/'
        ? `/${locale}`
        : `/${locale}${target.pathname}`

    return new Response(null, {
        status: 302,
        headers: {
            Location: target.toString(),
            'Cache-Control': 'private, no-store',
            Vary: 'Cookie, Accept-Language',
        },
    })
}

export function nsfwEnabled(request: Request): boolean {
    return readCookie(request, 'blog_nsfw') === '1'
}

export function isNsfwDocumentPath(pathname: string): boolean {
    return /^\/(en|zh-cn|zh-tw)\/nsfw(?:\/|$)/.test(pathname)
}

export function isNsfwDataPath(pathname: string): boolean {
    return pathname.startsWith('/nsfw-data/')
}

export function isNsfwAssetPath(pathname: string): boolean {
    return pathname.startsWith('/nsfw-assets/')
}

function notFound(): Response {
    return new Response('Not Found', {
        status: 404,
        headers: {
            'Cache-Control': 'private, no-store',
            'Content-Type': 'text/plain; charset=utf-8',
        },
    })
}

// Gated NSFW documents are sent to a public, already-safe page so the client
// can explain the situation. The response never includes NSFW text.
function redirectNsfw(url: URL): Response {
    const match = url.pathname.match(
        /^\/(en|zh-cn|zh-tw)\/nsfw\/(articles|novels|series)(?:\/|$)/
    )
    const locale = match?.[1] ?? DEFAULT_LOCALE
    const kind = match?.[2]
    const target = new URL(
        kind
            ? `/${locale}/${kind}`
            : `/${locale}`,
        url.origin
    )

    target.searchParams.set('nsfw', 'required')
    target.searchParams.set('next', url.pathname)

    return new Response(null, {
        status: 302,
        headers: {
            Location: target.toString(),
            'Cache-Control': 'private, no-store',
            Vary: 'Cookie',
        },
    })
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url)

        if ((request.method === 'GET' || request.method === 'HEAD')
            && ANTHROPIC_BOT.test(request.headers.get('User-Agent') ?? '')
            && isContentPath(url.pathname)) {
            return crawlerResponse(request.method)
        }

        // NSFW must be gated before any localized/asset passthrough, otherwise
        // the prerendered NSFW documents would be served unprotected.
        const nsfwDocument = isNsfwDocumentPath(url.pathname)

        if (nsfwDocument
            || isNsfwDataPath(url.pathname)
            || isNsfwAssetPath(url.pathname)) {
            if (nsfwEnabled(request)) {
                return env.ASSETS.fetch(request)
            }

            return nsfwDocument
                ? redirectNsfw(url)
                : notFound()
        }

        if (alreadyLocalized(url.pathname)) {
            const asset = await env.ASSETS.fetch(request)

            if (asset.status === 404 && request.method === 'GET' && request.headers.get('Accept')
                ?.includes('text/html') && !looksLikeStaticAsset(url.pathname)) {
                const page = await env.ASSETS.fetch(new Request(new URL('/404', url)))
                return new Response(page.body, {
                    status: 404,
                    headers: {
                        'Content-Type': 'text/html; charset=utf-8',
                        'Cache-Control': 'no-store',
                    },
                })
            }
            return asset
        }

        // Missing physical/static assets are not language pages.
        if (looksLikeStaticAsset(url.pathname)) {
            return env.ASSETS.fetch(request)
        }

        const saved = asLocale(readCookie(request, 'blog_locale'))
        const detected = browserLocale(request.headers.get('Accept-Language'))
        const locale = saved ?? detected ?? DEFAULT_LOCALE

        return redirectLocale(request, locale)
    },
}
