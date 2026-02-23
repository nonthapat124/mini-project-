import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    try {
        await pool.query('ALTER TABLE projects MODIFY COLUMN image VARCHAR(2048)')
        return { status: 'success', message: 'Database schema updated: image column size increased to 2048' }
    } catch (error: any) {
        return { status: 'error', message: error.message }
    }
})
