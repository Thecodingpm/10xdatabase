'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  onClose: () => void
}

export default function Toast({ message, type = 'success', onClose }: ToastProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 300, scale: 0.8 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className={`fixed bottom-6 right-6 z-50 glass-strong rounded-lg p-4 shadow-neon-glow flex items-center gap-3 min-w-[300px] ${
          type === 'success' ? 'border-neon-green/50' : 'border-neon-pink/50'
        }`}
      >
        {type === 'success' ? (
          <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0" />
        ) : (
          <XCircle className="w-5 h-5 text-neon-pink flex-shrink-0" />
        )}
        <p className="flex-1 text-sm">{message}</p>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

