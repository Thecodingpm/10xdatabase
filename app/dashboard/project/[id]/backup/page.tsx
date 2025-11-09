'use client'

import { motion } from 'framer-motion'
import { RotateCcw, Download, Clock, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const mockBackups = [
  { id: '1', name: 'Backup 2024-11-09', size: '2.4 GB', createdAt: '2024-11-09T10:00:00Z', status: 'completed' },
  { id: '2', name: 'Backup 2024-11-08', size: '2.3 GB', createdAt: '2024-11-08T10:00:00Z', status: 'completed' },
  { id: '3', name: 'Backup 2024-11-07', size: '2.2 GB', createdAt: '2024-11-07T10:00:00Z', status: 'completed' },
]

export default function BackupPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Backup & Restore</h1>
          <p className="text-muted-foreground">Manage database backups and restorations</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Backup
        </Button>
      </motion.div>

      <Card>
        <CardHeader>
          <CardTitle>Backup History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockBackups.map((backup, index) => (
              <motion.div
                key={backup.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium">{backup.name}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{backup.size}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(backup.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    Restore
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

