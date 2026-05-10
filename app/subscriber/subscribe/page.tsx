'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase'
import { Check } from 'lucide-react'

interface Plan {
  id: string
  name: string
  description: string
  price: number
  features: string[]
  max_legal_requests: number
  max_medical_requests: number
  max_insurance_requests: number
}

export default function SubscribePage() {
  const router = useRouter()
  const supabase = createClient()
  const [plans, setPlans] = useState<Plan[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [isSubscribing, setIsSubscribing] = useState(false)

  useEffect(() => {
    fetchPlans()
  }, [])

  async function fetchPlans() {
    try {
      const { data, error } = await supabase.from('subscription_plans').select('*')

      if (error) {
        toast.error('Failed to load plans')
        return
      }

      setPlans(data || [])
      if (data && data.length > 0) {
        setSelectedPlan(data[1].id) // Default to Professional plan
      }
    } catch (err) {
      toast.error('An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSubscribe() {
    if (!selectedPlan) {
      toast.error('Please select a plan')
      return
    }

    setIsSubscribing(true)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        toast.error('User not found')
        router.push('/subscriber/login')
        return
      }

      // Create subscription
      const { error } = await supabase.from('user_subscriptions').insert({
        user_id: user.id,
        plan_id: selectedPlan,
        status: 'active',
        start_date: new Date().toISOString(),
        renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      })

      if (error) {
        toast.error('Failed to create subscription')
        return
      }

      toast.success('Welcome to ShieldPro!')
      router.push('/subscriber/dashboard')
    } catch (err) {
      toast.error('An error occurred')
    } finally {
      setIsSubscribing(false)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <p className="text-muted-foreground">Loading plans...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
      <div className="max-w-6xl mx-auto pt-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-2">Choose Your Plan</h1>
          <p className="text-muted-foreground text-lg">
            Select the perfect plan for your protection needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative transition-all cursor-pointer ${
                selectedPlan === plan.id
                  ? 'ring-2 ring-primary shadow-lg'
                  : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.name === 'Professional' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary">Recommended</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-3xl font-bold">${plan.price.toFixed(2)}</div>
                  <p className="text-sm text-muted-foreground">/month</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span className="text-sm">
                      {plan.max_legal_requests === -1
                        ? 'Unlimited'
                        : plan.max_legal_requests}{' '}
                      legal requests
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span className="text-sm">
                      {plan.max_medical_requests === -1
                        ? 'Unlimited'
                        : plan.max_medical_requests}{' '}
                      medical requests
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span className="text-sm">
                      {plan.max_insurance_requests === -1
                        ? 'Unlimited'
                        : plan.max_insurance_requests}{' '}
                      insurance requests
                    </span>
                  </div>
                </div>

                {Array.isArray(plan.features) &&
                  plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Button size="lg" disabled={isSubscribing} onClick={handleSubscribe}>
            {isSubscribing ? 'Subscribing...' : 'Subscribe Now'}
          </Button>
        </div>
      </div>
    </main>
  )
}
