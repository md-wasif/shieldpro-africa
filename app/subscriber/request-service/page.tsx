'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { Scale, Stethoscope, Umbrella } from 'lucide-react'

const serviceRequestSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  priority: z.enum(['low', 'normal', 'high']),
})

type ServiceRequestValues = z.infer<typeof serviceRequestSchema>

const serviceTypeConfig = {
  legal: {
    title: 'Legal Services',
    description: 'Request legal consultation and assistance',
    icon: Scale,
    color: 'text-blue-600',
  },
  medical: {
    title: 'Medical Services',
    description: 'Request medical consultation and referrals',
    icon: Stethoscope,
    color: 'text-red-600',
  },
  insurance: {
    title: 'Insurance Services',
    description: 'Request insurance claims assistance',
    icon: Umbrella,
    color: 'text-amber-600',
  },
}

function RequestServiceContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)

  const serviceType = (searchParams.get('type') || 'legal') as keyof typeof serviceTypeConfig
  const config = serviceTypeConfig[serviceType]
  const Icon = config.icon

  const form = useForm<ServiceRequestValues>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      priority: 'normal',
    },
  })

  async function onSubmit(data: ServiceRequestValues) {
    setIsLoading(true)
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Authentication required')
        router.push('/signin')
        return
      }

      const res = await fetch('/api/service-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          serviceType,
          title: data.title,
          description: data.description,
          priority: data.priority,
        })
      })

      const result = await res.json()

      if (!res.ok) {
        toast.error(result.message || 'Failed to create service request')
        return
      }

      toast.success('Service request submitted successfully!')
      router.push('/subscriber/dashboard')
    } catch (err) {
      toast.error('An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
      <div className="max-w-2xl mx-auto pt-12">
        <div className="flex items-center gap-3 mb-8">
          <div className={`p-3 bg-primary/10 rounded-lg ${config.color}`}>
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{config.title}</h1>
            <p className="text-muted-foreground">{config.description}</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Submit Your Request</CardTitle>
            <CardDescription>Provide details about your {serviceType} service request</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Request Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Contract review needed" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Detailed Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please provide detailed information about your request..."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low - Can wait</SelectItem>
                          <SelectItem value="normal">Normal - Standard handling</SelectItem>
                          <SelectItem value="high">High - Urgent attention needed</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-4">
                  <Button type="submit" className="flex-1" disabled={isLoading}>
                    {isLoading ? 'Submitting...' : 'Submit Request'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => router.back()}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

export default function RequestServicePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      }
    >
      <RequestServiceContent />
    </Suspense>
  )
}
