import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    try {
        const [rows] = await pool.query("DESCRIBE projects");
        return { status: "success", columns: rows };
    } catch (error: any) {
        return { status: "error", message: error.message };
    }
})
