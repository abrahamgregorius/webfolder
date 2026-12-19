# PERSONAL PORTFOLIO WEBSITE
# COMPLETE IMPLEMENTATION PLAN & DESIGN SPECIFICATION

**Project:** Abraham Thio — Personal Portfolio  
**Product type:** Personal portfolio / professional identity website  
**Primary objective:** Present professional identity, selected work, experience, and achievements through a minimal, typography-led website.  
**Design reference:** The approved HTML prototype supplied with this implementation plan.  
**Implementation priority:** Visual accuracy, whitespace, typography, responsiveness, performance, and content integrity.

---

# 1. PROJECT OBJECTIVE

Build a polished, minimal, responsive personal portfolio that communicates the identity of Abraham Thio as a software engineer and product builder.

The website should feel personal, understated, mature, and intentional.

It should not resemble:
- A generic developer portfolio template.
- A SaaS landing page.
- An analytics dashboard.
- A technology company website.
- A résumé converted directly into a webpage.
- An overly technical or decorative experimental website.

The visual experience must rely primarily on:
1. Typography.
2. Whitespace.
3. Alignment.
4. Carefully controlled proportions.
5. Minimal imagery.
6. Subtle separators.
7. Restrained interaction.

The website should communicate confidence without looking promotional.

## 1.1 Primary design principle

**Less interface, more intention.**

Every visual element must have a reason to exist. If an element does not improve hierarchy, readability, navigation, or communication, remove it.

Whitespace is not unused space. It is a fundamental part of the design.

Do not compress sections merely to fit more content into the viewport.

## 1.2 Main success criteria

The finished website must:

- Closely reproduce the approved HTML prototype.
- Preserve its warm off-white background.
- Use one font family throughout the entire website.
- Maintain a restrained typography hierarchy.
- Use generous whitespace.
- Preserve the editorial split hero.
- Present projects using the approved hybrid layout.
- Keep experience and achievements understated.
- Remain visually consistent across desktop, tablet, and mobile.
- Load quickly and remain lightweight.
- Be accessible and usable with keyboard navigation.
- Contain accurate, verifiable professional information.
- Have no broken links, missing assets, or unfinished placeholder elements.

---

# 2. DESIGN DIRECTION

## 2.1 Design identity

**Style:** Minimal editorial / contemporary personal portfolio.

The design should combine:
- Editorial typography.
- Minimalist composition.
- Subtle modern web aesthetics.
- Restrained professional presentation.
- Generous negative space.

The overall visual impression should be closer to a carefully designed personal website than a conventional developer portfolio.

## 2.2 Design references

Use the following websites as secondary references for quality, simplicity, and restraint:

- https://ui.shadcn.com/
- https://ryo.lu/
- https://paco.me/
- https://emilkowal.ski/

These references must not override the approved prototype.

The attached HTML is the primary visual reference. External references should only inform details such as typography refinement, interaction quality, responsive behavior, and implementation quality.

## 2.3 Visual principles

### A. Whitespace-first composition

Whitespace must be deliberately preserved.

Requirements:
- Generous vertical separation between major sections.
- Comfortable distance between headings and supporting paragraphs.
- No excessive stacking of content.
- No unnecessary visual containers.
- No crowded navigation.
- No compressed project rows.
- No artificially dense footer.

When deciding between slightly more whitespace and slightly less whitespace, prefer more whitespace unless it harms readability or creates an obvious layout imbalance.

### B. Typography-led hierarchy

Typography should establish the entire visual hierarchy.

Use:
- Larger type for the primary hero statement.
- Medium-weight typography for section headings.
- Regular-weight typography for supporting content.
- Muted colors for secondary information.
- Consistent letter spacing and line heights.

Do not introduce a second font family for technical labels or decorative purposes.

### C. Restrained color

The interface should remain almost entirely monochromatic.

The blue accent is reserved for interaction states and should not become a dominant visual element.

### D. Minimal visual decoration

Avoid:
- Decorative grids.
- Background patterns.
- Gradients.
- Glassmorphism.
- Glowing elements.
- Large shadows.
- Floating cards.
- Decorative icons.
- Excessive rounded corners.
- Unnecessary badges.
- Animated backgrounds.
- Fake application interfaces.

### E. Content over decoration

The actual projects, experience, and achievements should provide visual interest.

Do not compensate for missing content with decorative graphics or fabricated product screenshots.

---

# 3. DESIGN SYSTEM

All implementation decisions must follow a centralized design system.

Do not scatter arbitrary values throughout the codebase.

## 3.1 Color palette

Use the following exact base colors from the approved prototype.

| Token | Value | Purpose |
|---|---|---|
| Background | `#FAFAF8` | Main page background |
| Foreground | `#171717` | Main text |
| Secondary | `#777772` | Supporting text |
| Border | `#E9E9E5` | Dividers and separators |
| Accent | `#2457E6` | Interactive hover state |
| Image background | `#EEEEEA` | Image placeholders and neutral image surfaces |
| Body supporting text | `#62625D` | Paragraphs with slightly stronger contrast |
| Placeholder text | `#999991` | Temporary image placeholder labels |

### CSS variables

```css
:root {
  --background: #fafaf8;
  --foreground: #171717;
  --secondary: #777772;
  --border: #e9e9e5;
  --accent: #2457e6;

  --image-background: #eeeeea;
  --body-secondary: #62625d;
  --placeholder-text: #999991;

  --container: 980px;
}
```

### Color usage rules

**Background**
- Apply `#FAFAF8` to the entire page.
- Do not alternate between multiple section backgrounds.
- Avoid introducing dark sections.

**Foreground**
- Use `#171717` for primary headings, names, and important content.
- Avoid pure black unless there is a specific reason.

**Secondary**
- Use `#777772` for navigation, metadata, dates, and secondary labels.
- Keep secondary text visibly quieter than primary text.

**Body secondary**
- Use `#62625D` for descriptive paragraphs where improved readability is needed.

