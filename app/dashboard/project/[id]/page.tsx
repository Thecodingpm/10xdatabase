'use client'

import { motion } from 'framer-motion'
import { GitBranch, Zap, HardDrive, Activity, RefreshCw, Settings, ExternalLink, Share2, Plus, Info, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const resourceCards = [
  {
    label: 'Branches',
    value: '1',
    limit: '10',
    icon: GitBranch,
    color: 'text-blue-500',
  },
  {
    label: 'Compute',
    value: '0',
    limit: '100 CU-hrs',
    icon: Zap,
    color: 'text-green-500',
  },
  {
    label: 'Storage',
    value: '0',
    limit: '0.5 GB',
    icon: HardDrive,
    color: 'text-purple-500',
  },
  {
    label: 'Network transfer',
    value: '0',
    limit: '5 GB',
    icon: Activity,
    color: 'text-orange-500',
  },
]

export default function ProjectPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Project dashboard</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button>
            <ExternalLink className="w-4 h-4 mr-2" />
            Connect
          </Button>
        </div>
      </motion.div>

      {/* Resource Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {resourceCards.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${card.color}`} />
                      <span className="text-sm text-muted-foreground">{card.label}</span>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-semibold">{card.value}</span>
                    <span className="text-sm text-muted-foreground">/{card.limit}</span>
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

      {/* Monitoring Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Monitoring</CardTitle>
            <Link href={`/dashboard/project/${params.id}/monitoring`} className="text-sm text-primary hover:underline">
              View all metrics
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px]">
              <Select defaultValue="main">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main">main Default</SelectItem>
                  <SelectItem value="staging">staging</SelectItem>
                  <SelectItem value="development">development</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <Select defaultValue="primary">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primary • Idle</SelectItem>
                  <SelectItem value="secondary">Secondary • Active</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="icon">
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
          <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-muted/20">
            <p className="text-muted-foreground">There is no data to display at the moment.</p>
          </div>
        </CardContent>
      </Card>

      {/* Branches Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>1 Branch</CardTitle>
            <Link href={`/dashboard/project/${params.id}/branches`} className="text-sm text-primary hover:underline">
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Branch Card */}
          <div className="p-4 rounded-lg border border-border bg-muted/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">main</span>
                    <Badge variant="secondary" className="text-xs">Default</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Primary compute • .25 ↔ 2 CU • Idle
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Created by</span>
                <div className="w-5 h-5 rounded-full bg-green-500"></div>
              </div>
            </div>
          </div>

          {/* Preview Workflow */}
          <div className="p-6 rounded-lg border-2 border-dashed border-border bg-muted/10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold mb-2">Preview Workflow</h3>
                <p className="text-sm text-muted-foreground">
                  You don't have any preview branches yet. Improve your workflow by adding database branching to your development previews.
                </p>
              </div>
            </div>
            <Button variant="outline" className="mt-4">
              <Plus className="w-4 h-4 mr-2" />
              Install an integration
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Project Settings Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Project settings</CardTitle>
            <Link href={`/dashboard/project/${params.id}/settings`} className="text-sm text-primary hover:underline">
              Manage
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Region</p>
              <p className="font-medium">AWS US East 2 (Ohio)</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Default compute size</p>
              <p className="font-medium">.25 ↔ 2 CU</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">History retention</p>
              <p className="font-medium">1 day</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Postgres version</p>
              <p className="font-medium">16</p>
            </div>
          </div>
          <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-muted-foreground mt-0.5" />
              <p className="text-sm text-muted-foreground">
                To extend the compute size limit, upgrade your plan.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
