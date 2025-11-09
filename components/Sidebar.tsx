'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  GitBranch,
  Puzzle,
  Shield,
  Settings,
  Menu, 
  X,
  ArrowLeftRight,
  Activity,
  FileCode,
  Table,
  RotateCcw,
  Eye,
  MessageSquare,
  ChevronLeft,
  Users,
  CreditCard
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const getProjectMenuItems = (projectId: string): Array<{ icon: any, label: string, path: string, exact?: boolean }> => [
  { icon: LayoutDashboard, label: 'Dashboard', path: `/dashboard/project/${projectId}`, exact: true },
  { icon: GitBranch, label: 'Branches', path: `/dashboard/project/${projectId}/branches` },
  { icon: Puzzle, label: 'Integrations', path: `/dashboard/project/${projectId}/integrations` },
  { icon: Shield, label: 'Auth', path: `/dashboard/project/${projectId}/auth` },
  { icon: Settings, label: 'Settings', path: `/dashboard/project/${projectId}/settings` },
]

const getBranchMenuItems = (projectId: string) => [
  { icon: LayoutDashboard, label: 'Overview', path: `/dashboard/project/${projectId}/overview` },
  { icon: ArrowLeftRight, label: 'Data API', path: `/dashboard/project/${projectId}/api` },
  { icon: Activity, label: 'Monitoring', path: `/dashboard/project/${projectId}/monitoring` },
  { icon: FileCode, label: 'SQL Editor', path: `/dashboard/project/${projectId}/sql` },
  { icon: Table, label: 'Tables', path: `/dashboard/project/${projectId}/tables` },
  { icon: RotateCcw, label: 'Backup & Restore', path: `/dashboard/project/${projectId}/backup` },
  { icon: Eye, label: 'Data Masking', path: `/dashboard/project/${projectId}/masking`, badge: 'Beta' },
]

