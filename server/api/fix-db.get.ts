import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    const logs = [];

    const columnsToAdd = [
        { name: 'category', def: "VARCHAR(100) NOT NULL AFTER title" },
        { name: 'description', def: "TEXT AFTER category" },
        { name: 'image', def: "VARCHAR(255) AFTER description" },
        { name: 'status', def: "VARCHAR(50) DEFAULT 'เผยแพร่' AFTER image" }
    ];

    for (const col of columnsToAdd) {
        try {
            await pool.query(`ALTER TABLE projects ADD COLUMN ${col.name} ${col.def}`);
            logs.push(`Added '${col.name}' column.`);
        } catch (error: any) {
            // Check if error is because column already exists (Error 1060: Duplicate column name)
            if (error.code === 'ER_DUP_FIELDNAME') {
                logs.push(`Column '${col.name}' already exists.`);
            } else {
                logs.push(`Error adding '${col.name}': ${error.message}`);
            }
        }
    }

    return {
        status: "Repair process completed",
        details: logs
    };
})
