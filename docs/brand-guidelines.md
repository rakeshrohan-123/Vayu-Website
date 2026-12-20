# Brand and design system

## 1. Brand core

| | |
| --- | --- |
| Legal name | Vayu Technologies Private Limited |
| Short name | Vayu Technologies / Vayu |
| Tagline | **Technology. People. Possibilities.** |
| Three pillars | Business Services · Technology Products · Learning |
| Products | Vayu BFSI Agent Platform · Vayu Voice.ai · Vayu Learning |

**Name meaning:** *Vayu* is the Sanskrit word for wind. The brand uses that as a signal of movement, direction and quiet force, not as literal weather imagery.

**Positioning:** a technology and services company that connects operational delivery, applied AI and capability building.

**Personality:** clear, calm, practical, warm, honest.

## 2. Voice and messaging

Write like an experienced operator explaining something important to a peer.

**Do**

- Lead with the reader's problem.
- Use concrete verbs and real constraints.
- Say what a thing is, who it is for and what happens next.
- Prefer “supports”, “can cover”, “designed to” when something is a capability rather than a guarantee.
- Keep paragraphs short.

**Avoid**

- Hype: revolutionary, cutting-edge, world-class, game-changing, unlock, seamless, 10x, disrupt.
- Unverifiable claims and invisible social proof.
- Jargon without a plain-language explanation.
- Promising outcomes the company does not control (for example, a guaranteed job).

**Examples**

| Instead of | Write |
| --- | --- |
| “We are a world-class AI powerhouse.” | “We build AI products for specific workflows, and we stay involved when they meet real operations.” |
| “Unlock your potential with our cutting-edge courses.” | “Learn the work, not just the vocabulary: guided sessions, exercises and a project review.” |
| “Trusted by 500+ clients.” | Omit it until the number is real and approved. |

## 3. Logo

The supplied identity is a **provisional implementation** created for this website. If Vayu has an approved logo, replace it.

- Lockup: V mark + `VAYU` wordmark + `TECHNOLOGIES` descriptor.
- Dark variant: navy mark, navy wordmark, muted descriptor.
- Light variant: translucent white mark, white wordmark, white/55 descriptor.
- Minimum size: 28px mark; keep the wordmark legible.
- Clear space: at least the height of the V on all sides.
- Do not stretch, rotate, recolour outside the palette, add shadows or place the dark variant on a busy image.

## 4. Colour

| Token | Hex | Role | Contrast notes |
| --- | --- | --- | --- |
| Navy | `#142B49` | Headings, footer, dark panels | 14.3:1 on white |
| Navy deep | `#0D1E33` | Graphic detail | |
| Blue | `#2878D0` | Brand accent, large display text, lines, icons | 4.48:1 on white – **not** for normal text |
| Blue ink | `#1F66B4` | Text links, eyebrows, primary buttons | 5.8:1 on white |
| Blue soft | `#EAF2FB` | Icon wells, highlights | |
| Green | `#20A68A` | Decorative dots and marks | 3.05:1 – decorative/large only |
| Green ink | `#147A66` | Small icons on green-soft | 4.7:1 |
| Green soft | `#E8F6F2` | Success/check backgrounds | |
| Ink | `#253449` | Body text | 12.6:1 on white |
| Muted | `#5F6E82` | Secondary text | 5.2:1 white, 4.8:1 mist |
| Line | `#E5EAF0` | Dividers, card borders | Decorative only |
| Control | `#7C8BA1` | Form control borders | 3.46:1 on white |
| Mist | `#F4F6F9` | Alternate section background | |
| White | `#FFFFFF` | Primary background | |

Two deliberate adjustments from the suggested palette:

1. **Muted** is `#5F6E82` rather than `#64748B`, because the latter is only 4.40:1 on the mist background (below AA for normal text).
2. **Blue ink** was added because `#2878D0` is 4.48:1 on white, just below AA for normal text. The brand blue remains for large type, icons and decoration.

Suggested balance: white 65–75%, mist 10–15%, navy 10–15%, blue ≤5%, green ≤2%.

## 5. Typography

- **Headings:** Manrope, 600–800, tight tracking on large sizes.
- **Body:** Inter, 400–600.
- Loaded with `next/font/google`; no external font requests at runtime.

Scale (approximate, responsive): display 56–76, h1 40–58, h2 30–44, h3 20–26, body large 18, body 16, small 14, eyebrow 11–12 uppercase.

Do not use more than two families. Use weight and size for hierarchy before adding colour.

## 6. Layout and grid

- Max width 1216px; page padding 20/24/32px.
- 8px spacing base; section padding 64px mobile / 96px desktop.
- Common splits: 7/5 hero, 8/4 editorial, 3-column card grids.
- Body measure 65–75 characters.
- Breakpoints: <640 mobile, 640–1023 tablet, ≥1024 desktop.
- Content must reflow at 320px and 400% zoom.

## 7. Surfaces and components

- 1px `line` borders; 6px radius controls, 8–12px cards/panels.
- One soft shadow token, used mainly on floating panels and the form.
- Flat cards; hover changes border/text, not position.
- Dark sections: navy background, white headings, white/60–75 body, blue-200 eyebrows.
- CTA panel: navy, wind motif, one white primary and one outlined secondary button.
- Buttons: 6px radius, semibold 14px text, primary blue-ink, secondary white with border, light/outline variants on navy.
- Forms: visible labels, 1px control border, red error border plus text, blue focus ring.

## 8. Motion

- 150–300ms interaction; 300–500ms deliberate entrance.
- Transform/opacity only.
- Respect reduced motion.
- Primary content must not depend on animation to become visible.
- Use motion in interactive flows (form feedback, disclosure), not as wallpaper.

## 9. Iconography and motifs

- Lucide, stroke 1.5–1.75, 16/20/24px.
- Decorative icons hidden from assistive technology; icon-only controls labelled.
- Custom SVG motifs: wind lines, agent network, voice waveform, learning path.
- No emoji, no random illustrations, no stock handshake photography.

## 10. Accessibility commitments

- WCAG 2.2 AA minimum.
- Contrast, focus visibility, keyboard access, target size, error identification, reduced motion, reflow.
- The palette table above records the contrast decisions that affect visual design.

## 11. Asset status

| Asset | Status |
| --- | --- |
| Logo | Provisional original SVG implementation; replace with approved identity if one exists |
| Fonts | Manrope + Inter via next/font |
| Photography | Intentionally none |
| Illustrations | Original SVG motifs |
| Contact details | Environment-driven; intentionally absent until real values are supplied |
| Social links | None configured |
