import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background/80">
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8 lg:py-24">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold font-headline tracking-tight">
              Privacy Policy
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground space-y-4">
            <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            
            <h2 className="font-headline">1. Our Commitment to Privacy</h2>
            <p>
              Your privacy is critically important to us. At Gemini Transcribe, we have a few fundamental principles:
            </p>
            <ul>
              <li><strong>No User Accounts:</strong> We do not require you to create an account to use our service.</li>
              <li><strong>Client-Side Storage:</strong> We utilize your browser's local storage (sessionStorage/localStorage) to temporarily hold your transcript data during your session. This data is stored on your own device.</li>
              <li><strong>No Data Logging:</strong> The transcripts you paste and the results you generate are not logged, stored, or indexed on our servers. The data is sent to the Gemini API for processing and the result is returned directly to you.</li>
            </ul>

            <h2 className="font-headline">2. Information We Send for Processing</h2>
            <p>
              When you use our service to improve or summarize a transcript, the text you provide is sent to Google's Gemini API for processing. We encourage you to review Google's Privacy Policy to understand how they handle data. We do not send any personally identifiable information about you along with the transcript data.
            </p>
            
            <h2 className="font-headline">3. Information We Collect</h2>
            <p>
              We do not collect any personal information. We may use simple, privacy-friendly analytics to understand general usage patterns (e.g., number of visitors, page views) to improve our service, but this information is anonymized and cannot be tied to an individual.
            </p>

            <h2 className="font-headline">4. Data Security</h2>
            <p>
              Since we do not store your data on our servers, the security of your transcripts is in your hands and on your local device. The connection to our website and the Gemini API is encrypted using standard SSL/TLS technology.
            </p>
            
            <h2 className="font-headline">5. Changes to This Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
            </p>
            
            <h2 className="font-headline">6. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us through our contact page.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