**Border**
- Use `#E9E9E5` for subtle horizontal separators.
- Borders must remain understated.
- Never use thick or strongly contrasting borders.

**Accent**
- Use `#2457E6` for link hover states and restrained interactive feedback.
- Do not use it for large backgrounds, headings, decorative shapes, or prominent buttons.

### Color restrictions

Do not introduce:
- Purple gradients.
- Neon green.
- Multiple competing accent colors.
- Dark navy panels.
- Gradient text.
- Colorful achievement badges.
- Colored project cards.

The website must maintain a calm, warm, monochromatic appearance.

---

## 3.2 Typography system

### Font family

Use exactly one font family:

**Inter**

Google Fonts import:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

All typography must use:

```css
font-family: "Inter", sans-serif;
```

Do not use:
- Roboto.
- Arial as a deliberate secondary font.
- IBM Plex Mono.
- Space Grotesk.
- Serif display fonts.
- Monospaced labels.

System font fallbacks are acceptable only when Inter cannot load.

### Font weights

| Weight | Value | Intended use |
|---|---:|---|
| Regular | 400 | Paragraphs and supporting text |
| Medium | 500 | Body emphasis, links, and secondary headings |
| Semibold | 600 | Hero, section titles, project names, and brand |
| Bold | 700 | Rare emphasis only |

Do not overuse bold typography.

The visual hierarchy should come primarily from size, weight, spacing, and contrast.

### Typography scale

Use these values as the baseline.

| Element | Font size | Weight | Line height |
|---|---:|---:|---:|
| Hero heading | `clamp(48px, 7vw, 76px)` | 600 | 1.04 |
| About heading | 25px | 500 | 1.35 |
| Project name | 28px | 600 | 1.2 |
| Section title | 14px | 600 | Normal |
| Body description | 14px | 400 | 1.8 |
| Hero description | 16px | 400 | 1.75 |
| Project description | 13px | 400 | 1.75 |
| Navigation | 12px | 500 | Normal |
| Social links | 13px | 500 | Normal |
| Project category | 11px | 400 | Normal |
| Experience heading | 13px | 600 | Normal |
| Achievement | 12px | 400 | Normal |
| Footer heading | 25px | 600 | Normal |
| Footer links | 12px | 400 | Normal |

### Letter spacing

Preserve the restrained negative letter spacing from the prototype.

| Element | Letter spacing |
|---|---:|
| Logo | `-0.7px` |
| Hero heading | `-5px` |
| Hero description | `-0.3px` |
| About heading | `-1.1px` |
| Project name | `-1.3px` |
| Navigation | Default |
| Body paragraphs | Default |

Adjust the hero heading's letter spacing carefully at smaller breakpoints to prevent awkward character collisions or overly tight typography.

### Typography rules

1. Do not center the main text.
2. Maintain left alignment.
3. Avoid excessively long paragraph lines.
4. Use comfortable line heights.
5. Keep supporting information visually secondary.
6. Avoid all-uppercase text except where an existing project category genuinely requires it.
7. Do not use different font families to distinguish metadata.

---

# 4. SPACING SYSTEM

Whitespace is one of the most important design requirements.

Use a consistent spacing system rather than arbitrary margins.

## 4.1 Base spacing scale

Use an 8px-oriented spacing scale.

| Token | Value |
|---|---:|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 20px |
| 6 | 24px |
| 7 | 28px |
| 8 | 32px |
| 10 | 40px |
| 12 | 48px |
| 14 | 56px |
| 16 | 64px |
| 18 | 72px |
| 20 | 80px |
| 24 | 96px |
| 28 | 112px |
| 30 | 120px |

The scale is a reference system, not a requirement to round every existing measurement.

Preserve exact prototype values where specified.

## 4.2 Whitespace requirements

The website must not become visually compressed during implementation.

Pay particular attention to:
- Hero top and bottom padding.
- Section separation.
- Distance between section labels and content.
- Project image margins.
- Project row vertical padding.
- Contact section separation.
- Footer padding.

Avoid adding unnecessary content simply to fill empty space.

## 4.3 Vertical rhythm

Use a clear vertical rhythm:

1. Navigation.
2. Large hero.
3. About.
4. Selected work.
5. Experience.
6. Achievements.
7. Contact/footer.

Each section should feel independent but visually connected.

Do not make all sections identical in height. Preserve the different content structures and visual rhythm of the approved prototype.

---

# 5. LAYOUT SYSTEM

## 5.1 Main container

The desktop content container must use:

```css
--container: 980px;
```

Implementation:

```css
.container {
  width: min(var(--container), calc(100% - 64px));
  margin: 0 auto;
}
```

Requirements:
- Maximum width: 980px.
- Desktop horizontal gutter: 32px on each side.
- Center the container.
- Maintain consistent alignment across all sections.
- Do not allow individual sections to unexpectedly expand beyond the main container.

The 980px maximum width is intentional. Do not automatically increase it to 1200px or 1440px.

## 5.2 General page structure

```text
BODY
└── MAIN CONTAINER
    ├── HEADER
    │   ├── LOGO
    │   └── NAVIGATION
    │
    ├── MAIN
    │   ├── HERO
    │   ├── ABOUT
    │   ├── SELECTED WORK
    │   ├── EXPERIENCE
    │   └── ACHIEVEMENTS
    │
    └── FOOTER / CONTACT
```

All major sections must share the same container alignment.

## 5.3 Borders

Use a 1px horizontal border for section separation.

```css
border-top: 1px solid var(--border);
```

Do not introduce:
- Vertical borders.
- Thick outlines.
- Card borders.
- Decorative frames.
- Excessive nested separators.

The existing horizontal separators are sufficient.

---

# 6. HEADER AND NAVIGATION

## 6.1 Structure

The header contains:
- Brand name on the left.
- Navigation links on the right.

Brand:

**Abraham Thio**

Navigation:
- About
- Work
- Experience
- Achievements
- Contact

## 6.2 Desktop specifications

