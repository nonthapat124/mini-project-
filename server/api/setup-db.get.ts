import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    const results = [];
    try {
        // 1. Check/Create Table
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS admin_users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        await pool.query(createTableQuery);
        results.push('Table admin_users checked/created');

        // 2. Check if user exists
        const [rows] = await pool.query('SELECT * FROM admin_users WHERE username = ?', ['admin']);

        if ((rows as any[]).length === 0) {
            // 3. Insert default user
            const crypto = await import('crypto');
            const password = 'password123';
            const hashedPassword = crypto.createHash('md5').update(password).digest('hex');
            await pool.query('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)', ['admin', hashedPassword]);
            results.push(`Default user "admin" created with password "${password}" (MD5 hashed: ${hashedPassword})`);
        } else {
            results.push('User "admin" already exists');
        }

        // 4. Verify what's in the DB
        const [allUsers] = await pool.query('SELECT * FROM admin_users');

        return {
            status: 'success',
            messages: results,
            current_users: allUsers,
            instruction: 'Try logging in with username: "admin" and password: "password123"'
        }

    } catch (error: any) {
        return {
            status: 'error',
            message: error.message,
            stack: error.stack
        }
    }
})
