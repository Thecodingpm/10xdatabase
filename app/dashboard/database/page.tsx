'use client'

import { motion } from 'framer-motion'
import { Database, Copy, Play, Pause, RefreshCw, Settings, CheckCircle2, XCircle, HardDrive, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'
import { useState } from 'react'

export default function DatabasePage() {
  const { toast } = useToast()
  const [status, setStatus] = useState<'running' | 'stopped'>('running')

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      variant: "success",
      title: "Copied!",
      description: "Connection string copied to clipboard",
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Database</h1>
        <p className="text-muted-foreground">Manage your PostgreSQL database instance</p>
      </motion.div>

      {/* Status Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Database Status</CardTitle>
            <div className="flex items-center gap-2">
              {status === 'running' ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-green-500">Running</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Stopped</span>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                <HardDrive className="w-4 h-4 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">Database Size</p>
              </div>
              <p className="text-2xl font-semibold">2.4 GB</p>
              <p className="text-xs text-muted-foreground mt-1">of 10 GB</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">Region</p>
              </div>
              <p className="text-2xl font-semibold">US East</p>
              <p className="text-xs text-muted-foreground mt-1">N. Virginia</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">Version</p>
              </div>
              <p className="text-2xl font-semibold">PostgreSQL 15</p>
              <p className="text-xs text-muted-foreground mt-1">Latest</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2">Connection String</Label>
              <div className="flex items-center gap-2">
                <Input
                  value="postgresql://user:pass@db.10xdatabase.com:5432/project_db"
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard('postgresql://user:pass@db.10xdatabase.com:5432/project_db')}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div>
              <Label className="mb-2">Database URL</Label>
              <div className="flex items-center gap-2">
                <Input
                  value="https://db.10xdatabase.com/project-id"
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard('https://db.10xdatabase.com/project-id')}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setStatus(status === 'running' ? 'stopped' : 'running')}
            >
              {status === 'running' ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause Database
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Database
                </>
              )}
            </Button>
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Restart
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Code Example */}
      <Card>
        <CardHeader>
          <CardTitle>Code Example</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-background rounded-lg p-4 overflow-x-auto border border-border">
            <code className="text-sm text-muted-foreground">{`// Connect to your database
const { createClient } = require('@10xdatabase/client')

const client = createClient({
  url: 'https://api.10xdatabase.com',
  key: 'your-api-key'
})

// Query example
const { data, error } = await client
  .from('users')
  .select('*')
  .eq('status', 'active')`}</code>
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}

