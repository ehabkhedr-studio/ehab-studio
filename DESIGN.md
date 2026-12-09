# DESIGN.md — Ehab Khedr Studio

Design system for `ehabkhedr.studio`. Derived from the ElevenLabs reference spec (Google Stitch DESIGN.md method), adapted for the studio brand. The personal site (`ehabkhedr.com`) uses the warm "Sahara" system — this site must never look like it.

## 1. Theme

Restrained, airy, engineering-clean. White canvas, typography does the work, shadows are felt rather than seen. One deliberate signature: a spectral hairline (white light split into red, green, blue) — the studio's flagship game splits light, and the awards it competes in are called Chroma. Everything else stays achromatic with warm undertones.

## 2. Tokens

### Color
| Token | Value | Use |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--surface` | `#f5f5f5` | Alternate sections |
| `--stone` | `rgba(245,242,239,0.8)` | Featured CTA, warm signature |
| `--fg` | `#000000` | Headings, primary text |
| `--fg-muted` | `#4e4e4e` | Body, descriptions |
| `--fg-tertiary` | `#777169` | Meta, muted links |
| `--border` | `#e5e5e5` | Explicit borders |
| `--border-subtle` | `rgba(0,0,0,0.05)` | Section dividers |
| `--spectral` | `linear-gradient(90deg,#ff4d4d,#ffd24d,#4dff88,#4db8ff,#b84dff)` | The signature hairline |

### Typography
| Role | Font | Size | Weight | Notes |
|---|---|---|---|---|
| Display | Inter Tight | clamp(44px, 7vw, 72px) | 300 | line-height 1.05, letter-spacing −0.02em. Lightness is the identity — never bold. |
| Section heading | Inter Tight | 34px | 300 | line-height 1.15 |
| Card heading | Inter Tight | 22px | 400 | line-height 1.2 |
| Body | Inter | 17px | 400 | line-height 1.6, letter-spacing +0.01em |
| Eyebrow / meta | Geist Mono | 12px | 400 | uppercase, letter-spacing 0.12em |
| Button | Inter | 15px | 500 | — |
| Fine print | Inter | 12px | 400 | — |

Fonts: Google Fonts — Inter Tight (300/400), Inter (400/500), Geist Mono (400).

### Shadows (always sub-0.1 opacity, always stacked)
- Inset edge: `rgba(0,0,0,0.075) 0 0 0 0.5px inset`
- Outline ring: `rgba(0,0,0,0.06) 0 0 0 1px`
- Elevation: `rgba(0,0,0,0.04) 0 4px 4px`
- Card stack: `rgba(0,0,0,0.06) 0 0 0 1px, rgba(0,0,0,0.04) 0 1px 2px, rgba(0,0,0,0.04) 0 2px 4px`
- Warm lift: `rgba(78,50,23,0.06) 0 6px 16px`

### Radii
Buttons pill `9999px`; featured CTA `30px`; cards `20px`; panels `24px`; small elements `8px`.

### Spacing
8px base. Section padding `96px` desktop / `64px` mobile. Content max-width `1120px`, prose `68ch`.

## 3. Components

- **Primary pill**: black `#000` background, white text, `9999px`, `14px` horizontal padding.
- **Warm stone pill**: `rgba(245,242,239,0.8)`, `30px` radius, `12px 20px`, warm lift shadow. The signature CTA.
- **White pill**: white background, card shadow stack.
- **Cards**: white, `20px` radius, card shadow stack, `1px` border on hover deepen.
- **Eyebrow**: Geist Mono uppercase, muted, with a `2px` spectral hairline above the hero only.
- **Section rhythm**: alternate `#ffffff` and `#f5f5f5` full-width bands; generous vertical space; each section reads like an exhibit.

## 4. Do / Don't

Do: light-weight display type; stacked whisper shadows; warm stone accents; generous whitespace; one spectral hairline as the brand mark.
Don't: bold display headings; heavy shadows; cool-gray borders; sharp corners on cards; heavy opaque buttons; more than one spectral element per viewport.

## 5. Accessibility

Contrast ≥ 4.5:1 for body text; visible focus rings (`2px` outline offset `3px`, color `rgba(0,0,0,0.4)` on white); `prefers-reduced-motion` disables animations; semantic landmarks; touch targets ≥ 44px.
