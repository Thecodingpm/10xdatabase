'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface Node {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  connections: number[]
}

interface Particle {
  x: number
  y: number
  targetX: number
  targetY: number
  progress: number
  speed: number
  nodeIndex: number
  targetNodeIndex: number
}

export default function Network3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight || 600
    }
    setCanvasSize()

    // Create nodes in a hierarchical structure
    const nodes: Node[] = []
    const numNodes = 35
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2

    // Central hub
    nodes.push({
      x: centerX,
      y: centerY,
      radius: 8,
      vx: 0,
      vy: 0,
      connections: [],
    })

    // Create nodes in concentric circles
    const layers = [
      { count: 6, radius: 80 },
      { count: 12, radius: 160 },
      { count: 16, radius: 240 },
    ]

    let nodeIndex = 1
    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        const angle = (i / layer.count) * Math.PI * 2
        const x = centerX + Math.cos(angle) * layer.radius
        const y = centerY + Math.sin(angle) * layer.radius

        nodes.push({
          x,
          y,
          radius: 3 + Math.random() * 2,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          connections: [],
        })
        nodeIndex++
      }
    })

    // Create connections (hierarchical)
    nodes.forEach((node, i) => {
      if (i === 0) {
        // Connect central hub to first layer
        for (let j = 1; j <= layers[0].count; j++) {
          node.connections.push(j)
        }
      } else if (i <= layers[0].count) {
        // First layer connects to second layer
        const connectionsPerNode = Math.floor(layers[1].count / layers[0].count)
        const startIdx = layers[0].count + 1
        for (let j = 0; j < connectionsPerNode; j++) {
          const targetIdx = startIdx + (i - 1) * connectionsPerNode + j
          if (targetIdx < nodes.length) {
            node.connections.push(targetIdx)
          }
        }
      } else if (i <= layers[0].count + layers[1].count) {
        // Second layer connects to third layer
        const connectionsPerNode = Math.floor(layers[2].count / layers[1].count)
        const startIdx = layers[0].count + layers[1].count + 1
        const relativeIdx = i - layers[0].count - 1
        for (let j = 0; j < connectionsPerNode; j++) {
          const targetIdx = startIdx + relativeIdx * connectionsPerNode + j
          if (targetIdx < nodes.length) {
            node.connections.push(targetIdx)
          }
        }
      }
    })

    // Create particles that flow along connections
    const particles: Particle[] = []
    const maxParticles = 40

    function createParticle() {
      const sourceNode = Math.floor(Math.random() * nodes.length)
      const node = nodes[sourceNode]
      if (node.connections.length === 0) return null

      const targetIdx = node.connections[Math.floor(Math.random() * node.connections.length)]
      const targetNode = nodes[targetIdx]

      return {
        x: node.x,
        y: node.y,
        targetX: targetNode.x,
        targetY: targetNode.y,
        progress: 0,
        speed: 0.008 + Math.random() * 0.004,
        nodeIndex: sourceNode,
        targetNodeIndex: targetIdx,
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      const particle = createParticle()
      if (particle) {
        particle.progress = Math.random() // Start at random positions
        particles.push(particle)
      }
    }

    let time = 0

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      time += 0.01

      // Update nodes with subtle floating motion
      nodes.forEach((node, i) => {
        if (i === 0) return // Don't move central hub

        node.x += node.vx
        node.y += node.vy

        // Keep nodes in bounds with gentle bounce
        const distFromCenter = Math.sqrt(
          Math.pow(node.x - centerX, 2) + Math.pow(node.y - centerY, 2)
        )
        const maxDist = 280

        if (distFromCenter > maxDist) {
          const angle = Math.atan2(node.y - centerY, node.x - centerX)
          node.x = centerX + Math.cos(angle) * maxDist
          node.y = centerY + Math.sin(angle) * maxDist
          node.vx *= -0.5
          node.vy *= -0.5
        }

        // Add subtle drift
        node.vx += (Math.random() - 0.5) * 0.02
        node.vy += (Math.random() - 0.5) * 0.02

        // Damping
        node.vx *= 0.98
        node.vy *= 0.98
      })

      // Draw connections with gradient
      nodes.forEach((node, i) => {
        node.connections.forEach((targetIdx) => {
          const target = nodes[targetIdx]
          if (!target) return

          const gradient = ctx.createLinearGradient(node.x, node.y, target.x, target.y)
          gradient.addColorStop(0, 'rgba(255, 255, 255, 0.15)')
          gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.25)')
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0.15)')

          ctx.beginPath()
          ctx.moveTo(node.x, node.y)
          ctx.lineTo(target.x, target.y)
          ctx.strokeStyle = gradient
          ctx.lineWidth = 0.8
          ctx.stroke()
        })
      })

      // Update and draw particles
      particles.forEach((particle, idx) => {
        particle.progress += particle.speed

        if (particle.progress >= 1) {
          // Particle reached target, create new one
          const newParticle = createParticle()
          if (newParticle) {
            particles[idx] = newParticle
            particle = newParticle
          } else {
            particle.progress = 0
            particle.x = nodes[particle.nodeIndex].x
            particle.y = nodes[particle.nodeIndex].y
          }
        } else {
          // Interpolate position
          const source = nodes[particle.nodeIndex]
          const target = nodes[particle.targetNodeIndex]
          if (source && target) {
            particle.x = source.x + (target.x - source.x) * particle.progress
            particle.y = source.y + (target.y - source.y) * particle.progress
          }
        }

        // Draw particle with glow
        const size = 2 + Math.sin(time * 5 + idx) * 0.5
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          size * 3
        )
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.5)')
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255, 255, 255, 1)'
        ctx.fill()
      })

      // Draw nodes
      nodes.forEach((node, i) => {
        if (i === 0) {
          // Central hub with pulsing glow
          const pulse = 1 + Math.sin(time * 2) * 0.2
          const gradient = ctx.createRadialGradient(
            node.x,
            node.y,
            0,
            node.x,
            node.y,
            node.radius * pulse * 4
          )
          gradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)')
          gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)')
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')

          ctx.beginPath()
          ctx.arc(node.x, node.y, node.radius * pulse * 4, 0, Math.PI * 2)
          ctx.fillStyle = gradient
          ctx.fill()
        }

        // Node circle
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = i === 0 ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.7)'
        ctx.fill()

        // Outer ring
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius + 1, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      setCanvasSize()
      // Recalculate node positions
      nodes.forEach((node, i) => {
        if (i === 0) {
          node.x = canvas.width / 2
          node.y = canvas.height / 2
        } else {
          // Recalculate based on new canvas size
          const dist = Math.sqrt(Math.pow(node.x - centerX, 2) + Math.pow(node.y - centerY, 2))
          const angle = Math.atan2(node.y - centerY, node.x - centerX)
          node.x = canvas.width / 2 + Math.cos(angle) * dist
          node.y = canvas.height / 2 + Math.sin(angle) * dist
        }
      })
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative w-full h-[400px] md:h-[600px] bg-transparent rounded-xl overflow-hidden border border-border/50"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ imageRendering: 'auto' }}
      />
    </motion.div>
  )
}
