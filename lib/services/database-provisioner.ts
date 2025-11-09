/**
 * Database Provisioning Service
 * Handles automatic database creation via Neon.tech API
 */

interface NeonProject {
  id: string
  name: string
  region_id: string
  created_at: string
}

interface NeonBranch {
  id: string
  name: string
  project_id: string
  created_at: string
}

interface NeonConnectionString {
  connection_uri: string
  host: string
  database: string
  user: string
  password: string
  port: number
}

export class DatabaseProvisioner {
  private apiKey: string
  private baseUrl = 'https://console.neon.tech/api/v2'

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.NEON_API_KEY || ''
    if (!this.apiKey) {
      throw new Error('NEON_API_KEY environment variable is required')
    }
  }

  /**
   * Get organization ID from Neon API
   */
  async getOrganizationId(): Promise<string> {
    // First, try to get it from environment variable
    if (process.env.NEON_ORG_ID) {
      return process.env.NEON_ORG_ID
    }

    try {
      // Use the correct endpoint: /users/me/organizations
      const response = await fetch(`${this.baseUrl}/users/me/organizations`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Accept': 'application/json',
        },
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Organizations API error:', errorText)
        throw new Error(`Failed to get organizations: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      const organizations = data.organizations || []
      
      if (organizations.length === 0) {
        throw new Error('No organizations found. Please create an organization in Neon console first.')
      }

      // Use the first organization
      return organizations[0].id
    } catch (error: any) {
      console.error('Get organization ID error:', error)
      throw new Error(`Failed to get organization ID: ${error.message}. You can set NEON_ORG_ID in .env.local to skip this step.`)
    }
  }

  /**
   * Create a new Neon project (which includes a database)
   */
  async createProject(projectName: string, region: string = 'aws-us-east-1'): Promise<{
    project: NeonProject
    branch: NeonBranch
    connection: NeonConnectionString
  }> {
    try {
      // Get organization ID first
      const orgId = await this.getOrganizationId()

      // Create project
      const projectResponse = await fetch(`${this.baseUrl}/projects`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project: {
            name: projectName,
            region_id: region,
            org_id: orgId,
          },
        }),
      })

      if (!projectResponse.ok) {
        const error = await projectResponse.json()
        throw new Error(`Failed to create Neon project: ${error.message || projectResponse.statusText}`)
      }

      const projectData = await projectResponse.json()
      const project = projectData.project

      // Get default branch (created automatically)
      const branchesResponse = await fetch(`${this.baseUrl}/projects/${project.id}/branches`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      if (!branchesResponse.ok) {
        throw new Error('Failed to get branches')
      }

      const branchesData = await branchesResponse.json()
      const branch = branchesData.branches.find((b: any) => b.name === 'main') || branchesData.branches[0]

      // Get connection string - with retry and better error handling
      let connectionString: NeonConnectionString
      try {
        connectionString = await this.getConnectionString(project.id, branch.id)
      } catch (error: any) {
        console.warn('Failed to get connection string immediately, will construct from project info:', error.message)
        // If connection string fetch fails, construct it from project/branch info
        // We'll need to get the endpoint/host from the project
        const projectDetailsResponse = await fetch(`${this.baseUrl}/projects/${project.id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Accept': 'application/json',
          },
        })

        if (projectDetailsResponse.ok) {
          const projectDetails = await projectDetailsResponse.json()
          const projectData = projectDetails.project
          
          // Try to construct connection string from available info
          // Neon projects typically have endpoints like: ep-xxx-xxx.region.aws.neon.tech
          if (projectData.default_branch_id || branch.id) {
            // Get endpoint details
            const endpointsResponse = await fetch(`${this.baseUrl}/projects/${project.id}/endpoints`, {
              method: 'GET',
              headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Accept': 'application/json',
              },
            })

            if (endpointsResponse.ok) {
              const endpointsData = await endpointsResponse.json()
              const endpoints = endpointsData.endpoints || []
              if (endpoints.length > 0) {
                const endpoint = endpoints[0]
                const host = endpoint.host || endpoint.endpoint_id
                if (host) {
                  // Construct basic connection string (user will need to get password from Neon console)
                  connectionString = {
                    connection_uri: `postgresql://${host}:5432/neondb?sslmode=require`,
                    host: host,
                    database: 'neondb',
                    user: 'neondb_owner',
                    password: '[GET_FROM_NEON_CONSOLE]',
                    port: 5432,
                  }
                } else {
                  throw new Error('Could not determine database host')
                }
              } else {
                throw new Error('No endpoints found for project')
              }
            } else {
              throw new Error('Could not fetch project endpoints')
            }
          } else {
            throw new Error('No branch ID available')
          }
        } else {
          throw new Error('Could not fetch project details')
        }
      }

      return {
        project,
        branch,
        connection: connectionString,
      }
    } catch (error: any) {
      console.error('Database provisioning error:', error)
      throw new Error(`Failed to provision database: ${error.message}`)
    }
  }

  /**
   * Get connection string for a branch
   */
  async getConnectionString(projectId: string, branchId: string): Promise<NeonConnectionString> {
    try {
      // Try the connection strings endpoint
      const response = await fetch(
        `${this.baseUrl}/projects/${projectId}/branches/${branchId}/connection_strings`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Accept': 'application/json',
          },
        }
      )

      if (response.ok) {
        const data = await response.json()
        
        // Try different response formats
        let uri = null
        if (data.connection_uris && Array.isArray(data.connection_uris) && data.connection_uris.length > 0) {
          uri = data.connection_uris[0].connection_uri || data.connection_uris[0]
        } else if (data.connection_uri) {
          uri = data.connection_uri
        } else if (data.connection_string) {
          uri = data.connection_string
        } else if (typeof data === 'string') {
          uri = data
        }

        if (uri) {
          return this.parseConnectionString(uri)
        }
      }

      // Fallback: Get endpoint and construct connection string
      console.warn('Connection strings endpoint failed, trying endpoints endpoint...')
      const endpointsResponse = await fetch(
        `${this.baseUrl}/projects/${projectId}/endpoints`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Accept': 'application/json',
          },
        }
      )

      if (endpointsResponse.ok) {
        const endpointsData = await endpointsResponse.json()
        const endpoints = endpointsData.endpoints || []
        
        if (endpoints.length > 0) {
          const endpoint = endpoints.find((e: any) => e.branch_id === branchId) || endpoints[0]
          const host = endpoint.host || endpoint.endpoint_id
          
          if (host) {
            // Get project details for database name
            const projectResponse = await fetch(
              `${this.baseUrl}/projects/${projectId}`,
              {
                method: 'GET',
                headers: {
                  'Authorization': `Bearer ${this.apiKey}`,
                  'Accept': 'application/json',
                },
              }
            )

            let databaseName = 'neondb'
            if (projectResponse.ok) {
              const projectData = await projectResponse.json()
              databaseName = projectData.project?.database_name || 'neondb'
            }

            // Construct connection string (password will need to be retrieved separately)
            // For now, return a format that user can complete
            return {
              connection_uri: `postgresql://neondb_owner@${host}:5432/${databaseName}?sslmode=require`,
              host: host,
              database: databaseName,
              user: 'neondb_owner',
              password: '[PASSWORD_FROM_NEON_CONSOLE]',
              port: 5432,
            }
          }
        }
      }

      throw new Error(`Failed to get connection string: ${response.status} ${response.statusText}`)
    } catch (error: any) {
      console.error('Get connection string error:', error)
      throw new Error(`Failed to get connection string: ${error.message}`)
    }
  }

  /**
   * Parse connection string URI into components
   */
  private parseConnectionString(uri: string): NeonConnectionString {
    try {
      // Parse URI: postgres://user:password@host:port/database
      const url = new URL(uri)
      
      return {
        connection_uri: uri,
        host: url.hostname,
        database: url.pathname.slice(1) || 'neondb',
        user: url.username || 'neondb_owner',
        password: url.password || '',
        port: parseInt(url.port) || 5432,
      }
    } catch (error: any) {
      // If URI parsing fails, try regex
      const match = uri.match(/postgres(?:ql)?:\/\/(?:([^:]+):([^@]+)@)?([^:\/]+)(?::(\d+))?\/([^?]+)/)
      if (match) {
        return {
          connection_uri: uri,
          host: match[3],
          database: match[5] || 'neondb',
          user: match[1] || 'neondb_owner',
          password: match[2] || '',
          port: parseInt(match[4]) || 5432,
        }
      }
      throw new Error(`Invalid connection string format: ${uri}`)
    }
  }

  /**
   * Delete a Neon project
   */
  async deleteProject(projectId: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/projects/${projectId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok && response.status !== 404) {
        throw new Error('Failed to delete Neon project')
      }
    } catch (error: any) {
      console.error('Delete project error:', error)
      throw new Error(`Failed to delete database: ${error.message}`)
    }
  }
}

