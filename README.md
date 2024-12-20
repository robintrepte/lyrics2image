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

- Next.js 13
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Replicate API for image generation

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with your Replicate API key:
```bash
REPLICATE_API_TOKEN=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

The app uses the following flow:

1. User enters a song title
2. Backend fetches lyrics using a lyrics API
3. AI generates creative prompts based on the lyrics
4. Each prompt is used to generate an image using Replicate's Flux model
5. Images are displayed in a grid with hover controls for regeneration and download

## Key Components

- Main page: 
```typescript:app/page.tsx
startLine: 1
endLine: 17
```

- Song form component:
```typescript:components/song-form.tsx
startLine: 1
endLine: 202
```

## License

MIT