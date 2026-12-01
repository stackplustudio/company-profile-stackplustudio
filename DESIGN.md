
# DESIGN.md — StackPlus Studio

## 1. Design Direction

StackPlus Studio uses a **modern, professional, clean, and approachable digital agency identity**.

The design should communicate:

- Professionalism and technical credibility.
- Clarity and simplicity.
- Modern digital craftsmanship.
- Trust and consistency.
- A human-centered approach to technology.

**Preserve the existing visual identity.** Improvements should refine the current design, not replace it.

## 2. Brand Identity

Maintain the existing brand elements:

- Primary blue brand identity.
- Warm cream and off-white backgrounds.
- Plus Jakarta Sans typography.
- Existing StackPlus logo and brand assets.
- Authentic team photography.
- Existing product showcases and project imagery.

Rules:

- Reuse existing color tokens and design variables.
- Inspect the current implementation before introducing new values.
- Do not arbitrarily replace the primary brand color.
- Do not introduce unrelated color palettes.
- Avoid unnecessary gradients, decorative effects, and excessive shadows.
- Do not replace authentic assets with generic stock imagery.

## 3. Color System

Use the existing color system as the source of truth.

Color usage:

- **Primary:** Existing StackPlus brand blue for primary actions and important brand elements.
- **Background:** Existing warm cream and off-white surfaces.
- **Surface:** White or existing neutral surface colors.
- **Text:** Dark, high-contrast colors for primary content.
- **Secondary text:** Muted neutral colors that remain readable.
- **Border:** Subtle neutral separators.
- **Semantic colors:** Consistent success, warning, error, and informational states.

Rules:

- Maintain sufficient contrast between text and background.
- Never use low-contrast gray for important information.
- Do not use color as the only indicator of state.
- Avoid introducing unnecessary colors for decoration.
- Validate contrast for interactive, disabled, hover, and focus states.

## 4. Typography

**Primary typeface:** Plus Jakarta Sans.

Typography should be clean, readable, and consistent.

Guidelines:

- Use clear heading hierarchy.
- Maintain readable body text and line height.
- Use appropriate font weights instead of excessive bold text.
- Keep paragraphs concise and easy to scan.
- Avoid unnecessarily small text.
- Maintain consistent typography across pages and components.

Do not introduce additional font families without a strong reason.

## 5. Layout and Spacing

Use a consistent layout system across the website.

Guidelines:

- Maintain consistent content widths and alignment.
- Use predictable spacing between sections.
- Keep sufficient whitespace without wasting screen space.
- Align related elements consistently.
- Maintain clear visual hierarchy.
- Avoid excessive nested containers.
- Avoid unnecessary card wrappers and decorative sections.

The layout should prioritize content clarity over visual decoration.

## 6. Components

Maintain consistent component behavior and appearance.

### Buttons

- Primary actions use the existing brand color.
- Secondary actions should remain visually distinguishable.
- Maintain consistent height, radius, padding, and typography.
- Provide visible hover, active, disabled, and focus states.
- Use clear action labels.

### Cards

- Use cards when they provide meaningful content grouping.
- Maintain consistent padding, radius, and border treatment.
- Avoid unnecessary shadows and excessive card nesting.
- Prioritize content readability.

### Forms

- Every input must have an accessible label.
- Placeholder text must not replace labels.
- Provide clear validation and error feedback.
- Maintain visible keyboard focus indicators.
- Use consistent input dimensions and spacing.

### Navigation

- Keep navigation clear and predictable.
- Maintain the existing navigation structure unless a usability issue requires adjustment.
- Interactive menu controls must expose accessible names and states.
- Ensure mobile navigation works with keyboard and touch input.

## 7. Responsive Design

The website must work consistently across:

- Mobile: 320px–767px.
- Tablet: 768px–1023px.
- Desktop: 1024px and above.

Rules:

- Use responsive layouts instead of fixed-width assumptions.
- Prevent horizontal overflow.
- Ensure headings and long text reflow naturally.
- Maintain readable spacing on smaller screens.
- Keep navigation and interactive elements usable on touch devices.
- Preserve content hierarchy across viewport sizes.
- Avoid hiding important information merely to simplify mobile layouts.

Responsive behavior must be tested at narrow widths, especially 320px and 375px.

## 8. Accessibility

Accessibility is a design requirement, not an optional enhancement.

Requirements:

- Maintain WCAG 2.2 AA contrast expectations where applicable.
- Provide accessible names for icon-only controls.
- Associate labels with their respective form fields.
- Ensure visible keyboard focus.
- Support keyboard navigation.
- Provide appropriate ARIA attributes and semantic HTML.
- Respect `prefers-reduced-motion`.
- Ensure dialogs and overlays manage focus correctly.
- Use appropriate semantic heading and landmark structures.

Do not use ARIA where native HTML semantics already provide the correct behavior.

## 9. Motion and Interaction

Motion should support usability, not distract from content.

Guidelines:

- Use subtle and purposeful transitions.
- Avoid excessive animations, floating elements, and continuous movement.
- Respect reduced-motion preferences.
- Provide clear interaction feedback.
- Keep transitions consistent across components.
- Avoid animations that interfere with reading or navigation.

## 10. Images and Media

Use relevant, authentic, and properly optimized media.

Guidelines:

- Preserve existing team photos, project images, and product showcases.
- Maintain consistent image aspect ratios.
- Prevent image distortion.
- Use appropriate image sizing and responsive behavior.
- Prioritize important above-the-fold imagery.
- Lazy-load non-critical images.
- Provide meaningful alternative text when images convey information.
- Use empty alternative text for purely decorative images.

## 11. Content Presentation

Visual design and content must work together.

Guidelines:

- Use clear and descriptive headings.
- Keep descriptions concise and informative.
- Maintain consistent alignment and spacing for text.
- Highlight important information through hierarchy, not excessive decoration.
- Use accurate service descriptions and project information.
- Never introduce unsupported statistics, testimonials, client claims, or business achievements.
- Avoid generic marketing copy and repetitive descriptions.

## 12. Design Consistency

Before introducing a new component or visual pattern:

1. Check whether an existing component already serves the purpose.
2. Reuse existing design tokens and patterns.
3. Follow established spacing, typography, and color rules.
4. Ensure responsive and accessible behavior.
5. Avoid duplicating styles or creating unnecessary variants.

A new visual pattern should only be introduced when the existing system cannot reasonably support the requirement.

## 13. Design Principles

Every design decision should follow these principles:

- Consistency over unnecessary novelty.
- Clarity over decoration.
- Accessibility over visual shortcuts.
- Reusability over duplication.
- Authenticity over generic aesthetics.
- Usability over animation.
- Simplicity over overengineering.

**Final rule:** Improve the existing StackPlus Studio experience without changing its established brand identity. Every visual modification must have a clear usability, accessibility, consistency, or content-related reason.
