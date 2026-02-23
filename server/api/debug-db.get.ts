import mysql from 'mysql2/promise';

export default defineEventHandler(async (event) => {
    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
    };

    const steps = [];

    try {
        // Step 1: Connect to server (no DB)
        const con = await mysql.createConnection(config);
        steps.push({ step: 'Connect to MySQL Server', status: 'Success' });

        // Step 2: Check Database
        const dbName = process.env.DB_NAME || 'portfolio_db';
        const [dbs] = await con.query('SHOW DATABASES LIKE ?', [dbName]);
        const dbExists = (dbs as any[]).length > 0;

        steps.push({
            step: `Check Database '${dbName}'`,
            status: dbExists ? 'Found' : 'Missing',
            details: dbExists ? 'Database exists' : 'Please create this database in phpMyAdmin'
        });

        await con.end();

        if (!dbExists) {
            return { success: false, steps, message: `Database '${dbName}' does not exist.` };
        }

        // Step 3: Connect to Database using app pool logic
        // We import the pool to test the actual application connection
        // But we can't easily import it here if it crashes on load. 
        // So we recreate the pool logic.
        const poolConfig = { ...config, database: dbName };
        const pool = mysql.createPool(poolConfig);

        steps.push({ step: 'Connect to Database Pool', status: 'Success' });

        // Step 4: Check Table
        const [tables] = await pool.query('SHOW TABLES LIKE ?', ['admin_users']);
        const tableExists = (tables as any[]).length > 0;

        steps.push({
            step: "Check Table 'admin_users'",
            status: tableExists ? 'Found' : 'Missing'
        });

        if (!tableExists) {
            await pool.end();
            return { success: false, steps, message: "Table 'admin_users' is missing." };
        }

        // Step 5: Check Users
        const [users] = await pool.query('SELECT id, username, password_hash FROM admin_users'); // Selecting password_hash to debug (be careful in prod)

        steps.push({
            step: 'Check Users',
            status: (users as any[]).length > 0 ? `Found ${(users as any[]).length} users` : 'No users found',
            data: users
        });

        await pool.end();

        return {
            success: true,
            steps,
            message: "Database connection looks good.",
            users: users
        };

    } catch (error: any) {
        return {
            success: false,
            steps,
            error: {
                message: error.message,
                code: error.code,
                errno: error.errno
            }
        };
    }
});
