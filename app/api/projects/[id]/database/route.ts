import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/utils/auth'

/**
 * Get database connection info for a project
 */
export async function GET(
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
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const projectId = params.id

    // Get project with database info
    const result = await db.query(
      `SELECT 
        id, name, region,
        database_url, database_host, database_name,
        database_user, database_port, neon_project_id, neon_branch_id
      FROM projects 
      WHERE id = $1 AND developer_id = $2`,
      [projectId, decoded.developerId]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    const project = result.rows[0]

    // Format connection string for display
    let connectionString = null
    if (project.database_url) {
      connectionString = project.database_url
    } else if (project.database_host) {
      // Construct connection string from parts
      connectionString = `postgresql://${project.database_user}@${project.database_host}:${project.database_port || 5432}/${project.database_name}`
    }

    return NextResponse.json({
      database: {
        url: connectionString,
        host: project.database_host,
        name: project.database_name,
        user: project.database_user,
        port: project.database_port || 5432,
        neonProjectId: project.neon_project_id,
        neonBranchId: project.neon_branch_id,
        status: project.database_url ? 'active' : 'pending',
      },
    })
  } catch (error) {
    console.error('Get database info error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

