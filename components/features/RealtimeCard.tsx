'use client'

import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function RealtimeCard() {
  return (
    <Card className="card-hover overflow-hidden relative group">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Realtime</CardTitle>
        </div>
        <CardDescription>
          Build multiplayer experiences with real-time data synchronization.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative h-32">
          {/* Grid Pattern Background */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="realtime-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="1" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#realtime-grid)" />
            </svg>
          </div>
          
          {/* Animated Chat Bubbles */}
          <div className="absolute inset-0 flex items-center justify-center gap-4">
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2, duration: 0.3 }}
                className="relative"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  className="w-12 h-12 rounded-full bg-secondary border-2 border-border flex items-center justify-center"
                >
                  <div className="flex gap-1">
                    {[0, 1, 2].map((dot) => (
                      <motion.div
                        key={dot}
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: dot * 0.1 + i * 0.3,
                        }}
                        className="w-1.5 h-1.5 rounded-full bg-foreground/40"
                      />
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
          
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full">
            <motion.line
              x1="30%"
              y1="50%"
              x2="70%"
              y2="50%"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