| Property | Value |
|---|---:|
| Height | 76px |
| Display | Flex |
| Alignment | Center |
| Justification | Space-between |
| Logo size | 16px |
| Logo weight | 600 |
| Logo letter spacing | -0.7px |
| Navigation size | 12px |
| Navigation weight | 500 |
| Navigation gap | 28px |
| Navigation color | Secondary |

The header must remain visually light.

Do not add:
- A filled navigation background.
- A large logo.
- A decorative logo icon.
- A CTA button.
- A sticky floating navigation panel.

## 6.3 Interaction

- Logo returns to the homepage top.
- Navigation links scroll to their corresponding sections.
- Hover changes link color to the accent color.
- Use smooth scrolling.
- Keyboard focus must remain visible.

## 6.4 Mobile

At widths below 700px:
- Header height: 66px.
- Container horizontal gutter: 20px.
- Navigation gap: 14px.
- Hide the Experience and Achievements links as in the prototype.

Preserve About, Work, and Contact.

Ensure all sections remain accessible even when a navigation link is hidden.

---

# 7. HERO SECTION

## 7.1 Purpose

The hero is the primary identity statement.

It must communicate:
- Who Abraham is.
- What he does.
- What areas interest him.
- Where he is based.

The design uses an editorial split layout:
- Text on the left.
- Portrait on the right.

The portrait is secondary to the text.

## 7.2 Content

Location:

**Jakarta, Indonesia**

Headline:

**Building software.  
Exploring what's next.**

Supporting text:

"I'm Abraham, a software engineer and product builder interested in applied AI, thoughtful engineering, and turning ideas into useful products."

Social links:
- GitHub
- LinkedIn
- Email

Use the real destination URLs. Do not retain generic placeholder URLs in production.

## 7.3 Desktop layout

```css
.hero {
  display: grid;
  grid-template-columns: 1fr 230px;
  align-items: center;
  gap: 72px;
  padding: 110px 0 120px;
}
```

Exact requirements:

| Property | Value |
|---|---:|
| Layout | Two-column grid |
| Text column | 1fr |
| Image column | 230px |
| Column gap | 72px |
| Top padding | 110px |
| Bottom padding | 120px |
| Alignment | Center vertically |

## 7.4 Location label

- Font size: 12px.
- Color: Secondary.
- Margin bottom: 26px.
- Display: Flex.
- Gap: 9px.

Use a small 7px circular green indicator.

The indicator must remain subtle.

Do not add pulsing animation.

## 7.5 Hero heading

```css
h1 {
  max-width: 650px;
  font-size: clamp(48px, 7vw, 76px);
  line-height: 1.04;
  letter-spacing: -5px;
  font-weight: 600;
}
```

Requirements:
- Left aligned.
- Two-line composition.
- Strong visual presence.
- No gradient text.
- No animation on individual characters.
- No additional decorative subtitle.

The line break must be preserved on desktop.

## 7.6 Supporting paragraph

```css
.hero-description {
  max-width: 450px;
  margin-top: 26px;
  color: #62625d;
  font-size: 16px;
  line-height: 1.75;
  letter-spacing: -0.3px;
}
```

Do not allow the paragraph to stretch across the entire container.

## 7.7 Social links

- Display horizontally.
- Gap: 24px.
- Margin top: 30px.
- Font size: 13px.
- Weight: 500.

Use understated external-link indicators.

Do not style them as buttons.

## 7.8 Portrait

Desktop:
- Width: 230px.
- Aspect ratio: 4:5.
- Background: `#EEEEEA`.
- Object fit: Cover.

Use an actual portrait image.

The portrait must:
- Have a suitable crop.
- Preserve the subject's proportions.
- Avoid excessive filters.
- Avoid artificial backgrounds.
- Avoid rounded avatar styling unless a real design requirement emerges.

If no real portrait is available, use a neutral placeholder temporarily. Never generate a fake portrait and present it as the actual person.

## 7.9 Mobile hero

At widths below 700px:

```css
.hero {
  grid-template-columns: 1fr;
  gap: 35px;
  padding: 75px 0;
}
```

Portrait:
- Width: 155px.
- Preserve 4:5 ratio.

Heading:
- `clamp(46px, 12vw, 65px)`.
- Letter spacing: -3.5px.

Supporting text:
- 15px.

The image should follow the text naturally.

Do not force the desktop split layout onto mobile.

---

# 8. ABOUT SECTION

## 8.1 Purpose

The About section should explain Abraham's academic background and general approach to building software.

It should not become a long biography.

## 8.2 Content

Section heading:

**A little about me**

Left column:

"Computer Science student at BINUS University, focused on Intelligent Systems and AI."

Right column:

"I enjoy building across the stack, from understanding a problem and designing a system to shipping something people can actually use."

"My work spans independent products, client projects, and research. I'm especially interested in the intersection of software engineering, applied AI, and product thinking."

## 8.3 Desktop layout

```css
.about-content {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 70px;
}
```

The section heading appears above the two-column content.

Left column:
- Main academic statement.
- 25px font size.
- 500 weight.
- 1.35 line height.
- -1.1px letter spacing.
- Maximum width: 390px.

Right column:
- Supporting paragraphs.
- 14px font size.
- 400 weight.
- 1.8 line height.
- 14px paragraph separation.
- Color: `#62625D`.

## 8.4 Section heading

- Font size: 14px.
- Weight: 600.
- Margin bottom: 30px.

## 8.5 Section spacing

```css
section {
  padding: 48px 0;
  border-top: 1px solid var(--border);
}
```

Preserve the relatively compact section structure of the approved prototype outside the hero.

Do not arbitrarily increase every section's padding to 100px or more.

## 8.6 Mobile

At widths below 700px:
- One-column layout.
- Gap: 20px.
- Main statement: 23px.

Maintain comfortable paragraph spacing.

---

# 9. SELECTED WORK SECTION

## 9.1 Purpose

The projects section is the most important proof of technical and product-building ability.

It should show a small selection of meaningful work rather than every project ever completed.

