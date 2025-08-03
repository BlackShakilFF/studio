'use client';

import { Button } from '@/components/ui/button';
import TranscriptionEditor from '@/components/transcription/TranscriptionEditor';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export default function Home() {
  const editorRef = useRef<HTMLDivElement>(null);

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex flex-col items-center">
      <section className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 text-center px-4 md:px-6">
        <h1 className="text-4xl font-headline font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground">
          Gemini Transcribe
        </h1>
        <p className="max-w-[700px] text-lg text-primary-foreground/80 md:text-xl">
          Effortlessly refine, summarize, and perfect your transcripts with the power of Gemini.
          Transform raw text into polished, professional content in seconds.
        </p>
        <div className="flex gap-4">
          <Button size="lg" onClick={scrollToEditor} className="font-semibold">
            Get Started
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <div ref={editorRef} className="w-full">
        <TranscriptionEditor />
      </div>
    </div>
  );
}
