# Portfolio Theme & Tech Stack

## 1. Creative Direction

**Concept:** A futuristic editorial portfolio with the energy of a
digital design studio: bold typography, oversized type, deliberate
asymmetry, immersive motion, and crisp interactions.

**Visual personality** - Futuristic, confident, experimental, and
premium. - Orange is the signature accent; warm white and deep charcoal
keep the experience readable. - Use motion to guide attention, not to
decorate every element. - Combine editorial typography with restrained
3D and technical visual details. - Avoid a generic SaaS dashboard,
template-like card grid, or excessive glassmorphism.

**Design keywords:** kinetic typography, editorial grid, brutalist
restraint, digital craft, high contrast, spatial depth, kinetic
transitions, micro-interactions.

## 2. Color Theme

Use a warm, near-black charcoal rather than pure black. Keep the main
canvas mostly warm white or charcoal, then use orange as a high-impact
accent.

  -----------------------------------------------------------------------
  Role              Color             Hex               Usage
  ----------------- ----------------- ----------------- -----------------
  Primary accent    Signal Orange     `#FF5A1F`         CTAs, active
                                                        states, key
                                                        highlights,
                                                        motion accents

  Secondary accent  Tangerine         `#FF8A3D`         Gradients, hover
                                                        states, subtle
                                                        glows

  Light canvas      Warm White        `#F4F1EA`         Light sections
                                                        and primary text
                                                        on dark
                                                        backgrounds

  Dark canvas       Carbon            `#171717`         Main dark
                                                        sections, footer,
                                                        navigation

  Elevated dark     Graphite          `#242424`         Panels, cards,
                                                        overlays

  Muted light       Stone             `#B9B4AA`         Secondary text on
                                                        dark surfaces

  Muted dark        Ash               `#77736D`         Secondary text on
                                                        light surfaces

  Fine borders      Divider           `#D8D2C8` /       Hairlines and
                                      `#383838`         separators
  -----------------------------------------------------------------------

### Color usage rules

-   Target roughly **60% neutral surfaces, 30% contrasting neutral
    surfaces, 10% orange accents** across the whole experience. This is
    a guide, not a rigid formula.
-   Do not place orange body text on warm white for long passages. Use
    charcoal text and reserve orange for short emphasis.
-   Use orange sparingly on dark sections so that each accent feels
    intentional.
-   Alternate light and dark sections to create rhythm; avoid making
    every section a different color.
-   Gradients should be subtle: orange into deeper burnt orange, or a
    faint orange glow against charcoal.

Suggested SCSS tokens & CSS variables (`src/styles/_tokens.scss`):

``` scss
:root {
  --color-orange: #FF5A1F;
  --color-tangerine: #FF8A3D;
  --color-paper: #F4F1EA;
  --color-carbon: #171717;
  --color-graphite: #242424;
  --color-stone: #B9B4AA;
  --color-ash: #77736D;
  --color-line-light: #D8D2C8;
  --color-line-dark: #383838;
}
```

## 3. Typography

Use a strong display face paired with a highly readable sans-serif.

**Recommended pairing** - **Display:** Space Grotesk --- headings, hero
statements, project titles, large numerals. - **Body/UI:** Inter ---
paragraphs, navigation, labels, metadata, and controls.

Optional expressive alternative: use **Sora** for display typography if
a more geometric, tech-forward voice is desired.

### Type direction

-   Hero headline: very large, tight leading, slightly negative letter
    spacing.
-   Section headings: bold and compact, often aligned to the grid rather
    than centered.
-   Body copy: comfortable line length and generous line height.
-   Metadata: small uppercase labels with modest tracking.
-   Use variable font weights where available; do not rely on outlined
    text for every heading.

## 4. Layout & Art Direction

Build a responsive editorial grid rather than a conventional sequence of
centered content blocks.

-   Use a 12-column desktop grid with generous outer margins.
-   Mix full-bleed visual sections with narrow text columns.
-   Let selected project images overlap grid boundaries.
-   Vary project presentation: one large feature, an offset split
    layout, a horizontal case study, then a compact index.
-   Use oversized numbering, vertical labels, thin rules, and small
    technical annotations as supporting details.
-   Keep alignment deliberate even when the composition is asymmetrical.
-   On mobile, simplify overlaps and prioritize clear reading order.

### Signature visual elements

-   Large orange index numbers and section markers.
-   Fine grid lines and hairline dividers.
-   Small coordinate-like labels, project metadata, and scroll
    indicators.
-   Cropped project imagery and occasional monochrome imagery with
    orange accents.
-   A custom cursor only on devices with a fine pointer; never make it
    necessary for navigation.
