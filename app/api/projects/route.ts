import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/utils/auth'
import { getDatabaseProvisioner } from '@/lib/services/database-provisioner'
import { getMultiProviderProvisioner } from '@/lib/services/multi-provider-provisioner'

// Get all projects for a developer
export async function GET(request: NextRequest) {
  try {
    // Get token from cookie or header
    const token = request.cookies.get('access_token')?.value ||
                  request.headers.get('authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    // Handle both userId and developerId (for backward compatibility)
    const developerId = decoded.developerId || decoded.userId
    if (!developerId) {
      return NextResponse.json(
        { error: 'Invalid token format' },
        { status: 401 }
      )
    }

    // Get projects for this developer
    const result = await db.query(
      'SELECT id, name, region, plan, created_at FROM projects WHERE developer_id = $1 ORDER BY created_at DESC',
      [developerId]
    )

    // Format projects to match dashboard expectations
    const formattedProjects = result.rows.map(row => {
      // Format region for display
      const regionMap: Record<string, string> = {
        'us-east-1': 'AWS US East 1 (N. Virginia)',
        'us-east-2': 'AWS US East 2 (Ohio)',
        'us-west-2': 'AWS US West 2 (Oregon)',
        'eu-west-1': 'EU West (Ireland)',
        'ap-southeast-1': 'Asia Pacific (Singapore)',
      }

      return {
        id: row.id,
        name: row.name,
        region: regionMap[row.region] || row.region,
        createdAt: row.created_at,
        storage: 0, // Will be calculated later
        lastActive: row.created_at, // For now, use created_at
        branches: 1, // Default to 1 branch
      }
    })

    return NextResponse.json({
      projects: formattedProjects,
    })
  } catch (error) {
    console.error('Get projects error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Create a new project
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('access_token')?.value ||
                  request.headers.get('authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      console.error('Token verification failed - token may be expired or invalid')
      return NextResponse.json(
        { error: 'Invalid or expired token. Please login again.' },
        { status: 401 }
      )
    }

    // Handle both userId and developerId (for backward compatibility)
    const developerId = decoded.developerId || decoded.userId
    if (!developerId) {
      console.error('No developerId in token:', decoded)
      return NextResponse.json(
        { error: 'Invalid token format' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { name, region = 'us-east-1' } = body

    if (!name) {
      return NextResponse.json(
        { error: 'Project name is required' },
        { status: 400 }
      )
    }

    // Provision database first
    // Try multi-provider first (supports multiple accounts), fallback to single provider
    let databaseInfo = null
    try {
      const multiProvisioner = getMultiProviderProvisioner()
      const providers = multiProvisioner.getProviderStats()
      
      if (providers.length > 0) {
        // Use multi-provider system (supports multiple accounts)
        const result = await multiProvisioner.createDatabase(name, region)
        databaseInfo = {
          connection: result.connection,
          project: { id: result.projectId },
          branch: { id: result.branchId || '' },
        }
      } else {
        // Fallback to single provider
        const provisioner = getDatabaseProvisioner()
        const regionMap: Record<string, string> = {
          'us-east-1': 'aws-us-east-1',
          'us-east-2': 'aws-us-east-2',
          'us-west-2': 'aws-us-west-2',
          'eu-west-1': 'aws-eu-west-1',
          'ap-southeast-1': 'aws-ap-southeast-1',
        }
        const neonRegion = regionMap[region] || 'aws-us-east-1'
        
        databaseInfo = await provisioner.createProject(`${name}-${Date.now()}`, neonRegion)
      }
    } catch (error: any) {
      console.error('Database provisioning error:', error)
      // Continue with project creation even if database provisioning fails
      // The database can be provisioned later
    }

    // Create project
    const result = await db.query(
      `INSERT INTO projects (
        developer_id, name, region, 
        database_url, database_host, database_name, 
        database_user, database_password, database_port,
        neon_project_id, neon_branch_id
      )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id, name, region, plan, created_at, database_url, database_host`,
      [
        developerId, 
        name, 
        region,
        databaseInfo?.connection.connection_uri || null,
        databaseInfo?.connection.host || null,
        databaseInfo?.connection.database || null,
        databaseInfo?.connection.user || null,
        databaseInfo?.connection.password || null,
        databaseInfo?.connection.port || 5432,
        databaseInfo?.project.id || null,
        databaseInfo?.branch.id || null,
      ]
    )

    // Format project to match dashboard expectations
    const regionMap: Record<string, string> = {
      'us-east-1': 'AWS US East 1 (N. Virginia)',
      'us-east-2': 'AWS US East 2 (Ohio)',
      'us-west-2': 'AWS US West 2 (Oregon)',
      'eu-west-1': 'EU West (Ireland)',
      'ap-southeast-1': 'Asia Pacific (Singapore)',
    }

    return NextResponse.json({
      project: {
        id: result.rows[0].id,
        name: result.rows[0].name,
        region: regionMap[result.rows[0].region] || result.rows[0].region,
        createdAt: result.rows[0].created_at,
        storage: 0,
        lastActive: result.rows[0].created_at,
        branches: 1,
      },
    }, { status: 201 })
  } catch (error) {
    console.error('Create project error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

