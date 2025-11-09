'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import ParticleBackground from '@/components/ParticleBackground'
import AbstractBackground from '@/components/AbstractBackground'
import Network3D from '@/components/Network3D'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import DatabaseCard from '@/components/features/DatabaseCard'
import AuthCard from '@/components/features/AuthCard'
import StorageCard from '@/components/features/StorageCard'
import RealtimeCard from '@/components/features/RealtimeCard'
import APICard from '@/components/features/APICard'
import VectorCard from '@/components/features/VectorCard'
import { Database, Shield, HardDrive, Key, Zap, Box, FileText, Code, Menu, Github, MessageCircle, Twitter, Linkedin, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const features = [
    { component: DatabaseCard },
    { component: AuthCard },
    { component: APICard },
    { component: StorageCard },
    { component: RealtimeCard },
    { component: VectorCard },
  ]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AbstractBackground />
      <ParticleBackground />
      
      {/* Navigation */}
      <nav className="relative z-50 px-6 md:px-8 py-4 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-semibold tracking-tight"
          >
            10xDatabase
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden md:flex items-center gap-6"
          >
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[500px] p-4 grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <NavigationMenuLink asChild>
                          <Link href="#features" className="block p-2 rounded-lg hover:bg-accent transition-colors group">
                            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                              <Database className="w-4 h-4" />
                              Database
                            </div>
                            <p className="text-xs text-muted-foreground">
                              PostgreSQL database with instant setup
                            </p>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link href="#features" className="block p-2 rounded-lg hover:bg-accent transition-colors group">
                            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                              <Shield className="w-4 h-4" />
                              Authentication
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Built-in auth with social providers
                            </p>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link href="#features" className="block p-2 rounded-lg hover:bg-accent transition-colors group">
                            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                              <HardDrive className="w-4 h-4" />
                              Storage
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Object storage with CDN
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                      <div className="space-y-3">
                        <NavigationMenuLink asChild>
                          <Link href="#features" className="block p-2 rounded-lg hover:bg-accent transition-colors group">
                            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                              <Key className="w-4 h-4" />
                              API Keys
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Secure API keys with role-based access
                            </p>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link href="#features" className="block p-2 rounded-lg hover:bg-accent transition-colors group">
                            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                              <Zap className="w-4 h-4" />
                              Realtime
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Real-time data synchronization
                            </p>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link href="#features" className="block p-2 rounded-lg hover:bg-accent transition-colors group">
                            <div className="flex items-center gap-2 text-sm font-semibold mb-1">
                              <Box className="w-4 h-4" />
                              Vector
                            </div>
                            <p className="text-xs text-muted-foreground">
                              ML-models for vector embeddings
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Developers</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-4 space-y-3">
                      <NavigationMenuLink asChild>
                        <Link href="/docs" className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent transition-colors">
                          <FileText className="w-4 h-4" />
                          <div>
                            <div className="text-sm font-semibold">Documentation</div>
                            <div className="text-xs text-muted-foreground">API reference and guides</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="/examples" className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent transition-colors">
                          <Code className="w-4 h-4" />
                          <div>
                            <div className="text-sm font-semibold">Examples</div>
                            <div className="text-xs text-muted-foreground">Code samples and tutorials</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="/sdk" className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent transition-colors">
                          <Code className="w-4 h-4" />
                          <div>
                            <div className="text-sm font-semibold">SDK & Libraries</div>
                            <div className="text-xs text-muted-foreground">Client libraries for all platforms</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[300px] p-4 space-y-2">
                      <NavigationMenuLink asChild>
                        <Link href="/solutions/startups" className="block p-2 rounded-lg hover:bg-accent transition-colors">
                          <div className="text-sm font-semibold">For Startups</div>
                          <div className="text-xs text-muted-foreground">Build and scale fast</div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="/solutions/enterprise" className="block p-2 rounded-lg hover:bg-accent transition-colors">
                          <div className="text-sm font-semibold">For Enterprise</div>
                          <div className="text-xs text-muted-foreground">Enterprise-grade infrastructure</div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="/solutions/agencies" className="block p-2 rounded-lg hover:bg-accent transition-colors">
                          <div className="text-sm font-semibold">For Agencies</div>
                          <div className="text-xs text-muted-foreground">White-label solutions</div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/pricing" className="px-4 py-2 text-sm font-medium hover:bg-accent rounded-md transition-colors">
                      Pricing
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/docs" className="px-4 py-2 text-sm font-medium hover:bg-accent rounded-md transition-colors">
                      Docs
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/blog" className="px-4 py-2 text-sm font-medium hover:bg-accent rounded-md transition-colors">
                      Blog
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-3 items-center"
          >
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="https://discord.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discord</span>
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>20.1k</span>
              </Link>
            </div>
            <Button asChild variant="ghost" size="sm" className="hidden md:flex">
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild variant="default" size="sm">
              <Link href="/dashboard">Sign Up</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/50 mt-4 pt-4 pb-4"
          >
            <div className="flex flex-col gap-2">
              <Link 
                href="/pricing" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-sm hover:bg-accent rounded-md transition-colors"
              >
                Pricing
              </Link>
              <Link 
                href="/docs" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-sm hover:bg-accent rounded-md transition-colors"
              >
                Docs
              </Link>
              <Link 
                href="/blog" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-sm hover:bg-accent rounded-md transition-colors"
              >
                Blog
              </Link>
              <Link 
                href="#features" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-sm hover:bg-accent rounded-md transition-colors"
              >
                Features
              </Link>
              <div className="border-t border-border/50 mt-2 pt-2">
                <Link 
                  href="/login" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-sm hover:bg-accent rounded-md transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative z-0 px-6 py-20 md:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight"
          >
            Features of tomorrow.
            <br />
            <span className="text-muted-foreground">Available today.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto font-light"
          >
            Build faster with the most advanced cloud backend platform. Everything you need, integrated seamlessly.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button asChild variant="default" size="lg" className="text-lg px-8 py-6">
              <Link href="/dashboard">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-center mb-4"
          >
            Everything You Need to Build Fast
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-muted-foreground mb-12"
          >
            Use one or all. Best of breed products. Integrated as a platform.
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const FeatureComponent = feature.component
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <FeatureComponent />
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* 3D Network Visualization Section */}
      <section className="relative z-10 px-6 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Advanced Vector Search Technology
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              The HNSW index algorithm streamlines performance, making high-dimensional vector search remarkably efficient. Power your AI apps with Postgres.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <Network3D />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12"
          >
            {[
              { label: 'RELIABLE', position: 'top-left' },
              { label: 'SCALABILITY', position: 'top-right' },
              { label: 'HIGH COMPATIBILITY', position: 'mid-left' },
              { label: 'BLAZINGLY FAST SEARCH', position: 'mid-right' },
              { label: 'WORKS WITH PGVECTOR', position: 'bottom-left' },
              { label: 'WORKS WITH LANGCHAIN', position: 'bottom-right' },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center md:text-left"
              >
                <div className="text-sm md:text-base text-muted-foreground font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-20 bg-background/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12 mb-12">
            {/* Product */}
            <div className="col-span-2">
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-semibold mb-4"
              >
                Product
              </motion.h3>
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-3"
              >
                <li>
                  <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Changelog
                  </Link>
                </li>
                <li>
                  <Link href="/integrations" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Integrations
                  </Link>
                </li>
              </motion.ul>
            </div>

            {/* Developers */}
            <div className="col-span-2">
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-semibold mb-4"
              >
                Developers
              </motion.h3>
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="space-y-3"
              >
                <li>
                  <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/examples" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Examples
                  </Link>
                </li>
                <li>
                  <Link href="/sdk" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    SDK & Libraries
                  </Link>
                </li>
                <li>
                  <Link href="/api-reference" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    API Reference
                  </Link>
                </li>
              </motion.ul>
            </div>

            {/* Company */}
            <div className="col-span-2">
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-semibold mb-4"
              >
                Company
              </motion.h3>
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-3"
              >
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </motion.ul>
            </div>
          </div>

          {/* Newsletter & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="border-t border-border/50 pt-8 mb-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex-1 max-w-md">
                <h4 className="text-sm font-semibold mb-2">Stay updated</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest updates, tutorials, and news delivered to your inbox.
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 bg-card/60 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                  <Button size="sm" className="shrink-0">
                    Subscribe
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold">Follow us</h4>
                <div className="flex gap-4">
                  <Link
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-lg border border-border hover:bg-accent transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </Link>
                  <Link
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-lg border border-border hover:bg-accent transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </Link>
                  <Link
                    href="https://discord.gg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-lg border border-border hover:bg-accent transition-colors"
                    aria-label="Discord"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </Link>
                  <Link
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-lg border border-border hover:bg-accent transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-sm text-muted-foreground">
              <p>© 2024 10xDatabase. All rights reserved.</p>
              <div className="flex gap-4">
                <Link href="/privacy" className="hover:text-foreground transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-foreground transition-colors">
                  Terms
                </Link>
                <Link href="/cookies" className="hover:text-foreground transition-colors">
                  Cookies
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Made with</span>
              <span className="text-red-500">♥</span>
              <span>for developers</span>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