/**
 * Mock provisioner for development/testing when Neon API key is not available
 */
export class MockDatabaseProvisioner {
  async createProject(projectName: string, region: string = 'aws-us-east-1'): Promise<{
    project: NeonProject
    branch: NeonBranch
    connection: NeonConnectionString
  }> {
    // Generate mock data
    const projectId = `proj_${Math.random().toString(36).substring(7)}`
    const branchId = `br_${Math.random().toString(36).substring(7)}`
    
    return {
      project: {
        id: projectId,
        name: projectName,
        region_id: region,
        created_at: new Date().toISOString(),
      },
      branch: {
        id: branchId,
        name: 'main',
        project_id: projectId,
        created_at: new Date().toISOString(),
      },
      connection: {
        connection_uri: `postgresql://user:password@ep-${projectId}.us-east-1.aws.neon.tech:5432/neondb`,
        host: `ep-${projectId}.us-east-1.aws.neon.tech`,
        database: 'neondb',
        user: 'user',
        password: 'password',
        port: 5432,
      },
    }
  }

  async getConnectionString(projectId: string, branchId: string): Promise<NeonConnectionString> {
    return {
      connection_uri: `postgresql://user:password@ep-${projectId}.us-east-1.aws.neon.tech:5432/neondb`,
      host: `ep-${projectId}.us-east-1.aws.neon.tech`,
      database: 'neondb',
      user: 'user',
      password: 'password',
      port: 5432,
    }
  }

  async deleteProject(projectId: string): Promise<void> {
    // Mock - no-op
  }
}

/**
 * Get the appropriate provisioner based on environment
 */
export function getDatabaseProvisioner(): DatabaseProvisioner | MockDatabaseProvisioner {
  if (process.env.NEON_API_KEY) {
    return new DatabaseProvisioner()
  }
  console.warn('⚠️  NEON_API_KEY not set, using mock provisioner')
  return new MockDatabaseProvisioner()
}

