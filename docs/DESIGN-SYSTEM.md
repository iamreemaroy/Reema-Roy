# Design system

All tokens are CSS custom properties in `src/styles/global.css`. Use the tokens; never hard-code values in components.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--violet-800` | `#4B0F9C` | Deep Violet: headings accents, strong brand |
| `--violet-700` | `#6815C8` | Primary Purple: links, brand |
| `--violet-600` | `#8B2BE2` | Bright Violet: gradients, focus rings |
| `--magenta-500` | `#F02A91` | Magenta: **decorative and large text only** (3.6:1 on white) |
| `--magenta-600` | `#C4136E` | Accessible magenta for small text (5.3:1) |
| `--pink-300` | `#F8C5E8` | Soft Pink: text on dark backgrounds |
| `--pink-100` | `#FFF0F8` | Blush section background |
| `--violet-100` | `#F2E9FF` | Lavender section background, chips |
| `--cream` | `#FFFAFD` | Page background |
| `--navy` | `#17132F` | Headings, dark sections |
| `--ink` | `#241D3F` | Body text |
| `--muted` | `#625C72` | Secondary text (darkened from #696477 for contrast) |

**Gradients**

| Token | Use |
| --- | --- |
| `--grad-brand` | CTA bands |
| `--grad-button` | Primary buttons, icon badges |
| `--grad-soft` | Page heroes |
| `--grad-night` | Dark sections and footer |
| `--grad-text` | Highlighted headline words |

**Accent themes:** set `data-accent="violet|magenta|plum|indigo"` on a card. Inside it, use `--acc` and `--acc-soft`.

## Typography

| Role | Font | Notes |
| --- | --- | --- |
| Display / headings | **Fraunces Variable** (serif) | Weight 500–600. Italic for highlighted words |
| Body / UI | **Plus Jakarta Sans Variable** | 400–700 |

**Scale:** `--fs-xs` 0.78rem → `--fs-h1` fluid (2.4–4.4rem). All heading sizes use `clamp()` so they scale smoothly between mobile and desktop.

**Highlight pattern:**

| Context | Markup |
| --- | --- |
| Hero / H1 | `<em class="hl-grad">word</em>` (gradient text) |
| Section H2 | `<em class="hl">word</em>` (magenta italic) |

## Spacing & layout

| Token | Value |
| --- | --- |
| Base unit | 4px — tokens run from `--space-1` (0.25rem) to `--space-9` (6rem) |
| `--section-y` | Fluid vertical rhythm for sections (3.5–6.5rem) |
| `--container` | 1200px content width |
| `--gutter` | Fluid side padding, minimum 16px |
| `--container-narrow` | 760px, for articles and FAQs |

**Grid helpers:** `.grid-2`, `.grid-3`, `.grid-4` (auto-fit, responsive with no breakpoints needed).

## Radii & shadows

| Type | Tokens |
| --- | --- |
| Radii | `--radius-sm` 10 · `--radius-md` 16 · `--radius-lg` 24 · `--radius-xl` 32 · `--radius-pill` |
| Shadows | `--shadow-xs` → `--shadow-lg` (violet-tinted), `--shadow-pink` for primary buttons |

## Components

| Component | Class / file |
| --- | --- |
| Buttons | `.btn` + `--primary` · `--secondary` · `--ghost` · `--light` · `--outline-light` · `--sm` |
| Card | `.card`, `.card--hover`, `.card--link` (whole card clickable via `.card__link`) |
| Section heading | `.section-head` (+ `--center`, `--split`) with `.eyebrow` |
| Sections | `.section` + `--lavender` · `--blush` · `--soft` · `--night` · `--tight` |
| Chips & filters | `.chip`, `.chip--pink`, `.chip--outline`, `.filter[aria-pressed]` |
| Lists | `.checklist` |
| Icon badge | `.icon-badge` (+ `--grad`, `--pink`) |
| Prose | `.prose` for article and case-study body text |
| Forms | `.field`, `.input`, `.select`, `.textarea`, `.field-error` |
| Page hero | `PageHero.astro` (breadcrumbs, eyebrow, optional aside slot) |
| CTA band | `CTABand.astro` |
| Icons | `Icon.astro` (Lucide-style outline set + brand marks) |

## Motion & accessibility

- Subtle hover lifts (`translateY(-2…-4px)`) and image zooms. Content below the fold fades in once using `.reveal`.
- Everything is disabled under `prefers-reduced-motion: reduce`.
- Focus ring: 3px magenta outline on `:focus-visible`.
- Minimum touch target is 44px. Body text contrast is ≥ 4.5:1 (Lighthouse accessibility: 100 on every page).
