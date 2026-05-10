'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase'
import { Upload } from 'lucide-react'

const kycSchema = z.object({
  documentType: z.enum(['national_id', 'passport', 'driver_license']),
  documentFile: z.instanceof(File, { message: 'Please upload a document' }),
})

type KYCFormValues = z.infer<typeof kycSchema>

export default function KYCPage() {
  const router = useRouter()
  const supabase = createClient()
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState<string>('')

  const form = useForm<KYCFormValues>({
    resolver: zodResolver(kycSchema),
  })

  async function onSubmit(data: KYCFormValues) {
    setIsLoading(true)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        toast.error('User not found')
        router.push('/subscriber/login')
        return
      }

      // Upload document to storage
      const fileName = `kyc/${user.id}/${Date.now()}-${data.documentFile.name}`
      const { error: uploadError } = await supabase.storage
        .from('kyc-documents')
        .upload(fileName, data.documentFile)

      if (uploadError) {
        toast.error('Failed to upload document')
        return
      }

      // Get public URL
      const { data: publicUrl } = supabase.storage
        .from('kyc-documents')
        .getPublicUrl(fileName)

      // Insert KYC record
      const { error: insertError } = await supabase
        .from('kyc_documents')
        .insert({
          user_id: user.id,
          document_type: data.documentType,
          document_url: publicUrl.publicUrl,
          verification_status: 'pending',
        })

      if (insertError) {
        toast.error('Failed to save KYC document')
        return
      }

      toast.success('Document uploaded successfully. Proceeding to subscription...')
      router.push('/subscriber/subscribe')
    } catch (err) {
      toast.error('An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
      <div className="max-w-2xl mx-auto pt-20">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Complete KYC Verification</h1>
          <p className="text-muted-foreground">Verify your identity to access premium services</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upload Identity Document</CardTitle>
            <CardDescription>Please provide a clear image of your government-issued ID</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="documentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Document Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select document type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="national_id">National ID</SelectItem>
                          <SelectItem value="passport">Passport</SelectItem>
                          <SelectItem value="driver_license">Driver&apos;s License</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="documentFile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Upload Document</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                field.onChange(file)
                                setFileName(file.name)
                              }
                            }}
                            className="hidden"
                            id="document-upload"
                          />
                          <label
                            htmlFor="document-upload"
                            className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-muted rounded-lg cursor-pointer hover:border-primary transition-colors"
                          >
                            <div className="text-center">
                              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                              <p className="text-sm font-medium">
                                {fileName || 'Click to upload or drag and drop'}
                              </p>
                              <p className="text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</p>
                            </div>
                          </label>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Uploading...' : 'Upload Document'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
