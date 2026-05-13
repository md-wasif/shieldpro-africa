"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import Image from "next/image"
import { useSearchParams, useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { subscriberSignInSchema, subscriberSignUpSchema, type SubscriberSignInInput, type SubscriberSignUpInput } from "@/lib/validations/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, User, Stethoscope, Users, ArrowLeft, Eye, EyeOff, Mail, Lock } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { auth } from "@/lib/utils"

type UserType = "subscriber" | "provider" | "agent"

interface UserTypeConfig {
  id: UserType
  label: string
  icon: typeof User
  description: string
  color: string
}

const userTypes: UserTypeConfig[] = [
  {
    id: "subscriber",
    label: "Subscriber",
    icon: User,
    description: "Access legal, medical, and insurance services",
    color: "text-primary"
  },
  {
    id: "provider",
    label: "Provider",
    icon: Stethoscope,
    description: "Offer your professional services",
    color: "text-accent"
  },
  {
    id: "agent",
    label: "Agent",
    icon: Users,
    description: "Manage subscriptions and earn commissions",
    color: "text-chart-3"
  }
]

function SubscriberForm({ isSignUp, showPassword, setShowPassword }: { isSignUp: boolean, showPassword: boolean, setShowPassword: (v: boolean) => void }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  
  const { register, handleSubmit, formState: { errors } } = useForm<SubscriberSignUpInput | SubscriberSignInInput>({
    resolver: zodResolver(isSignUp ? subscriberSignUpSchema : subscriberSignInSchema),
    mode: "onBlur"
  })

  const onSubmit = async (data: any) => {
    setIsLoading(true)
    setServerError(null)
    try {
      const endpoint = isSignUp ? "/api/auth/subscriber/signup" : "/api/auth/subscriber/signin"
      
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })

      const result = await res.json()

      if (!res.ok) {
        setServerError(result.message || "An error occurred")
        return
      }

      // Store the token
      if (result.token) {
        auth.setToken(result.token)
        // Also set cookie for middleware
        document.cookie = `token=${result.token}; path=/; max-age=2592000; samesite=strict`
      }

      toast.success(result.message || "Success!")
      router.push("/subscriber/dashboard") 
    } catch (err) {
      setServerError("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverError && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
          {serverError}
        </div>
      )}
      {isSignUp && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="subscriber-firstName">First Name</Label>
            <Input id="subscriber-firstName" placeholder="John" className="bg-input border-border text-foreground placeholder:text-muted-foreground" {...register("firstName")} />
            {errors.firstName && <p className="text-xs text-destructive">{(errors.firstName as any).message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="subscriber-lastName">Last Name</Label>
            <Input id="subscriber-lastName" placeholder="Doe" className="bg-input border-border text-foreground placeholder:text-muted-foreground" {...register("lastName")} />
            {errors.lastName && <p className="text-xs text-destructive">{(errors.lastName as any).message}</p>}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="subscriber-email">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input id="subscriber-email" type="email" placeholder="john@example.com" className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground" {...register("email")} />
        </div>
        {errors.email && <p className="text-xs text-destructive">{(errors.email as any).message}</p>}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="subscriber-password">Password</Label>
          {!isSignUp && <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>}
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input id="subscriber-password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-10 pr-10 bg-input border-border text-foreground placeholder:text-muted-foreground" {...register("password")} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password && <p className="text-xs text-destructive">{(errors.password as any).message}</p>}
      </div>

      {isSignUp && (
        <>
          <div className="space-y-2">
            <Label htmlFor="subscriber-confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="subscriber-confirmPassword" type="password" placeholder="••••••••" className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground" {...register("confirmPassword")} />
            </div>
            {errors.confirmPassword && <p className="text-xs text-destructive">{(errors.confirmPassword as any).message}</p>}
          </div>

          <div className="flex items-start gap-2">
            <Checkbox id="subscriber-terms" className="mt-1" required />
            <Label htmlFor="subscriber-terms" className="text-sm text-muted-foreground font-normal">
              I agree to the <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
            </Label>
          </div>
        </>
      )}

      {!isSignUp && (
        <div className="flex items-center gap-2">
          <Checkbox id="subscriber-remember" />
          <Label htmlFor="subscriber-remember" className="text-sm text-muted-foreground font-normal">Remember me for 30 days</Label>
        </div>
      )}

      <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={isLoading}>
        {isLoading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
      </Button>
    </form>
  )
}

function SignInContent() {
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<UserType>("subscriber")
  const [isSignUp, setIsSignUp] = useState(searchParams.get("mode") === "signup")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg">
              <Image src="/logo.png" alt="ShieldPro Logo" width={40} height={40} className="object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground">ShieldPro</span>
              <span className="text-xs text-muted-foreground">Africa Ltd</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="text-muted-foreground">
              {isSignUp 
                ? "Join ShieldPro to access our services" 
                : "Sign in to your ShieldPro account"
              }
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg text-center text-card-foreground">Select Account Type</CardTitle>
              <CardDescription className="text-center">
                Choose how you want to use ShieldPro
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as UserType)} className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6 bg-secondary">
                  {userTypes.map((type) => (
                    <TabsTrigger 
                      key={type.id} 
                      value={type.id}
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground"
                    >
                      <type.icon className="h-4 w-4 mr-2" />
                      {type.label}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {userTypes.map((type) => (
                  <TabsContent key={type.id} value={type.id}>
                    <div className="mb-6 p-4 rounded-lg bg-secondary/50 border border-border">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-secondary ${type.color}`}>
                          <type.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{type.label} Account</p>
                          <p className="text-sm text-muted-foreground">{type.description}</p>
                        </div>
                      </div>
                    </div>

                    {type.id === "subscriber" ? (
                      <SubscriberForm isSignUp={isSignUp} showPassword={showPassword} setShowPassword={setShowPassword} />
                    ) : (
                      <form className="space-y-4">
                      {isSignUp && (
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor={`${type.id}-firstName`} className="text-foreground">First Name</Label>
                            <Input 
                              id={`${type.id}-firstName`}
                              placeholder="John"
                              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`${type.id}-lastName`} className="text-foreground">Last Name</Label>
                            <Input 
                              id={`${type.id}-lastName`}
                              placeholder="Doe"
                              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                            />
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor={`${type.id}-email`} className="text-foreground">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input 
                            id={`${type.id}-email`}
                            type="email"
                            placeholder="john@example.com"
                            className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor={`${type.id}-password`} className="text-foreground">Password</Label>
                          {!isSignUp && (
                            <Link href="#" className="text-xs text-primary hover:underline">
                              Forgot password?
                            </Link>
                          )}
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input 
                            id={`${type.id}-password`}
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="pl-10 pr-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {isSignUp && (
                        <>
                          <div className="space-y-2">
                            <Label htmlFor={`${type.id}-confirmPassword`} className="text-foreground">Confirm Password</Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input 
                                id={`${type.id}-confirmPassword`}
                                type="password"
                                placeholder="••••••••"
                                className="pl-10 bg-input border-border text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                          </div>

                          {type.id === "provider" && (
                            <div className="space-y-2">
                              <Label htmlFor="licenseNumber" className="text-foreground">License/Registration Number</Label>
                              <Input 
                                id="licenseNumber"
                                placeholder="Enter your professional license number"
                                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                          )}

                          {type.id === "agent" && (
                            <div className="space-y-2">
                              <Label htmlFor="agentCode" className="text-foreground">Referral/Agent Code (Optional)</Label>
                              <Input 
                                id="agentCode"
                                placeholder="Enter referral code if you have one"
                                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                          )}

                          <div className="flex items-start gap-2">
                            <Checkbox id={`${type.id}-terms`} className="mt-1" />
                            <Label htmlFor={`${type.id}-terms`} className="text-sm text-muted-foreground font-normal">
                              I agree to the{" "}
                              <Link href="#" className="text-primary hover:underline">Terms of Service</Link>
                              {" "}and{" "}
                              <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
                            </Label>
                          </div>
                        </>
                      )}

                      {!isSignUp && (
                        <div className="flex items-center gap-2">
                          <Checkbox id={`${type.id}-remember`} />
                          <Label htmlFor={`${type.id}-remember`} className="text-sm text-muted-foreground font-normal">
                            Remember me for 30 days
                          </Label>
                        </div>
                      )}

                      <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        {isSignUp ? "Create Account" : "Sign In"}
                      </Button>
                    </form>
                    )}
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 border-t border-border pt-6">
              <p className="text-sm text-muted-foreground text-center">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}
                {" "}
                <button 
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-primary hover:underline font-medium"
                >
                  {isSignUp ? "Sign In" : "Create Account"}
                </button>
              </p>
            </CardFooter>
          </Card>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground">
              By signing in, you agree to our Terms of Service and acknowledge our Privacy Policy.
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <Link href="#" className="hover:text-primary">Help Center</Link>
              <span>•</span>
              <Link href="#" className="hover:text-primary">Contact Support</Link>
              <span>•</span>
              <Link href="#" className="hover:text-primary">FAQs</Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ShieldPro Africa Ltd. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-10 w-10 bg-primary/20 rounded-lg"></div>
          <div className="h-4 w-24 bg-muted rounded"></div>
        </div>
      </div>
    }>
      <SignInContent />
    </Suspense>
  )
}
