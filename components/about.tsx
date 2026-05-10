import { Badge } from "@/components/ui/badge"
import { Shield, Target, Eye, Users, Award, Globe } from "lucide-react"
import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            About Us
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl mb-4">
            Protecting Africa, One Subscriber at a Time
          </h2>
          <p className="text-lg text-muted-foreground">
            ShieldPro Africa Ltd is committed to making professional legal, medical, and insurance services accessible and affordable for everyone.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 items-center max-w-6xl mx-auto">
          <div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3" />
              <div className="relative bg-card border border-border rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-14 w-14 items-center justify-center">
                    <Image src="/logo.png" alt="ShieldPro Logo" width={50} height={50} className="object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">ShieldPro Africa Ltd</h3>
                    <p className="text-sm text-muted-foreground">Established 2020</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We bridge the gap between individuals and essential professional services. Our platform features KYC-verified providers, geo-based matching, secure payments, and a comprehensive subscription engine to deliver reliable services.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Important:</strong> ShieldPro does not underwrite risk, issue policies, or pay claims. We are a service aggregator with enterprise-grade authentication, messaging, and reporting systems.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Our Mission</h4>
                <p className="text-sm text-muted-foreground">
                  To democratize access to professional legal, medical, and insurance assistance services across Africa through affordable subscription-based solutions.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-xl bg-card border border-border">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Our Vision</h4>
                <p className="text-sm text-muted-foreground">
                  To become Africa&apos;s leading platform for accessible professional services, ensuring every individual has the protection they deserve.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 rounded-lg bg-card border border-border">
                <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                <div className="text-xl font-bold text-foreground">10+</div>
                <div className="text-xs text-muted-foreground">Countries</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-card border border-border">
                <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                <div className="text-xl font-bold text-foreground">500+</div>
                <div className="text-xs text-muted-foreground">Providers</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-card border border-border">
                <Globe className="h-6 w-6 text-primary mx-auto mb-2" />
                <div className="text-xl font-bold text-foreground">50K+</div>
                <div className="text-xs text-muted-foreground">Subscribers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
