# Reference and component research

## Brand references
Looked at: Sail Racing, Rolex and Rolls-Royce homepages in a browser; lululemon, North Sails and Louis Vuitton homepages as text only. Taken from them: generous space, one idea per screen, quiet controls, motion that shows the product. No layout, text or asset was copied.
**Not inspected:** prabhainternationale.com (could not be reached). No multi-page study was made of any brand.
**Not received:** the client WhatsApp video and `ui components.pdf` were named in the briefs but not attached. The 3D viewer follows the written brief.

## Component libraries
Source lists and licences were read. Live demos were not opened. No code was copied and none is a dependency, apart from Lenis.

| Library | Source | Licence | Idea considered | Where the idea appears, written from scratch | Phone, access, cost |
|--|--|--|--|--|--|
| React Bits | github.com/DavidHDev/react-bits | MIT + Commons Clause | Magnetic, tilt | `PointerEffects`: buttons, cards | Mouse only, off with reduced motion, one listener |
| Magic UI | github.com/magicuidesign/magicui | MIT | Lens | `ClothLens`: home fabric story | Mouse only, hidden from screen readers |
| Motion Primitives | github.com/ibelick/motion-primitives | No licence file found, so ideas only | Text reveal | `Lines`: headlines | Text stays selectable |
| Animate UI | github.com/imskyleen/animate-ui | MIT + Commons Clause | Rolling button label | `.btn` in `base.css` | CSS only |
| Animata | github.com/codse/animata | MIT | Expanding image bars | `ColourBars` | Real buttons, keyboard works |
| SmoothUI | github.com/educlopez/smoothui | MIT | Shared-element card | Card image grows into the product page | Browser view transitions |
| Cult UI | github.com/nolly-studio/cult-ui | MIT | Pinned scroll stories | Home sports and performance sections | Plain layout on phones |
| shadcn/ui | github.com/shadcn-ui/ui | MIT | Dialog and drawer behaviour | `Sheet`, on the native dialog | Browser focus trap |
| Eldora UI | github.com/karthikmudunuri/eldoraui | MIT | None used | – | – |
| Lenis | github.com/darkroomengineering/lenis | MIT | Smooth wheel scrolling | `SmoothScrollProvider` (dependency) | Mouse only |

## Dependencies added
three, @react-three/fiber, @react-three/drei (MIT) for 3D; gsap and @gsap/react (GSAP standard no-charge licence); lenis (MIT).
