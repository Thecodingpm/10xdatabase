'use client'

import { motion } from 'framer-motion'
import { Settings, Trash2, Database, Copy, Check, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/components/ui/use-toast'
import { useState, useEffect } from 'react'

export default function ProjectSettingsPage({ params }: { params: { id: string } }) {
  const { toast } = useToast()
  const [databaseInfo, setDatabaseInfo] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchDatabaseInfo()
  }, [params.id])

  const fetchDatabaseInfo = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('access_token')
      const response = await fetch(`/api/projects/${params.id}/database`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setDatabaseInfo(data.database)
      } else {
        const errorData = await response.json()
        console.error('Error fetching database:', errorData)
        toast({
          variant: "destructive",
          title: "Error",
          description: errorData.error || "Failed to fetch database info",
        })
      }
    } catch (error) {
      console.error('Error fetching database info:', error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch database information",
      })
    } finally {
      setLoading(false)
    }
  }

  const copyConnectionString = () => {
    if (databaseInfo?.url) {
      navigator.clipboard.writeText(databaseInfo.url)
      setCopied(true)
      toast({
        variant: "success",
        title: "Copied!",
        description: "Database connection string copied to clipboard",
      })
      setTimeout(() => setCopied(false), 2000)
    }
  }
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Project Settings</h1>
        <p className="text-muted-foreground">Manage your project configuration</p>
      </motion.div>

      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Project Name</Label>
            <Input defaultValue="My Awesome Project" />
          </div>
          <div>
            <Label>Region</Label>
            <Select defaultValue="us-east-1">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
                <SelectItem value="us-west-2">US West (Oregon)</SelectItem>
                <SelectItem value="eu-west-1">EU West (Ireland)</SelectItem>
                <SelectItem value="ap-southeast-1">Asia Pacific (Singapore)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Plan</Label>
            <Select defaultValue="pro">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Database Connection */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            <CardTitle>Database Connection</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading ? (
            <p className="text-muted-foreground">Loading database info...</p>
          ) : databaseInfo?.url ? (
            <>
              <div>
                <Label>Connection String</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={databaseInfo.url}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={copyConnectionString}
                  >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Host</Label>
                  <p className="font-mono">{databaseInfo.host}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Database</Label>
                  <p className="font-mono">{databaseInfo.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">User</Label>
                  <p className="font-mono">{databaseInfo.user}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Port</Label>
                  <p className="font-mono">{databaseInfo.port}</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Database is active and ready to use
                </p>
              </div>
            </>
          ) : (
            <div className="p-4 rounded-lg border border-border bg-muted/20 space-y-4">
              <p className="text-muted-foreground text-sm">
                Database is being provisioned. This may take a few moments...
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fetchDatabaseInfo}
                >
                  Refresh Status
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={async () => {
                    try {
                      const token = localStorage.getItem('access_token')
                      
                      if (!token) {
                        toast({
                          variant: "destructive",
                          title: "Authentication Required",
                          description: "Please login again to continue",
                        })
                        window.location.href = '/login'
                        return
                      }

                      const response = await fetch(`/api/projects/${params.id}/provision`, {
                        method: 'POST',
                        headers: {
                          'Authorization': `Bearer ${token}`,
                          'Content-Type': 'application/json',
                        },
                      })

                      if (response.ok) {
                        toast({
                          variant: "success",
                          title: "Success!",
                          description: "Database provisioned successfully",
                        })
                        fetchDatabaseInfo()
                      } else {
                        const error = await response.json()
                        
                        // Handle token expiration
                        if (error.code === 'TOKEN_EXPIRED' || response.status === 401) {
                          toast({
                            variant: "destructive",
                            title: "Session Expired",
                            description: "Please login again to continue",
                          })
                          // Clear localStorage and redirect to login
                          localStorage.removeItem('access_token')
                          localStorage.removeItem('developer')
                          setTimeout(() => {
                            window.location.href = '/login'
                          }, 1500)
                        } else {
                          toast({
                            variant: "destructive",
                            title: "Error",
                            description: error.message || error.error || "Failed to provision database",
                          })
                        }
                      }
                    } catch (error: any) {
                      toast({
                        variant: "destructive",
                        title: "Error",
                        description: error.message || "Failed to provision database",
                      })
                    }
                  }}
                >
                  Provision Database Now
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Delete Project</p>
              <p className="text-sm text-muted-foreground mb-4">
                This action cannot be undone. This will permanently delete your project and all associated data.
              </p>
              <Button variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Project
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

