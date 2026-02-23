import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { title, category, description, image, status } = body

    if (!title || !category) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Title and Category are required'
        })
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO projects (title, category, description, image, status) VALUES (?, ?, ?, ?, ?)',
            [title, category, description || '', image || '', status || 'Draft']
        );

        return {
            id: (result as any).insertId,
            message: 'Project created successfully'
        }

    } catch (error: any) {
        // Auto-fix: Add missing 'category' column if it doesn't exist
        if (error.code === 'ER_BAD_FIELD_ERROR' && error.message.includes("Unknown column 'category'")) {
            try {
                await pool.query("ALTER TABLE projects ADD COLUMN category VARCHAR(100) NOT NULL AFTER title");
                // Retry the insert
                const [result] = await pool.query(
                    'INSERT INTO projects (title, category, description, image, status) VALUES (?, ?, ?, ?, ?)',
                    [title, category, description || '', image || '', status || 'Draft']
                );
                return {
                    id: (result as any).insertId,
                    message: 'Project created successfully (Schema updated)'
                }
            } catch (alterError: any) {
                throw createError({
                    statusCode: 500,
                    statusMessage: 'Failed to update database schema: ' + alterError.message
                })
            }
        }

        throw createError({
            statusCode: 500,
            statusMessage: error.message
        })
    }
})
