# Design System Rules — Kiroverse Developer Portfolio

This document defines the complete design system extracted from the Figma design for implementation with Next.js 15, React 19, TypeScript, and Tailwind CSS 4.

---

## 1. Design Tokens

### 1.1 Color Palette

```
/* Background Colors */
--color-bg-primary: #1E0031         /* Deep purple — main page background */
--color-bg-card: #1A1A1A            /* Dark gray — card backgrounds, input fields */
--color-bg-icon: #222222            /* Slightly lighter — icon circle backgrounds */
--color-bg-tag: #0A0A0A             /* Near-black — tag/badge backgrounds */

/* Text Colors */
--color-text-primary: #FFFFFF       /* White — headings, primary text */
--color-text-secondary: #C7C7C7    /* Light gray — body text, descriptions */
--color-text-dark: #0A0A0A         /* Near-black — text on accent buttons */

/* Accent Colors */
--color-accent: #C3B1FF            /* Lavender/Purple — primary accent, buttons, links */

/* Border Colors */
--color-border: #484848            /* Medium gray — dividers, borders, skill chips */

/* Divider */
--color-divider: #484848           /* Section divider lines */
```

### 1.2 Typography

**Font Families:**
- Display/Headings: `Bebas Neue` (weight: 400)
- Body/UI: `Manrope` (weights: 400, 500, 600, 700)

**Type Scale:**

| Token | Font | Weight | Size | Line Height | Letter Spacing | Usage |
|-------|------|--------|------|-------------|----------------|-------|
| `heading-one` | Bebas Neue | 400 | 101px | 0.9 | 0 | Hero headline |
| `heading-two` | Bebas Neue | 400 | 76px | 1.0 | 0 | Section titles |
| `heading-three` | Manrope | 500 | 32px | 1.4 | 0 | Project titles, sub-headings |
| `heading-four` | Manrope | 500 | 24px | 1.3 | -1px | Experience titles |
| `heading-five` | Manrope | 600 | 16px | 1.5 | 0 | Labels, "Project Info" |
| `body-medium` | Manrope | 400 | 18px | 1.5 | 0 | Body paragraphs, descriptions |
| `body-small` | Manrope | 500 | 16px | 1.6 | 0 | Captions, form labels, nav links |
| `misc-button` | Manrope | 700 | 16px | 1.0 | 0 | Button text, uppercase |
| `misc-link` | Manrope | 700 | 16px | 1.5 | 0 | Inline links, uppercase |
| `misc-tag` | Manrope | 500 | 14px | 1.5 | 0 | Tags/badges |
| `misc-pill` | Manrope | 700 | 16px | 1.0 | 0 | Skill chip text, uppercase |
| `logo` | Bebas Neue | 400 | 32px | 1.5 | -0.32px | Logo/Brand name |

### 1.3 Spacing Scale

```
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-5: 20px
--space-6: 24px
--space-8: 32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
--space-30: 120px
```

**Key spacing patterns from design:**
- Page horizontal padding: 108px (desktop), 60px (nav)
- Section vertical padding: 80px
- Between sections (gap): 80px
- Card internal padding: 16px
- Input padding: 16px horizontal, 12px vertical
- Button padding: 24px left, 6px right (with icon), 40px horizontal (without icon), 20px vertical
- Skill chip padding: 40px horizontal, 20px vertical
- Between form fields: 24px
- Between project cards: 120px

### 1.4 Border Radius

```
--radius-sm: 4px         /* Form inputs */
--radius-md: 12px        /* Cards, project images */
--radius-lg: 16px        /* Hero image, about image */
--radius-full: 100px     /* Buttons, chips, icon circles, tags */
```

### 1.5 Shadows / Elevation

The design uses a flat, no-shadow aesthetic. Elevation is achieved through:
- Background color contrast (card `#1A1A1A` on page `#1E0031`)
- Border treatments (1px solid `#484848` for skill chips)
- No box-shadows are used in the design

---

## 2. Reusable Component Definitions

### 2.1 Navbar

```
Structure:
- Fixed top, full-width
- Height: 96px
- Padding: 24px vertical, 60px horizontal
- Layout: flexbox, space-between, items-center
- Left: Logo text (Bebas Neue, 32px, color-text-secondary, letter-spacing: -0.32px)
- Right: Nav links (Manrope Medium, 16px, color-text-secondary, gap: 32px)

Nav Links: Home, Projects, About, Contact
Active state: Use color-text-primary (#FFFFFF) for active link
```

### 2.2 Hero Section

```
Structure:
- Two-column layout on desktop (text left, image right)
- Text column: max-width 544px
- Headline: heading-one style, multi-line with line-height 0.9
- Subtext: body-medium, color-text-secondary
- Actions: CTA button + social icon buttons

Image:
- Rounded corners: radius-lg (16px)
- Object-fit: cover
- Position: right side of hero
```

### 2.3 Button (Primary CTA)

