import { SongForm } from '@/components/song-form';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto py-12">
        <h1 className="text-4xl font-bold text-center mb-8">
          Song Lyrics Image Generator
        </h1>
        <p className="text-center text-muted-foreground mb-12">
          Enter a song title to generate AI images based on its lyrics
        </p>
        <SongForm />
      </div>
    </main>
  );
}