Use the approved hybrid structure:
1. One featured project.
2. Two compact project rows.

## 9.2 Section heading

Title:

**Selected work**

Supporting link:

**More about my work ↗**

The supporting link should point to a genuine projects page, repository collection, or relevant destination.

If no such destination exists, remove the link instead of pointing it to an unrelated page.

## 9.3 Featured project: Spearhead

Category:

**INDEPENDENT PRODUCT · IN DEVELOPMENT**

Name:

**Spearhead**

Description:

"An agentic AI marketing manager that helps businesses understand advertising performance and move from insights to action."

Spearhead should receive the largest visual emphasis in this section.

Do not claim that it is publicly launched or production-ready if it is still under development.

### Layout

```css
.featured-project {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 34px;
  align-items: center;
  margin-bottom: 28px;
}
```

Image:
- Aspect ratio: 1.55.
- Background: `#EEEEEA`.
- Overflow: Hidden.

Information:
- Category: 11px.
- Project name: 28px, weight 600.
- Description: 13px, line height 1.75.
- Description max width: 340px.

### Project image

Use a real screenshot from Spearhead.

Preferred image:
- A real product interface.
- A representative product workflow.
- A genuine design or prototype screenshot.

Do not fabricate metrics, advertising performance, charts, or product features.

If the product interface is not ready:
- Use a carefully prepared neutral product preview.
- Do not invent functionality.
- Do not use stock SaaS dashboard imagery.
- Keep the placeholder temporary.

### Interaction

The entire featured project can be clickable.

It must lead to a real project detail page or repository.

Do not leave `href="#spearhead"` unless a corresponding element exists.

## 9.4 Secondary project: LaperBang

Name:

**LaperBang**

Description:

"A discovery platform connecting customers with mobile street food vendors."

Category:

**Product**

The project should appear as a compact row, not a card.

## 9.5 Secondary project: UG-DSF Research

Name:

**UG-DSF Research**

Description:

"Uncertainty-aware dual-stream fusion for facial expression recognition."

Category:

**Research**

Do not expand this into a full academic abstract on the homepage.

A dedicated project page can contain methodology, results, figures, and technical details.

## 9.6 Project row layout

```css
.project-list {
  border-top: 1px solid var(--border);
}

.project-row {
  display: grid;
  grid-template-columns: 1fr 1.4fr auto;
  align-items: center;
  gap: 20px;
  padding: 22px 0;
  border-bottom: 1px solid var(--border);
}
```

Requirements:
- No card background.
- No border radius.
- No shadow.
- One subtle bottom border per row.
- Project name on the left.
- Description in the middle.
- Category and external indicator on the right.

Typography:
- Project name: 16px, weight 600.
- Description: 12px.
- Metadata: 11px.

## 9.7 Hover behavior

A project row may shift 8px to the right on hover.

Use a transition of approximately 0.2 seconds.

The interaction must remain subtle.

Do not add:
- Large scaling.
- Rotating arrows.
- Background fills.
- Glowing effects.
- Elaborate cursor interactions.

## 9.8 Mobile project layout

At widths below 700px:
- Featured project becomes one column.
- Image appears above project information.
- Project rows become two-column layouts.
- Description occupies the first column below the project name.
- Category remains on the right.
- Maintain clear spacing.

---

# 10. EXPERIENCE SECTION

## 10.1 Purpose

Present professional experience in a compact, readable format.

This section should resemble a clean editorial résumé rather than a timeline graphic.

## 10.2 Entries

### Spearhead
Organization: Spearhead  
Role: Founder & Lead Software Developer  
Period: 2023 — Present

### Eventber Pte. Ltd.
Organization: Eventber Pte. Ltd.  
Role: Full-stack Developer  
Period: 2025

### Dinas Pendidikan Provinsi Jawa Barat
Organization: Dinas Pendidikan Provinsi Jawa Barat  
Role: Contract Frontend Developer  
Period: 2024

Use accurate dates from the user's verified professional history when finalizing the content.

Do not invent months or exact employment dates.

## 10.3 Layout

```css
.experience-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 50px;
}
```

Desktop:
- Two columns.
- 50px horizontal gap.
- Each entry has a bottom separator.
- 15px vertical padding.

Entry title:
- 13px.
- Weight 600.

Organization/role:
- 12px.
- Secondary color.
- 5px top margin.

Date:
- 11px.
- Secondary color.
- No wrapping.

## 10.4 Mobile

At widths below 700px:
- Single column.
- Preserve the same content hierarchy.
- Dates remain visible.
- No timeline decoration.

---

# 11. ACHIEVEMENTS SECTION

## 11.1 Purpose

Show meaningful recognition without turning the section into a trophy wall.

Keep it understated.

## 11.2 Entries

Include the following verified achievements:

| Achievement | Recognition |
|---|---|
| LKS Nasional Web Technologies | Winner · 2023 |
| GDG BwAI | 1st Place · 2025 |
| Garuda Hacks 7.0 | 1st Place · 2025 |
| HackHit | 2nd Place · 2026 |
| BINUS Star Tech Scholarship | 2025 |
| BINUS Widia Scholarship | 2024 |

Verify official award names and dates before publishing.

Do not change a winner/awardee distinction into finalist status or vice versa.

Do not invent additional awards.

## 11.3 Layout

```css
.achievement-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 50px;
}
```

Each entry:
- Flex layout.
- Space between title and recognition.
- 14px vertical padding.
- 1px bottom border.
- 12px font size.

Achievement name:
- Semibold emphasis.

Recognition:
- Secondary color.
- 12px.
- No wrapping where possible.

## 11.4 Mobile

Use one column.

Ensure long achievement names do not overflow the viewport.

Allow recognition metadata to wrap when required.

---

# 12. CONTACT / FOOTER

## 12.1 Purpose

The footer is the final interaction point.

It should be simple and direct.

Heading:

**Have something in mind?**

Links:
- Email
- GitHub
- LinkedIn

## 12.2 Desktop layout

