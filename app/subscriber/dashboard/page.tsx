'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LogOut, Scale, Stethoscope, Umbrella, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface UserProfile {
  id: string
  email: string
  phone_number: string
  first_name: string
  last_name: string
}

interface Subscription {
  id: string
  plan_id: string
  status: string
  start_date: string
  renewal_date: string
  plan: {
    name: string
    price: number
  }
}

interface ServiceRequest {
  id: string
  service_type: string
  title: string
  status: string
  created_at: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [requests, setRequests] = useState<ServiceRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      // TODO: Connect your custom authentication here
      // Example: const user = await customDB.getCurrentUser()
      // if (!user) router.push('/subscriber/login')
      
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  async function handleLogout() {
    // TODO: Connect your custom logout here
    // Example: await customDB.logout()
    router.push('/')
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <p className="text-muted-foreground">Loading your dashboard...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="max-w-7xl mx-auto p-4 pt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Welcome, {user?.first_name || 'Subscriber'}
            </h1>
            <p className="text-muted-foreground">Manage your account and services</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Profile & Subscription Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>Account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{user?.phone_number || 'Not provided'}</p>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Subscription</CardTitle>
              <CardDescription>Current plan details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {subscription ? (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Plan</p>
                      <p className="text-2xl font-bold">{subscription.plan?.name}</p>
                    </div>
                    <Badge className="bg-primary">{subscription.status}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Cost</p>
                    <p className="font-medium">${subscription.plan?.price.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Renews on</p>
                    <p className="font-medium">
                      {new Date(subscription.renewal_date).toLocaleDateString()}
                    </p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Upgrade Plan
                  </Button>
                </>
              ) : (
                <div>
                  <p className="text-muted-foreground mb-4">No active subscription</p>
                  <Link href="/subscriber/subscribe">
                    <Button className="w-full">Subscribe Now</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Service Requests Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Request Services</CardTitle>
            <CardDescription>Access legal, medical, and insurance services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Legal Services */}
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Scale className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">Legal Services</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Consult with legal professionals
                </p>
                <Link href="/subscriber/request-service?type=legal">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    Request <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {/* Medical Services */}
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Stethoscope className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">Medical Services</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Access medical professionals
                </p>
                <Link href="/subscriber/request-service?type=medical">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    Request <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {/* Insurance Services */}
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Umbrella className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">Insurance Services</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Insurance claims assistance
                </p>
                <Link href="/subscriber/request-service?type=insurance">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    Request <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Service Requests</CardTitle>
            <CardDescription>Your service request history</CardDescription>
          </CardHeader>
          <CardContent>
            {requests.length > 0 ? (
              <Tabs defaultValue="all" className="w-full">
                <TabsList>
                  <TabsTrigger value="all">All ({requests.length})</TabsTrigger>
                  <TabsTrigger value="pending">
                    Pending ({requests.filter((r) => r.status === 'pending').length})
                  </TabsTrigger>
                  <TabsTrigger value="completed">
                    Completed ({requests.filter((r) => r.status === 'completed').length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-4 space-y-4">
                  {requests.map((request) => (
                    <div key={request.id} className="p-4 border rounded-lg flex items-center justify-between">
                      <div>
                        <p className="font-medium">{request.title}</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {request.service_type} • {new Date(request.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge
                        variant={request.status === 'pending' ? 'outline' : 'default'}
                        className="capitalize"
                      >
                        {request.status}
                      </Badge>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="pending" className="mt-4 space-y-4">
                  {requests
                    .filter((r) => r.status === 'pending')
                    .map((request) => (
                      <div key={request.id} className="p-4 border rounded-lg">
                        <p className="font-medium">{request.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {request.service_type} • {new Date(request.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                </TabsContent>

                <TabsContent value="completed" className="mt-4 space-y-4">
                  {requests
                    .filter((r) => r.status === 'completed')
                    .map((request) => (
                      <div key={request.id} className="p-4 border rounded-lg">
                        <p className="font-medium">{request.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {request.service_type} • {new Date(request.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                </TabsContent>
              </Tabs>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                No service requests yet. Request a service to get started!
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
