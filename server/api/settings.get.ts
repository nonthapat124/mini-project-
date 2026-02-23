import pool from '~/server/utils/db'
import { PortfolioSettings } from '~/server/types/db'

export default defineEventHandler(async (event) => {
    try {
        const [rows] = await pool.query('SELECT * FROM portfolio_settings LIMIT 1');
        const settings = (rows as PortfolioSettings[])[0];

        if (!settings) {
            return {
                name: 'Your Name',
                bio: 'Welcome to my portfolio.',
                contact_email: 'email@example.com'
            }
        }

        return settings;
    } catch (error) {
        console.error('Database Error:', error);
        // Fallback mock data if DB fails
        return {
            name: 'System User',
            bio: 'Database connection failed. Please check .env',
            contact_email: 'admin@system.local'
        }
    }
})
