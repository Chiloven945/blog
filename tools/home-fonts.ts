import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { type DefaultTreeAdapterTypes, parse } from "parse5";
import subsetFont from "subset-font";

function collectText(html: string) {
    const text = { sans: "", serif: "", mono: "" };

    function visit(node: DefaultTreeAdapterTypes.Node, face: keyof typeof text) {
        if ("value" in node) {
            text[face] += node.value;
            return;
        }

        if ("tagName" in node) {
            if (["head", "script", "style", "noscript"].includes(node.tagName)) {
                return;
            }

            const classes =
                node.attrs.find((attr) => attr.name === "class")?.value.split(/\s+/) ?? [];
            if (classes.includes("font-display-serif")) {
                face = "serif";
            } else if (classes.includes("font-mono") || classes.includes("poster-kicker")) {
                face = "mono";
            } else if (classes.includes("font-display-sans")) {
                face = "sans";
            }
        }

        if ("childNodes" in node) {
            for (const child of node.childNodes) {
                visit(child, face);
            }
        }
    }

    visit(parse(html), "sans");
    return text;
}

export async function generateHomeFonts(html: string, locale: string, publicDir: string) {
    const text = collectText(html);
    const region = locale === "zh-tw" ? "TW" : "CN";
    const faces = [
        [
            `Source Han Sans ${region}`,
            "250 900",
            `assets/font-sources/source-han-sans/SourceHanSans${region}-VF.woff2`,
            text.sans,
        ],
        [
            `Source Han Serif ${region}`,
            "250 900",
            `assets/font-sources/source-han-serif/SourceHanSerif${region}-VF.woff2`,
            text.serif,
        ],
        [
            "Sarasa Mono CL",
            "400",
            "assets/font-sources/sarasa-mono-cl/SarasaMonoCL-Regular.woff2",
            text.mono,
        ],
        ["Google Sans", "400 700", "public/fonts/google-sans/GoogleSans-VF.woff2", text.sans],
    ] as const;

    const styles = [];
    const output = join(publicDir, "home-fonts");
    await mkdir(output, { recursive: true });
    await mkdir(join(publicDir, "fonts/slices"), { recursive: true });

    for (const [family, weight, file, content] of faces) {
        const characters = [...new Set(content.match(/[^\p{ASCII}]/gu))].sort().join("");
        if (!characters) {
            continue;
        }

        const font = await subsetFont(await readFile(file), characters, {
            targetFormat: "woff2",
            preserveNameIds: [0, 13, 14],
        });
        const hash = createHash("sha256").update(font).digest("hex").slice(0, 20);
        const url = `/fonts/slices/${hash}.woff2`;
        await writeFile(join(publicDir, url), font);
        styles.push(
            `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url("${url}") format("woff2")}`,
        );
    }

    await writeFile(join(output, `${locale}.css`), styles.join("\n"));
}
