'use client'

import { motion } from 'framer-motion'
import { HardDrive, Image, FileText, Video } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function StorageCard() {
  const fileTypes = [
    { icon: Image, type: 'image', count: 3 },
    { icon: FileText, type: 'document', count: 3 },
    { icon: Video, type: 'video', count: 3 },
  ]

  return (
    <Card className="card-hover overflow-hidden relative group">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <HardDrive className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Storage</CardTitle>
        </div>
        <CardDescription>
          Store, organize, and serve large files, from videos to images.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* File Grid Animation */}
        <div className="grid grid-cols-3 gap-2">
          {fileTypes.map((fileType, typeIndex) =>
            Array.from({ length: fileType.count }).map((_, fileIndex) => {
              const index = typeIndex * 3 + fileIndex
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.1 }}
                  className="aspect-square bg-secondary/50 rounded border border-border/50 flex items-center justify-center"
                >
                  <fileType.icon className="w-4 h-4 text-muted-foreground" />
                </motion.div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}