```css
footer {
  padding: 65px 0 75px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

Heading:
- 25px.
- Weight 600.
- Letter spacing: -1px.

Links:
- Horizontal layout.
- Gap: 20px.
- Font size: 12px.
- Secondary color.

## 12.3 Interaction

- Email opens the user's email client.
- GitHub opens the correct profile.
- LinkedIn opens the correct profile.
- External links should use safe external-link behavior.

Do not add a large contact form unless it becomes a genuine requirement.

## 12.4 Mobile

- Stack heading and links vertically.
- Align items to the left.
- Gap: 22px.

---

# 13. RESPONSIVE DESIGN SPECIFICATION

Responsive behavior must preserve the design identity, not merely prevent horizontal scrolling.

The website must look intentionally designed at every supported viewport.

## 13.1 Breakpoints

Use:

| Breakpoint | Target |
|---|---|
| Desktop | Above 1024px |
| Tablet | 701px–1024px |
| Mobile | 700px and below |
| Small mobile | 480px and below |

The approved prototype uses a primary breakpoint at 700px. Preserve it as the main layout transition.

Additional breakpoints may be introduced only to prevent specific layout problems.

## 13.2 Desktop

Requirements:
- Maximum container width: 980px.
- Full navigation.
- Split hero.
- Two-column About.
- Two-column featured project.
- Two-column Experience.
- Two-column Achievements.
- Horizontal footer.

## 13.3 Tablet

Requirements:
- Keep the main container centered.
- Preserve the editorial layout where it fits.
- Reduce column gaps where necessary.
- Prevent the hero image from squeezing the text.
- Allow the navigation to remain readable.
- Keep project descriptions at comfortable widths.

Do not arbitrarily shrink all typography.

If the split hero becomes cramped, transition to a stacked layout at an appropriate width.

## 13.4 Mobile

Requirements:
- 20px horizontal page gutters.
- 66px header height.
- Single-column hero.
- Single-column About.
- Stacked featured project.
- Single-column Experience.
- Single-column Achievements.
- Stacked footer.
- No horizontal overflow.
- No clipped text.
- No overlapping links.

## 13.5 Small mobile

Pay special attention to:
- Hero heading letter spacing.
- Navigation width.
- Long project titles.
- Achievement names.
- Date labels.
- Social link spacing.

Do not solve mobile overflow by reducing all typography excessively.

Use natural wrapping where possible.

---

# 14. INTERACTION AND MOTION STYLE

The website is primarily static.

Interactions should be functional, subtle, and predictable.

## 14.1 Link hover

Default:
- Inherit surrounding text color.

Hover:
- Change to `#2457E6`.

Transition:
- Approximately 0.2 seconds.

## 14.2 Project hover

- Slight horizontal shift for project rows.
- Very subtle image treatment for the featured project if appropriate.
- No large scaling or transformations.

## 14.3 Smooth scrolling

```css
html {
  scroll-behavior: smooth;
}
```

Respect reduced-motion preferences.

## 14.4 Reduced motion

Implement:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
  }
}
```

## 14.5 Prohibited interactions

Do not implement:
- Custom cursor effects.
- Scroll-triggered animations on every section.
- Parallax backgrounds.
- Text scrambling.
- Typing animations.
- Animated counters.
- Large page transitions.
- Loading animations that delay content.
- Animated background particles.

The website should feel fast and calm.

---

# 15. ASSET AND IMAGE REQUIREMENTS

## 15.1 Portrait

Required asset:

`/images/profile.jpg`

Use the actual portrait.

Suggested characteristics:
- Vertical 4:5 crop.
- Good lighting.
- Simple background.
- Clear subject.
- Consistent image quality.

## 15.2 Project images

Recommended structure:

```text
public/
└── images/
    ├── profile.jpg
    ├── spearhead-preview.webp
    ├── laperbang-preview.webp
    └── ug-dsf-preview.webp
```

Only use project images that provide genuine value.

The homepage requires a real Spearhead visual for the featured project.

Secondary project imagery is optional. Do not force images into every project.

## 15.3 Image optimization

- Prefer WebP or AVIF.
- Use appropriate dimensions.
- Avoid unnecessarily large image files.
- Specify image dimensions or aspect ratios to prevent layout shifts.
- Use lazy loading for below-the-fold images.
- Avoid lazy-loading the primary portrait if it is visible immediately.
- Use descriptive alt text.

## 15.4 Placeholder policy

Temporary placeholders may be used during development.

Before production:
- Replace all real-world image placeholders.
- Remove placeholder labels.
- Verify all image paths.
- Ensure no broken image icons appear.

Never fabricate a screenshot of a product and present it as an actual working product.

---

# 16. CONTENT AND INFORMATION ARCHITECTURE

## 16.1 Main navigation

```text
About
Work
Experience
Achievements
Contact
```

## 16.2 Page hierarchy

```text
Homepage
│
├── Hero
│   ├── Location
│   ├── Name / Identity
│   ├── Professional introduction
│   ├── GitHub
│   ├── LinkedIn
│   └── Email
│
├── About
│   ├── Academic background
│   └── Professional interests
│
├── Selected Work
│   ├── Spearhead
│   ├── LaperBang
│   └── UG-DSF
│
├── Experience
│   ├── Spearhead
│   ├── Eventber
│   └── Dinas Pendidikan Jawa Barat
│
├── Achievements
│   ├── LKS Nasional
│   ├── GDG BwAI
│   ├── Garuda Hacks
│   ├── HackHit
│   ├── BINUS Star Tech Scholarship
│   └── BINUS Widia Scholarship
│
└── Contact
    ├── Email
    ├── GitHub
    └── LinkedIn
