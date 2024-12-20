"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Music, Loader2, RefreshCw, Download } from "lucide-react";
import { getLyrics, generateImagePrompts, generateImage } from '@/lib/api';
import { ImagePrompt } from '@/lib/types';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type AspectRatio = '1:1' | '16:9' | '9:16';
type ModelVersion = 'black-forest-labs/flux-1.1-pro' | 'black-forest-labs/flux-1.1-pro-ultra';

export function SongForm() {
  const [songTitle, setSongTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [lyrics, setLyrics] = useState<string | null>(null);
  const [title, setTitle] = useState<string | null>(null);
  const [artist, setArtist] = useState<string | null>(null);
  const [albumArtUrl, setAlbumArtUrl] = useState<string | null>(null);
  const [images, setImages] = useState<ImagePrompt[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [loadingImages, setLoadingImages] = useState<{ [key: number]: boolean }>({});
  const [includeSongTitle, setIncludeSongTitle] = useState(false);
  const [modelVersion, setModelVersion] = useState<ModelVersion>('black-forest-labs/flux-1.1-pro');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setLyrics(null);
    setTitle(null);
    setArtist(null);
    setAlbumArtUrl(null);
    setImages([]);

    try {
      const fetchedLyrics = await getLyrics(songTitle);
      setLyrics(fetchedLyrics.lyrics);
      setTitle(fetchedLyrics.title);
      setArtist(fetchedLyrics.artist);
      setAlbumArtUrl(fetchedLyrics.albumArtUrl || null);
      console.log('Debug lyrics state:', {
        lyrics: fetchedLyrics.lyrics,
        title: fetchedLyrics.title,
        artist: fetchedLyrics.artist,
        albumArtUrl: fetchedLyrics.albumArtUrl
      });

      const prompts = await generateImagePrompts(
        fetchedLyrics.lyrics,
        fetchedLyrics.title,
        includeSongTitle
      );
      console.log('Generated prompts:', prompts);
      
      const imagePrompts = await Promise.all(
        prompts.map(async (prompt) => {
          const imageUrl = await generateImage(
            includeSongTitle ? `${title} - ${prompt}` : prompt,
            aspectRatio,
            modelVersion
          );
          return { prompt, imageUrl };
        })
      );
      
      setImages(imagePrompts);
      console.log('Generated images:', imagePrompts);
    } catch (error) {
      setError('Failed to generate images. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Enter song title..."
            value={songTitle}
            onChange={(e) => setSongTitle(e.target.value)}
            className="flex-1"
            disabled={loading}
          />
          <Select
            value={aspectRatio}
            onValueChange={(value: AspectRatio) => setAspectRatio(value)}
            disabled={loading}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select aspect ratio" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1:1">Square (1:1)</SelectItem>
              <SelectItem value="16:9">Landscape (16:9)</SelectItem>
              <SelectItem value="9:16">Portrait (9:16)</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={modelVersion}
            onValueChange={(value: ModelVersion) => setModelVersion(value)}
            disabled={loading}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="black-forest-labs/flux-1.1-pro">Flux Pro</SelectItem>
              <SelectItem value="black-forest-labs/flux-1.1-pro-ultra">Flux Pro Ultra</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="flex items-center space-x-2">
            <Checkbox
              id="includeSongTitle"
              checked={includeSongTitle}
              onCheckedChange={(checked) => setIncludeSongTitle(checked as boolean)}
              disabled={loading}
            />
            <Label
              htmlFor="includeSongTitle"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Include song title in image
            </Label>
          </div>
          <Button 
            type="submit" 
            disabled={loading || !songTitle.trim()}
            className="w-full sm:w-auto"
          >
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Music className="mr-2 h-4 w-4" />
            )}
            Generate
          </Button>
        </div>
      </form>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <Card key={index} className="overflow-hidden group relative">
            {image.imageUrl && (
              <div className={cn(
                'relative',
                aspectRatio === '1:1' && 'aspect-square',
                aspectRatio === '16:9' && 'aspect-video',
                aspectRatio === '9:16' && 'aspect-[9/16]'
              )}>
                <img
                  src={image.imageUrl}
                  alt={`Generated image ${index + 1}`}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="absolute top-4 right-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:text-white hover:bg-white/20"
                      onClick={async () => {
                        try {
                          setLoadingImages(prev => ({ ...prev, [index]: true }));
                          const newImageUrl = await generateImage(
                            includeSongTitle ? `${title} - ${image.prompt}` : image.prompt,
                            aspectRatio,
                            modelVersion
                          );
                          setImages(images.map((img, i) => 
                            i === index ? { ...img, imageUrl: newImageUrl } : img
                          ));
                        } catch (error) {
                          setError('Failed to regenerate image. Please try again.');
                        } finally {
                          setLoadingImages(prev => ({ ...prev, [index]: false }));
                        }
                      }}
                      disabled={loadingImages[index]}
                    >
                      {loadingImages[index] ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <RefreshCw className="h-4 w-4" />
                      )}
                      <span className="sr-only">Regenerate image</span>
                    </Button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:text-white hover:bg-white/20"
                      onClick={async () => {
                        try {
                          const response = await fetch(image.imageUrl!);
                          const blob = await response.blob();
                          const url = window.URL.createObjectURL(blob);
                          const link = document.createElement('a');
                          link.href = url;
                          const sanitizedTitle = title?.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'untitled';
                          link.download = `${sanitizedTitle}-image-${index + 1}.jpg`;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                          window.URL.revokeObjectURL(url);
                        } catch (error) {
                          console.error('Download failed:', error);
                        }
                      }}
                    >
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Download image</span>
                    </Button>
                  </div>
                  <div className="absolute inset-x-0 bottom-0">
                    <ScrollArea className="h-[150px]">
                      <div className="p-4 text-sm text-white">
                        {image.prompt}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {lyrics && (
        <Card className="p-4">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-48 flex-shrink-0">
              <div className="w-48 h-48 mx-auto rounded-lg overflow-hidden bg-muted">
                {albumArtUrl ? (
                  <img
                    src={albumArtUrl}
                    alt={`${title} album cover`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted">
                    <Music className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="mt-4 space-y-1 text-center md:text-left">
                <h3 className="font-semibold">{title || 'Unknown Title'}</h3>
                <p className="text-sm text-muted-foreground">{artist || 'Unknown Artist'}</p>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold mb-2">Song Lyrics</h2>
              <ScrollArea className="h-[200px] w-full rounded-md border bg-muted">
                <div className="p-4">
                  <p className="whitespace-pre-line text-sm">
                    {lyrics}
                  </p>
                </div>
              </ScrollArea>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}