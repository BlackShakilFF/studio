import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
    {
        name: 'Free',
        price: '$0',
        description: 'Perfect for getting started and casual use.',
        features: [
            'Improve up to 5 transcripts per month',
            'Summarize up to 5 transcripts per month',
            'Standard processing priority',
            'Community support',
        ],
        cta: 'Get Started',
        primary: false,
    },
    {
        name: 'Pro',
        price: '$15',
        pricePeriod: '/ month',
        description: 'For professionals and frequent users.',
        features: [
            'Unlimited transcript improvements',
            'Unlimited transcript summarizations',
            'Priority processing queue',
            'Advanced export formats',
            'Email & chat support',
        ],
        cta: 'Upgrade to Pro',
        primary: true,
    },
    {
        name: 'Enterprise',
        price: 'Contact Us',
        description: 'Tailored solutions for teams and businesses.',
        features: [
            'All features in Pro',
            'Team collaboration tools',
            'Custom API access',
            'Dedicated account manager',
            'Volume-based pricing',
        ],
        cta: 'Contact Sales',
        primary: false,
    },
]

export default function PricingPage() {
    return (
        <div className="bg-background/80">
            <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8 lg:py-24">
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold font-headline tracking-tight text-foreground sm:text-4xl">
                        Pricing Plans
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                        Choose the plan that's right for you. Simple, transparent pricing.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {pricingTiers.map((tier) => (
                        <Card key={tier.name} className={tier.primary ? 'border-primary ring-2 ring-primary shadow-2xl' : 'shadow-lg'}>
                            <CardHeader className="p-6">
                                <CardTitle className="font-headline">{tier.name}</CardTitle>
                                <CardDescription>{tier.description}</CardDescription>
                                <div>
                                    <span className="text-4xl font-extrabold text-foreground">{tier.price}</span>
                                    {tier.pricePeriod && <span className="text-muted-foreground">{tier.pricePeriod}</span>}
                                </div>
                            </CardHeader>
                            <CardContent className="p-6 pt-0">
                                <ul className="space-y-4">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-start">
                                            <Check className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                                            <span className="text-muted-foreground">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter className="p-6 pt-0">
                                <Button className="w-full" variant={tier.primary ? 'default' : 'outline'}>
                                    {tier.cta}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
                 <p className="mt-8 text-center text-sm text-muted-foreground">
                    Note: This is a demo application. The payment functionality is not implemented.
                </p>
            </div>
        </div>
    );
}
