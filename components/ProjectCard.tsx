'use client'

import { motion } from 'framer-motion'
import { Copy, Trash2, ExternalLink, Calendar, Activity, HardDrive, Zap, MoreVertical } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

interface ProjectCardProps {
  project: {
    id: string
    name: string
    apiKey: string
    createdAt: string
    status?: 'active' | 'paused' | 'inactive'
    requests?: number
    storage?: number
  }
  onDelete: (id: string) => void
}

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const { toast } = useToast()

  const copyToClipboard = () => {
    navigator.clipboard.writeText(project.apiKey)
    toast({
      variant: "success",
      title: "Copied!",
      description: "API key copied to clipboard",
    })
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const statusColors = {
    active: 'bg-green-500/20 text-green-500 border-green-500/50',
    paused: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
    inactive: 'bg-muted text-muted-foreground border-border',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden h-full"
    >
      <Card className="card-hover h-full flex flex-col">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between mb-3">
            <CardTitle className="text-xl font-semibold pr-2">{project.name}</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-3 flex-wrap">
            <div className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
              statusColors[project.status || 'active']
            }`}>
              {project.status || 'active'}
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(project.createdAt)}</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 flex-1 flex flex-col">
          {/* Stats */}
          {(project.requests !== undefined || project.storage !== undefined) && (
            <div className="grid grid-cols-2 gap-4">
              {project.requests !== undefined && (
                <div className="p-3 rounded-lg bg-background/50 border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Requests</span>
                  </div>
                  <p className="text-lg font-semibold">{formatNumber(project.requests)}</p>
                </div>
              )}
              {project.storage !== undefined && (
                <div className="p-3 rounded-lg bg-background/50 border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <HardDrive className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Storage</span>
                  </div>
                  <p className="text-lg font-semibold">{project.storage} GB</p>
                </div>
              )}
            </div>
          )}

          {/* API Key */}
          <div className="flex-1">
            <Label className="mb-2 block text-xs text-muted-foreground">API Key</Label>
            <div className="flex items-center gap-2">
              <code className="flex-1 px-3 py-2 rounded-lg bg-background/80 border border-border text-xs font-mono text-muted-foreground truncate">
                {project.apiKey.substring(0, 20)}...
              </code>
              <Button
                onClick={copyToClipboard}
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <Button
              asChild
              variant="outline"
              className="flex-1 text-sm"
            >
              <Link href={`/dashboard/project/${project.id}`} className="flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" />
                View
              </Link>
            </Button>
            <Button
              onClick={() => onDelete(project.id)}
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0 hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