```

## 16.3 Content accuracy

All information must be factually accurate.

Do not:
- Invent project users.
- Invent revenue figures.
- Invent product adoption.
- Invent performance metrics.
- Invent employment responsibilities.
- Invent dates.
- Overstate project completion.
- Describe a prototype as a launched product.
- Present a team achievement as an individual achievement without clarification.

Keep descriptions concise and understandable to non-technical visitors.

## 16.4 Writing style

Use:
- Professional language.
- Natural phrasing.
- Clear descriptions.
- Concise paragraphs.
- First-person language where appropriate.

Avoid:
- Excessive buzzwords.
- Generic claims such as "passionate visionary."
- Overly promotional language.
- Long technical explanations on the homepage.
- Unnecessary personal biography.

The homepage should introduce the work, not explain every technical detail.

---

# 17. TECHNICAL IMPLEMENTATION

## 17.1 General approach

The website should remain lightweight.

Do not introduce unnecessary infrastructure.

Recommended implementation:
- Next.js.
- TypeScript.
- CSS Modules or a clean global CSS architecture.
- Inter through a reliable font-loading strategy.
- Static generation where possible.

If the existing project already uses a suitable framework, preserve it rather than rebuilding the application unnecessarily.

## 17.2 Suggested project structure

```text
portfolio/
├── public/
│   └── images/
│       ├── profile.jpg
│       ├── spearhead-preview.webp
│       ├── laperbang-preview.webp
│       └── ug-dsf-preview.webp
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── SelectedWork.tsx
│   │   ├── FeaturedProject.tsx
│   │   ├── ProjectRow.tsx
│   │   ├── Experience.tsx
│   │   ├── Achievements.tsx
│   │   └── Footer.tsx
│   │
│   ├── data/
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── achievements.ts
│   │
│   └── styles/
│       └── tokens.css
│
├── package.json
└── README.md
```

This is a suggested structure, not a requirement to create unnecessary abstractions.

For a small portfolio, components should remain simple.

## 17.3 Component responsibilities

**Header**
- Brand.
- Navigation.
- Responsive navigation behavior.

**Hero**
- Location.
- Main statement.
- Introduction.
- Social links.
- Portrait.

**About**
- Academic statement.
- Supporting biography.

**SelectedWork**
- Section heading.
- Featured project.
- Secondary project rows.

**FeaturedProject**
- Project image.
- Category.
- Name.
- Description.
- Destination link.

**ProjectRow**
- Project name.
- Description.
- Category.
- Destination link.

**Experience**
- Professional history.

**Achievements**
- Recognition list.

**Footer**
- Contact statement.
- External links.

Do not turn every text element into an independent component.

## 17.4 Data-driven content

Project, experience, and achievement data may be stored separately from the presentation components.

This makes future updates easier.

However:
- Do not overengineer the data model.
- Do not build a CMS unless genuinely required.
- Do not add a database.
- Do not introduce authentication.
- Do not create an admin dashboard.

The portfolio is primarily a static personal website.

## 17.5 Semantic HTML

Use appropriate elements:
- `<header>`
- `<nav>`
- `<main>`
- `<section>`
- `<article>` where appropriate
- `<footer>`
- `<h1>` through `<h3>`
- `<p>`
- `<a>`

Use one primary `<h1>`.

Section headings should follow a logical hierarchy.

All navigation links must point to existing IDs.

Every clickable project must have a real destination.

Do not use clickable `<div>` elements where semantic links are appropriate.

---

# 18. FUNCTIONAL REQUIREMENTS

The following must work before release.

| Feature | Expected behavior |
|---|---|
| Logo | Scrolls to homepage top |
| About navigation | Scrolls to About |
| Work navigation | Scrolls to Selected Work |
| Experience navigation | Scrolls to Experience |
| Achievements navigation | Scrolls to Achievements |
| Contact navigation | Scrolls to Footer |
| GitHub | Opens actual GitHub profile |
| LinkedIn | Opens actual LinkedIn profile |
| Email | Opens mail client |
| Featured project | Opens actual project destination |
| Secondary project | Opens actual project destination |
| Responsive navigation | Remains usable on mobile |
| External links | Open safely |
| Image loading | No broken assets |

Do not leave dead anchors.

The current prototype uses some illustrative destinations such as `#spearhead`, `#laperbang`, and `#ug-dsf`. These must be replaced with actual routes or URLs, or the links must be removed until destinations exist.

---

# 19. ACCESSIBILITY REQUIREMENTS

The website must be accessible without compromising its visual identity.

## 19.1 Keyboard navigation

- All links must be keyboard accessible.
- Focus states must be visible.
- Tab order must follow the visual and document order.
- No keyboard traps.

## 19.2 Focus states

Use a subtle focus indicator.

Example:

```css
a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
```

## 19.3 Contrast

Ensure text remains readable against the warm off-white background.

Do not make supporting text so pale that it becomes difficult to read.

## 19.4 Images

- Portrait requires meaningful alt text.
- Project screenshots require descriptive alt text.
- Decorative imagery should use empty alt text where appropriate.

## 19.5 Motion

Respect `prefers-reduced-motion`.

Do not require animation to communicate important information.

---

# 20. SEO AND METADATA

Use accurate page metadata.

Suggested title:

`Abraham Thio — Software Engineer & Product Builder`

Suggested description:

`Abraham Thio is a software engineer and product builder interested in applied AI, thoughtful engineering, and building useful products.`

Requirements:
- Unique page title.
- Meta description.
- Canonical URL when the production domain is established.
- Open Graph title.
- Open Graph description.
- Open Graph image using an actual portfolio image.
- Favicon.
- Semantic heading structure.

Do not add keyword stuffing.

Do not invent professional credentials for SEO purposes.

---

# 21. PERFORMANCE REQUIREMENTS

The site should be lightweight and fast.

Priorities:
1. Minimal JavaScript.
2. Optimized images.
3. Efficient font loading.
4. No unnecessary dependencies.
5. No large animation libraries.
6. No unnecessary client-side rendering.
7. No excessive third-party scripts.

Use static rendering wherever practical.

Avoid introducing a heavy component library simply to reproduce a minimal design.

## Performance targets

Use these as practical quality targets:

