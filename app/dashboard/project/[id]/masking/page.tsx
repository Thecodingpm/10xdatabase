'use client'

import { motion } from 'framer-motion'
import { Eye, Shield, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function DataMaskingPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Data Masking</h1>
          <p className="text-muted-foreground">Protect sensitive data with masking rules</p>
        </div>
        <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
          Beta
        </Badge>
      </motion.div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-muted-foreground" />
            <CardTitle>About Data Masking</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Data masking helps protect sensitive information by replacing real data with anonymized values.
            This feature is currently in beta and may have limitations.
          </p>
          <Button>Get Started</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Masking Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Eye className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No masking rules configured</p>
            <Button className="mt-4">
              <Shield className="w-4 h-4 mr-2" />
              Create Masking Rule
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

