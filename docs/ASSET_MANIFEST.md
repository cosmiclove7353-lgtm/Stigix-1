# Asset manifest

## Photographs

28 temporary photographs (free Pexels and Unsplash stock), none showing STIGIX products. Ideal sizes, subjects and sources: `references/image-replacement-manifest.csv`.
To replace one: put the new file in `web/public/images/…`, then change `src`, `w`, `h`, `alt` and `status` in `web/src/config/media.ts`.

| ID | File | Size | Shows | Status |
|--|--|--|--|--|
| hero.track | /images/hero/hero-track-sprint-01.webp | 2156×1114 | Sprinter accelerating across a wet red running track | placeholder |
| hero.athlete | /images/hero/hero-track-sprint-cutout-01.webp | 2156×1114 | Sprinter in full stride | placeholder |
| sport.cricket | /images/sports/sport-cricket-campaign-01.webp | 1172×780 | Batter in whites driving a red ball | placeholder |
| sport.soccer | /images/sports/sport-soccer-campaign-01.webp | 631×640 | Soccer player controlling a ball out of the air | placeholder |
| sport.baseball | /images/sports/sport-baseball-campaign-01.webp | 1023×785 | Batter in a red jersey and white pants finishing a swing | placeholder |
| sport.basketball | /images/sports/sport-basketball-campaign-01.webp | 451×780 | Player rising to dunk under a blue sky | placeholder |
| sport.field-hockey | /images/sports/sport-field-hockey-campaign-01.webp | 1172×780 | Field hockey player moving the ball across turf | placeholder |
| sport.track-field | /images/sports/sport-track-field-campaign-01.webp | 1536×784 | Sprinter seen from above, driving out of the start | placeholder |
| sport.performance | /images/performance/performance-track-bend-01.webp | 519×780 | Runner alone on the bend of an outdoor track | placeholder |
| campaign.cricket-impact | /images/campaigns/campaign-cricket-impact-01.webp | 1523×785 | Cricket ball striking a bat in a burst of dust | placeholder |
| campaign.baseball-swing | /images/campaigns/campaign-baseball-swing-01.webp | 1523×785 | Batter in red alone at the plate of an empty ballpark | placeholder |
| campaign.lanes | /images/campaigns/campaign-lanes-01.webp | 1536×784 | Numbered lanes on a red running track | placeholder |
| campaign.ground | /images/campaigns/campaign-ground-01.webp | 1536×784 | Evening light across a mown sports field | placeholder |
| campaign.cricket-field | /images/campaigns/campaign-cricket-field-01.webp | 1523×785 | Cricketer crossing a wide open field | placeholder |
| campaign.spikes | /images/performance/performance-sprint-spikes-01.webp | 1523×785 | Sprinter on a red track, seen from behind | placeholder |
| look.court | /images/lookbook/lookbook-court-01.webp | 578×780 | Player dribbling two basketballs on an outdoor court | placeholder |
| look.dunk | /images/lookbook/lookbook-dunk-01.webp | 451×780 | Player at full stretch beneath the hoop | placeholder |
| look.hockey-strike | /images/lookbook/lookbook-hockey-strike-01.webp | 631×560 | Field hockey player bending into a strike | placeholder |
| look.straight-drive | /images/lookbook/lookbook-straight-drive-01.webp | 1172×780 | Batter in whites playing a straight drive | placeholder |
| look.track-turn | /images/lookbook/lookbook-track-turn-01.webp | 519×780 | Runner leaning into the bend | placeholder |
| look.first-touch | /images/lookbook/lookbook-first-touch-01.webp | 850×785 | Soccer player watching the ball onto his chest | placeholder |
| look.evening-net | /images/lookbook/lookbook-evening-net-01.webp | 518×670 | Batter swinging through the line in a park game | placeholder |
| look.night-court | /images/lookbook/lookbook-night-court-01.webp | 1527×789 | Basketball player crossing a court at dusk | placeholder |
| fabric.seam | /images/fabrics/fabric-seam-01.webp | 1532×780 | Blue edging being sewn under a machine foot | placeholder |
| fabric.machine | /images/fabrics/fabric-machine-01.webp | 1536×784 | Hand guiding cloth through a sewing machine | placeholder |
| fabric.needle | /images/fabrics/fabric-needle-01.webp | 1536×784 | Sewing machine needle against a pale background | placeholder |
| fabric.weave-white | /images/fabrics/fabric-weave-white-01.webp | 1536×784 | White woven cloth, close up | placeholder |
| fabric.weave-red | /images/fabrics/fabric-weave-red-01.webp | 1536×784 | Deep red woven cloth, close up | placeholder |
| fabric.sublimated | /images/fabrics/fabric-sublimated-01.webp | 2000×1030 | Three STIGIX sublimated shirts with graphics running across the whole garment | final |

## 3D garment models

Every model is a **demonstration placeholder**: a pattern traced from the outline of a STIGIX drawing, sewn and draped in a cloth simulation, carrying that product's own artwork. They are not scans or production patterns.

| Model | Products | Size W×H×D (m) | File | Replace with |
|--|--|--|--|--|
| `models/garments/baseball-jersey-wide.glb` | 1 | 0.57 × 0.71 × 0.21 | 501 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/baseball-jersey.glb` | 12 | 0.53 × 0.65 × 0.24 | 499 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/baseball-pant.glb` | 4 | 0.33 × 1.14 × 0.19 | 712 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/basketball-short.glb` | 8 | 0.29 × 0.62 × 0.15 | 398 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/crew-tee.glb` | 6 | 0.53 × 0.73 × 0.22 | 539 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/hoody.glb` | 5 | 0.40 × 0.88 × 0.20 | 594 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/mandarin-tee.glb` | 12 | 0.54 × 0.83 × 0.24 | 591 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/pant.glb` | 15 | 0.32 × 1.15 × 0.16 | 637 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/polo.glb` | 1 | 0.52 × 0.80 × 0.22 | 568 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/pullover.glb` | 5 | 0.39 × 0.72 × 0.20 | 528 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/raglan-tee.glb` | 16 | 0.54 × 0.78 × 0.23 | 563 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/short.glb` | 21 | 0.35 × 0.44 × 0.19 | 344 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/skirt.glb` | 7 | 0.28 × 0.40 × 0.28 | 270 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/sleeveless.glb` | 21 | 0.34 × 0.78 × 0.24 | 501 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/training-short.glb` | 6 | 0.32 × 0.54 × 0.17 | 383 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/wind-jacket-short.glb` | 4 | 0.55 × 0.74 × 0.19 | 481 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/wind-jacket.glb` | 4 | 0.41 × 0.74 × 0.19 | 543 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |
| `models/garments/zip-jacket.glb` | 9 | 0.43 × 0.77 × 0.20 | 593 kB | Production model, see 3D_ASSET_REQUIREMENTS.md |

## 3D textures

- Artwork: `textures/garments/{product}-top.webp` and `-bottom.webp`, 157 files made from the product drawings. Front on the left half, back on the right.
- Track kits A to G have no back drawing for the bottom, so its back is plain, in the main color.
- Fabric: `textures/fabrics/*-normal.webp`, 6 generated surface patterns. Illustrative only: the live site does not name fabrics per product.
- Studio light is built in code, so there is no environment image to replace.

## Not supplied yet

- 3D for 6 caps and 1 pair of socks. They keep the normal image gallery.
- 360° photo sequences. None exist, so the live 3D model is used instead.
- Product photography. The product images are the live store's drawings, cut out and cleaned.
