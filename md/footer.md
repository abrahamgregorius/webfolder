# Implementation Specification: Abraham Portfolio Footer

## 1. Project Objective

Implement a highly faithful recreation of the footer design found on [Baseten](https://www.baseten.co/), adapting its visual identity and information architecture to Abraham Gregorius Anderson Thio's personal portfolio.

The implementation must preserve the distinctive composition of the original reference:

1. Four-column navigation grid with full-width rectangular heading backgrounds.
2. Large, naturally uneven whitespace beneath navigation content.
3. Horizontal system-status and social-links bar.
4. Extremely oversized lowercase `abraham` wordmark.
5. Minimal bottom copyright section separated by a thin horizontal divider.

This is not a conventional portfolio footer. It must retain the distinctive visual character of the Baseten reference.

### Primary design reference

https://www.baseten.co/

Use the supplied Baseten footer screenshot as the visual ground truth.

Do not substitute generic SaaS footer conventions or introduce unrelated creative interpretations.

### Personal identity

- Wordmark: `abraham`
- Display name: Abraham Thio
- Copyright: `© 2026 Abraham Thio`
- Professional identity: Software Developer, AI Enthusiast, and Builder.
- Primary location: Jakarta, Indonesia.

---

# 2. Design Philosophy

The footer must feel like an intentional, substantial ending to the portfolio.

The design should communicate:

- Technical identity.
- Professional credibility.
- Simplicity.
- Confidence.
- Attention to typography and spacing.

The visual language must remain restrained.

### Core principles

1. Typography is the primary visual element.
2. Whitespace is an intentional part of the composition.
3. Navigation should be structured and immediately scannable.
4. Horizontal dividers establish the visual hierarchy.
5. The oversized wordmark must dominate the footer.
6. The design must remain consistent across desktop, tablet, and mobile.
7. Every element must have a functional purpose.

### Explicitly prohibited

- Gradient backgrounds.
- Glassmorphism.
- Glowing elements.
- Decorative illustrations.
- Unnecessary cards.
- Rounded navigation containers.
- Excessive icons.
- Generic SaaS footer layouts.
- Unnecessary animations.
- Large introductory paragraphs.
- Additional decorative sections that are absent from the reference.

---

# 3. Overall Structure

Implement the footer as one unified component with five major sections.

```text
Footer
│
├── 01. Navigation Grid
│   ├── Projects
│   ├── Experience
│   ├── Elsewhere
│   └── Background
│
├── 02. Navigation Supporting Content
│   └── Optional credentials / technical information
│
├── 03. Status and Social Bar
│   ├── Availability Indicator
│   └── Social Links
│
├── 04. Oversized Brand Wordmark
│   └── abraham
│
└── 05. Bottom Copyright Section
    ├── Closing Statement
    └── Copyright
```

The five sections must appear in this exact order.

Do not introduce unnecessary vertical separation between them.

---

# 4. Global Design System

## 4.1 Color Palette

Use a monochromatic palette inspired by the original Baseten footer.

| Token | Value | Application |
|---|---|---|
| Footer background | `#030504` | Entire footer |
| Primary text | `#F4F4F0` | Wordmark and navigation |
| Heading background | `#F0F1ED` | Navigation heading strips |
| Heading text | `#171717` | Navigation heading labels |
| Secondary text | `#DADAD7` | Supporting navigation |
| Muted text | `#777777` | Copyright |
| Divider | `rgba(255,255,255,0.19)` | Horizontal separators |
| Accent green | `#63CE79` | Availability indicator |

Do not introduce additional accent colors.

The green indicator must remain a small visual detail rather than becoming a dominant component.

## 4.2 Typography

Use the existing portfolio font.

Do not introduce another font family solely for the footer.

Typography should use the same family with different weights and sizes.

| Element | Font size | Weight |
|---|---:|---:|
| Navigation headings | 13px | 500 |
| Navigation links | 15–16px | 400 |
| Status text | 16px | 400 |
| Social links | 15–16px | 400 |
| Main wordmark | Responsive | 600–700 |
| Closing statement | 15–16px | 400 |
| Copyright | 15–16px | 400 |

Use actual font metrics to calibrate the wordmark. Do not assume the same font size produces the same visual proportions as the reference.

## 4.3 Main Container

```css
.footer {
  width: 100%;
  background: #030504;
  color: #f4f4f0;
  padding-inline: 2.5vw;
  overflow: hidden;
}
```

Requirements:

- Full viewport width.
- No rounded outer corners.
- No decorative shadow.
- No maximum-width restriction that prevents the footer from spanning the page.
- Horizontal alignment must match the portfolio's main content container where appropriate.
- Prevent horizontal overflow from the oversized wordmark.

---

# 5. Section 01 — Navigation Grid

## 5.1 Layout

Create a four-column CSS Grid.

```css
.footer-navigation {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.65vw;
}
```

All four columns must have equal widths.

Do not make column widths dependent on the number of links.

The desktop reference uses four similarly sized columns with very narrow gaps.

## 5.2 Navigation Groups

Use the following content.

### Column 1 — Projects

Heading:

`PROJECTS`

Links:

- Selected Work
- Experiments
- Open Source
- Research

### Column 2 — Experience

Heading:

`EXPERIENCE`

Links:

- Spearhead
- Eventber
- Fortrust
- Leadership
- Achievements

### Column 3 — Elsewhere

Heading:

`ELSEWHERE`

Links:

- GitHub
- LinkedIn
- Email
- Resume

### Column 4 — Background

Heading:

`BACKGROUND`

Links:

- Computer Science
- Intelligent Systems
- BINUS University
- Jakarta, Indonesia

Only use destinations that actually exist.

If a destination does not exist, do not create a broken link. Omit it or provide a meaningful destination.

## 5.3 Heading Strips

This is one of the most important visual characteristics of the reference.

Every navigation heading must sit inside a full-width rectangular background.

```css
.footer-column-heading {
  width: 100%;
  min-height: 34px;
  display: flex;
  align-items: center;

  padding: 0 10px;

  background: #f0f1ed;
  color: #171717;

  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.015em;
}
```

Requirements:

- Rectangular.
- Full column width.
- No border radius.
- No shadow.
- Consistent height.
- Consistent horizontal padding.
- Vertically centered text.

Do not replace the heading backgrounds with ordinary section titles.

## 5.4 Navigation Links

```css
.footer-links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 13px;
  margin-top: 16px;
}

.footer-link {
  color: #ededed;
  text-decoration: none;
  font-size: 15px;
  line-height: 1.5;
  font-weight: 400;
  transition: color 180ms ease;
}

.footer-link:hover {
  color: #929292;
}
```

Requirements:

- Left-aligned.
- Consistent spacing.
- No bullets.
- No unnecessary icons.
- No underlines in the default state.
- Maintain clear keyboard focus indicators.

External links may use a subtle arrow if it does not compromise the reference's minimal appearance.

## 5.5 Uneven Column Heights

Do not force every navigation column to have identical content height.

The original reference deliberately preserves uneven content distribution.

The Resources column in Baseten contains substantially more links than the Legal column.

Your implementation should preserve the natural height of each list.

Do not vertically center short columns to match longer ones.

---

# 6. Section 02 — Supporting Information and Whitespace

The original reference contains significant whitespace beneath the navigation.

This must be preserved.

The navigation area should not collapse immediately after the last link.

Use a sufficiently generous minimum height for the navigation section.

Initial desktop target:

```css
.footer-navigation {
  min-height: 560px;
}
```

Treat this as an initial reference-scale value and calibrate against the supplied screenshot.

### Optional supporting information

A small supporting-information area may be placed beneath the fourth column, following the original certification area's placement.

Potential content:

- LKS National Web Technologies achievement.
- BINUS Star Tech Scholarship.
- Selected professional credentials.

However, this area is optional.

Do not invent certification badges or use unrelated graphics to fill empty space.

If the available credentials cannot be represented cleanly, leave the area empty.

The whitespace itself is an intentional design feature.

---

# 7. Section 03 — Status and Social Bar

This section must span the entire available footer width.

It acts as the transition between navigation and the oversized wordmark.

## 7.1 Layout

```css
.footer-status {
  min-height: 70px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  border-top: 1px solid rgba(255,255,255,0.19);
  border-bottom: 1px solid rgba(255,255,255,0.19);
}
```

The status and social links must occupy the same horizontal row on desktop.

## 7.2 Left Side — Availability

Display:

`■ Available for opportunities`

Use a small green square followed by green text.

Suggested implementation:

```jsx
<div className="footer-availability">
  <span className="availability-indicator" />
  <span>Available for opportunities</span>
</div>
```

```css
.availability-indicator {
  width: 7px;
  height: 7px;
  background: #63ce79;
  display: inline-block;
}

.footer-availability {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #63ce79;
  font-size: 16px;
}
```

The availability text must reflect the actual current situation.

Do not use an animated pulsing indicator.

## 7.3 Right Side — Social Links

Display:

- GitHub
- LinkedIn
- Email

Use simple text links.

Keep the links horizontally aligned.

```css
.footer-socials {
  display: flex;
  align-items: center;
  gap: 22px;
}
```

Each link must navigate to the correct destination.

Email should open the user's default email client.

Do not invent email addresses.

---

# 8. Section 04 — Oversized Wordmark

## 8.1 Main Visual Identity

The centerpiece of the footer is:

# abraham

This is the most visually important element.

The wordmark must be:

- Lowercase.
- Extra large.
- Bold.
- White/off-white.
- Left-aligned.
- Nearly edge-to-edge.
- Positioned immediately below the status bar.
- Free from additional decorative elements.

Do not use `Abraham Thio` as the oversized wordmark.

The exact text must be:

`abraham`

## 8.2 Typography

Initial desktop implementation:

```css
.footer-wordmark {
  width: 100%;

  font-size: clamp(150px, 21vw, 430px);
  font-weight: 600;
  line-height: 0.95;
  letter-spacing: -0.075em;

  color: #f4f4f0;

  white-space: nowrap;
  overflow: hidden;
}
```

The final typography must be calibrated using the actual portfolio font.

## 8.3 Width Calibration

The wordmark should occupy approximately 95% of the available content width at the reference desktop viewport.

Use this target as a visual measurement, not as an arbitrary fixed font size.

The implementation must consider:

- Font family.
- Font weight.
- Glyph widths.
- Letter spacing.
- Available container width.
- Viewport dimensions.

If necessary, implement a text-fitting mechanism using `ResizeObserver` or an equivalent measurement technique.

The wordmark must never cause horizontal page scrolling.

## 8.4 Vertical Positioning

The wordmark must sit directly beneath the status/social bar.

There should be no unnecessary section title, description, or additional content between these sections.

Use tight but visually balanced vertical spacing.

The wordmark should feel like a natural continuation of the horizontal status bar.

## 8.5 Visual Hierarchy

The wordmark must dominate the entire footer.

The navigation links and status text are secondary.

The closing copyright information is tertiary.

Maintain this hierarchy across all screen sizes.

---

# 9. Section 05 — Bottom Copyright Section

A thin horizontal divider must separate the wordmark from the final information row.

## 9.1 Layout

```css
.footer-bottom {
  min-height: 90px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  border-top: 1px solid rgba(255,255,255,0.19);
}
```

## 9.2 Left Content

Display:

`Building things that matter.`

Use muted grey typography.

Do not turn this into a large statement or introductory paragraph.

## 9.3 Right Content

Display:

`© 2026 Abraham Thio`

Use the same muted grey typography.

Both pieces of information must be vertically centered.

Maintain a horizontal arrangement on desktop.

---

# 10. Responsive Design

The desktop layout is the primary reference.

Mobile responsiveness must preserve the same design identity rather than introducing an entirely different footer.

## 10.1 Desktop — 1200px and Above

Requirements:

- Four equal-width navigation columns.
- Rectangular heading strips.
- Horizontal status/social bar.
- Oversized `abraham` wordmark.
- Horizontal bottom copyright row.
- Generous vertical whitespace.

Preserve the full composition.

## 10.2 Tablet — 768px to 1199px

Requirements:

- Maintain four columns when the available width allows comfortable readability.
- Reduce font sizes proportionally.
- Reduce horizontal gaps.
- Preserve heading strips.
- Scale down the wordmark.
- Maintain the visual distinction between navigation and wordmark.

If four columns become too narrow, transition to a two-column layout.

Do not allow navigation text to overlap or wrap awkwardly.

## 10.3 Mobile — Below 768px

Navigation:

- Two-column grid.
- Equal column widths.
- Original rectangular heading strips.
- Natural list heights.

Status/social:

- Stack vertically if required.
- Keep status indicator and text together.
- Social links should remain horizontally grouped where possible.

Wordmark:

- Remain oversized.
- Use responsive font sizing.
- Maintain left alignment.
- Prevent horizontal overflow.
- Preserve the bold lowercase appearance.

Bottom section:

- Stack the closing statement and copyright if necessary.
- Maintain left alignment.
- Preserve the thin divider.

Suggested mobile padding:

```css
@media (max-width: 767px) {
  .site-footer {
    padding-inline: 20px;
  }

  .footer-navigation {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 12px;
    min-height: auto;
    padding-bottom: 64px;
  }

  .footer-status {
    padding-block: 18px;
    min-height: auto;
    flex-wrap: wrap;
    gap: 18px;
  }

  .footer-wordmark {
    font-size: clamp(90px, 21vw, 160px);
  }

  .footer-bottom {
    min-height: 80px;
    flex-wrap: wrap;
    gap: 12px;
    padding-block: 20px;
  }
}
```

Adjust the wordmark size based on actual measured text width.

---

# 11. Interactions and Animation

The footer should be functional without excessive movement.

## Navigation

- Smooth text color transition on hover.
- No background animation.
- No scaling of the entire navigation item.
- Visible keyboard focus state.

## Social Links

- Correct external destinations.
- Open external sites in a new tab where appropriate.
- Use `rel="noopener noreferrer"` for external links opened in new tabs.

## Wordmark

- No animation required.
- No continuous movement.
- No parallax.
- No rotating or scrolling text.

## Status Indicator

- Static green square.
- No pulsing.
- No glow.

## General

Use CSS transitions around 150–200ms for simple interactive states.

Respect `prefers-reduced-motion`.

---

# 12. Technical Implementation

## Component Structure

Integrate the footer into the existing project architecture.

Suggested structure:

```text
components/
└── layout/
    └── Footer/
        ├── Footer.tsx
        ├── FooterNavigation.tsx
        ├── FooterStatus.tsx
        ├── FooterWordmark.tsx
        ├── FooterBottom.tsx
        └── footer.css
```

Do not create unnecessary components or dependencies.

## Component Responsibilities

### Footer.tsx

- Main footer wrapper.
- Background and global layout.
- Composition of all sections.

### FooterNavigation.tsx

- Four-column navigation grid.
- Heading strips.
- Navigation links.
- Supporting information.

### FooterStatus.tsx

- Availability indicator.
- Social links.
- Horizontal divider structure.

### FooterWordmark.tsx

- Oversized `abraham` wordmark.
- Responsive text fitting.

### FooterBottom.tsx

- Closing statement.
- Copyright.

## Semantic HTML

Use:

- `<footer>` for the main container.
- `<nav>` for navigation.
- `<section>` for structural groups.
- `<h2>` or appropriate heading elements for column headings.
- `<a>` for links.

Ensure the footer does not disrupt the existing document heading hierarchy.

---

# 13. Accessibility Requirements

- All links must be keyboard accessible.
- Provide visible focus states.
- Maintain sufficient text contrast.
- Use meaningful link labels.
- Do not use color as the only indicator of availability.
- Ensure the wordmark does not create accessibility issues.
- Avoid unnecessary ARIA attributes when semantic HTML already provides the required meaning.

---

# 14. Performance Requirements

- No additional animation libraries.
- No unnecessary JavaScript.
- No heavy visual dependencies.
- No unnecessary image assets.
- Avoid layout shifts when fonts load.
- Reuse existing fonts.
- Ensure responsive behavior is primarily CSS-driven.

The footer must remain lightweight.

---

# 15. Pixel-Perfect Validation

This section is mandatory.

Do not consider the implementation finished simply because it resembles the reference.

Compare the actual browser rendering against the supplied Baseten screenshot.

## 15.1 Reference Viewport

The supplied screenshot has dimensions:

`2048 × 1265`

Use this viewport as the primary desktop comparison target.

## 15.2 Screenshot Checkpoints

Capture screenshots at:

| Viewport | Purpose |
|---|---|
| 2048 × 1265 | Primary reference comparison |
| 1440 × 900 | Standard desktop |
| 1280 × 800 | Smaller desktop |
| 1024 × 768 | Tablet landscape |
| 768 × 1024 | Tablet portrait |
| 390 × 844 | Mobile |
| 375 × 812 | Smaller mobile |

## 15.3 Visual Comparison Criteria

Evaluate:

1. Horizontal page margins.
2. Four-column proportions.
3. Column gaps.
4. Heading strip heights.
5. Heading typography.
6. Navigation link spacing.
7. Natural whitespace distribution.
8. Status bar height.
9. Divider thickness.
10. Status and social alignment.
11. Wordmark font family.
12. Wordmark font weight.
13. Wordmark scale.
14. Wordmark width.
15. Wordmark vertical position.
16. Bottom divider alignment.
17. Copyright typography.
18. Mobile responsiveness.

## 15.4 Playwright Validation

Use Playwright to capture the footer at the specified viewport sizes.

Inspect:

- Bounding boxes.
- Computed typography.
- Actual wordmark width.
- Container dimensions.
- Overflow.
- Vertical distances between sections.

Compare screenshots iteratively.

Correct the most visually significant differences first:

1. Overall composition.
2. Wordmark proportions.
3. Navigation geometry.
4. Vertical spacing.
5. Typography.
6. Small interaction details.

Do not spend time polishing hover animations while the overall proportions remain incorrect.

---

# 16. Final Acceptance Criteria

The implementation is complete only when all of the following conditions are met.

- [ ] The footer uses a near-black background.
- [ ] Four navigation columns are present on desktop.
- [ ] Every navigation column has a full-width rectangular heading strip.
- [ ] Navigation content maintains natural uneven heights.
- [ ] Whitespace is preserved.
- [ ] A horizontal status/social bar separates navigation and branding.
- [ ] The availability indicator uses the specified green accent.
- [ ] Social links are functional.
- [ ] The oversized wordmark reads exactly `abraham`.
- [ ] The wordmark is the dominant visual element.
- [ ] The wordmark occupies nearly the entire available width.
- [ ] A horizontal divider separates the wordmark and bottom section.
- [ ] The bottom section contains `Building things that matter.`
- [ ] Copyright reads `© 2026 Abraham Thio`.
- [ ] Typography uses the existing portfolio font.
- [ ] No prohibited decorative effects have been introduced.
- [ ] Mobile layout works without horizontal overflow.
- [ ] Keyboard accessibility is implemented.
- [ ] Playwright screenshots have been reviewed.
- [ ] All links lead to valid destinations.
- [ ] The footer visually integrates with the existing portfolio.

---

# 17. Final Instruction to the Implementation Agent

Treat the supplied Baseten screenshot as the primary visual specification.

The objective is to recreate its distinctive layout and visual proportions, not merely to create a footer with a similar dark theme.

The most important details are the four rectangular navigation headings, the natural whitespace distribution, the thin horizontal status bar, and the enormous lowercase `abraham` wordmark.

Do not redesign these elements.

Adapt the content to Abraham's professional identity while retaining the original composition.

Keep the footer minimal, typography-driven, spacious, and visually confident.

Prioritize accurate geometry, font rendering, spacing, and responsive behavior over additional features.

**The final result should immediately evoke the Baseten footer's design language while unmistakably belonging to Abraham's personal portfolio.**
