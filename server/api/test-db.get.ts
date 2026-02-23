import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    try {
        const [rows] = await pool.query('SHOW TABLES');
        const tables = rows.map((r: any) => Object.values(r)[0]);

        let users = [];
        let columns = [];

        if (tables.includes('admin_users')) {
            const [userRows] = await pool.query('SELECT * FROM admin_users');
            users = userRows;

            const [colRows] = await pool.query('SHOW COLUMNS FROM admin_users');
            columns = colRows;
        }

        return {
            status: 'success',
            database_config: {
                host: process.env.DB_HOST || 'localhost',
                user: process.env.DB_USER || 'root',
                database: process.env.DB_NAME || 'portfolio_db'
            },
            tables,
            admin_users_table: {
                exists: tables.includes('admin_users'),
                columns: columns,
                data: users
            }
        }
    } catch (error: any) {
        return {
            status: 'error',
            message: error.message,
            code: error.code
        }
    }
})
