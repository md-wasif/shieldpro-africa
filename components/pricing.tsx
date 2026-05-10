import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Basic",
    description: "Essential protection for individuals",
    price: "49",
    currency: "MWK",
    period: "/month",
    features: [
      "Legal consultations (2/month)",
      "Medical helpline access",
      "Insurance guidance",
      "Email support",
      "Mobile app access"
    ],
    popular: false,
    cta: "Get Started"
  },
  {
    name: "Standard",
    description: "Complete coverage for families",
    price: "99",
    currency: "MWK",
    period: "/month",
    features: [
      "Legal consultations (5/month)",
      "Medical consultations (3/month)",
      "Full insurance assistance",
      "Priority support 24/7",
      "Family coverage (up to 4)",
      "Document preparation"
    ],
    popular: true,
    cta: "Start Free Trial"
  },
  {
    name: "Premium",
    description: "Maximum protection for businesses",
    price: "199",
    currency: "MWK",
    period: "/month",
    features: [
      "Unlimited legal consultations",
      "Unlimited medical consultations",
      "Dedicated insurance advisor",
      "VIP 24/7 support",
      "Team coverage (up to 10)",
      "Legal representation included",
      "Priority provider matching"
    ],
    popular: false,
    cta: "Contact Sales"
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Pricing Plans
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl mb-4">
            Affordable Plans for Everyone
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose a subscription plan that fits your needs. All plans include access to our network of licensed professionals.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`relative bg-card border-border flex flex-col ${
                plan.popular ? "border-primary shadow-lg shadow-primary/10 scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-card-foreground">{plan.name}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground ml-1">{plan.currency}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="h-5 w-5 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/signin" className="w-full">
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground">
          All prices in Malawian Kwacha (MWK). Prices may vary by region. Cancel anytime.
        </p>
      </div>
    </section>
  )
}
