import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BotMessageSquare, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-background/80">
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-8">
          <div className="text-center">
            <BotMessageSquare className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-4 text-3xl font-extrabold font-headline tracking-tight text-foreground sm:text-4xl">
              About Gemini Transcribe
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
              We leverage the power of Google's Gemini AI to transform your raw transcripts into polished, accurate, and ready-to-use content.
            </p>
          </div>
          <Card className="shadow-lg">
            <CardContent className="p-8 space-y-6">
              <div className="prose prose-lg dark:prose-invert max-w-none text-foreground">
                <p>
                  Gemini Transcribe was born from a simple need: to make high-quality transcription editing accessible to everyone. Whether you're a journalist, researcher, podcaster, or student, you know that raw, automated transcripts are often filled with errors, filler words, and inaccuracies. Cleaning them up is a time-consuming and tedious process.
                </p>
                <p>
                  Our mission is to eliminate that hassle. By integrating directly with the cutting-edge Gemini API, we provide powerful tools to not only correct and refine your transcripts but also to extract key insights through intelligent summarization.
                </p>
                <h3 className="font-headline">What We Do</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>AI-Powered Refinement:</strong> We go beyond simple spell-checking. Our AI understands context, corrects grammar, removes filler words ("um", "uh"), and formats your transcript for maximum readability.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Intelligent Summarization:</strong> Need the key takeaways from a long interview or meeting? Our summarization feature condenses hours of content into concise, actionable summaries.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Simple & Secure:</strong> No accounts, no logins. Your data is processed securely and handled entirely on your device using local storage. We respect your privacy.
                    </span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
