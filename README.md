# PortalForge AI

> From prompt to developer portal in 30 seconds.

PortalForge AI is an AI-powered developer portal builder. Describe your API in plain English or upload an OpenAPI spec, and get a complete developer portal — with API reference, SDK examples, interactive playground, auth guide, and changelog — in seconds.

## Demo Flow

1. Visit `/create` and type: *"Build a developer portal for a ride-booking API"*
2. Portal generates in ~10 seconds
3. Browse: Overview → API Docs → Playground → SDK tabs → Auth → Changelog
4. Refine with the AI prompt bar: *"Make it dark mode with a Linear-style theme"*
5. Upload a Swagger spec for instant portal generation

## Tech Stack

- **Next.js 14** App Router + TypeScript
- **OpenAI GPT-4o** — portal generation and updates
- **Supabase** — portal storage (JSONB)
- **shadcn/ui + Tailwind CSS** — UI components
- **Monaco Editor** — interactive API playground
- **Framer Motion** — animations
- **Vercel** — deployment

## Local Setup

```bash
# 1. Clone and install
cd portalforge
npm install

# 2. Configure environment
cp .env.local.example .env.local
# Fill in your OPENAI_API_KEY

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | Your OpenAI API key (GPT-4o) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |

## Project Structure

```
app/
  page.tsx              # Landing page
  create/               # Prompt + OpenAPI upload
  editor/[id]/          # Live portal editor with AI bar
  portal/[id]/          # Generated portal (all sub-pages)
  api/
    generate/           # POST: prompt → PortalConfig via GPT-4o
    parse-openapi/      # POST: spec → PortalConfig
    update-portal/      # POST: AI-driven portal update

components/
  landing/              # Hero, FeatureGrid, DemoPreview
  create/               # PromptForm, OpenApiUploader
  editor/               # AiPromptBar, ThemePanel
  portal/               # PortalSidebar + 6 section components

lib/
  ai/                   # GPT-4o generation and update logic
  openapi/              # swagger-parser adapter
  supabase/             # Browser and server clients
  types.ts              # PortalConfig and all interfaces
```

## Hackathon 2026
