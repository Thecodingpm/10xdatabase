/**
 * Multi-Provider Database Provisioning Service
 * Supports multiple providers and accounts to maximize free storage
 * 
 * Strategy:
 * - Neon: 0.5 GB/project × 20 projects = 10 GB per account
 * - Supabase: 500 MB/project × 2 projects = 1 GB per account  
 * - Aiven: 5 GB per account
 * - Total: ~16 GB per set of accounts
 * 
 * Use multiple accounts to reach 20-30 GB
 */

import { DatabaseProvisioner } from './database-provisioner'

export type ProviderType = 'neon' | 'supabase' | 'aiven' | 'railway'

export interface ProviderConfig {
  type: ProviderType
  apiKey: string
  name: string
  maxProjects?: number
  storagePerProject?: number // in GB
  currentUsage?: number
}

export interface ProvisionResult {
  provider: ProviderType
  accountName: string
  connection: {
    connection_uri: string
    host: string
    database: string
    user: string
    password: string
    port: number
  }
  projectId: string
  branchId?: string
}

export class MultiProviderProvisioner {
  private providers: ProviderConfig[] = []
  private usageTracker: Map<string, number> = new Map()

  constructor() {
    this.loadProviders()
  }

  /**
   * Load providers from environment variables
   * Supports multiple accounts per provider
   */
  private loadProviders() {
    // Neon accounts (can have multiple)
    const neonKeys = this.parseMultiEnv('NEON_API_KEY')
    neonKeys.forEach((key, index) => {
      this.providers.push({
        type: 'neon',
        apiKey: key,
        name: `Neon Account ${index + 1}`,
        maxProjects: 20,
        storagePerProject: 0.5, // GB
        currentUsage: 0,
      })
    })

    // Supabase accounts
    const supabaseKeys = this.parseMultiEnv('SUPABASE_API_KEY')
    supabaseKeys.forEach((key, index) => {
      this.providers.push({
        type: 'supabase',
        apiKey: key,
        name: `Supabase Account ${index + 1}`,
        maxProjects: 2,
        storagePerProject: 0.5, // GB
        currentUsage: 0,
      })
    })

    // Aiven accounts
    const aivenKeys = this.parseMultiEnv('AIVEN_API_KEY')
    aivenKeys.forEach((key, index) => {
      this.providers.push({
        type: 'aiven',
        apiKey: key,
        name: `Aiven Account ${index + 1}`,
        maxProjects: 1,
        storagePerProject: 5, // GB
        currentUsage: 0,
      })
    })

    // Railway accounts
    const railwayKeys = this.parseMultiEnv('RAILWAY_API_KEY')
    railwayKeys.forEach((key, index) => {
      this.providers.push({
        type: 'railway',
        apiKey: key,
        name: `Railway Account ${index + 1}`,
        maxProjects: 5,
        storagePerProject: 1, // GB (approximate)
        currentUsage: 0,
      })
    })
  }

  /**
   * Parse multiple environment variables
   * Supports: NEON_API_KEY, NEON_API_KEY_2, NEON_API_KEY_3, etc.
   */
  private parseMultiEnv(baseName: string): string[] {
    const keys: string[] = []
    
    // Check base name
    const baseKey = process.env[baseName]
    if (baseKey) keys.push(baseKey)

    // Check numbered variants
    for (let i = 2; i <= 10; i++) {
      const key = process.env[`${baseName}_${i}`]
      if (key) keys.push(key)
    }

    return keys
  }

  /**
   * Get the best available provider
   * Prioritizes providers with available capacity
   */
  private getBestProvider(): ProviderConfig | null {
    // Filter providers with available capacity
    const available = this.providers.filter(p => {
      const usage = this.usageTracker.get(p.name) || 0
      const maxProjects = p.maxProjects || 0
      return usage < maxProjects
    })

    if (available.length === 0) {
      return null
    }

    // Sort by available capacity (descending)
    available.sort((a, b) => {
      const aUsage = this.usageTracker.get(a.name) || 0
      const bUsage = this.usageTracker.get(b.name) || 0
      const aAvailable = (a.maxProjects || 0) - aUsage
      const bAvailable = (b.maxProjects || 0) - bUsage
      return bAvailable - aAvailable
    })

    return available[0]
  }

