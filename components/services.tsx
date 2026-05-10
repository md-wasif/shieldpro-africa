import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Scale, Stethoscope, ShieldCheck, FileText, Phone, MapPin, Fingerprint } from "lucide-react"

const services = [
  {
    icon: Scale,
    title: "Legal Services",
    description: "Access to licensed legal professionals for consultations, document review, contract assistance, and legal representation.",
    features: [
      "Legal consultations",
      "Contract review & drafting",
      "Document preparation",
      "Legal representation",
      "Family law assistance",
      "Property matters"
    ],
    badge: "Most Popular",
    color: "text-primary"
  },
  {
    icon: Stethoscope,
    title: "Medical Services",
    description: "Connect with qualified healthcare providers for consultations, referrals, and general medical assistance.",
    features: [
      "Doctor consultations",
      "Specialist referrals",
      "Health assessments",
      "Prescription assistance",
      "Telehealth services",
      "Preventive care guidance"
    ],
    badge: "24/7 Available",
    color: "text-accent"
  },
  {
    icon: ShieldCheck,
    title: "Insurance Assistance",
    description: "General insurance guidance and assistance to help you understand and navigate your insurance needs.",
    features: [
      "Policy guidance",
      "Claims assistance",
      "Coverage explanations",
      "Insurance comparisons",
      "Filing support",
      "Documentation help"
    ],
    badge: "Expert Guidance",
    color: "text-chart-3"
  }
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Our Services
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl mb-4">
            Comprehensive Protection for You
          </h2>
          <p className="text-lg text-muted-foreground">
            ShieldPro connects you with licensed service providers across three essential categories. We aggregate the best professionals and route your requests to the nearest suitable provider.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="relative bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-secondary ${service.color}`}>
                    <service.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                    {service.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-4 rounded-lg bg-card border border-border p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Fingerprint className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">KYC Verified</h3>
              <p className="text-sm text-muted-foreground">All providers verified</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-card border border-border p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">No Underwriting</h3>
              <p className="text-sm text-muted-foreground">We connect, not insure</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-card border border-border p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Nearest Provider</h3>
              <p className="text-sm text-muted-foreground">Geo-based matching</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-card border border-border p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Quick Response</h3>
              <p className="text-sm text-muted-foreground">Average 15min connection</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
