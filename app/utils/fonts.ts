import cnFonts from "~/assets/css/fallback-fonts.cn.css?url";
import twFonts from "~/assets/css/fallback-fonts.tw.css?url";

export function fallbackFonts(locale: string) {
    return locale === "zh-tw" ? twFonts : cnFonts;
}

export interface FontAssets {
    /** UI + article reading Latin sans. */
    sans: string;
    /** Novel reading Latin serif. */
    serif: string;
    /** Code face. */
    code: string;
}

const fontAssets: FontAssets = {
    sans: "/fonts/google-sans-flex/GoogleSansFlex-VF.woff2",
    serif: "/fonts/libre-baskerville/LibreBaskerville-VF.woff2",
    code: "/fonts/cascadia-code/CascadiaCode-VF.woff2",
};

/** The fixed font asset set (kept locale-independent by design). */
export function resolveFontFiles(_locale?: string): FontAssets {
    return fontAssets;
}

/** Build a `<link rel="preload">` descriptor for a self-hosted font file. */
export function fontPreloadLink(href: string) {
    return {
        rel: "preload" as const,
        as: "font" as const,
        type: "font/woff2",
        href,
        crossorigin: "anonymous" as const,
    };
}
