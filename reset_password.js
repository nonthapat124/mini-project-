import mysql from 'mysql2/promise';
import crypto from 'crypto';

async function reset() {
    console.log('--- Resetting Password ---');

    const config = {
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'portfolio_db'
    };

    try {
        const con = await mysql.createConnection(config);

        const username = 'cmp';
        const newPassword = 'password123';
        const newHash = crypto.createHash('md5').update(newPassword).digest('hex');

        console.log(`Updating password for user '${username}' to '${newPassword}'...`);

        const [result] = await con.query(
            'UPDATE admin_users SET password_hash = ? WHERE username = ?',
            [newHash, username]
        );

        if (result.affectedRows > 0) {
            console.log('✅ Password updated successfully!');
            console.log(`   New Hash: ${newHash}`);
        } else {
            console.log(`❌ User '${username}' not found. Creating it...`);
            await con.query(
                'INSERT INTO admin_users (username, password_hash) VALUES (?, ?)',
                [username, newHash]
            );
            console.log('✅ User created successfully!');
        }

        await con.end();

    } catch (err) {
        console.error('❌ Error:', err.message);
    }
}

reset();
