# Font licenses and build pipeline

License files for the font stack. Each bundled family is distributed under the SIL Open Font License
1.1 (OFL). Keep the license files alongside the fonts and preserve the copyright notices.

| Font                | Role                    | Files                        | License file                                          | Source                                          |
| ------------------- | ----------------------- | ---------------------------- | ----------------------------------------------------- | ----------------------------------------------- |
| Google Sans Flex    | Latin sans (UI/article) | `google-sans-flex`           | `google-sans-flex/google-sans-flex-OFL.txt`           | https://github.com/googlefonts/googlesans-flex  |
| Google Sans         | Greek/Cyrillic sans     | `google-sans`                | `google-sans/google-sans-OFL.txt`                     | https://fonts.google.com/specimen/Google+Sans   |
| Source Han Sans CN  | zh-CN and en            | `slices/source-han-sans-cn`  | `slices/source-han-sans-cn/source-han-sans-OFL.txt`   | https://github.com/adobe-fonts/source-han-sans  |
| Source Han Sans TW  | zh-TW                   | `slices/source-han-sans-tw`  | `slices/source-han-sans-tw/source-han-sans-OFL.txt`   | https://github.com/adobe-fonts/source-han-sans  |
| Libre Baskerville   | Latin serif (novel)     | `libre-baskerville`          | `libre-baskerville/libre-baskerville-OFL.txt`         | https://github.com/impallari/Libre-Baskerville  |
| Source Han Serif CN | zh-CN and en            | `slices/source-han-serif-cn` | `slices/source-han-serif-cn/source-han-serif-OFL.txt` | https://github.com/adobe-fonts/source-han-serif |
| Source Han Serif TW | zh-TW                   | `slices/source-han-serif-tw` | `slices/source-han-serif-tw/source-han-serif-OFL.txt` | https://github.com/adobe-fonts/source-han-serif |
| Cascadia Code       | Latin mono (code)       | `cascadia-code`              | `cascadia-code/cascadia-code-OFL.txt`                 | https://github.com/microsoft/cascadia-code      |
| Sarasa Mono CL      | CJK mono fallback       | `slices/sarasa-mono-cl`      | `slices/sarasa-mono-cl/sarasa-gothic-OFL.txt`         | https://github.com/be5invis/Sarasa-Gothic       |

## Regional fonts

`zh-TW` uses Source Han Sans TW for the interface and articles, and Source Han Serif TW for novels.
`zh-CN` and `en` use the CN fonts for Chinese text. The Latin and monospace fonts are shared.

Both regional subsets come from Adobe’s
[Source Han Sans](https://github.com/adobe-fonts/source-han-sans/tree/release/Variable/WOFF2/OTF/Subset)
and
[Source Han Serif](https://github.com/adobe-fonts/source-han-serif/tree/release/Variable/WOFF2/OTF/Subset)
variable WOFF2 releases. Keep the full files under `assets/font-sources/` and omit the `.otf` infix
in the local filenames.

## CJK chunking

Run `bun run fonts:split` to rebuild all slices with Node. Use `bun run fonts:split tw` to rebuild
only the TW slices. The other groups are `cn` and `mono`. The splitter groups characters from the
Traditional Chinese interface, articles and novels together to reduce requests. Unused characters
remain available in additional slices.

The generated stylesheets in `app/assets/css/` map Unicode ranges to content-hashed WOFF2 files
under `public/fonts/slices/`. The browser loads one regional stylesheet with the shared fonts.
Cloudflare caches the slices as immutable assets. The full source fonts stay out of the deployment.

For each localized homepage, `bun run generate` extracts the text from the prerendered HTML, subsets
the selected fonts and writes the matching stylesheet under `/home-fonts/`. The development server
uses the regular slices on all pages.

All fonts are self-hosted.
