'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  LogOut, 
  Scale, 
  Stethoscope, 
  Umbrella, 
  ArrowRight,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  User,
  Settings,
  Download,
  Check,
  CreditCard,
  Shield
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { auth } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'

interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
}

interface ServiceRequest {
  id: string
  serviceType: 'legal' | 'medical' | 'insurance'
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled'
  priority: 'low' | 'normal' | 'high'
  createdAt: string
  updatedAt: string
}

interface ServiceStats {
  total: number
  pending: number
  inProgress: number
  completed: number
  cancelled: number
}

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

const serviceIcons = {
  legal: <Scale className="h-5 w-5" />,
  medical: <Stethoscope className="h-5 w-5" />,
  insurance: <Umbrella className="h-5 w-5" />,
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
}

const priorityColors = {
  low: 'text-gray-600 dark:text-gray-400',
  normal: 'text-blue-600 dark:text-blue-400',
  high: 'text-red-600 dark:text-red-400',
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [requests, setRequests] = useState<ServiceRequest[]>([])
  const [stats, setStats] = useState<ServiceStats | null>(null)
  const [plans, setPlans] = useState<Plan[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [isSubscribing, setIsSubscribing] = useState(false)

  useEffect(() => {
    const loadDashboardData = async () => {
      const token = auth.getToken()
      if (!token) {
        router.push('/subscriber/login')
        return
      }

      try {
        // Fetch user profile, service requests, and plans in parallel
        const [profileRes, requestsRes] = await Promise.all([
          fetch('/api/auth/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch('/api/service-requests', {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ])

        if (!profileRes.ok || !requestsRes.ok) {
          auth.removeToken()
          document.cookie = 'token=; path=/; max-age=0'
          router.push('/subscriber/login')
          return
        }

        const userData = await profileRes.json()
        const requestsData = await requestsRes.json()

        setUser(userData.user)
        setRequests(requestsData.requests || [])
        setStats(requestsData.stats || null)

        // Load sample plans (in a real app, this would come from an API)
        setPlans([
          {
            id: 'basic',
            name: 'Basic',
            description: 'Essential protection for individuals',
            price: 9.99,
            features: ['Basic legal consultation', 'Medical advice', 'Insurance support'],
            max_legal_requests: 5,
            max_medical_requests: 5,
            max_insurance_requests: 5,
          },
          {
            id: 'professional',
            name: 'Professional',
            description: 'Comprehensive protection for professionals',
            price: 19.99,
            features: ['Unlimited legal consultation', 'Priority medical advice', 'Full insurance support', '24/7 support'],
            max_legal_requests: -1,
            max_medical_requests: -1,
            max_insurance_requests: -1,
          },
          {
            id: 'enterprise',
            name: 'Enterprise',
            description: 'Complete protection for businesses',
            price: 49.99,
            features: ['Unlimited everything', 'Dedicated account manager', 'Custom solutions', 'Priority support'],
            max_legal_requests: -1,
            max_medical_requests: -1,
            max_insurance_requests: -1,
          },
        ])
        setSelectedPlan('professional') // Default selection
      } catch (err) {
        console.error('Dashboard load error:', err)
        setError('Failed to load dashboard data')
        auth.removeToken()
        document.cookie = 'token=; path=/; max-age=0'
        router.push('/subscriber/login')
      } finally {
        setIsLoading(false)
      }
    }

    loadDashboardData()
  }, [router])

  const handleLogout = () => {
    auth.removeToken()
    document.cookie = 'token=; path=/; max-age=0'
    router.push('/subscriber/login')
  }

  const handleSubscribe = async () => {
    if (!selectedPlan) {
      toast.error('Please select a plan')
      return
    }

    setIsSubscribing(true)
    try {
      // In a real app, this would call an API to create subscription
      toast.success('Welcome to ShieldPro!')
      // For now, just show success - in real implementation, redirect to payment or confirmation
    } catch (err) {
      toast.error('An error occurred')
    } finally {
      setIsSubscribing(false)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </main>
    )
  }

  if (error && !user) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={() => router.push('/subscriber/login')} className="w-full">
              Return to Login
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  const recentRequests = requests.slice(0, 5)
  const activeRequestCounts = {
    legal: requests.filter((r) => r.serviceType === 'legal' && r.status !== 'completed' && r.status !== 'cancelled').length,
    medical: requests.filter((r) => r.serviceType === 'medical' && r.status !== 'completed' && r.status !== 'cancelled').length,
    insurance: requests.filter((r) => r.serviceType === 'insurance' && r.status !== 'completed' && r.status !== 'cancelled').length,
  }

  const getServiceTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 pb-8">
      <div className="max-w-7xl mx-auto p-4 pt-8">
        <Tabs defaultValue="overview" className="flex flex-col w-full min-w-0">
              <div className="sticky top-2 sm:top-4 z-50 bg-background/60 backdrop-blur-xl border border-border/40 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl mb-6 sm:mb-8 transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                  {/* Brand & Actions Mobile Row */}
                  <div className="flex items-center justify-between w-full lg:w-auto gap-4">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 group">
                      <div className="relative h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0">
                        <div className="absolute inset-0 bg-primary/5 rounded-xl blur-lg group-hover:bg-primary/10"></div>
                        <Image 
                          src="/logo.png" 
                          alt="ShieldPro Logo" 
                          width={48} 
                          height={48} 
                          className="relative object-contain h-full w-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-foreground to-foreground/70 bg-clip-text text-transparent truncate">
                          ShieldPro
                        </h1>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-primary/80 bg-primary/10 px-1 sm:px-1.5 py-0.5 rounded shrink-0">Africa</span>
                          <Separator orientation="vertical" className="h-3 bg-border/50" />
                          <p className="text-[10px] sm:text-xs font-medium text-muted-foreground truncate">
                            {user?.firstName}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Only Actions */}
                    <div className="flex lg:hidden items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" onClick={handleLogout} size="icon" className="h-9 w-9 rounded-xl border-border/50 text-red-500 hover:bg-red-50">
                        <LogOut className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Tabs Navigation */}
                  <div className="w-full lg:flex-1 lg:max-w-2xl">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-1 bg-muted/20 border border-border/5 h-auto lg:h-11 rounded-xl p-1">
                      <TabsTrigger
                        value="overview"
                        className="rounded-lg py-2 lg:py-0 data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-primary/30 transition-all duration-300 text-xs sm:text-sm font-semibold"
                      >
                        Overview
                      </TabsTrigger>
                      <TabsTrigger
                        value="services"
                        className="rounded-lg py-2 lg:py-0 data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-primary/30 transition-all duration-300 text-xs sm:text-sm font-semibold"
                      >
                        Services
                      </TabsTrigger>
                      <TabsTrigger
                        value="subscribe"
                        className="rounded-lg py-2 lg:py-0 data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-primary/30 transition-all duration-300 text-xs sm:text-sm font-semibold"
                      >
                        Subscribe
                      </TabsTrigger>
                      <TabsTrigger
                        value="profile"
                        className="rounded-lg py-2 lg:py-0 data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-primary/30 transition-all duration-300 text-xs sm:text-sm font-semibold"
                      >
                        Profile & KYC
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  {/* Desktop Only Actions */}
                  <div className="hidden lg:flex items-center gap-3">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="rounded-full hover:bg-primary/5 text-muted-foreground hover:text-primary transition-colors"
                      title="Settings"
                    >
                      <Settings className="h-5 w-5" />
                    </Button>
                    <Separator orientation="vertical" className="h-8 bg-border/50" />
                    <Button 
                      variant="outline" 
                      onClick={handleLogout} 
                      className="gap-2 h-10 rounded-xl border-border/50 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-950/30 dark:hover:text-red-400 dark:hover:border-red-900/50 transition-all duration-200 px-5 group/logout"
                    >
                      <LogOut className="h-4 w-4 transition-transform group-hover/logout:-translate-x-1" />
                      <span className="font-medium">Logout</span>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-8">

                {/* Overview Tab */}
                <TabsContent value="overview" className="space-y-8">
                {/* Stats Overview */}
                {stats && (
                  <>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/50 border-blue-200 dark:border-blue-800">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-full mb-3">
                              <Plus className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.total}</p>
                            <p className="text-sm text-blue-600/70 dark:text-blue-400/70 font-medium">Total Requests</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950/50 dark:to-yellow-900/50 border-yellow-200 dark:border-yellow-800">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-500/10 rounded-full mb-3">
                              <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <p className="text-3xl font-bold text-yellow-700 dark:text-yellow-300">{stats.pending}</p>
                            <p className="text-sm text-yellow-600/70 dark:text-yellow-400/70 font-medium">Pending</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/50 border-blue-200 dark:border-blue-800">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-full mb-3">
                              <AlertCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.inProgress}</p>
                            <p className="text-sm text-blue-600/70 dark:text-blue-400/70 font-medium">In Progress</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/50 dark:to-green-900/50 border-green-200 dark:border-green-800">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/10 rounded-full mb-3">
                              <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                            </div>
                            <p className="text-3xl font-bold text-green-700 dark:text-green-300">{stats.completed}</p>
                            <p className="text-sm text-green-600/70 dark:text-green-400/70 font-medium">Completed</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/50 dark:to-red-900/50 border-red-200 dark:border-red-800">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-red-500/10 rounded-full mb-3">
                              <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                            </div>
                            <p className="text-3xl font-bold text-red-700 dark:text-red-300">{stats.cancelled}</p>
                            <p className="text-sm text-red-600/70 dark:text-red-400/70 font-medium">Cancelled</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700 shadow-2xl">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <div className="h-8 w-8 bg-white/10 rounded-lg flex items-center justify-center">
                            <Shield className="h-4 w-4 text-white" />
                          </div>
                          Available Services
                        </CardTitle>
                        <CardDescription className="text-slate-300">
                          Quick access to all services available in your plan
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                          <Link href="/subscriber/request-service?type=legal" className="block rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-6 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] group">
                            <div className="flex items-center justify-between mb-4">
                              <Scale className="h-7 w-7 text-white" />
                              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                                Legal
                              </span>
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-white mb-2">Legal Services</h3>
                              <p className="text-sm text-white/80">{activeRequestCounts.legal} active request</p>
                            </div>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight className="h-5 w-5 text-white ml-auto" />
                            </div>
                          </Link>

                          <Link href="/subscriber/request-service?type=medical" className="block rounded-2xl bg-gradient-to-r from-fuchsia-600 to-rose-500 p-6 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] group">
                            <div className="flex items-center justify-between mb-4">
                              <Stethoscope className="h-7 w-7 text-white" />
                              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                                Medical
                              </span>
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-white mb-2">Medical Services</h3>
                              <p className="text-sm text-white/80">{activeRequestCounts.medical} active request</p>
                            </div>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight className="h-5 w-5 text-white ml-auto" />
                            </div>
                          </Link>

                          <Link href="/subscriber/request-service?type=insurance" className="block rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-6 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] group">
                            <div className="flex items-center justify-between mb-4">
                              <Umbrella className="h-7 w-7 text-white" />
                              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                                Insurance
                              </span>
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-white mb-2">Insurance Services</h3>
                              <p className="text-sm text-white/80">{activeRequestCounts.insurance} active request</p>
                            </div>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight className="h-5 w-5 text-white ml-auto" />
                            </div>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {/* Recent Requests */}
                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      Recent Service Requests
                    </CardTitle>
                    <CardDescription>
                      Your last {recentRequests.length} requests
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {recentRequests.length > 0 ? (
                      <div className="space-y-4">
                        {recentRequests.map((request) => (
                          <div
                            key={request.id}
                            className="p-4 border border-border/50 rounded-xl hover:border-primary/20 hover:bg-primary/5 transition-all duration-200 group"
                          >
                            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-2">
                                  <div className="p-2 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors shrink-0">
                                    {serviceIcons[request.serviceType]}
                                  </div>
                                  <h4 className="font-semibold text-lg truncate">{request.title}</h4>
                                </div>
                                <p className="text-xs text-muted-foreground mb-3 flex items-center gap-2">
                                  <Clock className="h-3 w-3" />
                                  {new Date(request.createdAt).toLocaleDateString()} at{' '}
                                  {new Date(request.createdAt).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </p>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {request.description}
                                </p>
                              </div>
                              <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0">
                                <Badge className={`${statusColors[request.status]} border-0 font-medium whitespace-nowrap`}>
                                  {request.status}
                                </Badge>
                                <span className={`text-xs font-semibold capitalize px-2 py-1 rounded-full ${priorityColors[request.priority]} bg-muted whitespace-nowrap`}>
                                  {request.priority}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                          <AlertCircle className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground mb-4 text-lg">
                          No service requests yet
                        </p>
                        <Link href="/subscriber/request-service">
                          <Button size="lg" className="gap-2">
                            <Plus className="h-4 w-4" />
                            Create Your First Request
                          </Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="space-y-8">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="h-5 w-5" />
                      Request a Service
                    </CardTitle>
                    <CardDescription>
                      Access our suite of professional services
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Legal Services */}
                      <Link href="/subscriber/request-service?type=legal" className="group">
                        <div className="p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-all group-hover:shadow-md">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg group-hover:bg-blue-200">
                              <Scale className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="font-semibold">Legal</h3>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Expert legal consultation
                          </p>
                          <Button variant="outline" size="sm" className="w-full gap-2">
                            Request <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </Link>

                      {/* Medical Services */}
                      <Link href="/subscriber/request-service?type=medical" className="group">
                        <div className="p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-all group-hover:shadow-md">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg group-hover:bg-red-200">
                              <Stethoscope className="h-5 w-5 text-red-600 dark:text-red-400" />
                            </div>
                            <h3 className="font-semibold">Medical</h3>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Medical consultation & advice
                          </p>
                          <Button variant="outline" size="sm" className="w-full gap-2">
                            Request <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </Link>

                      {/* Insurance Services */}
                      <Link href="/subscriber/request-service?type=insurance" className="group">
                        <div className="p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-all group-hover:shadow-md">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg group-hover:bg-green-200">
                              <Umbrella className="h-5 w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="font-semibold">Insurance</h3>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Insurance claims & support
                          </p>
                          <Button variant="outline" size="sm" className="w-full gap-2">
                            Request <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Requests */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Service Requests</CardTitle>
                    <CardDescription>
                      Your last {recentRequests.length} requests
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {recentRequests.length > 0 ? (
                      <div className="space-y-3">
                        {recentRequests.map((request) => (
                          <div
                            key={request.id}
                            className="p-3 border rounded-lg hover:bg-muted/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                {serviceIcons[request.serviceType]}
                                <h4 className="font-medium truncate">{request.title}</h4>
                              </div>
                              <p className="text-xs text-muted-foreground mb-2">
                                {new Date(request.createdAt).toLocaleDateString()} at{' '}
                                {new Date(request.createdAt).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </p>
                              <p className="text-sm line-clamp-1 text-muted-foreground">
                                {request.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0">
                              <Badge className={`${statusColors[request.status]} whitespace-nowrap`}>
                                {request.status}
                              </Badge>
                              <span className={`text-xs font-semibold capitalize whitespace-nowrap ${priorityColors[request.priority]}`}>
                                {request.priority}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                        <p className="text-muted-foreground mb-4">
                          No service requests yet
                        </p>
                        <Link href="/subscriber/request-service">
                          <Button size="sm">Create Your First Request</Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* All Requests Tab Section */}
                {requests.length > 5 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>All Service Requests</CardTitle>
                      <CardDescription>Complete history of your requests</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Tabs defaultValue="all" className="w-full">
                       <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1 gap-1">
                          <TabsTrigger value="all">All ({stats?.total || 0})</TabsTrigger>
                          <TabsTrigger value="pending">Pending ({stats?.pending || 0})</TabsTrigger>
                          <TabsTrigger value="in-progress">In Progress ({stats?.inProgress || 0})</TabsTrigger>
                          <TabsTrigger value="completed">Completed ({stats?.completed || 0})</TabsTrigger>
                        </TabsList>

                        <TabsContent value="all" className="mt-4">
                          <div className="space-y-2">
                            {requests.map((request) => (
                              <div
                                key={request.id}
                                className="p-3 border rounded-lg hover:bg-muted/50 transition-colors flex items-center justify-between"
                              >
                                <div className="flex-1 flex items-center gap-3">
                                  {serviceIcons[request.serviceType]}
                                  <div>
                                    <p className="font-medium text-sm">{request.title}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {new Date(request.createdAt).toLocaleDateString()}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className={statusColors[request.status]}>
                                    {request.status}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </TabsContent>

                        <TabsContent value="pending" className="mt-4">
                          <div className="space-y-2">
                            {requests
                              .filter((r) => r.status === 'pending')
                              .map((request) => (
                                <div
                                  key={request.id}
                                  className="p-3 border rounded-lg hover:bg-muted/50 transition-colors flex items-center justify-between"
                                >
                                  <div className="flex-1 flex items-center gap-3">
                                    {serviceIcons[request.serviceType]}
                                    <div>
                                      <p className="font-medium text-sm">{request.title}</p>
                                      <p className="text-xs text-muted-foreground">
                                        {new Date(request.createdAt).toLocaleDateString()}
                                      </p>
                                    </div>
                                  </div>
                                  <Badge className={statusColors[request.status]}>
                                    {request.status}
                                  </Badge>
                                </div>
                              ))}
                          </div>
                        </TabsContent>

                        <TabsContent value="in-progress" className="mt-4">
                          <div className="space-y-2">
                            {requests
                              .filter((r) => r.status === 'in-progress')
                              .map((request) => (
                                <div
                                  key={request.id}
                                  className="p-3 border rounded-lg hover:bg-muted/50 transition-colors flex items-center justify-between"
                                >
                                  <div className="flex-1 flex items-center gap-3">
                                    {serviceIcons[request.serviceType]}
                                    <div>
                                      <p className="font-medium text-sm">{request.title}</p>
                                      <p className="text-xs text-muted-foreground">
                                        {new Date(request.createdAt).toLocaleDateString()}
                                      </p>
                                    </div>
                                  </div>
                                  <Badge className={statusColors[request.status]}>
                                    {request.status}
                                  </Badge>
                                </div>
                              ))}
                          </div>
                        </TabsContent>

                        <TabsContent value="completed" className="mt-4">
                          <div className="space-y-2">
                            {requests
                              .filter((r) => r.status === 'completed')
                              .map((request) => (
                                <div
                                  key={request.id}
                                  className="p-3 border rounded-lg hover:bg-muted/50 transition-colors flex items-center justify-between"
                                >
                                  <div className="flex-1 flex items-center gap-3">
                                    {serviceIcons[request.serviceType]}
                                    <div>
                                      <p className="font-medium text-sm">{request.title}</p>
                                      <p className="text-xs text-muted-foreground">
                                        {new Date(request.createdAt).toLocaleDateString()}
                                      </p>
                                    </div>
                                  </div>
                                  <Badge className={statusColors[request.status]}>
                                    {request.status}
                                  </Badge>
                                </div>
                              ))}
                          </div>
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Subscribe Tab */}
              <TabsContent value="subscribe" className="space-y-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2">Choose Your Plan</h2>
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
              </TabsContent>

              {/* Profile & KYC Tab */}
              <TabsContent value="profile" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Profile Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Account Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-semibold">{user?.firstName} {user?.lastName}</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-semibold text-sm break-all">{user?.email}</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">Member Since</p>
                        <p className="font-semibold">May 2026</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">Account Status</p>
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-green-600" />
                          <span className="font-semibold text-green-600">Verified</span>
                        </div>
                      </div>
                      <Button 
                        variant="default" 
                        className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300 border border-primary/20 hover:border-primary group"
                      >
                        <User className="h-4 w-4 mr-2 transition-transform group-hover:scale-110" />
                        Edit Profile
                      </Button>
                    </CardContent>
                  </Card>

                  {/* KYC Status Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        KYC Verification
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Verification Status</span>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Verified
                        </Badge>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">Document Type</p>
                        <p className="font-semibold">National ID</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">Verified On</p>
                        <p className="font-semibold">May 15, 2026</p>
                      </div>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">Next Verification</p>
                        <p className="font-semibold">May 15, 2027</p>
                      </div>
                      <Button 
                        variant="default" 
                        className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300 border border-primary/20 hover:border-primary group"
                      >
                        <Download className="h-4 w-4 mr-2 transition-transform group-hover:scale-110" />
                        Update Documents
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Status Summary */}
                {stats && (
                  <Card className="border-border/50 shadow-sm overflow-hidden">
                    <CardHeader className="bg-muted/30 pb-2 pt-4">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Clock className="h-5 w-5 text-primary" />
                        Request Status Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center justify-between p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20 group hover:bg-yellow-500/10 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-yellow-500/20 rounded-lg group-hover:scale-110 transition-transform">
                              <Clock className="h-5 w-5 text-yellow-600" />
                            </div>
                            <span className="font-semibold">Pending</span>
                          </div>
                          <Badge className="bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-0 text-lg px-3 py-0">{stats.pending || 0}</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 group hover:bg-blue-500/10 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-500/20 rounded-lg group-hover:scale-110 transition-transform">
                              <AlertCircle className="h-5 w-5 text-blue-600" />
                            </div>
                            <span className="font-semibold">In Progress</span>
                          </div>
                          <Badge className="bg-blue-500/20 text-blue-700 dark:text-blue-400 border-0 text-lg px-3 py-0">{stats.inProgress || 0}</Badge>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl bg-green-500/5 border border-green-500/20 group hover:bg-green-500/10 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500/20 rounded-lg group-hover:scale-110 transition-transform">
                              <CheckCircle2 className="h-5 w-5 text-green-600" />
                            </div>
                            <span className="font-semibold">Completed</span>
                          </div>
                          <Badge className="bg-green-500/20 text-green-700 dark:text-green-400 border-0 text-lg px-3 py-0">{stats.completed || 0}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quick Links */}
                  <Card className="border-border/50 shadow-sm">
                    <CardHeader className="bg-muted/30 pb-2 pt-4">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Settings className="h-5 w-5 text-primary" />
                        Resources & Quick Links
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/subscriber/request-service" className="group">
                          <div className="h-full p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                            <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                              <Plus className="h-5 w-5 text-primary" />
                            </div>
                            <h4 className="font-bold mb-1">New Request</h4>
                            <p className="text-xs text-muted-foreground">Start a new service inquiry</p>
                          </div>
                        </Link>
                        
                        <Link href="#settings" className="group">
                          <div className="h-full p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                            <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                              <Settings className="h-5 w-5 text-primary" />
                            </div>
                            <h4 className="font-bold mb-1">Account Settings</h4>
                            <p className="text-xs text-muted-foreground">Manage your preferences</p>
                          </div>
                        </Link>

                        <div className="group cursor-pointer">
                          <div className="h-full p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                            <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                              <Download className="h-5 w-5 text-primary" />
                            </div>
                            <h4 className="font-bold mb-1">Reports</h4>
                            <p className="text-xs text-muted-foreground">Download your service history</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
              </TabsContent>
              </div>
            </Tabs>
      </div>
    </main>
  )
}
