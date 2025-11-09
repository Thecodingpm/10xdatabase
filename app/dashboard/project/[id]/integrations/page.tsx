'use client'

import { motion } from 'framer-motion'
import { Puzzle, Github, Slack, Zap, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const integrations = [
  { id: '1', name: 'GitHub', icon: Github, description: 'Connect your GitHub repositories', connected: true },
  { id: '2', name: 'Slack', icon: Slack, description: 'Get notifications in Slack', connected: false },
  { id: '3', name: 'Zapier', icon: Zap, description: 'Automate workflows', connected: false },
]

export default function ProjectIntegrationsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Integrations</h1>
        <p className="text-muted-foreground">Connect tools and services for this project</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration, index) => {
          const Icon = integration.icon
          return (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <CardTitle className="text-lg">{integration.name}</CardTitle>
                    </div>
                    {integration.connected && (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{integration.description}</p>
                  <Button
                    variant={integration.connected ? 'outline' : 'default'}
                    className="w-full"
                  >
                    {integration.connected ? 'Manage' : 'Connect'}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