-   A restrained grain/noise overlay only if it does not reduce
    readability or performance.

## 5. Suggested Portfolio Experience

### A. Opening / Hero

-   Full-screen or near-full-screen opening composition.
-   Name or personal wordmark as the primary visual anchor.
-   A concise role statement and one memorable positioning line.
-   Animated typography reveal with a subtle 3D or shader-based visual
    element.
-   Clear "Explore work" and contact actions.
-   A small scroll cue that disappears once the user begins scrolling.

### B. Selected Work

-   Present 3--5 strongest projects, not every project at equal visual
    weight.
-   Use varied, art-directed project compositions rather than identical
    cards.
-   Each project preview should show title, role, year, short outcome,
    and a strong visual.
-   Use hover motion to reveal details, not hide essential information.
-   Project pages should explain the problem, approach, decisions,
    implementation, and result.

### C. About / Approach

-   A short, direct introduction.
-   A visual timeline or editorial list for experience and milestones.
-   Skills grouped by capability rather than a wall of technology logos.
-   A portrait or abstract visual only if it adds personality.

### D. Experiments / Playground

-   Optional area for 3D experiments, shader sketches, prototypes, and
    small interactions.
-   Keep experiments separate from the core case studies so the work
    remains easy to evaluate.

### E. Contact / Footer

-   Strong closing statement and obvious email/contact link.
-   Social links and availability/location details only if the owner
    wants to share them.
-   A distinctive transition into the footer, with a restrained orange
    highlight.

## 6. Motion & Interaction Principles

The portfolio should feel animated and responsive without making
visitors wait for content.

**Motion language** - Smooth, intentional, and slightly cinematic. - Use
a small set of reusable easing curves and duration tokens. - Animate
opacity, transform, clip-path, and mask reveals where appropriate. -
Prefer transform/opacity for performance. - Use scroll-linked animation
selectively; do not animate every paragraph independently.

**Recommended interaction patterns** - Hero text: staggered line or word
reveal. - Section entrances: subtle fade + vertical movement, or a
masked reveal. - Project visuals: image scale/clip reveal as they enter
view. - Navigation: compact sticky or floating navigation with clear
active state. - Project transitions: shared visual language and a short
transition, with a usable fallback. - Hover: image movement, underline
draw, arrow shift, or metadata reveal. - Progress: thin scroll progress
indicator if it improves orientation.

**Accessibility and usability** - Respect `prefers-reduced-motion`;
provide a reduced-motion experience. - Do not trap scrolling or force a
long intro animation. - Never hide navigation or project information
behind hover-only interactions. - Keep focus states visible and keyboard
navigation complete. - Avoid flashing, rapid parallax, and motion that
can cause discomfort. - Ensure the page remains understandable if
JavaScript or WebGL is unavailable.

## 7. Recommended Technology Stack

Choose a focused stack. Avoid adding multiple libraries that solve the
same problem.

  -----------------------------------------------------------------------
  Layer                   Recommendation          Why
  ----------------------- ----------------------- -----------------------
  Framework               **Next.js (App          React framework,
                          Router)**               routing, metadata,
                                                  image handling, and
                                                  deployment flexibility

  Language                **JavaScript**          Modern ES6+ and JSX for
                                                  fast, straightforward
                                                  component and animation
                                                  code

  Styling                 **SCSS (Sass + SCSS     Structured design tokens,
                          Modules)**              mixins, nesting, and
                                                  scoped styles for complex
                                                  bespoke visuals

  Animation               **GSAP**                Timelines,
                                                  ScrollTrigger, pinned
                                                  sequences, and precise
                                                  scroll choreography

  UI motion               **Framer Motion /       Component-level
                          Motion for React**      transitions, layout
                                                  animation, and simple
                                                  interaction states

  Smooth scrolling        **Lenis**               Optional smooth-scroll
                                                  layer with GSAP
                                                  integration

  3D                      **Three.js via React    Interactive 3D scenes
                          Three Fiber**           that fit naturally into
                                                  React

  3D helpers              **Drei**                Useful abstractions for
                                                  cameras, controls, and
                                                  common scene elements

  Shaders                 **GLSL / custom         Distinctive procedural
                          ShaderMaterial**        effects when a real
                                                  shader adds value

  Icons                   **Lucide React**        Consistent, lightweight
                                                  interface icons

  Content                 **Local JavaScript/MDX  Simple project
                          data initially**        management without a
                                                  backend dependency

  Deployment              **Vercel**              Straightforward Next.js
                                                  deployment
  -----------------------------------------------------------------------

### Important stack decisions

-   Use **GSAP + ScrollTrigger** for complex scroll choreography and
    pinned sections.
-   Use **Motion for React** for small component-level interactions and
    route/UI transitions.
