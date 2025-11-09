'use client'

import { motion } from 'framer-motion'
import { Shield, Mail, Globe, Code, Key, Copy, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'

export default function AuthPage() {
  const { toast } = useToast()

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      variant: "success",
      title: "Copied!",
      description: "URL copied to clipboard",
    })
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Authentication</h1>
        <p className="text-muted-foreground">Configure authentication methods for your users</p>
      </motion.div>

      <Card>
        <CardHeader>
          <CardTitle>Authentication Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="mb-2">Auth URL</Label>
            <div className="flex items-center gap-2">
              <Input
                value="https://auth.10xdatabase.com/v1"
                readOnly
                className="font-mono text-sm"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard('https://auth.10xdatabase.com/v1')}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <Label>Authentication Methods</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email/Password</p>
                    <p className="text-xs text-muted-foreground">Enabled</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Google OAuth</p>
                    <p className="text-xs text-muted-foreground">Disabled</p>
                  </div>
                </div>
                <input type="checkbox" className="w-4 h-4 rounded" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">GitHub OAuth</p>
                    <p className="text-xs text-muted-foreground">Disabled</p>
                  </div>
                </div>
                <input type="checkbox" className="w-4 h-4 rounded" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Magic Link</p>
                    <p className="text-xs text-muted-foreground">Disabled</p>
                  </div>
                </div>
                <input type="checkbox" className="w-4 h-4 rounded" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Code Example</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(`// Authentication example
import { createAuthClient } from '@10xdatabase/auth'

const auth = createAuthClient({
  url: 'https://api.10xdatabase.com',
  key: 'your-api-key'
})

// Sign up
const { user, error } = await auth.signUp({
  email: 'user@example.com',
  password: 'secure-password'
})

// Sign in
const { session, error } = await auth.signIn({
  email: 'user@example.com',
  password: 'secure-password'
})`)}
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
            <pre className="bg-background rounded-lg p-4 overflow-x-auto border border-border">
              <code className="text-sm text-muted-foreground">{`// Authentication example
import { createAuthClient } from '@10xdatabase/auth'

const auth = createAuthClient({
  url: 'https://api.10xdatabase.com',
  key: 'your-api-key'
})

// Sign up
const { user, error } = await auth.signUp({
  email: 'user@example.com',
  password: 'secure-password'
})

// Sign in
const { session, error } = await auth.signIn({
  email: 'user@example.com',
  password: 'secure-password'
})`}</code>
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

