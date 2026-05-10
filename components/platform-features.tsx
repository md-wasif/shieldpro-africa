import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ShieldCheck, 
  Fingerprint, 
  CreditCard, 
  MapPin, 
  Percent, 
  MessageSquare, 
  FileBarChart, 
  Lock,
  CheckCircle2
} from "lucide-react"

const platformFeatures = [
  {
    icon: Lock,
    title: "Authentication & Authorization",
    description: "Secure multi-role access control for subscribers, providers, and agents with encrypted sessions.",
    highlights: ["Role-based access", "Secure sessions", "Multi-factor auth"]
  },
  {
    icon: Fingerprint,
    title: "KYC & Verification",
    description: "Comprehensive identity verification ensuring all users and providers are properly validated.",
    highlights: ["ID verification", "Document upload", "Background checks"]
  },
  {
    icon: ShieldCheck,
    title: "Subscription & Eligibility",
    description: "Smart subscription engine that manages plans, renewals, and service eligibility in real-time.",
    highlights: ["Auto-renewal", "Plan management", "Usage tracking"]
  },
  {
    icon: CreditCard,
    title: "Payment Gateway",
    description: "Secure payment processing with multiple payment methods and automatic billing cycles.",
    highlights: ["Mobile money", "Card payments", "Auto-billing"]
  },
  {
    icon: MapPin,
    title: "Provider Matching Engine",
    description: "Intelligent geo-based routing that connects you with the nearest qualified professional.",
    highlights: ["GPS matching", "Availability check", "Specialty filter"]
  },
  {
    icon: Percent,
    title: "Commission Engine",
    description: "Transparent commission tracking and payouts for agents and service providers.",
    highlights: ["Real-time tracking", "Auto payouts", "Commission tiers"]
  },
  {
    icon: MessageSquare,
    title: "Messaging Engine",
    description: "Secure in-app communication between subscribers, providers, and support teams.",
    highlights: ["Real-time chat", "File sharing", "Notifications"]
  },
  {
    icon: FileBarChart,
    title: "Reporting & Audit",
    description: "Comprehensive reporting and audit trails for compliance and performance monitoring.",
    highlights: ["Activity logs", "Analytics", "Compliance reports"]
  }
]

export function PlatformFeatures() {
  return (
    <section id="platform" className="py-20 md:py-28 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl mb-4 text-balance">
            Enterprise-Grade Technology
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Our platform is built on robust, secure infrastructure designed to handle millions of transactions while maintaining the highest standards of data protection and compliance.
          </p>
        </div>

        {/* KYC Highlight Banner */}
        <div className="mb-12 mx-auto max-w-4xl">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-8">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                <Fingerprint className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-foreground mb-2">KYC-Verified Network</h3>
                <p className="text-muted-foreground">
                  Every provider and agent on our platform undergoes rigorous identity verification and background checks. This ensures you&apos;re always connected with legitimate, licensed professionals you can trust.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center md:justify-end shrink-0">
                <Badge variant="outline" className="border-primary/30 text-primary">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  ID Verified
                </Badge>
                <Badge variant="outline" className="border-primary/30 text-primary">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  License Checked
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {platformFeatures.map((feature) => (
            <Card key={feature.title} className="bg-card border-border hover:border-primary/30 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 mb-3">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base text-card-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-sm mb-4">
                  {feature.description}
                </CardDescription>
                <div className="flex flex-wrap gap-1.5">
                  {feature.highlights.map((highlight) => (
                    <span 
                      key={highlight} 
                      className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span>256-bit Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            <span>GDPR Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <FileBarChart className="h-5 w-5 text-primary" />
            <span>99.9% Uptime</span>
          </div>
          <div className="flex items-center gap-2">
            <Fingerprint className="h-5 w-5 text-primary" />
            <span>KYC Verified</span>
          </div>
        </div>
      </div>
    </section>
  )
}
