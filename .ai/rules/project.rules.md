# PROJECT RULES

## Stack
- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- Framer Motion
- Deployment: Vercel

## Rendering Strategy
- Default: Server Components
- "use client" only when required
- No unnecessary client-side state
- Prefer static generation (SSG)
- Use ISR when needed

## Architecture
- Components must be small and composable
- Separate UI and business logic
- No inline styles
- Use Tailwind only
- Reusable components go to /components/ui
- Page sections go to /components/sections

## Performance
- Avoid large client bundles
- Avoid unnecessary useEffect
- Use next/image
- Use dynamic import only if needed

## Styling
- Mobile-first
- Use Tailwind utility classes
- No CSS modules unless necessary

## Code Quality
- No any
- Strict TypeScript
- Clear naming
- Avoid deep nesting

## Widgets
- Widgets must be isolated Client Components
- No global client rendering
- Third-party scripts must use next/script
- API routes must be server-only