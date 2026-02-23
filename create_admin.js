import mysql from 'mysql2/promise';
import crypto from 'crypto';

async function createAdmin() {
    console.log('--- Creating Admin User ---');

    const config = {
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'portfolio_db'
    };

    try {
        const con = await mysql.createConnection(config);

        const username = 'admin';
        const password = 'password123';
        const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

        // Check if exists
        const [rows] = await con.query('SELECT * FROM admin_users WHERE username = ?', [username]);

        if (rows.length === 0) {
            console.log(`Creating user '${username}' with password '${password}'...`);
            await con.query(
                'INSERT INTO admin_users (username, password_hash) VALUES (?, ?)',
                [username, hashedPassword]
            );
            console.log('✅ User created successfully!');
        } else {
            console.log(`⚠️ User '${username}' already exists. Updating password...`);
            await con.query(
                'UPDATE admin_users SET password_hash = ? WHERE username = ?',
                [hashedPassword, username]
            );
            console.log('✅ Password updated successfully!');
        }

        console.log(`   New Hash: ${hashedPassword}`);

        await con.end();

    } catch (err) {
        console.error('❌ Error:', err.message);
    }
}

createAdmin();
