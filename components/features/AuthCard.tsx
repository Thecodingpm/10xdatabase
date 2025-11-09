'use client'

import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export default function AuthCard() {
  const users = [
    { email: 's160198@gmail.com', blurred: false },
    { email: 'alex160198', blurred: false },
    { email: 'x234567@gmail.com', blurred: true },
    { email: 'mememaster000', blurred: true },
    { email: 'user@example.com', blurred: true },
    { email: 'dev123', blurred: false },
  ]

  return (
    <Card className="card-hover overflow-hidden relative group">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl">Authentication</CardTitle>
        </div>
        <CardDescription>
          Add user sign ups and logins, securing your data with Row Level Security.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* User List Animation */}
        <div className="grid grid-cols-2 gap-2">
          {users.map((user, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              className="relative"
            >
              <div className="h-8 bg-secondary/50 rounded border border-border/50 flex items-center px-2 overflow-hidden">
                {user.blurred ? (
                  <div className="flex items-center gap-2 w-full">
                    <div className="w-4 h-4 rounded-full bg-foreground/20" />
                    <div className="flex-1 h-3 bg-foreground/10 rounded" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 w-full">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="w-4 h-4 rounded-full bg-foreground/30"
                    />
                    <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

