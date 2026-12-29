/**
 * Central image configuration. To replace a temporary image, put the new file in public/images
 * and change `src`, `w` and `h` here (or keep the same filename). No component edits are needed.
 */
export type Media = { src: string; w: number; h: number; alt: string; focus?: string; status: "placeholder" | "final" };

export const media = {
  "hero.track": { src: "/STIGIX-Red-White-Scroll.webp", w: 1796, h: 876, alt: "Close-up of white and crimson mesh jersey fabric with a stitched seam", focus: "50% 30%", status: "final" },
  "hero.athlete": { src: "/images/hero/hero-jersey-floating-cutout-01.webp", w: 4312, h: 2228, alt: "Floating black and crimson STIGIX jersey", status: "final" },
  "sport.cricket": { src: "/images/sports/sport-cricket-campaign-01.webp", w: 1172, h: 780, alt: "Batter in whites driving a red ball", focus: "30% 60%", status: "placeholder" },
  "sport.soccer": { src: "/images/sports/sport-soccer-campaign-01.webp", w: 631, h: 640, alt: "Soccer player controlling a ball out of the air", focus: "58% 50%", status: "placeholder" },
  "sport.baseball": { src: "/images/sports/sport-baseball-campaign-01.webp", w: 1023, h: 785, alt: "Batter in a red jersey and white pants finishing a swing", focus: "40% 60%", status: "placeholder" },
  "sport.basketball": { src: "/images/sports/sport-basketball-campaign-01.webp", w: 451, h: 780, alt: "Player rising to dunk under a blue sky", status: "placeholder" },
  "sport.field-hockey": { src: "/images/sports/sport-field-hockey-campaign-01.webp", w: 1172, h: 780, alt: "Field hockey player moving the ball across turf", focus: "48% 60%", status: "placeholder" },
  "sport.track-field": { src: "/images/sports/sport-track-field-campaign-01.webp", w: 1536, h: 784, alt: "Sprinter seen from above, driving out of the start", focus: "60% 40%", status: "placeholder" },
  "sport.performance": { src: "/images/performance/performance-track-bend-01.webp", w: 519, h: 780, alt: "Runner alone on the bend of an outdoor track", status: "placeholder" },
  "campaign.cricket-impact": { src: "/images/campaigns/campaign-cricket-impact-01.webp", w: 1523, h: 785, alt: "Cricket ball striking a bat in a burst of dust", status: "placeholder" },
  "campaign.baseball-swing": { src: "/images/campaigns/campaign-baseball-swing-01.webp", w: 1523, h: 785, alt: "Batter in red alone at the plate of an empty ballpark", focus: "62% 60%", status: "placeholder" },
  "campaign.lanes": { src: "/images/campaigns/campaign-lanes-01.webp", w: 1536, h: 784, alt: "Numbered lanes on a red running track", status: "placeholder" },
  "campaign.ground": { src: "/images/campaigns/campaign-ground-01.webp", w: 1536, h: 784, alt: "Evening light across a mown sports field", status: "placeholder" },
  "campaign.cricket-field": { src: "/images/campaigns/campaign-cricket-field-01.webp", w: 1523, h: 785, alt: "Cricketer crossing a wide open field", focus: "72% 60%", status: "placeholder" },
  "campaign.spikes": { src: "/images/performance/performance-sprint-spikes-01.webp", w: 1523, h: 785, alt: "Sprinter on a red track, seen from behind", status: "placeholder" },
  "look.court": { src: "/images/lookbook/lookbook-court-01.webp", w: 578, h: 780, alt: "Player dribbling two basketballs on an outdoor court", status: "placeholder" },
  "look.dunk": { src: "/images/lookbook/lookbook-dunk-01.webp", w: 451, h: 780, alt: "Player at full stretch beneath the hoop", status: "placeholder" },
  "look.hockey-strike": { src: "/images/lookbook/lookbook-hockey-strike-01.webp", w: 631, h: 560, alt: "Field hockey player bending into a strike", status: "placeholder" },
  "look.straight-drive": { src: "/images/lookbook/lookbook-straight-drive-01.webp", w: 1172, h: 780, alt: "Batter in whites playing a straight drive", status: "placeholder" },
  "look.track-turn": { src: "/images/lookbook/lookbook-track-turn-01.webp", w: 519, h: 780, alt: "Runner leaning into the bend", status: "placeholder" },
  "look.first-touch": { src: "/images/lookbook/lookbook-first-touch-01.webp", w: 850, h: 785, alt: "Soccer player watching the ball onto his chest", status: "placeholder" },
  "look.evening-net": { src: "/images/lookbook/lookbook-evening-net-01.webp", w: 518, h: 670, alt: "Batter swinging through the line in a park game", status: "placeholder" },
  "look.night-court": { src: "/images/lookbook/lookbook-night-court-01.webp", w: 1527, h: 789, alt: "Basketball player crossing a court at dusk", focus: "60% 50%", status: "placeholder" },
  "fabric.seam": { src: "/images/fabrics/fabric-seam-01.webp", w: 1532, h: 780, alt: "Blue edging being sewn under a machine foot", status: "placeholder" },
  "fabric.machine": { src: "/images/fabrics/fabric-machine-01.webp", w: 1536, h: 784, alt: "Hand guiding cloth through a sewing machine", status: "placeholder" },
  "fabric.needle": { src: "/images/fabrics/fabric-needle-01.webp", w: 1536, h: 784, alt: "Sewing machine needle against a pale background", status: "placeholder" },
  "fabric.weave-white": { src: "/images/fabrics/fabric-weave-white-01.webp", w: 1536, h: 784, alt: "White woven cloth, close up", status: "placeholder" },
  "fabric.weave-red": { src: "/images/fabrics/fabric-weave-red-01.webp", w: 1536, h: 784, alt: "Deep red woven cloth, close up", status: "placeholder" },
  "fabric.sublimated": { src: "/images/fabrics/fabric-sublimated-01.webp", w: 2000, h: 1030, alt: "Three STIGIX sublimated shirts with graphics running across the whole garment", focus: "60% 50%", status: "final" },
} satisfies Record<string, Media>;

export type MediaId = keyof typeof media;
export const getMedia = (id: string): Media => (media as Record<string, Media>)[id];
