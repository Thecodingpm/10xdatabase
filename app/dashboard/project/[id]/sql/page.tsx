'use client'

import { motion } from 'framer-motion'
import { FileCode, Play, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

export default function SQLEditorPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">SQL Editor</h1>
          <p className="text-muted-foreground">Run SQL queries against your database</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button>
            <Play className="w-4 h-4 mr-2" />
            Run Query
          </Button>
        </div>
      </motion.div>

      <Card>
        <CardHeader>
          <CardTitle>Query Editor</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="SELECT * FROM users LIMIT 10;"
            className="font-mono min-h-[300px]"
            defaultValue="SELECT * FROM users LIMIT 10;"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-muted/20">
            <p className="text-muted-foreground">Run a query to see results</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

