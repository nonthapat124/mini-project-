import pool from '~/server/utils/db'
import { AdminUser } from '~/server/types/db'

import crypto from 'crypto';

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { username, password } = body

    if (!username || !password) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Username and password are required'
        })
    }

    try {
        const [rows] = await pool.execute('SELECT * FROM admin_users WHERE username = ?', [username]);
        const user = (rows as AdminUser[])[0];

        if (!user) {
            console.log('Login failed: User not found', username);
            throw createError({
                statusCode: 401,
                statusMessage: 'Invalid credentials' // Generic message for security
            })
        }

        // Hash the input password with MD5
        const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

        if (user.password_hash !== hashedPassword) {
            console.log('Login failed: Password mismatch for user', username);
            throw createError({
                statusCode: 401,
                statusMessage: `Password mismatch. DB: ${user.password_hash} vs Input(MD5): ${hashedPassword}`
            })
        }

        // Return simple success or token
        return {
            token: 'admin-session-' + Math.random().toString(36).substring(7),
            user: {
                id: user.id,
                username: user.username
            }
        }

    } catch (error: any) {
        if (error.statusCode) throw error;
        console.error('Login Error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal Server Error'
        })
    }
})
