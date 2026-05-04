# Design Brief: ইয়াকুব আলী মডেল একাডেমি K-12 Management Platform

**Theme:** Light-primary with optional dark mode. Royal Blue authority, soft white clarity.

**Tone & Purpose:** Premium educational institution interface. Supportive, trustworthy, culturally authentic Bengali-first typography. For students, teachers, parents, and admins.

**Differentiation:** Glassmorphic containers (20% opacity white + 16px backdrop blur) paired with Royal Blue accents. Bengali typography as first-class design citizen. No overlapping elements across mobile (375px+).

## Color Palette

| Token | Light | Dark | OKLCH | Contrast Use |
| --- | --- | --- | --- | --- |
| **Primary** | Royal Blue | Lighter Blue | `0.35 0.09 268` / `0.65 0.15 268` | Authority, primary CTA, header |
| **Background** | Soft White | Deep Blue-Black | `0.98 0.01 0` / `0.1 0.01 268` | Page base |
| **Card** | White | Dark Blue | `1.0 0.01 0` / `0.15 0.01 268` | Glassmorphic containers |
| **Foreground** | Deep Blue | Near-White | `0.12 0.01 268` / `0.95 0 0` | Body text |
| **Accent** | Brighter Blue | Bright Blue | `0.65 0.12 268` / `0.7 0.18 268` | Highlights, interactive states |
| **Muted** | Light Grey | Dark Grey | `0.94 0.01 0` / `0.22 0.01 0` | Secondary text, disabled |
| **Destructive** | Red-Orange | Red | `0.55 0.22 25` / `0.65 0.19 22` | Delete, error states |

## Typography

| Role | Font | Scale | Weight | Use |
| --- | --- | --- | --- | --- |
| **Display** | Fraunces | 32–48px | 700 | School name, section headers, Bengali branding |
| **Body** | General Sans | 14–16px | 400–500 | Main content, cards, paragraphs |
| **Mono** | System | 12–14px | 400 | Codes, financial figures, IDs |

Bengali rendering: Display font supports Bengali script for 'ইয়াকুব আলী মডেল একাডেমি' header and religious calligraphy 'পড় তোমার প্রভুর নামে' (top-right, elegant, non-intrusive).

## Structural Zones

| Zone | Background | Border | Treatment | Content |
| --- | --- | --- | --- | --- |
| **Header** | `bg-background` | `border-b border-border/20` | Glass (blur + 0.2 opacity white) | School name (center), established year (subtitle), calligraphy (top-right) |
| **Navigation** | `bg-card` | `border-b border-border` | Solid white or dark variant | Tabs: Dashboard, E-Learning Hub, Financials, Notices, Admin |
| **Content** | `bg-background` | None | Clean, spacious | Card-based grid (adaptive) |
| **Card** | `bg-card` | `border-border/10` | Glass (blur + high chroma border) | Module content: Video Lectures, PDF Resources, Quizzes, Dues, etc. |
| **Admin Panel** | `bg-card` | `border-destructive/30` | Glass with accent border | Input fields, file uploads, notice posting (role-restricted) |
| **Footer** | `bg-muted/20` | `border-t border-border/20` | Minimal | Credits, app info |

## Component Patterns

- **Primary Button:** `bg-primary text-primary-foreground rounded-lg shadow-glass` — CTA, enrolled courses.
- **Secondary Button:** `bg-secondary text-secondary-foreground border-border` — Alt action, download.
- **Glass Card:** `.glass` utility or `.glass-dark` — All primary content sections (E-Learning, Financials, Notices, Admin).
- **Input Field:** `bg-input border-border rounded-md` — Forms, search, admin inputs.
- **Badge:** `.primary-accent` — Status, role labels, notifications.
- **Avatar/Thumbnail:** `rounded-lg shadow-xs border-border/20` — Student/teacher pics, video thumbnails.
- **Financial Symbol:** Bengali Taka (৳) rendered in mono font with primary accent color.

## Spacing & Rhythm

- **Safe area padding:** 16px (mobile), 24px (tablet), 32px (desktop).
- **Card spacing:** 16px gap between cards (mobile), 20px (tablet+).
- **Section margin:** 32px top/bottom (mobile), 48px (tablet+).
- **No overlapping:** Flex Column layout with full-width cards on mobile (< 640px), grid on tablet (640–1024px), responsive grid on desktop (> 1024px).

## Motion & Transitions

- **Default transition:** `.transition-smooth` (300ms, ease-out) for all interactive states.
- **Hover states:** Slight lift (shadow increase), color shift to `--accent`.
- **Tab transitions:** Fade-in 200ms on tab content change.
- **No entrance animations:** Page load is instant (no bounce, slide, or fade-in sequences).

## Constraints & Anti-Patterns

❌ Do not use raw `#002366` or hex colors in components — use `text-primary` or `bg-primary`.
❌ Do not overlay text directly on images without a semi-transparent scrim.
❌ Do not use default Tailwind shadows — use `.shadow-glass` for glassmorphic cards.
❌ Do not place elements without safe area padding (16px min on mobile).
❌ Do not create overlapping stacked elements on mobile (use SingleChildScrollView equivalent, wrapping in a column).
❌ Do not ignore Bengali font rendering — test with browser font inspector.

## Signature Detail

Glassmorphic white containers (20% opacity) with 16px backdrop blur on Royal Blue primary color. Religious calligraphy 'পড় তোমার প্রভুর নামে' subtly positioned in header top-right, reinforcing cultural authenticity and institutional identity. No gradients, no animations, no clutter — clarity first, beauty second.

**Quality Bar:** Linear-grade simplicity, Stripe-level visual precision, Notion-level information density.