const organizationMenuItems = [
  { icon: LayoutDashboard, label: 'Projects', path: '/dashboard' },
  { icon: Users, label: 'People', path: '/dashboard/people' },
  { icon: CreditCard, label: 'Billing', path: '/dashboard/billing' },
  { icon: Puzzle, label: 'Integrations', path: '/dashboard/integrations' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
]

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [selectedBranch, setSelectedBranch] = useState('main')
  const pathname = usePathname()
  
  // Check if we're on a project page and extract project ID
  const isProjectPage = pathname?.startsWith('/dashboard/project/')
  const projectId = isProjectPage ? pathname.split('/')[3] || '1' : '1'
  
  const projectMenuItems = getProjectMenuItems(projectId)
  const branchMenuItems = getBranchMenuItems(projectId)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass rounded-lg hover:bg-accent transition-colors"
      >
        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ 
          x: isMobileOpen || isOpen ? 0 : -300,
          width: isOpen ? 240 : 80 
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed left-0 top-0 h-full bg-card/90 backdrop-blur-xl z-50 hidden lg:block border-r border-border"
      >
        <div className="h-full flex flex-col p-4">
          {/* Logo */}
          <div className="flex items-center justify-between mb-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              className="text-xl font-bold whitespace-nowrap overflow-hidden"
            >
              {isOpen && '10xDatabase'}
            </motion.div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {isProjectPage ? (
            <>
              {/* PROJECT Section */}
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              className="mb-3"
            >
              {isOpen && (
                <div className="px-2 py-1 text-xs font-bold text-foreground uppercase tracking-wider">
                  PROJECT
                </div>
              )}
            </motion.div>
            <nav className="space-y-1">
              {projectMenuItems.map((item) => {
                const isActive = item.exact 
                  ? pathname === item.path
                  : pathname === item.path || pathname?.startsWith(item.path + '/')
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 group ${
                      isActive
                        ? 'bg-accent text-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-foreground' : ''}`} />
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isOpen ? 1 : 0 }}
                      className="whitespace-nowrap overflow-hidden text-sm"
                    >
                      {isOpen && item.label}
                    </motion.span>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* BRANCH Section */}
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 1 : 0 }}
              className="mb-3"
            >
              {isOpen && (
                <div className="px-2 py-1 text-xs font-bold text-foreground uppercase tracking-wider">
                  BRANCH
                </div>
              )}
            </motion.div>
            
            {isOpen ? (
              <div className="mb-3">
                <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                  <SelectTrigger className="w-full h-9 bg-background/50 border-border">
                    <div className="flex items-center gap-2">
                      <GitBranch className="w-4 h-4" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">main</SelectItem>
                    <SelectItem value="staging">staging</SelectItem>
                    <SelectItem value="development">development</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div className="mb-3 flex items-center justify-center">
                <GitBranch className="w-4 h-4 text-muted-foreground" />
              </div>
            )}

            <nav className="space-y-1">
              {branchMenuItems.map((item) => {
                const isActive = pathname === item.path
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 group ${
                      isActive
                        ? 'bg-accent text-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isOpen ? 1 : 0 }}
                      className="whitespace-nowrap overflow-hidden text-sm flex items-center gap-2"
                    >
                      {isOpen && (
                        <>
                          {item.label}
                          {item.badge && (
                            <span className="px-1.5 py-0.5 text-xs bg-purple-500/20 text-purple-400 rounded">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </motion.span>
                  </Link>
                )
              })}
            </nav>
          </div>
            </>
          ) : (
            <>
              {/* Organization Section */}
              <div className="mb-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isOpen ? 1 : 0 }}
                  className="mb-3"
                >
                  {isOpen && (
                    <div className="px-2 py-1 text-xs font-bold text-foreground uppercase tracking-wider">
                      ORGANIZATION
                    </div>
                  )}
                </motion.div>
                <nav className="space-y-1">
                  {organizationMenuItems.map((item) => {
                    const isActive = pathname === item.path || (item.path === '/dashboard' && pathname === '/dashboard')
                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 group ${
                          isActive
                            ? 'bg-accent text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                        }`}
                      >
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: isOpen ? 1 : 0 }}
                          className="whitespace-nowrap overflow-hidden text-sm"
                        >
                          {isOpen && item.label}
                        </motion.span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
            </>
          )}

          {/* Bottom Links */}
          <div className="mt-auto space-y-1 pt-4 border-t border-border">
            <Link
              href="/feedback"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300 group"
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpen ? 1 : 0 }}
                className="whitespace-nowrap overflow-hidden text-sm"
              >
                {isOpen && 'Feedback'}
              </motion.span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300 group w-full"
            >
              <ChevronLeft className={`w-4 h-4 flex-shrink-0 transition-transform ${isOpen ? '' : 'rotate-180'}`} />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpen ? 1 : 0 }}
                className="whitespace-nowrap overflow-hidden text-sm"
              >
                {isOpen && 'Collapse menu'}
              </motion.span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed left-0 top-0 h-full w-64 bg-card/90 backdrop-blur-xl z-50 border-r border-border"
          >
            <div className="h-full flex flex-col p-4 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div className="text-xl font-bold">10xDatabase</div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-accent"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isProjectPage ? (
                <>
                  {/* PROJECT Section */}
                  <div className="mb-6">
                <div className="px-2 py-1 text-xs font-bold text-foreground uppercase tracking-wider mb-3">
                  PROJECT
                </div>
                <nav className="space-y-1">
                  {projectMenuItems.map((item) => {
                    const isActive = item.exact 
                      ? pathname === item.path
                      : pathname === item.path || pathname?.startsWith(item.path + '/')
                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={() => setIsMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                          isActive
                            ? 'bg-accent text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>

              {/* BRANCH Section */}
              <div className="mb-6">
                <div className="px-2 py-1 text-xs font-bold text-foreground uppercase tracking-wider mb-3">
                  BRANCH
                </div>
                <div className="mb-3">
                  <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                    <SelectTrigger className="w-full h-9 bg-background/50 border-border">
                      <div className="flex items-center gap-2">
                        <GitBranch className="w-4 h-4" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">main</SelectItem>
                      <SelectItem value="staging">staging</SelectItem>
                      <SelectItem value="development">development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <nav className="space-y-1">
                  {branchMenuItems.map((item) => {
                    const isActive = pathname === item.path
                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={() => setIsMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                          isActive
                            ? 'bg-accent text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        <span className="flex items-center gap-2">
                          {item.label}
                          {item.badge && (
                            <span className="px-1.5 py-0.5 text-xs bg-purple-500/20 text-purple-400 rounded">
                              {item.badge}
                            </span>
                          )}
                        </span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
                </>
              ) : (
                <>
                  {/* Organization Section */}
                  <div className="mb-6">
                    <div className="px-2 py-1 text-xs font-bold text-foreground uppercase tracking-wider mb-3">
                      ORGANIZATION
                    </div>
                    <nav className="space-y-1">
                      {organizationMenuItems.map((item) => {
                        const isActive = pathname === item.path || (item.path === '/dashboard' && pathname === '/dashboard')
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            onClick={() => setIsMobileOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                              isActive
                                ? 'bg-accent text-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                            }`}
                          >
                            <item.icon className="w-4 h-4" />
                            <span>{item.label}</span>
                          </Link>
                        )
                      })}
                    </nav>
                  </div>
                </>
              )}

              <div className="mt-auto space-y-1 pt-4 border-t border-border">
                <Link
                  href="/feedback"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300 text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Feedback</span>
                </Link>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