```
Variant: Primary with Icon
- Background: color-accent (#C3B1FF)
- Text: color-text-dark (#0A0A0A), misc-button style, uppercase
- Height: 54px
- Padding: 24px left, 6px right
- Border-radius: radius-full (100px)
- Contains: text + circular arrow icon (42px)
- Gap between text and icon: 12px

Variant: Primary without Icon (Submit)
- Background: color-accent (#C3B1FF)
- Text: color-text-dark (#0A0A0A), misc-button style, uppercase
- Height: 54px
- Padding: 40px horizontal, 20px vertical
- Border-radius: radius-full (100px)

Variant: Icon Only (Social)
- Background: color-bg-icon (#222222)
- Size: 54px × 54px
- Border-radius: radius-full (100px)
- Icon size: 26px
- Layout: flex, center
```

### 2.4 Project Card

```
Structure:
- Full-width flex row, gap: 48px, items-center
- Left: Image container (600×600px, bg: color-bg-card, rounded: radius-md)
  - Optional tag badge (top-left, 16px offset)
  - Inner image with rounded corners
- Right: Content area (flex-1)
  - Title: heading-three
  - Description: body-medium, color-text-secondary
  - Project Info section:
    - Label: heading-five, uppercase
    - List items: bordered rows with topic/value pairs
    - Border: 1px solid color-border, top and bottom
  - Action links: misc-link style, color-accent, uppercase, with underline

Tag Badge:
- Background: color-bg-tag (#0A0A0A)
- Text: misc-tag, white
- Padding: 16px horizontal, 8px vertical
- Border-radius: radius-full
```

### 2.5 Skill Chip

```
- Border: 1px solid color-border (#484848)
- Background: transparent
- Text: misc-pill style, white, uppercase
- Padding: 40px horizontal, 20px vertical
- Border-radius: radius-full (100px)
- Layout: flex-wrap with 16px gap
```

### 2.6 Contact Form

```
Structure:
- Two-column layout (left: info + socials, right: form)
- Gap: 24px between columns

Left Column:
- Heading: heading-two ("Let's connect")
- Email with underline link
- Social icons row (32px icons, gap: 24px)
- Copyright text at bottom

Right Column (Form):
- Fields: Name, Email, Subject, Message
- Label: body-small style, color-text-secondary
- Input: bg color-bg-card, rounded radius-sm (4px), padding 16px/12px
- Input text: body-medium, white
- Message field: taller (multi-line textarea)
- Gap between fields: 24px
- Submit button at bottom (40px top margin)
```

### 2.7 Footer

```
- Integrated with contact section
- Contains copyright: "© 2026 Luis Penabella"
- Style: body-small, color-text-secondary
- Positioned at bottom of left column in contact section
```

### 2.8 Section Divider

```
- Full-width horizontal line
- Color: color-border (#484848)
- Height: 1px
- Used between major sections
```

### 2.9 Experience Item

```
Structure:
- Title row: heading-four (job title) + body-medium (date range, right-aligned)
- Optional: Company name (body-medium, semibold, color-accent)
- Description: body-medium, color-text-secondary
- Gap between items: 80px
- Separator: 1px border-bottom between sections
```

---

## 3. Layout Rules

### 3.1 Page Layout

```
- Max content width: 1440px
- Content area: 1224px (with 108px padding each side)
- Navigation: full-width with 60px horizontal padding
- Background: color-bg-primary (#1E0031) full-page
```

### 3.2 Section Layout

```
- Two-column sections: 50/50 split (600px + 600px with 24px gap)
- Project section: Image 600px + Content flex-1 (with 48px gap)
- Vertical padding between sections: 80px
- Section dividers: full-width 1px lines
```

### 3.3 Grid System

```
- Base: Single-column mobile, two-column desktop
- Content container: 1224px max-width, centered
- Gutter: 24px (section columns), 48px (project cards)
- Projects: stacked vertically with 120px gap
```

---

## 4. Responsive Rules

### 4.1 Breakpoints

```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1440px
```

### 4.2 Mobile-First Approach

```
Mobile (< 768px):
- Single column layout for all sections
- Navigation collapses to hamburger menu
- Hero: stack image below text, full-width
- Projects: stack image above content
- Contact: stack form below info
- Skills: chips wrap naturally
- Reduce heading sizes (~60-70% of desktop)
- Content padding: 24px horizontal
- Section padding: 48px vertical

Tablet (768px - 1024px):
- Two-column where possible
- Reduced gap sizes
- Content padding: 48px horizontal

Desktop (> 1024px):
- Full design layout as specified
- 1224px content area
- 108px side padding
```

### 4.3 Responsive Typography

```
Mobile:
- heading-one: 48px → 64px
- heading-two: 40px → 56px
- heading-three: 24px → 28px
- body-medium: 16px
- Logo: 24px → 28px

Desktop:
- All sizes as specified in design tokens
```

---

## 5. Accessibility Rules

### 5.1 Semantic HTML

```
- <header> for navigation
- <main> for primary content
- <section> for each page section with aria-labelledby
- <nav> for navigation links
- <footer> for copyright/bottom area
- <article> for project cards
- <form> for contact form
- <h1>-<h4> hierarchy for headings
- <a> for all links
- <button> for interactive buttons
- <input>, <textarea>, <label> for form elements
```

