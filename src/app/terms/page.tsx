import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="bg-background/80">
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8 lg:py-24">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold font-headline tracking-tight">
              Terms of Service
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground space-y-4">
            <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <h2 className="font-headline">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Gemini Transcribe (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this Service.
            </p>

            <h2 className="font-headline">2. Description of Service</h2>
            <p>
              The Service provides users with tools to refine and summarize text transcripts using the Gemini AI API. The Service is provided "AS IS" without any warranties, express or implied.
            </p>

            <h2 className="font-headline">3. User Conduct</h2>
            <p>
              You are solely responsible for the content you submit for processing. You agree not to use the Service to process any content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or is otherwise objectionable.
            </p>
            
            <h2 className="font-headline">4. No Warranty</h2>
            <p>
              The Service is a demonstration of AI capabilities and is provided for informational and convenience purposes only. Gemini Transcribe makes no warranty that the Service will meet your requirements, be uninterrupted, timely, secure, or error-free. The accuracy of the AI-generated output is not guaranteed.
            </p>

            <h2 className="font-headline">5. Limitation of Liability</h2>
            <p>
              In no event shall Gemini Transcribe, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>

            <h2 className="font-headline">6. Modifications to Service</h2>
            <p>
              We reserve the right to modify or discontinue, temporarily or permanently, the Service with or without notice.
            </p>
            
            <h2 className="font-headline">7. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which the company is based, without regard to its conflict of law provisions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
