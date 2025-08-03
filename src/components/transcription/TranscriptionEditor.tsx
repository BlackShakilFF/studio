
'use client';

import { useState, useEffect, useRef } from 'react';
import { improveTranscriptQuality } from '@/ai/flows/improve-transcript-quality';
import { summarizeTranscript } from '@/ai/flows/summarize-transcript';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Download, Image as ImageIcon, Loader2, Sparkles, TextQuote, ClipboardPaste, Upload, Link as LinkIcon, File as FileIcon, Play, FileText, Languages } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const languages = [
  'Auto-detect', 'English', 'Spanish', 'French', 'German', 'Portuguese', 
  'Italian', 'Dutch', 'Russian', 'Chinese', 'Japanese', 'Korean'
];

export default function TranscriptionEditor() {
  const [rawTranscript, setRawTranscript] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [processedTranscript, setProcessedTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcriptionProgress, setTranscriptionProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileLanguage, setFileLanguage] = useState('Auto-detect');
  const [transcriptLanguage, setTranscriptLanguage] = useState('Auto-detect');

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setProcessedTranscript('');
      setRawTranscript('');
    }
  };
  
  const handleStartTranscription = () => {
    if (!selectedFile) return;

    setIsTranscribing(true);
    setTranscriptionProgress(0);
    setProcessedTranscript('');

    const interval = setInterval(() => {
      setTranscriptionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTranscribing(false);
          const mockTranscript = `This is a simulated transcript for the file: ${selectedFile.name}.\n\nInput Language: ${fileLanguage}\nOutput Language: ${transcriptLanguage}\n\nIn a real application, the actual audio-to-text conversion would appear here. This allows you to test the 'Improve Quality' and 'Summarize' features.`;
          setRawTranscript(mockTranscript);
          setProcessedTranscript('Transcription complete! Ready to improve or summarize.');
          return 100;
        }
        return prev + 10;
      });
    }, 500);

    toast({
        title: "Transcription Started",
        description: `Processing ${selectedFile?.name}. This is a demo.`,
    });
  };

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

  const handleDownloadTxt = () => {
    if (!processedTranscript || !outputRef.current) {
      toast({ title: 'Nothing to download', variant: 'destructive' });
      return;
    }
    const text = outputRef.current.innerText;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'transcript.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
              <h3 className="text-xl font-semibold">Your Content</h3>
              <Tabs defaultValue="paste" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="paste"><ClipboardPaste className="mr-2 h-4 w-4"/> Paste Text</TabsTrigger>
                  <TabsTrigger value="upload"><Upload className="mr-2 h-4 w-4"/> Upload</TabsTrigger>
                  <TabsTrigger value="link"><LinkIcon className="mr-2 h-4 w-4"/> Link</TabsTrigger>
                </TabsList>
                <TabsContent value="paste">
                   <Textarea
                    placeholder="Paste your raw transcript here..."
                    value={rawTranscript}
                    onChange={(e) => setRawTranscript(e.target.value)}
                    className="min-h-[240px] text-base mt-4"
                    disabled={isTranscribing}
                  />
                </TabsContent>
                <TabsContent value="upload">
                  <div className="mt-4 flex flex-col justify-center items-center h-[240px] border-2 border-dashed border-muted-foreground/50 rounded-lg">
                    {selectedFile ? (
                        <div className="text-center space-y-4">
                            <FileIcon className="mx-auto h-10 w-10 text-primary"/>
                            <p className="font-semibold text-foreground">{selectedFile.name}</p>
                             {isTranscribing ? (
                                <div className='w-48 space-y-2'>
                                    <Progress value={transcriptionProgress} className='h-2' />
                                    <p className='text-sm text-muted-foreground'>{transcriptionProgress}% complete</p>
                                </div>
                            ) : (
                                <Button onClick={handleStartTranscription}>
                                    <Play className="mr-2 h-4 w-4" />
                                    Start Transcribing
                                </Button>
                            )}
                        </div>
                    ) : (
                        <div className="text-center">
                            <Upload className="mx-auto h-10 w-10 text-muted-foreground"/>
                            <Label htmlFor="file-upload" className="mt-2 text-sm text-muted-foreground font-semibold cursor-pointer hover:text-primary">
                                Click to upload an audio or video file
                            </Label>
                            <Input id="file-upload" type="file" className="sr-only" accept="audio/*,video/*" onChange={handleFileChange} />
                            <p className="text-xs text-muted-foreground/80 mt-1">Note: This feature is for demonstration only.</p>
                        </div>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="link">
                   <div className="mt-4 space-y-4 h-[240px] flex flex-col justify-center">
                    <div className="space-y-2">
                      <Label htmlFor="link">Direct Link</Label>
                      <Input id="link" placeholder="https://www.youtube.com/watch?v=..." disabled={isTranscribing}/>
                    </div>
                     <p className="text-xs text-muted-foreground/80">
                       Enter a link from YouTube, Dropbox, etc. Note: This is for demonstration only.
                     </p>
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>File Language</Label>
                  <Select value={fileLanguage} onValueChange={setFileLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map(lang => <SelectItem key={lang} value={lang}>{lang}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Transcript Language</Label>
                   <Select value={transcriptLanguage} onValueChange={setTranscriptLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map(lang => <SelectItem key={lang} value={lang}>{lang}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Textarea
                placeholder="Optional: Provide additional instructions for refinement (e.g., 'remove filler words', 'correct speaker names')."
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                className="h-24 text-base"
                disabled={isTranscribing}
              />
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleImprove} disabled={isLoading || isTranscribing} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Improve Quality
                </Button>
                <Button onClick={handleSummarize} disabled={isLoading || isTranscribing} variant="secondary" className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <TextQuote className="mr-2 h-4 w-4" />}
                  Summarize
                </Button>
              </div>
            </div>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold">AI-Powered Result</h3>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={handleDownloadTxt} disabled={!processedTranscript || isLoading} aria-label="Download as TXT">
                            <FileText className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={handleDownloadPdf} disabled={!processedTranscript || isLoading} aria-label="Download as PDF">
                            <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={handleDownloadImage} disabled={!processedTranscript || isLoading} aria-label="Download as Image">
                            <ImageIcon className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              <Card className="min-h-[500px] bg-muted/50">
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