### 5.2 Color Contrast

```
- White (#FFFFFF) on #1E0031: ratio ~15:1 ✓ (AAA)
- #C7C7C7 on #1E0031: ratio ~9.5:1 ✓ (AAA)
- #0A0A0A on #C3B1FF: ratio ~11:1 ✓ (AAA)
- #C3B1FF on #1E0031: ratio ~6.5:1 ✓ (AA for normal, AAA for large)
- White on #1A1A1A: ratio ~14:1 ✓ (AAA)
```

### 5.3 Interactive Elements

```
- All buttons and links must have visible focus states (outline: 2px solid color-accent)
- Focus ring offset: 2px
- All images must have descriptive alt text
- Social links need aria-label (e.g., "Visit LinkedIn profile")
- Form inputs must have associated <label> elements
- Form validation must use aria-describedby for error messages
- Skip to content link for keyboard navigation
- Minimum touch target: 44×44px
```

### 5.4 Motion and Animation

```
- Respect prefers-reduced-motion media query
- Use subtle transitions (200-300ms) for hover/focus states
- No auto-playing animations that cannot be paused
```

---

## 6. Implementation Rules

### 6.1 Project Structure

```
src/
├── app/
│   ├── layout.tsx          (Root layout with fonts, metadata)
│   ├── page.tsx            (Home page composition)
│   ├── about/page.tsx      (About page)
│   └── globals.css         (Tailwind imports, CSS variables)
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── SkillChip.tsx
│   │   ├── Tag.tsx
│   │   ├── SectionDivider.tsx
│   │   └── SocialIcon.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Section.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── AboutPreview.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   └── cards/
│       ├── ProjectCard.tsx
│       └── ExperienceItem.tsx
├── lib/
│   └── fonts.ts            (Font configuration)
└── types/
    └── index.ts            (Shared TypeScript types)
```

### 6.2 Tailwind CSS 4 Configuration

```css
/* globals.css */
@import "tailwindcss";

@theme {
  /* Colors */
  --color-bg-primary: #1E0031;
  --color-bg-card: #1A1A1A;
  --color-bg-icon: #222222;
  --color-bg-tag: #0A0A0A;
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #C7C7C7;
  --color-text-dark: #0A0A0A;
  --color-accent: #C3B1FF;
  --color-border: #484848;

  /* Font Families */
  --font-display: "Bebas Neue", cursive;
  --font-body: "Manrope", sans-serif;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 100px;
}
```

### 6.3 Font Setup (Next.js)

```typescript
// lib/fonts.ts
import { Bebas_Neue, Manrope } from 'next/font/google';

export const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
```

### 6.4 Component Patterns

```
- Use TypeScript interfaces for all component props
- Export components as named exports
- Use forwardRef for interactive components (Button, Input)
- Accept className prop on all components for composition
- Use Tailwind utility classes exclusively (no inline styles)
- Use CSS variables via Tailwind token references
- Use `cn()` utility (clsx + tailwind-merge) for conditional classes
```

### 6.5 Coding Standards

```
- IMPORTANT: Never hardcode colors — always use design tokens via Tailwind classes
- IMPORTANT: Use semantic HTML elements for all components
- IMPORTANT: All text must use the defined typography tokens
- IMPORTANT: Mobile-first responsive design — start with mobile styles
- Use next/image for all images (optimization)
- Use next/link for all internal navigation
- Prefer server components; use 'use client' only when needed
- Keep components small and composable
- Colocate types with components when specific to one component
```

### 6.6 Naming Conventions

```
- Components: PascalCase (e.g., ProjectCard, SkillChip)
- Files: PascalCase for components, camelCase for utilities
- CSS variables: kebab-case with category prefix (e.g., --color-accent)
- Props interfaces: ComponentNameProps (e.g., ButtonProps)
- Sections: descriptive names matching Figma layer names
```

### 6.7 Performance

```
- Use next/image with proper width/height and priority for above-fold images
- Lazy load below-fold images
- Use font-display: swap for web fonts
- Minimize client-side JavaScript
- Use static generation where possible
- Optimize images (WebP/AVIF formats)
```

---

## 7. Figma-to-Code Mapping Reference

| Figma Layer | Component | Notes |
|-------------|-----------|-------|
| Navigation | `<Navbar />` | Shared across all pages |
| hero content | `<Hero />` | Home page only |
| projects | `<FeaturedProjects />` | Contains `<ProjectCard />` list |
| project | `<ProjectCard />` | Repeatable component |
| Frame 22 (Featured Projects) | Section wrapper | Uses `<Section />` |
| Frame 11 (Contact) | `<Contact />` | Contains form + info |
| button (skill) | `<SkillChip />` | Bordered pill |
| button (CTA) | `<Button variant="primary" />` | Accent background |
| Frame 3/4 (social icons) | `<SocialIcon />` | Circle with icon |
| title and description (experience) | `<ExperienceItem />` | Timeline entry |
| tag | `<Tag />` | Badge on project images |
| view project | Link with underline | Inline component |
