import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { id, title, category, description, image, status } = body

    if (!id || !title || !category) {
        throw createError({
            statusCode: 400,
            statusMessage: 'ID, Title, and Category are required'
        })
    }

    try {
        await pool.query(
            'UPDATE projects SET title = ?, category = ?, description = ?, image = ?, status = ? WHERE id = ?',
            [title, category, description || '', image || '', status || 'Draft', id]
        );

        return { message: 'Project updated successfully' }
    } catch (error: any) {
        throw createError({
            statusCode: 500,
            statusMessage: error.message
        })
    }
})