  /**
   * Create a database using the best available provider
   */
  async createDatabase(projectName: string, region: string = 'us-east-1'): Promise<ProvisionResult> {
    const provider = this.getBestProvider()

    if (!provider) {
      throw new Error('No available database providers. All accounts are at capacity.')
    }

    try {
      let result: ProvisionResult

      switch (provider.type) {
        case 'neon':
          result = await this.createNeonDatabase(provider, projectName, region)
          break
        case 'supabase':
          result = await this.createSupabaseDatabase(provider, projectName, region)
          break
        case 'aiven':
          result = await this.createAivenDatabase(provider, projectName, region)
          break
        case 'railway':
          result = await this.createRailwayDatabase(provider, projectName, region)
          break
        default:
          throw new Error(`Unsupported provider: ${provider.type}`)
      }

      // Track usage
      const currentUsage = this.usageTracker.get(provider.name) || 0
      this.usageTracker.set(provider.name, currentUsage + 1)

      return result
    } catch (error: any) {
      console.error(`Failed to create database with ${provider.name}:`, error)
      // Try next provider
      const nextProvider = this.providers.find(p => 
        p.name !== provider.name && 
        (this.usageTracker.get(p.name) || 0) < (p.maxProjects || 0)
      )
      
      if (nextProvider) {
        console.log(`Retrying with ${nextProvider.name}...`)
        return this.createDatabase(projectName, region)
      }
      
      throw error
    }
  }

  /**
   * Create database via Neon
   */
  private async createNeonDatabase(
    provider: ProviderConfig,
    projectName: string,
    region: string
  ): Promise<ProvisionResult> {
    const neonProvisioner = new DatabaseProvisioner(provider.apiKey)
    const regionMap: Record<string, string> = {
      'us-east-1': 'aws-us-east-1',
      'us-east-2': 'aws-us-east-2',
      'us-west-2': 'aws-us-west-2',
      'eu-west-1': 'aws-eu-west-1',
    }
    const neonRegion = regionMap[region] || 'aws-us-east-1'

    const result = await neonProvisioner.createProject(`${projectName}-${Date.now()}`, neonRegion)

    return {
      provider: 'neon',
      accountName: provider.name,
      connection: result.connection,
      projectId: result.project.id,
      branchId: result.branch.id,
    }
  }

  /**
   * Create database via Supabase
   */
  private async createSupabaseDatabase(
    provider: ProviderConfig,
    projectName: string,
    region: string
  ): Promise<ProvisionResult> {
    // Supabase API implementation
    // TODO: Implement Supabase API integration
    throw new Error('Supabase integration not yet implemented')
  }

  /**
   * Create database via Aiven
   */
  private async createAivenDatabase(
    provider: ProviderConfig,
    projectName: string,
    region: string
  ): Promise<ProvisionResult> {
    // Aiven API implementation
    // TODO: Implement Aiven API integration
    throw new Error('Aiven integration not yet implemented')
  }

  /**
   * Create database via Railway
   */
  private async createRailwayDatabase(
    provider: ProviderConfig,
    projectName: string,
    region: string
  ): Promise<ProvisionResult> {
    // Railway API implementation
    // TODO: Implement Railway API integration
    throw new Error('Railway integration not yet implemented')
  }

  /**
   * Get total available storage across all providers
   */
  getTotalAvailableStorage(): number {
    return this.providers.reduce((total, provider) => {
      const maxProjects = provider.maxProjects || 0
      const storagePerProject = provider.storagePerProject || 0
      return total + (maxProjects * storagePerProject)
    }, 0)
  }

  /**
   * Get current usage across all providers
   */
  getCurrentUsage(): number {
    return Array.from(this.usageTracker.values()).reduce((sum, usage) => sum + usage, 0)
  }

  /**
   * Get provider statistics
   */
  getProviderStats() {
    return this.providers.map(provider => {
      const usage = this.usageTracker.get(provider.name) || 0
      const maxProjects = provider.maxProjects || 0
      const storagePerProject = provider.storagePerProject || 0
      
      return {
        name: provider.name,
        type: provider.type,
        used: usage,
        max: maxProjects,
        available: maxProjects - usage,
        totalStorage: maxProjects * storagePerProject,
        usedStorage: usage * storagePerProject,
        availableStorage: (maxProjects - usage) * storagePerProject,
      }
    })
  }
}

/**
 * Get the multi-provider provisioner instance
 */
let provisionerInstance: MultiProviderProvisioner | null = null

export function getMultiProviderProvisioner(): MultiProviderProvisioner {
  if (!provisionerInstance) {
    provisionerInstance = new MultiProviderProvisioner()
  }
  return provisionerInstance
}

