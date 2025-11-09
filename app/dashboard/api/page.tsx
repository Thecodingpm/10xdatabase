'use client'

import { motion } from 'framer-motion'
import { Key, Copy, Eye, EyeOff, RefreshCw, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'
import { useState } from 'react'

export default function APIPage() {
  const { toast } = useToast()
  const [showKey, setShowKey] = useState(false)
  const apiKey = 'api_key_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      variant: "success",
      title: "Copied!",
      description: "API key copied to clipboard",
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">API Keys</h1>
            <p className="text-muted-foreground">Manage your API keys and access tokens</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create New Key
          </Button>
        </div>
      </motion.div>

      <Card>
        <CardHeader>
          <CardTitle>API Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="mb-2">API Endpoint</Label>
            <div className="flex items-center gap-2">
              <Input
                value="https://api.10xdatabase.com/v1"
                readOnly
                className="font-mono text-sm"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard('https://api.10xdatabase.com/v1')}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <Label className="mb-2">API Key</Label>
            <div className="flex items-center gap-2">
              <Input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                readOnly
                className="font-mono text-sm"
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(apiKey)}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Keep your API key secure. Never expose it in client-side code.
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate Key
            </Button>
            <Button variant="outline">
              <Key className="w-4 h-4 mr-2" />
              View All Keys
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Code Example</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-background rounded-lg p-4 overflow-x-auto border border-border">
            <code className="text-sm text-muted-foreground">{`// API Client setup
import { createClient } from '@10xdatabase/client'

const client = createClient({
  url: 'https://api.10xdatabase.com',
  key: 'your-api-key',
  headers: {
    'Authorization': 'Bearer your-token'
  }
})

// Make requests
const response = await client.post('/users', {
  name: 'John Doe',
  email: 'john@example.com'
})`}</code>
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}

