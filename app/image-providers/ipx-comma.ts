import type { ImageProvider } from "@nuxt/image";
import { encodeParam, encodePath, joinURL } from "ufo";

const keyMap: Record<string, string> = {
    format: "f",
    width: "w",
    height: "h",
    resize: "s",
    quality: "q",
    background: "b",
    position: "pos",
};

export default function ipxComma(): ImageProvider<Record<string, unknown>> {
    return {
        validateDomains: true,
        supportsAlias: true,
        getImage(src, { modifiers, baseURL }, ctx) {
            const mods: Record<string, unknown> = { ...modifiers };
            if (mods.width && mods.height) {
                mods.resize = `${mods.width}x${mods.height}`;
                delete mods.width;
                delete mods.height;
            }

            const params =
                Object.entries(mods)
                    .filter(([, value]) => value !== undefined)
                    .map(
                        ([key, value]) =>
                            `${encodeParam(keyMap[key] ?? key)}_${encodeParam(String(value))}`,
                    )
                    .join(import.meta.client && !import.meta.dev ? "%2C" : ",") || "_";

            const base =
                typeof baseURL === "string" && baseURL
                    ? baseURL
                    : joinURL(ctx.options.nuxt.baseURL, "/_ipx");

            return { url: joinURL(base, params, encodePath(src as string)) };
        },
    };
}
