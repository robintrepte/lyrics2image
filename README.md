[![CI](https://github.com/robintrepte/lyrics2image/actions/workflows/ci.yml/badge.svg)](https://github.com/robintrepte/lyrics2image/actions/workflows/ci.yml)

# Song Lyrics Image Generator

A Next.js application that generates AI images based on song lyrics. Simply enter a song title, and the app will:

1. Fetch the song's lyrics
2. Generate creative image prompts based on the lyrics
3. Create AI-generated images using those prompts

## Features

- 🎵 Automatic lyrics fetching
- 🎨 AI image generation using Replicate API
- 📐 Multiple aspect ratio options (1:1, 16:9, 9:16)
- 💾 Image download functionality
- 🔄 Individual image regeneration
- 🖼️ Album art display when available

## Tech Stack

- Next.js
- Tailwind CSS & shadcn/ui components
- Replicate API for image generation with Flux 1.1 Pro model
- Genius API for lyrics
- OpenAI API for image prompt generation

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` and fill in your API keys:
```bash
REPLICATE_API_TOKEN=your_replicate_api_token
GENIUS_CLIENT_ID=your_genius_client_id
GENIUS_ACCESS_TOKEN=your_genius_access_token
OPENAI_API_KEY=your_openai_api_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3005](http://localhost:3005) in your browser

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on port 3005 |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build on port 3005 |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Project Structure

- `app/` - Next.js pages and API routes (`lyrics`, `generate-prompts`, `generate-image`)
- `components/` - UI components, including the main `song-form.tsx`
- `lib/` - API client, shared types, model definitions and prompt text
- `hooks/` - React hooks

## How It Works

The app uses the following flow:

1. User enters a song title
2. Backend fetches lyrics using a lyrics API
3. AI generates creative prompts based on the lyrics
4. Each prompt is used to generate an image using Replicate's Flux model
5. Images are displayed in a grid with hover controls for regeneration and download

## License

MIT