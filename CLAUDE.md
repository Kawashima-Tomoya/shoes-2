# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `pnpm dev` (uses Turbopack for faster builds)
- **Build for production**: `pnpm build` 
- **Start production server**: `pnpm start`
- **Run linter**: `pnpm lint`

The project uses pnpm as the package manager (evidenced by pnpm-lock.yaml).

## Project Architecture

This is a Next.js 15 application using the App Router pattern with TypeScript and Tailwind CSS v4.

### Key Structure
- **App Router**: All pages and layouts are in `src/app/` directory
- **Styling**: Uses Tailwind CSS v4 with custom CSS variables for theming in `src/app/globals.css`
- **Fonts**: Configured with Geist Sans and Geist Mono fonts via `next/font/google`
- **TypeScript**: Configured with path mapping (`@/*` → `./src/*`)

### Styling System
- Uses Tailwind v4 with `@tailwindcss/postcss` plugin
- Custom CSS variables for colors (`--background`, `--foreground`) with automatic dark mode support
- Theme configuration uses inline theme variables for consistency

### Key Files
- `src/app/layout.tsx`: Root layout with font configuration and metadata
- `src/app/page.tsx`: Home page component
- `src/app/globals.css`: Global styles with theme variables
- `next.config.ts`: Next.js configuration (minimal setup)
- `tsconfig.json`: TypeScript configuration with path mapping