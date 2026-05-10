import { Badge } from "@/components/ui/badge"
import { UserPlus, Fingerprint, Search, Handshake, CheckCircle } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Subscribe",
    description: "Choose an affordable subscription plan that fits your needs. Sign up in minutes with our simple registration."
  },
  {
    step: "02",
    icon: Fingerprint,
    title: "Get Verified",
    description: "Complete our KYC verification process to ensure secure access to all platform services and features."
  },
  {
    step: "03",
    icon: Search,
    title: "Submit Request",
    description: "Need legal, medical, or insurance help? Submit your request through our platform with all relevant details."
  },
  {
    step: "04",
    icon: Handshake,
    title: "Get Matched",
    description: "Our geo-based matching engine routes your request to the nearest qualified and licensed service provider."
  },
  {
    step: "05",
    icon: CheckCircle,
    title: "Receive Service",
    description: "Connect with your matched provider and receive professional assistance for your specific needs."
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            How It Works
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl mb-4">
            Simple Steps to Get Protected
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting started with ShieldPro is easy. Follow these simple steps to access our network of licensed professionals.
          </p>
        </div>

        <div className="relative">
          {/* Connection line - visible on md and up */}
          <div className="absolute left-0 right-0 top-[60px] hidden h-0.5 bg-border md:block" />
          
          <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-5">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 mb-6 flex h-[100px] w-[100px] flex-col items-center justify-center rounded-full bg-card border-2 border-primary">
                    <span className="text-xs font-semibold text-primary mb-1">STEP</span>
                    <span className="text-2xl font-bold text-foreground">{item.step}</span>
                    <item.icon className="h-6 w-6 text-primary mt-1" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
