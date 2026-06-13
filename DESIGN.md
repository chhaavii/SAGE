---
name: Eternal Stoic
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#c6c7c2'
  on-secondary: '#2f312e'
  secondary-container: '#484a46'
  on-secondary-container: '#b8b9b4'
  tertiary: '#d0cdcd'
  on-tertiary: '#313030'
  tertiary-container: '#b4b2b2'
  on-tertiary-container: '#454544'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e3e3de'
  secondary-fixed-dim: '#c6c7c2'
  on-secondary-fixed: '#1a1c19'
  on-secondary-fixed-variant: '#454744'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 84px
    fontWeight: '700'
    lineHeight: 100%
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 110%
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 120%
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 130%
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 160%
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 160%
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 100%
    letterSpacing: 0.1em
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  section-padding: 120px
---

## Brand & Style

This design system embodies a "Monumental Minimalism" aesthetic, drawing inspiration from classical antiquity and modern luxury. It is designed for an intellectual audience seeking clarity, wisdom, and premium educational or lifestyle experiences. The brand personality is disciplined, authoritative, and timeless.

The visual language combines high-contrast typography with dramatic chiaroscuro lighting effects. Large amounts of negative space are used to create a sense of focus and breathing room, while subtle marble textures and fine-line grids provide a tactile, structural foundation. The overall emotional response should be one of profound calm and unwavering stability.

## Colors

The palette is rooted in a deep, nocturnal base to emphasize focus and prestige.
- **Primary (Luminous Gold):** Used sparingly for accents, critical calls to action, and symbolic ornamentation. It represents enlightenment and value.
- **Secondary (Parchment White):** A high-contrast, slightly warm white used for primary text and significant headlines to ensure readability against the dark background.
- **Surface & Background:** The core UI sits on a deepest charcoal/black (#0A0A0A). Secondary surfaces use a slightly lighter tier (#1A1A1A) to define hierarchy without losing the immersive dark environment.
- **Accents:** Fine-line dividers and grid patterns utilize a low-opacity gold or silver-grey to maintain the "etched" look of marble.

## Typography

The typography system relies on a sharp contrast between the "Editorial Serif" and the "Technical Sans."
- **Headlines:** Bodoni Moda provides a sophisticated, high-contrast serif look that mimics chiseled stone inscriptions. Large display sizes should use tighter tracking.
- **Body:** Hanken Grotesk is used for long-form content to ensure modern legibility and a clean, unobtrusive reading experience.
- **Captions & Labels:** Small labels should always be uppercase with generous letter spacing (10-15%) to evoke a sense of architectural labeling.

## Layout & Spacing

This design system utilizes a **Fixed Grid** approach for desktop to create a sense of a "contained artifact."
- **Grid:** A 12-column grid with wide margins (80px+) to allow the content to feel like a centered sculpture.
- **Vertical Rhythm:** Generous section padding (120px+) is mandatory to maintain the "Stoic" sense of space and importance. 
- **The Grid Texture:** A subtle, 1px gold or grey grid pattern can be overlaid in the background of certain sections to reinforce the mathematical discipline of the philosophy.
- **Alignment:** Central alignment is preferred for hero sections; asymmetrical, staggered layouts are used for narrative content to create a dynamic, editorial flow.

## Elevation & Depth

Depth is conveyed through "Atmospheric Layering" rather than standard shadow stacks.
- **Surfaces:** Use subtle grain textures (marble or stone) on background layers.
- **Shadows:** When cards are used, they employ "Deep Ambient" shadows—large blur radii (40px-60px) with very low opacity (0.4) using a black or slightly gold-tinted shadow color.
- **Glassmorphism:** Use very heavy backdrop blurs (20px+) on navigation bars and floating menus to simulate frosted obsidian.
- **Dividers:** Use ultra-thin (0.5pt) gold lines to separate content, acting as "architectural seams" rather than heavy borders.

## Shapes

The shape language is strictly **Sharp (0)**. 
- Square corners represent the rigid discipline and unyielding nature of Stoic logic. 
- Avoid rounded corners on buttons, cards, or input fields. 
- The only exception to the sharp rule is for circular elements used as decorative framing for portraiture (busts of philosophers) or iconic buttons, symbolizing the "Enchiridion" or the "Whole."

## Components

- **Buttons:** Rectangular with 0px radius. Primary buttons feature a gold background with black text. Ghost buttons use a white 1px border with parchment text. Use a subtle gold glow on hover.
- **Cards:** No border, deep ambient shadow. The background should be a subtle charcoal marble texture. Header text within cards should be Bodoni Moda.
- **Input Fields:** Bottom-border only (1px white or gold). Labels should be small-cap Hanken Grotesk positioned above the line.
- **Dividers:** 1px horizontal or vertical lines in #D4AF37 at 30% opacity.
- **Chips/Tags:** Small, sharp-edged boxes with 1px borders, used for categorizing philosophical themes (e.g., Logic, Ethics, Physics).
- **Interactive Elements:** Transitions should be slow and "heavy" (e.g., 400ms ease-in-out) to feel intentional and monumental.