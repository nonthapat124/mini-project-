import pool from '~/server/utils/db'
import { AdminUser } from '~/server/types/db'
import crypto from 'crypto';

export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    const username = query.username as string || 'admin';
    const password = query.password as string || 'password123';

    const result = {
        input: { username, password },
        steps: [] as any[],
        final_status: 'unknown'
    };

    try {
        // 1. Check User in DB
        const [rows] = await pool.execute('SELECT * FROM admin_users WHERE username = ?', [username]);
        const user = (rows as AdminUser[])[0];

        if (!user) {
            result.steps.push({ step: 'Find User', status: 'Failed', message: 'User not found in database' });
            result.final_status = 'Login Failed';
            return result;
        }

        result.steps.push({
            step: 'Find User',
            status: 'Success',
            user_data: { id: user.id, username: user.username, stored_hash: user.password_hash }
        });

        // 2. Hash Input Password
        const hashedPassword = crypto.createHash('md5').update(password).digest('hex');
        result.steps.push({
            step: 'Hash Input Password',
            status: 'Success',
            input_hash: hashedPassword
        });

        // 3. Compare
        if (user.password_hash === hashedPassword) {
            result.steps.push({ step: 'Compare Hashes', status: 'Match', message: 'Login should succeed' });
            result.final_status = 'Login Success';
        } else {
            result.steps.push({
                step: 'Compare Hashes',
                status: 'Mismatch',
                message: 'Hashes do not match. Database has a different password than expected.',
                comparison: {
                    stored: user.password_hash,
                    input: hashedPassword
                }
            });
            result.final_status = 'Login Failed';
        }

        return result;

    } catch (error: any) {
        return {
            status: 'error',
            message: error.message,
            stack: error.stack
        }
    }
})
