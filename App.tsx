
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ImageDisplay } from './components/ImageDisplay';
import { generateWallpaper } from './services/geminiService';
import { AspectRatioSelector } from './components/AspectRatioSelector';

type AspectRatio = '16:9' | '9:16';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('A mystical forest with glowing mushrooms at twilight');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      const imageUrl = await generateWallpaper(prompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading, aspectRatio]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl flex flex-col h-full">
        <Header />
        <main className="flex-grow flex flex-col gap-8 mt-8">
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
          <AspectRatioSelector
            selected={aspectRatio}
            onSelect={setAspectRatio}
            disabled={isLoading}
          />
          <ImageDisplay
            imageUrl={generatedImage}
            isLoading={isLoading}
            error={error}
            prompt={prompt}
            aspectRatio={aspectRatio}
          />
        </main>
        <footer className="text-center p-4 text-slate-500 mt-8">
          <p>Powered by Gemini. Create your vision.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
