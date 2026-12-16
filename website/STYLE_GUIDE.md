# Project Style Rules

This document describes the visual design system and style rules used in this project, without any code.

---

## 1. Typography

- **Primary Body Font**: Inter (weights 400, 500, 600, 700, 800), with fallbacks to Plus Jakarta Sans and system sans-serif fonts.
- **Heading & Brand Font**: Plus Jakarta Sans (weights 500, 600, 700, 800), with fallbacks to Inter and system sans-serif fonts.
- **Base Scale**: Root font size is set to 13px (roughly 80% of the standard 16px default) for a crisp, spacious layout. Body text is 0.925rem with a 1.55 line height and antialiased font smoothing.
- **Headings**: Tightened letter spacing (-0.015em) across all heading levels and the brand badge.
- **Section Labels**: Uppercase, 0.68rem, bold (700), with wide letter spacing (0.08em) in muted slate gray.

---

## 2. Color Palette

### Brand & Accent Colors
- **Primary Teal**: `#0f766e`
- **Primary Dark Teal**: `#115e59`
- **Primary Hover Teal**: `#0d625c`
- **Secondary Gradient Teal**: `#0d9488`
- **Primary Light / Mint Tint**: `#ccfbf1`
- **Mint Background**: `#f0fdfa`

### Neutral Colors
- **Navy (Primary Text)**: `#0f172a`
- **Slate (Secondary Text)**: `#1e293b`
- **Muted Text**: `#64748b`
- **Light Muted / Section Headers**: `#94a3b8`
- **Border Gray**: `#e2e8f0`
- **Input Border Gray**: `#cbd5e1`
- **Page Background**: `#f4f7f9`
- **Surface / Card Background**: `#ffffff`
- **Subtle Surface / Table Header**: `#f8fafc`
- **Subtle Divider / Pill Track**: `#f1f5f9`

### Semantic & Status Colors
- **Success / Approved / Active**: Mint green background (`#d1fae5`), dark emerald text (`#065f46`), soft green border (`#a7f3d0`).
- **Pending / Rejected / Failed / Revoked / Query / Warning**: Soft red background (`#fee2e2` or `#fef2f2`), dark red text (`#991b1b`), soft red border (`#fecaca`). Yellow warning accents are intentionally replaced with clean red (`#dc2626`, hover `#b91c1c`).
- **Suspended / Expired / Inactive / Used**: Cool gray background (`#e2e8f0`), dark slate text (`#334155`), border (`#cbd5e1`).
- **Draft / New**: Sky blue background (`#e0f2fe`), deep blue text (`#075985`), border (`#bae6fd`).
- **Opened / Link Sent / Applied / Submitted**: Soft purple background (`#ede9fe`), deep violet text (`#5b21b6`), border (`#ddd6fe`).

---

## 3. Layout & Spacing

- **App Shell**: Fixed left sidebar (264px wide on desktop) paired with a flexible main content area.
- **Top Bar**: Sticky header with a semi-transparent white background, 8px backdrop blur, bottom border, and 0.85rem vertical / 1.65rem horizontal padding.
- **Main Content Area**: Centered container with a maximum width of 1520px and 1.65rem padding on desktop.
- **Footer**: Anchored to the bottom of the main area with a white background, top border, muted text, and 0.82rem font size.
- **Auth & Portal Background**: Full-height light gray background (`#f4f7f9`) with subtle radial gradients of teal and sky blue in opposite corners.
- **Auth Hero Card**: Dark-to-teal diagonal gradient (`#0f172a` to `#0f4c46` to `#0f766e`), white text, and a soft glowing teal radial accent in the top-right corner.

---

## 4. Borders, Radii & Shadows

- **Standard Border Radius**: 14px for cards and hero containers; 12px for feature boxes, stat icons, and steppers; 9px–10px for form inputs, buttons, and navigation links; 16px–18px for modals; full pill (999px) for badges and scrollbars.
- **Borders**: 1px solid `#e2e8f0` for cards, sidebars, topbars, and modals; 1.5px solid for policy cards; dashed borders for deactivated companies (red) and disabled policies (gray).
- **Small Shadow**: Subtle two-layer shadow for cards and steppers.
- **Medium Shadow**: Deeper, softer shadow for hero sections and hovered policy cards.
- **Modal Shadow**: Large, diffused dark shadow with a 6px blurred dark backdrop.

---

## 5. Components

- **Buttons**: Medium-bold weight, smooth 0.15s–0.16s transitions, no text wrapping. Primary buttons use a teal gradient with a subtle teal shadow; outline buttons use a teal border and fill with teal on hover.
- **Form Controls**: 9px border radius, `#cbd5e1` border, 0.9rem font size. On focus, border turns primary teal with a soft teal outer glow.
- **Cards**: White background, 1px border, 14px radius, small shadow. Stat cards and policy cards lift slightly (-2px) on hover with an enhanced shadow. Selected policy cards highlight with a primary teal border and a 3px soft teal ring.
- **Tables**: Spacious cell padding (0.8rem vertical, 0.95rem horizontal), uppercase 0.74rem bold headers on a `#f8fafc` background, and a very light mint tint (`#f8fffe`) on row hover.
- **Status Badges**: Pill-shaped, 0.74rem semi-bold text, inline-flex with small icon/text gap, and no wrapping.
- **Timeline**: Vertical left border line (2px) with circular teal dots outlined in white and ringed in teal.
- **Stepper**: Flexible horizontal row of rounded cards; active steps use a mint background and teal border/text; completed steps use an emerald tint and green border/text.
- **Scrollbars**: Thin (7px) with transparent track and rounded slate-gray thumb.

---

## 6. Responsive & Print Rules

- **Tablet & Below (under 992px)**: Sidebar collapses off-screen to the left and slides in with a dark blurred backdrop when toggled. Main content takes full width with reduced padding (1rem). Tabs scroll horizontally. Stepper items wrap into 2-column rows.
- **Mobile (under 576px)**: Content padding reduces to 0.75rem, card radius to 12px. KPI and stat cards arrange in a 2-column grid with stacked icon/text layout. Stepper items stack full-width. Table cells and modals tighten padding and margins.
- **Print**: White background; sidebar, topbar, backdrop, and non-printable elements are hidden, and main content expands to full width.
