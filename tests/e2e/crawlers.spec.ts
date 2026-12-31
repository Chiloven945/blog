import { expect, test } from "@playwright/test";

const headers = { "User-Agent": "Mozilla/5.0 (compatible; ClaudeBot/1.0; +https://claude.com/)" };

test("Anthropic gets fresh, uncached text without changing the page for readers", async ({
    request,
}) => {
    const path = "/zh-cn/articles/jep-512";
    const first = await request.get(path, { headers });
    const second = await request.get(path, { headers });
    const head = await request.head(path, { headers });

    for (const response of [first, second, head]) {
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toContain("text/plain");
        expect(response.headers()["cache-control"]).toContain("no-store");
        expect(response.headers().vary).toContain("User-Agent");
    }

    expect(await first.text()).toMatch(/^[a-zA-Z0-9+/]+$/);
    expect(await second.text()).not.toBe(await first.text());
    expect(await head.body()).toHaveLength(0);

    const reader = await request.get(path, {
        headers: { Accept: "text/html", "User-Agent": "NotClaudeBot/1.0" },
    });
    expect(reader.status()).toBe(200);
    expect(reader.headers()["content-type"]).toContain("text/html");
});

test("crawler filtering covers localized pages and alternate sources of their text", async ({
    request,
}) => {
    for (const [path, agent] of [
        ["/en", "Claude-SearchBot/1.0"],
        ["/zh-cn", "CLAUDE-USER"],
        ["/zh-tw", "anthropic-ai"],
        ["/en/novels/causerie-2", "Claude-Web"],
        ["/zh-cn/articles/jep-512/_payload.json", "ClaudeBot"],
        ["/zh-tw/rss.xml", "ClaudeBot"],
        ["/search-index/en.json", "ClaudeBot"],
        ["/__nuxt_content/articlesEn/sql_dump.txt", "ClaudeBot"],
        ["/nsfw-data/content/en.json", "ClaudeBot"],
    ]) {
        const response = await request.get(path, {
            headers: { "User-Agent": agent, Cookie: "blog_nsfw=1" },
            maxRedirects: 0,
        });
        expect(response.status(), path).toBe(200);
        expect(response.headers()["content-type"], path).toContain("text/plain");
        expect(await response.text(), path).toMatch(/^[a-zA-Z0-9+/]+$/);
    }
});

test("robots.txt and public images stay identical for crawlers and readers", async ({
    request,
}) => {
    for (const path of ["/robots.txt", "/favicon-32.png"]) {
        const reader = await request.get(path);
        const crawler = await request.get(path, { headers });

        expect(crawler.status(), path).toBe(200);
        expect(await crawler.body(), path).toEqual(await reader.body());
    }
});
