# ARCHITECTURE DECISIONS

## Scope

This phase creates the production foundation only. It does not create the first UI module.

## Framework

Next.js App Router is used because the portfolio needs strong SEO, server components by default, route-level metadata, image optimization, and Vercel deployment support.

## Language

TypeScript is required everywhere. The project uses strict compiler settings to catch data, props, and module contract issues before runtime.

## Styling

Tailwind CSS is the styling system. The initial config maps the documented Cyber Premium design language into reusable tokens for color, radius, typography, shadow, container width, and easing.

## Component Strategy

The codebase is split by responsibility:

- `src/app` owns routes, layouts, metadata, and global CSS.
- `src/components/ui` is reserved for shadcn-compatible primitives.
- `src/components/shared` is reserved for reusable portfolio components.
- `src/components/layout` is reserved for shell components such as navigation and footer.
- `src/features` owns section-level modules such as hero, about, projects, and contact.
- `src/features/three` isolates React Three Fiber scenes and 3D utilities.
- `src/content` will hold typed portfolio content.
- `src/config` holds site-level constants.
- `src/lib` holds framework-agnostic helpers.

## Rendering Strategy

Server components are the default. Client components should be introduced only for interactivity, motion, browser APIs, forms, and 3D scenes.

## Motion Strategy

Framer Motion is included for purposeful interaction and scroll animation. Motion should honor `prefers-reduced-motion` and avoid decorative animation that does not clarify hierarchy, state, or interaction.

## 3D Strategy

React Three Fiber, Drei, and Three.js are included for the premium 3D layer. 3D code belongs in `src/features/three` and should be lazy-loaded when possible to protect Lighthouse performance.

## UI System

The repository is configured for shadcn/ui through `components.json`, with aliases mapped to the existing `src` structure. Components should be added one at a time as modules need them.

## SEO

Root metadata includes title templates, description, keywords, Open Graph, Twitter Card, robots, and viewport configuration. Section and project metadata can be added as routes are created.

## Performance

The foundation favors:

- Server components by default.
- Optimized package imports for motion and icons.
- AVIF and WebP image formats.
- Minimal initial route output until UI modules are built.
- Design tokens instead of repeated bespoke CSS.

## Accessibility

Global CSS includes accessible motion reduction behavior. Future modules must use semantic HTML, visible focus states, keyboard support, descriptive labels, and color contrast appropriate for the dark theme.
