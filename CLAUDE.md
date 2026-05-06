# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint via next lint
```

There is no test suite configured yet.

## Architecture

This is a **Next.js 14 App Router** project intended to be built into an AI assistant, using the `@anthropic-ai/sdk` for Claude API integration.

- `app/` — App Router directory. `layout.tsx` is the root layout (Inter font, global CSS). `app/page.tsx` is the home route.
- `@/*` path alias maps to the repo root.
- Styling: Tailwind CSS with two custom gradient utilities (`gradient-radial`, `gradient-conic`) defined in `tailwind.config.ts`.
- TypeScript strict mode is enabled.

## Anthropic SDK

The `@anthropic-ai/sdk` package is already installed. When building Claude-powered features, use Server Components or API Route Handlers (`app/api/`) to keep the API key server-side. Stream responses with the SDK's streaming helpers when building chat interfaces.
