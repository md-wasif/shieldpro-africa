import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-primary p-8 md:p-12 lg:p-16">
          {/* Background decoration */}
          <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary-foreground/10" />
          <div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-1/3 translate-y-1/3 rounded-full bg-primary-foreground/10" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
            
            <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
              Ready to Get Protected?
            </h2>
            
            <p className="mb-8 max-w-xl text-lg text-primary-foreground/80">
              Join over 50,000 subscribers who trust ShieldPro for their legal, medical, and insurance assistance needs. Start your subscription today.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/signin">
                <Button 
                  size="lg" 
                  className="h-12 px-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  Start Your Subscription
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-12 px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
