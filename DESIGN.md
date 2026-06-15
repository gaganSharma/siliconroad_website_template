---
name: High-Conviction Editorial (Redesigned)
colors:
  surface: '#FAFBF9'
  surface-dim: '#D5DCD0'
  surface-bright: '#FAFBF9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#F3F5F0'
  surface-container: '#ECEFE7'
  surface-container-high: '#ECEFE7'
  surface-container-highest: '#ECEFE7'
  on-surface: '#000700'
  on-surface-variant: '#3E463A'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#747878'
  outline-variant: '#D5DCD0'
  surface-tint: '#5f5e5e'
  primary: '#000700'
  on-primary: '#FAFBF9'
  primary-container: '#0D140C'
  on-primary-container: '#798075'
  inverse-primary: '#c9c6c5'
  secondary: '#FAD814'
  on-secondary: '#000700'
  secondary-container: '#FAD814'
  on-secondary-container: '#000700'
  tertiary: '#000700'
  on-tertiary: '#ffffff'
  tertiary-container: '#0D140C'
  on-tertiary-container: '#798075'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#000700'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#FAD814'
  secondary-fixed-dim: '#FAD814'
  on-secondary-fixed: '#000700'
  on-secondary-fixed-variant: '#000700'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#0D140C'
  on-tertiary-fixed-variant: '#484645'
  background: '#FAFBF9'
  on-background: '#000700'
  surface-variant: '#ECEFE7'
typography:
  display-xl:
    fontFamily: Hanken Grotesk
    fontSize: 96px
    fontWeight: '700'
    lineHeight: 100px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  button:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-gap: 160px
---

## Brand & Style

The design system is anchored in a high-conviction, editorial aesthetic that mirrors the prestige of top-tier venture capital. It prioritizes clarity and authority, moving away from generic SaaS patterns in favor of a layout-driven philosophy found in premium print journals.

The style is a blend of **Minimalism** and **Modern Corporate**, utilizing aggressive whitespace to signal exclusivity. The interface should feel "composed" rather than "built," with a heavy emphasis on typographic hierarchy and structural grids. The emotional response is one of institutional trust paired with a founder-first, forward-thinking edge. Visual elements are sparse but intentional; every line, gap, and character is designed to carry weight.

## Colors

The palette is strictly limited to maintain a premium, high-contrast atmosphere. The updated palette is designed to integrate seamlessly with the brand logo.

- **Deep Forest Black/Green (#000700)**: Replaces pure black. Used for primary typography, borders, backgrounds in "Dark Mode" sections, and high-impact structural elements. It gives the brand an organic, prestigious, and highly cohesive character.
- **Vibrant Gold (#FAD814)**: Replaces the older muted golds. The primary accent and logo highlight color. Used for high-value highlights, singular calls to action, active page indicators, and focus outlines.
- **Warm Organic Off-White (#FAFBF9)**: The primary canvas. Warm-tinted to complement the deep forest green-black, preventing stark screen glare and providing the "breathing room" associated with luxury editorial design.
- **Tinted Olive Neutral (#F3F5F0 / #ECEFE7)**: Used for secondary surfaces, container cards, or list backgrounds to add depth without introducing distracting hues.

## Typography

Typography is the primary vehicle for the brand's personality. 

**Hanken Grotesk** provides a sharp, technical, and modern framework for headlines and data. It should be tracked tightly in large display sizes to create a dense, authoritative "block" of text.

**Source Serif 4** is utilized for body copy to evoke the prestige of a financial broadsheet or high-end editorial. The generous line height (1.6x) ensures long-form content is readable and aesthetically pleasing.

Key rules:
- **Oversized Display**: Use `display-xl` for hero sections with minimal surrounding content.
- **Uppercase Labels**: Use `label-caps` for section headers and small metadata to provide a structured, architectural feel.
- **Contrast**: Never mix two weights of the same size. Differentiate through scale and font-family shifts.

## Layout & Spacing

This design system uses a **Fixed Grid** approach for desktop and a **Fluid Grid** for mobile. 

- **The 12-Column Grid**: All elements must align to a strict 12-column grid on desktop.
- **Section Gaps**: Use extreme vertical spacing (`section-gap`) between major content blocks to force the user to focus on one idea at a time.
- **The "Inner" Margin**: Content should often be inset further than the container margins (e.g., spanning only columns 3 through 10) to create a sophisticated, centered editorial column.
- **Asymmetry**: Use the grid to create intentional white space; for example, a headline may occupy the left 6 columns while the right 6 remain empty.

## Elevation & Depth

To maintain a premium, flat editorial look, this design system eschews traditional shadows and blurs.

- **Flat Tonal Layers**: Depth is created through color blocking (e.g., a Black/Green section following an Off-White section) rather than shadows.
- **Hairline Borders**: Use 1px solid borders in `#000700` (on white) to define zones without adding "fuzziness."
- **Zero Elevation**: Buttons and cards should appear flat on the surface. Interaction is signaled by color shifts (Gold fill) or inverted typography rather than "lifting" the element.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Rounded corners are avoided to distance the brand from "friendly" consumer startups. Rectangular geometry reinforces the themes of precision, stability, and institutional authority. This applies to buttons, input fields, images, and container cards.

## Components

### Buttons
- **Primary**: Solid Deep Forest Black/Green (#000700) background, Warm Off-White text, 0px radius. On hover, the background shifts to Vibrant Gold (#FAD814) with Black/Green text.
- **Secondary**: 1px Black/Green border, no fill. 
- **Typography**: All caps, bold Hanken Grotesk.

### Cards
- Avoid container boxes where possible. Use typographic headers and 1px horizontal rules (lines) to separate list items or portfolio companies.
- If a card is required, it should have a 1px border or a subtle neutral background (#F3F5F0) with no shadow.

### Input Fields
- Underline style preferred over boxed style. A 1px bottom border that thickens to 2px Gold on focus.
- Labels use the `label-caps` typography style, positioned above the field.

### Lists & Data
- Portfolio lists should use large, high-contrast typography. 
- Use tabular figures for financial data to ensure vertical alignment in columns.

### Navigation
- Minimalist top-bar. Links should be spaced aggressively.
- Active states are indicated by a 2px Gold (#FAD814) underline, never a background pill.
