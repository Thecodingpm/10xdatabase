'use client'

import { motion } from 'framer-motion'
import { Database } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function DatabaseCard() {
  const tableRows = Array.from({ length: 5 }, (_, i) => i)

  return (
    <Card className="card-hover overflow-hidden relative group">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Database className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Postgres Database</CardTitle>
        </div>
        <CardDescription>
          Every project is a full Postgres database, the world's most trusted relational database.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-foreground">✓</span>
            <span className="text-muted-foreground">100% portable</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-foreground">✓</span>
            <span className="text-muted-foreground">Built-in Auth with RLS</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-foreground">✓</span>
            <span className="text-muted-foreground">Easy to extend</span>
          </div>
        </div>
        
        {/* Animated Database Table */}
        <div className="relative h-32 bg-secondary/30 rounded-lg overflow-hidden border border-border/50">
          <div className="absolute inset-0 p-2">
            {/* Table Header */}
            <div className="flex gap-1 mb-1">
              {['id', 'name', 'email'].map((col, i) => (
                <motion.div
                  key={col}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex-1 h-4 bg-foreground/10 rounded text-xs flex items-center px-1"
                />
              ))}
            </div>
            {/* Table Rows */}
            {tableRows.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex gap-1 mb-0.5"
              >
                {[1, 2, 3].map((cell) => (
                  <div
                    key={cell}
                    className="flex-1 h-3 bg-foreground/5 rounded"
                  />
                ))}
              </motion.div>
            ))}
          </div>
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