-   Do not make both animation systems control the same element. Assign
    clear ownership to avoid transform conflicts.
-   Use **Lenis only if the experience genuinely benefits from it**.
    Native scrolling is often better for accessibility, mobile behavior,
    and browser expectations.
-   Use **React Three Fiber** when the 3D scene needs to live alongside
    React UI. Use plain Three.js only when direct low-level control is
    useful.
-   Use GLSL for one or two signature effects, not as a requirement for
    every section.
-   Do not add a database, authentication, or CMS for the first version
    unless the portfolio needs frequent content editing by a
    non-developer.

## 8. Suggested Project Structure

``` text
src/
  app/
    layout.jsx
    page.jsx
    globals.scss
    work/
      [slug]/
        page.jsx
  components/
    layout/
      Navbar.jsx
      Footer.jsx
      PageTransition.jsx
    sections/
      Hero.jsx
      SelectedWork.jsx
      About.jsx
      Experiments.jsx
      Contact.jsx
    motion/
      Reveal.jsx
      TextReveal.jsx
      SmoothScroll.jsx
      ScrollProgress.jsx
    three/
      SceneCanvas.jsx
      HeroScene.jsx
    ui/
      Button.jsx
      ProjectIndex.jsx
  content/
    projects.js
  hooks/
  lib/
    animations.js
    constants.js
  styles/
    _tokens.scss
    _mixins.scss
```

Use SCSS Modules (`Component.module.scss`) alongside components for scoped
styles, and shared partials in `src/styles/` for tokens, breakpoints, and
mixins. Keep components focused. Avoid turning every small element into a
separate abstraction before the design is stable.

## 9. Performance Strategy

A visually ambitious portfolio still needs to load quickly and work on
ordinary devices.

-   Keep the initial hero lightweight; defer non-essential 3D assets.
-   Dynamically import the 3D canvas and heavy animation modules.
-   Use optimized images with Next.js Image and appropriately sized
    responsive sources.
-   Prefer compressed WebP/AVIF assets where supported.
-   Use video only when it contributes meaningfully; provide a poster
    image.
-   Avoid large autoplay videos on mobile.
-   Limit simultaneous WebGL canvases; reuse a scene or mount one canvas
    where practical.
-   Avoid expensive blur filters over large moving areas.
-   Animate transform and opacity where possible.
-   Test on mid-range mobile hardware, not only a development
    workstation.
-   Provide static visual fallbacks for WebGL effects.

## 10. Responsive Behavior

**Desktop** - Full editorial grid, larger typography, layered
compositions, and optional 3D. - More expressive hover states and scroll
choreography.

**Tablet** - Reduce overlaps and pinned scroll sections. - Keep project
previews visually rich but less dense.

**Mobile** - Use a single-column reading order. - Replace complex hover
interactions with tap-friendly controls. - Reduce or disable heavy 3D,
parallax, and long pinned sequences. - Keep typography bold but prevent
overflow. - Ensure navigation and contact actions remain immediately
accessible.

## 11. Build Order

1.  **Design foundation:** color tokens, typography, spacing, grid,
    buttons, and navigation.
2.  **Static structure:** hero, selected work, about, experiments,
    contact, and project detail template.
3.  **Responsive pass:** make every section work without animation.
4.  **Core motion:** add text reveals, section entrances, hover details,
    and page transitions.
5.  **Scroll choreography:** add only the most valuable
    GSAP/ScrollTrigger sequences.
6.  **Signature visual:** build one standout Three.js or shader element
    for the hero or experiments section.
7.  **Polish:** loading states, reduced-motion mode, keyboard/focus
    behavior, metadata, and performance.
8.  **QA:** test across browsers, screen sizes, reduced-motion settings,
    and slower devices.

## 12. Definition of Done

-   The site has a recognizable visual identity, not a generic template
    appearance.
-   Orange, warm white, and charcoal are used consistently.
-   The layout has deliberate variation while remaining easy to
    navigate.
-   Every project has a clear title, role, context, and outcome.
-   Animations support hierarchy and storytelling rather than delaying
    access to content.
-   The site works with keyboard navigation and reduced-motion
    preferences.
-   Mobile does not feel like a compressed desktop design.
-   WebGL and heavy media have graceful fallbacks.
-   Core content is readable and usable before decorative effects load.

## Final Recommendation

Start with **Next.js + JavaScript + SCSS + GSAP + Motion for React**.
Add **Lenis** only if needed, and introduce **React Three Fiber/Three.js
and GLSL** for one memorable visual feature after the main site is
complete.

The strongest result will come from art direction, typography,
composition, and a few excellent motion moments---not from using every
library in the stack.
