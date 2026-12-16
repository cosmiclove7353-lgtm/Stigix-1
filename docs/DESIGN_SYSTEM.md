# Design system

**Signature:** the 9° lean of the STIGIX wordmark. It shapes buttons, masks, image wipes, swatches, markers and section edges (`--lean`, `--tan` in `web/src/styles/base.css`).

| Token | Value | Use |
|--|--|--|
| paper | #FFFFFF | Page |
| ivory | #F7F6F2 | Quiet sections |
| stone | #F3F3F3 | Product ground |
| line | #E6E5E1 | Rules |
| ink | #171717 | Text, hover plate |
| crimson | #B01C2E | Main action, progress, active state |

**Type:** Archivo variable, self-hosted. Wide (115–122%) for headlines, normal for text.
**Spacing:** `--pad` for page edges, `--sec` between sections. Both scale with the window.
**Breakpoints:** 560, 760, 900, 1500, 2400 and 3400 px. Above 2400 the same layout uses larger type.
**Controls:** at least 44 px, visible focus, no information by color alone.
**Wording:** American English, as on the live site. Say "quote", never "buy".
