'use client'

import { motion } from 'framer-motion'
import { Key, Terminal } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function APICard() {
  const codeLines = [
    '$ 10xdb functions serve',
    '> Starting API server...',
    '> Ready on port 3000',
  ]

  return (
    <Card className="card-hover overflow-hidden relative group">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Key className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Edge Functions</CardTitle>
        </div>
        <CardDescription>
          Easily write custom code without deploying or scaling servers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Terminal Animation */}
        <div className="bg-secondary/30 rounded-lg border border-border/50 p-3 font-mono text-xs">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="mb-1 text-muted-foreground"
            >
              {line}
            </motion.div>
          ))}
        </div>
        
        {/* Network Diagram */}
        <div className="mt-4 relative h-20">
          <svg className="w-full h-full" viewBox="0 0 200 80">
            {/* Nodes */}
            {[
              { x: 30, y: 40, delay: 0.3 },
              { x: 100, y: 20, delay: 0.4 },
              { x: 100, y: 60, delay: 0.5 },
              { x: 170, y: 40, delay: 0.6 },
            ].map((node, i) => (
              <motion.circle
                key={i}
                cx={node.x}
                cy={node.y}
                r="4"
                fill="currentColor"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.3, scale: 1 }}
                transition={{ delay: node.delay, duration: 0.3 }}
              />
            ))}
            
            {/* Connection Lines */}
            {[
              { x1: 30, y1: 40, x2: 100, y2: 20 },
              { x1: 30, y1: 40, x2: 100, y2: 60 },
              { x1: 100, y1: 20, x2: 170, y2: 40 },
              { x1: 100, y1: 60, x2: 170, y2: 40 },
            ].map((line, i) => (
              <motion.line
                key={i}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
              />
            ))}
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

