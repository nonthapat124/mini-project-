import pool from '~/server/utils/db'
import { PortfolioSettings } from '~/server/types/db'

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event);
        const {
            name,
            bio,
            contact_email,
            hero_title,
            hero_subtitle,
            exp_years,
            projects_count,
            satisfaction_rate,
            about_image,
            about_details
        } = body;

        // Ensure table exists just in case
        await pool.query(`
            CREATE TABLE IF NOT EXISTS portfolio_settings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                bio TEXT,
                contact_email VARCHAR(255),
                hero_title VARCHAR(255),
                hero_subtitle VARCHAR(255),
                exp_years VARCHAR(50),
                projects_count VARCHAR(50),
                satisfaction_rate VARCHAR(50),
                about_image VARCHAR(512),
                about_details TEXT
            )
        `);

        // Try to add columns if they don't exist (Ignoring duplicate column errors)
        const alterStatements = [
            "ALTER TABLE portfolio_settings ADD COLUMN hero_title VARCHAR(255) DEFAULT 'CRAFTING'",
            "ALTER TABLE portfolio_settings ADD COLUMN hero_subtitle VARCHAR(255) DEFAULT 'DIGITAL MAGIC'",
            "ALTER TABLE portfolio_settings ADD COLUMN exp_years VARCHAR(50) DEFAULT '2+'",
            "ALTER TABLE portfolio_settings ADD COLUMN projects_count VARCHAR(50) DEFAULT '15+'",
            "ALTER TABLE portfolio_settings ADD COLUMN satisfaction_rate VARCHAR(50) DEFAULT '100%'",
            "ALTER TABLE portfolio_settings ADD COLUMN about_image VARCHAR(512) DEFAULT ''",
            "ALTER TABLE portfolio_settings ADD COLUMN about_details TEXT"
        ];

        for (const statement of alterStatements) {
            try {
                await pool.query(statement);
            } catch (err: any) {
                // Ignore "Column already exists" errors (ER_DUP_FIELDNAME - 1060)
                if (err.code !== 'ER_DUP_FIELDNAME') {
                    console.error('Error adding column:', err);
                }
            }
        }

        // Check if settings exist
        const [rows] = await pool.query('SELECT id FROM portfolio_settings LIMIT 1');
        const settings = (rows as any[])[0];

        if (settings) {
            // Update
            await pool.query(
                `UPDATE portfolio_settings SET 
                 name = ?, bio = ?, contact_email = ?,
                 hero_title = ?, hero_subtitle = ?, exp_years = ?, projects_count = ?, satisfaction_rate = ?, about_image = ?, about_details = ?
                 WHERE id = ?`,
                [
                    name || '',
                    bio || '',
                    contact_email || '',
                    hero_title || 'CRAFTING',
                    hero_subtitle || 'DIGITAL MAGIC',
                    exp_years || '2+',
                    projects_count || '15+',
                    satisfaction_rate || '100%',
                    about_image || '',
                    about_details || '',
                    settings.id
                ]
            );
        } else {
            // Insert
            await pool.query(
                `INSERT INTO portfolio_settings 
                 (name, bio, contact_email, hero_title, hero_subtitle, exp_years, projects_count, satisfaction_rate, about_image, about_details) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    name || 'Your Name',
                    bio || '',
                    contact_email || '',
                    hero_title || 'CRAFTING',
                    hero_subtitle || 'DIGITAL MAGIC',
                    exp_years || '2+',
                    projects_count || '15+',
                    satisfaction_rate || '100%',
                    about_image || '',
                    about_details || ''
                ]
            );
        }

        return {
            status: 'success',
            message: 'Settings updated successfully'
        };

    } catch (error: any) {
        console.error('Database Error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to update settings',
            message: error.message
        });
    }
})
