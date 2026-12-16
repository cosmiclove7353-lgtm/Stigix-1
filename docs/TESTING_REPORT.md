# Testing report

Local production build, 16 December 2026, Chromium with software graphics. No real phone, Safari or Firefox was available.

| Check | Result |
|--|--|
| ESLint, TypeScript, build | 0 warnings, 0 errors, 159 pages |
| API: pytest, ruff | 13 of 13, clean |
| Shopping, quote, designer, forms, redirects (with the API) | 44 of 44. One expected console message: the server refusing a fake image |
| 3D viewer | 43 of 43, no console errors |
| Overflow and broken images, 17 pages at 1920, 1440, 1280, 1024, 768, 430, 390, 360 | None. Home, shop and product also at 3840 |
| axe (WCAG 2.2 AA and best practice), 1280 and 390, 3D open too | 0 violations |
| Scroll, slow frames | 60 fps typical (16.7 ms), 95% under 33.4 ms, slowest 83.2 ms |
| Memory over 6 round trips | Page elements and listeners constant |

## Lighthouse (local, no network distance)
| Page | Phone | Desktop |
|--|--|--|
| Home | 96–98 warm; 73 on the first request after a fresh build, while images were being prepared | 100 |
| Shop | 95 | 100 |
| Product | 99 | 100 |

Accessibility, best practice and SEO: 100 on all three. Layout shift: 0.

## 3D cost
Opening the 3D tab on a cricket kit downloads about 0.9 MB: 302 kB code, 399 kB model, 164 kB textures. Nothing before that. Ready in 2.5–3 s on this machine without a graphics card.

## Defects found by these tests and fixed
- Invisible hero line covered the hero buttons and blocked clicks
- A vertical swipe over the model did not scroll the page on phones
- Views did not redraw with reduced motion on
- Old markers stayed behind after switching garments
- The bottom panel covered part of the scene

## Not tested
Real devices, Safari, Firefox, real screen readers, real visitor speeds, a real webhook, load, and a production server.

## Run again
Needs Python `playwright opencv-python-headless numpy`, with the site and API running:
```
export STIGIX_URL=http://localhost:3000
python3 tests/e2e/garment_viewer.py
python3 tests/e2e/shopping_flow.py
python3 tests/e2e/site_sweep.py
AXE_PATH=/path/to/axe.min.js python3 tests/e2e/accessibility.py
python3 tests/performance/scroll_motion.py
```