- Lighthouse Performance: 90+.
- Lighthouse Accessibility: 95+.
- Lighthouse Best Practices: 95+.
- Lighthouse SEO: 95+.
- No major layout shifts.
- No broken font requests.
- No unnecessarily large image downloads.

These are targets, not a reason to compromise visual quality or accessibility.

---

# 22. PIXEL-PERFECT VISUAL VALIDATION

This is a critical implementation requirement.

The approved HTML prototype must be used as the baseline for visual comparison.

Do not rely exclusively on subjective inspection.

## 22.1 Reference viewport

Use the following desktop viewport as the primary comparison target:

**1440 × 900 px**

Also validate:
- 1366 × 768 px.
- 1024 × 768 px.
- 768 × 1024 px.
- 390 × 844 px.
- 375 × 812 px.

## 22.2 Desktop comparison

At 1440 × 900:

Check:
- Container width.
- Horizontal alignment.
- Header height.
- Hero top spacing.
- Hero column proportions.
- Portrait dimensions.
- Heading line breaks.
- Paragraph width.
- Social link positions.
- Section separators.
- About column proportions.
- Project image ratio.
- Project information alignment.
- Experience and achievement columns.
- Footer spacing.

## 22.3 Pixel accuracy

The following values must be preserved unless there is a demonstrated rendering issue:

| Element | Baseline |
|---|---|
| Main container | 980px max |
| Desktop gutter | 32px |
| Header height | 76px |
| Hero text/image grid | 1fr / 230px |
| Hero gap | 72px |
| Hero vertical padding | 110px / 120px |
| Hero heading max width | 650px |
| Portrait width | 230px |
| Portrait ratio | 4:5 |
| Section padding | 48px |
| About columns | 1fr / 1.1fr |
| About gap | 70px |
| Featured project columns | 1.05fr / 0.95fr |
| Featured project gap | 34px |
| Project image ratio | 1.55 |
| Project row padding | 22px |
| Experience columns | 1fr / 1fr |
| Experience gap | 50px |
| Achievement columns | 1fr / 1fr |
| Footer top padding | 65px |
| Footer bottom padding | 75px |

## 22.4 Visual comparison workflow

1. Run the implementation locally.
2. Open the reference prototype.
3. Open the implementation at the same viewport.
4. Capture screenshots of both.
5. Compare section positions and element dimensions.
6. Identify the largest visual discrepancies.
7. Fix layout and typography before polishing minor details.
8. Repeat until the result is visually consistent.

Prioritize differences in this order:

1. Overall composition.
2. Container width and alignment.
3. Vertical whitespace.
4. Typography size and line breaks.
5. Column proportions.
6. Image dimensions and cropping.
7. Borders and subtle colors.
8. Hover and focus details.

Do not make arbitrary design changes during visual refinement.

## 22.5 Whitespace validation

Specifically inspect whether:
- The hero has enough breathing room.
- Sections are not crowded.
- Paragraphs are not too wide.
- Project rows are not compressed.
- The page feels calm when scrolling.
- The footer does not feel cramped.
- Mobile spacing remains intentional.

If the implementation looks denser than the reference, investigate the cause before adding new elements.

---

# 23. RESPONSIVE AND FUNCTIONAL QA CHECKLIST

## Visual

- [ ] Correct off-white background.
- [ ] Inter is the only font family.
- [ ] Correct typography hierarchy.
- [ ] Correct container width.
- [ ] Correct hero proportions.
- [ ] Correct portrait aspect ratio.
- [ ] Correct section separators.
- [ ] Correct project layout.
- [ ] Correct experience layout.
- [ ] Correct achievement layout.
- [ ] Correct footer.
- [ ] No unexpected colors.
- [ ] No unnecessary decorative elements.
- [ ] Whitespace is preserved.

## Responsive

- [ ] Desktop layout matches the reference.
- [ ] Tablet layout remains balanced.
- [ ] Mobile hero stacks correctly.
- [ ] Portrait remains proportional.
- [ ] About becomes one column.
- [ ] Featured project becomes one column.
- [ ] Project rows remain readable.
- [ ] Experience becomes one column.
- [ ] Achievements become one column.
- [ ] Footer stacks correctly.
- [ ] No horizontal scrolling.
- [ ] No clipped content.

## Functional

- [ ] Logo works.
- [ ] Navigation works.
- [ ] Section anchors exist.
- [ ] Social links are correct.
- [ ] Email link is correct.
- [ ] Project destinations work.
- [ ] Images load.
- [ ] No console errors.
- [ ] No broken routes.

## Accessibility

- [ ] One primary H1.
- [ ] Logical heading hierarchy.
- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Images have appropriate alt text.
- [ ] Text contrast is sufficient.
- [ ] Reduced-motion preference is respected.

## Performance

- [ ] Images optimized.
- [ ] Fonts load efficiently.
- [ ] No unnecessary libraries.
- [ ] No unnecessary client-side JavaScript.
- [ ] No major layout shifts.
- [ ] Production build succeeds.

---

# 24. IMPLEMENTATION PHASES

Follow the sequence below.

Do not attempt to build every feature and refine the design simultaneously.

## Phase 1 — Project inspection

1. Inspect the existing repository.
2. Identify the framework and version.
3. Inspect the existing routing structure.
4. Inspect the installed dependencies.
5. Identify existing assets.
6. Identify existing global styles.
7. Check whether a portfolio implementation already exists.
8. Preserve useful existing infrastructure.
9. Do not overwrite unrelated work.
10. Establish the implementation baseline.

**Deliverable:** A short repository assessment and implementation approach.

## Phase 2 — Design tokens

1. Establish the color variables.
2. Establish typography tokens.
3. Establish the container system.
4. Establish spacing variables.
5. Establish border styles.
6. Establish responsive breakpoints.
7. Establish interaction transitions.

**Deliverable:** Centralized design system.

## Phase 3 — Global layout

1. Implement the page background.
2. Implement the main container.
3. Implement global typography.
4. Implement link styles.
5. Implement smooth scrolling.
6. Implement reduced-motion behavior.
7. Implement the semantic page structure.

