import mysql from 'mysql2/promise';
import crypto from 'crypto';

async function check() {
    console.log('--- Starting Standalone DB Check ---');

    // config matches server/utils/db.ts default
    const config = {
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'portfolio_db'
    };

    try {
        console.log(`Attempting to connect to ${config.host} as ${config.user}...`);
        const con = await mysql.createConnection(config);
        console.log('✅ Connection Successful!');

        console.log(`Checking database '${config.database}'...`);

        // Check Admin Users
        console.log("Querying 'admin_users' table...");
        const [rows] = await con.query('SELECT * FROM admin_users');
        const users = rows;

        console.log(`Found ${users.length} users:`);
        users.forEach(u => {
            console.log(`- ID: ${u.id}, Username: ${u.username}, Hash: ${u.password_hash}`);

            // Test hash match
            const testPass = 'password123';
            const testHash = crypto.createHash('md5').update(testPass).digest('hex');

            if (u.password_hash === testHash) {
                console.log(`  ✅ Password for this user MATCHES 'password123' (MD5: ${testHash})`);
            } else {
                console.log(`  ❌ Password does NOT match 'password123'`);
                console.log(`     Expected Hash: ${testHash}`);
                console.log(`     Actual Hash:   ${u.password_hash}`);
            }
        });

        await con.end();

    } catch (err) {
        console.error('❌ Error:', err.message);
        if (err.code === 'ER_BAD_DB_ERROR') {
            console.error('   Hint: The database "portfolio_db" does not exist.');
        } else if (err.code === 'ECONNREFUSED') {
            console.error('   Hint: Is MySQL/XAMPP running?');
        }
    }
    console.log('--- End Check ---');
}

check();
