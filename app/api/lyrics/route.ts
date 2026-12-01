import { NextResponse } from 'next/server';
import { parse } from 'node-html-parser';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = url.searchParams.get('title');

  if (!title) {
    return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  }

  try {
    // First, search for the song
    const response = await fetch(`https://api.genius.com/search?q=${encodeURIComponent(title)}`, {
      headers: {
        'Authorization': `Bearer ${process.env.GENIUS_ACCESS_TOKEN}`,
        'Accept': 'application/json',
        'x-genius-client-id': process.env.GENIUS_CLIENT_ID || ''
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Genius API Error:', errorText);
      return NextResponse.json({ error: 'Failed to fetch from Genius API' }, { status: response.status });
    }

    const searchData = await response.json();
    const song = searchData.response?.hits?.[0]?.result;

    if (!song) {
      return NextResponse.json({ error: 'Song not found' }, { status: 404 });
    }

    // Fetch the actual lyrics page
    const lyricsResponse = await fetch(song.url);
    if (!lyricsResponse.ok) {
      console.error('Genius lyrics page error:', lyricsResponse.status);
      return NextResponse.json({ error: 'Failed to load lyrics page' }, { status: 502 });
    }
    const html = await lyricsResponse.text();
    
    // Parse the HTML
    const root = parse(html);
    const lyricsElements = root.querySelectorAll('[data-lyrics-container="true"]');
    let lyrics = '';
    
    lyricsElements.forEach(elem => {
      lyrics += elem.text + '\n\n';
    });

    // Clean up the lyrics
    lyrics = lyrics
      .replace(/\[.*?\]/g, '') // Remove [Verse], [Chorus] etc.
      .replace(/\n{3,}/g, '\n\n') // Replace multiple newlines with double newlines
      .trim();

    if (!lyrics) {
      return NextResponse.json({ 
        error: 'Could not extract lyrics',
        fallbackUrl: song.url 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      lyrics,
      title: song.title,
      artist: song.primary_artist?.name ?? 'Unknown Artist',
      albumArtUrl: song.song_art_image_url,
      url: song.url
    });

  } catch (error) {
    console.error('Error fetching lyrics:', error);
    return NextResponse.json({ error: 'Failed to fetch lyrics' }, { status: 500 });
  }
}