**Deliverable:** Correct foundational page layout.

## Phase 4 — Header and hero

1. Build the header.
2. Build navigation.
3. Implement the editorial split hero.
4. Add the location indicator.
5. Add the headline.
6. Add the description.
7. Add social links.
8. Add the portrait.
9. Validate desktop dimensions.
10. Implement the mobile layout.

**Deliverable:** Fully implemented first viewport.

## Phase 5 — About

1. Build section heading.
2. Implement two-column layout.
3. Add academic statement.
4. Add supporting paragraphs.
5. Implement mobile stacking.
6. Verify spacing and line lengths.

**Deliverable:** Completed About section.

## Phase 6 — Selected work

1. Build the section heading.
2. Build the featured project component.
3. Add the Spearhead screenshot.
4. Add category, title, and description.
5. Build secondary project rows.
6. Add LaperBang.
7. Add UG-DSF.
8. Connect real destinations.
9. Implement subtle hover behavior.
10. Validate mobile layout.

**Deliverable:** Completed Selected Work section.

## Phase 7 — Experience

1. Build the experience list.
2. Add verified entries.
3. Implement two-column desktop layout.
4. Implement single-column mobile layout.
5. Verify dates and role names.

**Deliverable:** Completed Experience section.

## Phase 8 — Achievements

1. Build achievement list.
2. Add verified achievements.
3. Implement two-column desktop layout.
4. Implement single-column mobile layout.
5. Verify award names and recognition.

**Deliverable:** Completed Achievements section.

## Phase 9 — Footer

1. Build contact heading.
2. Add email link.
3. Add GitHub link.
4. Add LinkedIn link.
5. Implement mobile stacking.
6. Validate spacing.

**Deliverable:** Completed contact footer.

## Phase 10 — Responsive refinement

1. Test desktop.
2. Test tablet.
3. Test mobile.
4. Test small mobile.
5. Fix overflow.
6. Fix wrapping.
7. Fix image sizing.
8. Fix navigation behavior.
9. Fix spacing inconsistencies.

**Deliverable:** Responsive implementation.

## Phase 11 — Visual refinement

1. Capture reference screenshots.
2. Capture implementation screenshots.
3. Compare side by side.
4. Fix composition differences.
5. Fix typography differences.
6. Fix spacing differences.
7. Fix image cropping.
8. Fix alignment.
9. Repeat comparison.

**Deliverable:** Visually accurate implementation.

## Phase 12 — Production readiness

1. Verify all content.
2. Replace temporary assets.
3. Replace placeholder links.
4. Verify metadata.
5. Verify accessibility.
6. Optimize images.
7. Run production build.
8. Run Lighthouse.
9. Check browser console.
10. Test the deployed website.

**Deliverable:** Production-ready portfolio.

---

# 25. STRICT DESIGN CONSTRAINTS

These are non-negotiable unless explicitly approved.

## DO

- Preserve the approved HTML design.
- Use Inter exclusively.
- Preserve the warm off-white background.
- Maintain the 980px maximum container.
- Preserve the editorial split hero.
- Preserve the hybrid project section.
- Use generous whitespace.
- Use subtle separators.
- Maintain left alignment.
- Keep the interface minimal.
- Use genuine images.
- Keep content concise.
- Optimize for mobile.
- Validate screenshots against the reference.

## DO NOT

- Redesign the page into a different template.
- Introduce a dark mode by default.
- Add gradients.
- Add glassmorphism.
- Add glowing effects.
- Add decorative grids.
- Add monospaced labels.
- Add technical annotations.
- Add fake browser windows.
- Add unnecessary cards.
- Add large rounded containers.
- Add excessive shadows.
- Add decorative icons.
- Add unnecessary animations.
- Add custom cursors.
- Add a dashboard aesthetic.
- Add a large hero CTA button.
- Increase the container to a conventional 1200px SaaS layout.
- Use multiple font families.
- Reduce whitespace to fit more content.
- Fabricate project screenshots or metrics.
- Invent professional information.

**Important:** Do not interpret "improve the design" as permission to introduce additional visual elements. Improvements should come from better spacing, accurate alignment, typography refinement, responsive behavior, and content presentation.

---

# 26. FINAL ACCEPTANCE CRITERIA

The implementation is complete only when all of the following are true:

1. The website closely matches the approved HTML prototype.
2. The original design identity remains recognizable.
3. The page feels minimal and spacious.
4. The typography is consistent.
5. The color palette is consistent.
6. All sections are implemented.
7. All content is accurate.
8. All images are real and correctly displayed.
9. All navigation links work.
10. All project destinations are valid.
11. Mobile layouts are intentional and readable.
12. No major accessibility issues remain.
13. No major performance issues remain.
14. The production build succeeds.
15. The final result has been visually compared against the reference.

---

# 27. FINAL INSTRUCTION TO THE IMPLEMENTING AGENT

Treat the attached approved HTML prototype as the definitive design specification.

Your task is to faithfully implement and refine that design, not to create a new visual direction.

The most important characteristics are:

- Warm off-white background.
- Single Inter font family.
- Minimal editorial composition.
- Restrained monochromatic palette.
- Large but controlled hero typography.
- Editorial split hero.
- Small portrait on the right.
- Generous whitespace.
- Subtle horizontal separators.
- Hybrid project presentation.
- Minimal experience and achievement lists.
- Simple contact footer.

Prioritize visual accuracy over novelty.

Prioritize whitespace over density.

Prioritize typography over decoration.

Prioritize real content over visual gimmicks.

Prioritize simplicity over unnecessary engineering.

Do not add a component, animation, color, or visual effect simply because it is common in modern portfolio websites.

If a design decision is not specified in this document, choose the option that best preserves the approved prototype's visual language.

If a change would materially alter the design, do not make it silently. Keep the approved design and document the proposed change separately.

**The desired outcome is a clean, spacious, understated personal portfolio that feels deliberately designed, loads quickly, and presents Abraham's work and professional identity with clarity.**
