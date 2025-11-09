'use client'

import { motion } from 'framer-motion'
import { Plus, Search, Database, Zap, HardDrive, Activity, Info, Copy, MoreVertical, GitBranch, ExternalLink, Download } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const mockProjects = [
  {
    id: '1',
    name: 'E-commerce Platform',
    region: 'AWS US East 1 (N. Virginia)',
    createdAt: '2024-01-15T19:23:00Z',
    storage: 70.98,
    lastActive: '2024-11-09T14:27:00Z',
    branches: 2,
  },
  {
    id: '2',
    name: 'Social Media App',
    region: 'AWS US East 2 (Ohio)',
    createdAt: '2024-02-20T19:56:00Z',
    storage: 30.82,
    lastActive: '2024-11-09T10:15:00Z',
    branches: 1,
  },
  {
    id: '3',
    name: 'Analytics Dashboard',
    region: 'AWS US West 2 (Oregon)',
    createdAt: '2024-03-10T19:09:00Z',
    storage: 31.32,
    lastActive: '2024-11-08T15:17:00Z',
    branches: 1,
  },
]

const stats = [
  {
    label: 'Compute',
    value: '9.13',
    unit: 'CU-hrs',
    icon: Zap,
  },
  {
    label: 'Storage',
    value: '0.1',
    unit: 'GB',
    icon: HardDrive,
  },
  {
    label: 'History',
    value: '0',
    unit: 'GB',
    icon: Database,
  },
  {
    label: 'Network transfer',
    value: '0.05',
    unit: 'GB',
    icon: Activity,
  },
]

export default function DashboardPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const router = useRouter()

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      router.push('/login')
      return
    }
  }, [router])

  // Fetch projects on mount
  useEffect(() => {
    async function fetchProjects() {
      try {
        const token = localStorage.getItem('access_token')
        const response = await fetch('/api/projects', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          setProjects(data.projects || [])
        } else {
          // If no projects or error, use mock data for now
          setProjects(mockProjects)
        }
      } catch (error) {
        console.error('Error fetching projects:', error)
        setProjects(mockProjects)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  const copyConnectionString = () => {
    navigator.clipboard.writeText('psql -h db.10xdatabase.com')
    toast({
      variant: "success",
      title: "Copied!",
      description: "Connection string copied to clipboard",
    })
  }

  const handleCreateProject = async () => {
    const name = prompt('Enter project name:')
    if (!name) return

    try {
      const token = localStorage.getItem('access_token')
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name }),
      })

      if (response.ok) {
        const data = await response.json()
        setProjects([data.project, ...projects])
        toast({
          variant: "success",
          title: "Success!",
          description: "Project created successfully",
        })
      } else {
        const error = await response.json()
        toast({
          variant: "destructive",
          title: "Error",
          description: error.error || "Failed to create project",
        })
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create project",
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-2xl md:text-3xl font-semibold">Your projects</h1>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Import data
          </Button>
          <Button onClick={handleCreateProject}>
            <Plus className="w-4 h-4 mr-2" />
            New project
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <Info className="w-3 h-3 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold">{stat.value}</span>
                    <span className="text-sm text-muted-foreground">{stat.unit}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Usage since Nov 1, 2024. Metrics may be delayed by an hour and are not updated for inactive projects.{' '}
        <a href="#" className="text-primary hover:underline">Learn more</a>
      </p>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Projects Table */}
      {loading ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Loading projects...</p>
          </CardContent>
        </Card>
      ) : filteredProjects.length > 0 ? (
        <Card className="border-border/50">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Region</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Created at</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Storage</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Compute last active at</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Branches</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Integrations</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground"></th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project, index) => (
                  <motion.tr
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <Link
                        href={`/dashboard/project/${project.id}`}
                        className="flex items-center gap-2 hover:text-primary transition-colors"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="font-medium">{project.name}</span>
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{project.region}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{formatDate(project.createdAt)}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{project.storage.toFixed(2)} MB</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{formatDate(project.lastActive)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <GitBranch className="w-3 h-3" />
                        <span>{project.branches} {project.branches === 1 ? 'Branch' : 'Branches'}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="h-8">
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted/50 flex items-center justify-center">
              <Database className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery
                ? `No projects match "${searchQuery}". Try a different search term.`
                : "Get started by creating your first project. It only takes a few seconds."}
            </p>
            <Button>
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Project
            </Button>
          </div>
        </motion.div>
      )}

      {/* Bottom Connection String Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="fixed bottom-0 left-0 right-0 lg:left-60 border-t border-border/50 bg-background/95 backdrop-blur-sm px-6 py-3 z-40"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Passwordless connect with psql:</span>
            <code className="px-2 py-1 rounded bg-muted/50 font-mono text-xs">
              $ psql -h db.10xdatabase.com
            </code>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={copyConnectionString}
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
