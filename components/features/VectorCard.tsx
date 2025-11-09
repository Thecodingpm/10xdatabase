'use client'

import { motion } from 'framer-motion'
import { Box } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function VectorCard() {
  return (
    <Card className="card-hover overflow-hidden relative group">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Box className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Vector</CardTitle>
        </div>
        <CardDescription>
          Integrate your favorite ML-models to store, index and search vector embeddings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative h-32 flex items-center justify-center perspective-1000">
          {/* 3D Cube Wireframe */}
          <motion.div
            animate={{ rotateY: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="relative w-16 h-16"
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            {/* Cube faces */}
            {[
              { rotate: 'rotateY(0deg)', translateZ: '8px', className: 'border-t border-r border-l' },
              { rotate: 'rotateY(90deg)', translateZ: '8px', className: 'border-t border-r border-b' },
              { rotate: 'rotateY(180deg)', translateZ: '8px', className: 'border-b border-l border-r' },
              { rotate: 'rotateY(-90deg)', translateZ: '8px', className: 'border-t border-l border-b' },
              { rotate: 'rotateX(90deg)', translateZ: '8px', className: 'border-t border-l border-r border-b' },
              { rotate: 'rotateX(-90deg)', translateZ: '8px', className: 'border-t border-l border-r border-b' },
            ].map((face, i) => (
              <div
                key={i}
                className={`absolute w-16 h-16 border-border/30 ${face.className}`}
                style={{
                  transform: `${face.rotate} translateZ(${face.translateZ})`,
                }}
              />
            ))}
          </motion.div>
          
          {/* Floating Dots */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const radius = 40
            return (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-foreground/20"
                initial={{
                  x: Math.cos(angle) * radius,
                  y: Math.sin(angle) * radius,
                  opacity: 0,
                }}
                animate={{
                  x: Math.cos(angle) * radius,
                  y: Math.sin(angle) * radius,
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            )
          })}
        </div>
        
        {/* Integration Logos */}
        <div className="flex items-center justify-center gap-4 mt-4">
          {['OpenAI', 'Hugging Face'].map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="px-3 py-1.5 bg-secondary/30 rounded text-xs border border-border/50"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

