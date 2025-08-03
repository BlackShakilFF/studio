'use client';

import { useState, useEffect, useRef } from 'react';
import { improveTranscriptQuality } from '@/ai/flows/improve-transcript-quality';
import { summarizeTranscript } from '@/ai/flows/summarize-transcript';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Download, Image as ImageIcon, Loader2, Sparkles, TextQuote } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function TranscriptionEditor() {
  const [rawTranscript, setRawTranscript] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [processedTranscript, setProcessedTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const outputRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const savedTranscript = localStorage.getItem('rawTranscript');
    if (savedTranscript) {
      setRawTranscript(savedTranscript);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('rawTranscript', rawTranscript);
  }, [rawTranscript]);

  const handleImprove = async () => {
    if (!rawTranscript.trim()) {
      toast({
        title: 'Input required',
        description: 'Please enter a transcript to improve.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setProcessedTranscript('');
    try {
      const result = await improveTranscriptQuality({
        transcript: rawTranscript,
        additionalInstructions,
      });
      setProcessedTranscript(result.refinedTranscript);
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description: 'Failed to improve transcript. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (!rawTranscript.trim()) {
        toast({
            title: 'Input required',
            description: 'Please enter a transcript to summarize.',
            variant: 'destructive',
        });
        return;
    }
    setIsLoading(true);
    setProcessedTranscript('');
    try {
      const result = await summarizeTranscript({ transcript: rawTranscript });
      setProcessedTranscript(result.summary);
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description: 'Failed to summarize transcript. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownloadPdf = () => {
    if (!processedTranscript || !outputRef.current) {
        toast({ title: "Nothing to download", variant: "destructive" });
        return;
    }

    const doc = new jsPDF();
    const element = outputRef.current;
    
    doc.setFont('Inter', 'normal');
    const text = element.innerText;
    const splitText = doc.splitTextToSize(text, 180);
    doc.text(splitText, 15, 20);
    doc.save('transcript.pdf');
  };

  const handleDownloadImage = () => {
    if (!processedTranscript || !outputRef.current) {
        toast({ title: "Nothing to download", variant: "destructive" });
        return;
    }

    html2canvas(outputRef.current, { backgroundColor: '#ffffff' }).then((canvas) => {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'transcript.png';
        link.click();
    });
  };


  return (
    <section id="editor" className="w-full py-12 md:py-24 lg:py-32 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold tracking-tight text-center">Transcript Editor</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Your Transcript</h3>
              <Textarea
                placeholder="Paste your raw transcript here..."
                value={rawTranscript}
                onChange={(e) => setRawTranscript(e.target.value)}
                className="min-h-[300px] text-base"
              />
              <Textarea
                placeholder="Optional: Provide additional instructions for refinement (e.g., 'remove filler words', 'correct speaker names')."
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                className="h-24 text-base"
              />
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleImprove} disabled={isLoading} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Improve Quality
                </Button>
                <Button onClick={handleSummarize} disabled={isLoading} variant="secondary" className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <TextQuote className="mr-2 h-4 w-4" />}
                  Summarize
                </Button>
              </div>
            </div>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold">AI-Powered Result</h3>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={handleDownloadPdf} disabled={!processedTranscript || isLoading} aria-label="Download as PDF">
                            <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={handleDownloadImage} disabled={!processedTranscript || isLoading} aria-label="Download as Image">
                            <ImageIcon className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              <Card className="min-h-[440px] bg-muted/50">
                <CardContent className="p-4 h-full">
                  {isLoading ? (
                    <div className="space-y-4 p-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <br/>
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                  ) : (
                    <div ref={outputRef} className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap p-2 text-base">
                      {processedTranscript || <p className="text-muted-foreground">Your processed transcript will appear here...</p>}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
