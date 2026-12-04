import mysql from 'mysql2/promise'
import type { Pool, PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise'

let pool: Pool | null = null

export function useDB(): Pool {
  if (pool) return pool

  const config = useRuntimeConfig()

  pool = mysql.createPool({
    host: process.env.DB_HOST || config.dbHost,
    port: Number(process.env.DB_PORT || config.dbPort),
    user: process.env.DB_USER || config.dbUser,
    password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : config.dbPassword,
    database: process.env.DB_NAME || config.dbName,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60000,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    connectTimeout: 5000,
    charset: 'utf8mb4',
    timezone: 'local',
  })

  return pool
}

export async function dbQuery<T = RowDataPacket[]>(
  sql: string,
  params: any[] = []
): Promise<T> {
  const db = useDB()
  try {
    const [rows] = await db.execute(sql, params)
    return rows as T
  } catch (error: any) {
    console.error(`[DB Query Error] ${error.code} - ${error.message}\nSQL: ${sql}`)
    throw error
  }
}

export async function dbExecute(
  sql: string,
  params: any[] = []
): Promise<ResultSetHeader> {
  const db = useDB()
  try {
    const [result] = await db.execute(sql, params)
    return result as ResultSetHeader
  } catch (error: any) {
    console.error(`[DB Execute Error] ${error.code} - ${error.message}\nSQL: ${sql}`)
    throw error
  }
}

export async function dbTransaction(
  callback: (connection: PoolConnection) => Promise<void>
): Promise<void> {
  const db = useDB()
  const connection = await db.getConnection()
  try {
    await connection.beginTransaction()
    await callback(connection)
    await connection.commit()
  } catch (error) {
    await connection.rollback()
    throw error
  } finally {
    connection.release()
  }
}

export function safeJsonParse<T>(val: any, fallback: T): T {
  if (val === null || val === undefined) return fallback
  if (typeof val === 'object') return val as T
  if (typeof val === 'string') {
    try {
      return JSON.parse(val) as T
    } catch {
      return fallback
    }
  }
  return fallback
}
