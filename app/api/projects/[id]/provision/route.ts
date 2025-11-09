import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/utils/auth'
import { getDatabaseProvisioner } from '@/lib/services/database-provisioner'

/**
 * Manually provision database for a project
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
      console.error('Token verification failed - token may be expired or invalid')
      return NextResponse.json(
        { 
          error: 'Invalid or expired token. Please login again.',
          code: 'TOKEN_EXPIRED'
        },
        { status: 401 }
      )
    }

    const developerId = decoded.developerId || decoded.userId
    if (!developerId) {
      return NextResponse.json(
        { error: 'Invalid token format' },
        { status: 401 }
      )
    }

    const projectId = params.id

    // Get project info
    const projectResult = await db.query(
      'SELECT id, name, region FROM projects WHERE id = $1 AND developer_id = $2',
      [projectId, developerId]
    )

    if (projectResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    const project = projectResult.rows[0]

    // Check if database already exists
    const existingDb = await db.query(
      'SELECT database_url FROM projects WHERE id = $1 AND database_url IS NOT NULL',
      [projectId]
    )

    if (existingDb.rows.length > 0 && existingDb.rows[0].database_url) {
      return NextResponse.json(
        { error: 'Database already provisioned' },
        { status: 400 }
      )
    }

    // Provision database
    let databaseInfo = null
    try {
      // Try single provider first (simpler, more reliable)
      const provisioner = getDatabaseProvisioner()
      const regionMap: Record<string, string> = {
        'us-east-1': 'aws-us-east-1',
        'us-east-2': 'aws-us-east-2',
        'us-west-2': 'aws-us-west-2',
        'eu-west-1': 'aws-eu-west-1',
        'ap-southeast-1': 'aws-ap-southeast-1',
      }
      const neonRegion = regionMap[project.region] || 'aws-us-east-1'
      
      databaseInfo = await provisioner.createProject(`${project.name}-${Date.now()}`, neonRegion)

      // Update project with database info
      await db.query(
        `UPDATE projects SET
          database_url = $1,
          database_host = $2,
          database_name = $3,
          database_user = $4,
          database_password = $5,
          database_port = $6,
          neon_project_id = $7,
          neon_branch_id = $8
        WHERE id = $9`,
        [
          databaseInfo.connection.connection_uri,
          databaseInfo.connection.host,
          databaseInfo.connection.database,
          databaseInfo.connection.user,
          databaseInfo.connection.password,
          databaseInfo.connection.port,
          databaseInfo.project.id,
          databaseInfo.branch?.id || '',
          projectId,
        ]
      )

      return NextResponse.json({
        success: true,
        message: 'Database provisioned successfully',
        database: {
          url: databaseInfo.connection.connection_uri,
          host: databaseInfo.connection.host,
          name: databaseInfo.connection.database,
          user: databaseInfo.connection.user,
          port: databaseInfo.connection.port,
        },
      })
    } catch (error: any) {
      console.error('Database provisioning error:', error)
      return NextResponse.json(
        { 
          error: 'Failed to provision database',
          message: error.message || 'Unknown error',
        },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Provision database error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

