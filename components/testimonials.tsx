import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Grace Banda",
    role: "Small Business Owner",
    location: "Lilongwe",
    content: "ShieldPro helped me navigate a complicated contract dispute. The legal assistance was professional and affordable. I never thought I could access such quality service at this price.",
    rating: 5
  },
  {
    name: "James Phiri",
    role: "Teacher",
    location: "Blantyre",
    content: "When my child needed urgent medical attention, ShieldPro connected us with a specialist within hours. The peace of mind knowing help is just a call away is priceless.",
    rating: 5
  },
  {
    name: "Martha Chirwa",
    role: "Farmer",
    location: "Mzuzu",
    content: "Understanding insurance was always confusing for me. ShieldPro&apos;s insurance assistance team explained everything clearly and helped me make informed decisions for my family.",
    rating: 5
  },
  {
    name: "Peter Mwale",
    role: "Entrepreneur",
    location: "Zomba",
    content: "As a business owner, having access to legal and insurance guidance has been invaluable. ShieldPro has become an essential part of protecting my business interests.",
    rating: 5
  }
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Testimonials
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl mb-4">
            Trusted by Thousands Across Africa
          </h2>
          <p className="text-lg text-muted-foreground">
            Hear from our subscribers who have experienced the ShieldPro difference.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <div className="relative mb-4">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                  <p className="text-muted-foreground leading-relaxed pl-6">
                    {testimonial.content}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
