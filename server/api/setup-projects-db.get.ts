import pool from '~/server/utils/db'

export default defineEventHandler(async (event) => {
    const results = [];
    try {
        // 1. Reset & Create Table
        await pool.query('DROP TABLE IF EXISTS projects');

        const createTableQuery = `
            CREATE TABLE projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                category VARCHAR(100) NOT NULL,
                description TEXT,
                image VARCHAR(255),
                status VARCHAR(50) DEFAULT 'เผยแพร่',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
        `;
        await pool.query(createTableQuery);
        results.push('Table "projects" checked/created');

        // 2. Check for existing data
        const [rows] = await pool.query('SELECT COUNT(*) as count FROM projects');
        const count = (rows as any[])[0].count;

        if (count === 0) {
            // 3. Seed Data
            const seedData = [
                {
                    title: 'แพลตฟอร์มอีคอมเมิร์ซ',
                    category: 'ออกแบบเว็บไซต์',
                    description: 'แพลตฟอร์มอีคอมเมิร์ซที่มีคุณสมบัติครบถ้วน พร้อมตะกร้าสินค้าและการชำระเงิน',
                    image: 'https://picsum.photos/500/300?random=11',
                    status: 'เผยแพร่'
                },
                {
                    title: 'แอพจัดการงาน',
                    category: 'การพัฒนา',
                    description: 'เครื่องมือเพิ่มประสิทธิภาพสำหรับการจัดการงานส่วนตัวและทีม',
                    image: 'https://picsum.photos/500/300?random=12',
                    status: 'เผยแพร่'
                },
                {
                    title: 'ตัวติดตามการออกกำลังกาย',
                    category: 'แอพมือถือ',
                    description: 'แอปพลิเคชันสำหรับติดตามการออกกำลังกายและโภชนาการ',
                    image: 'https://picsum.photos/500/300?random=13',
                    status: 'ร่าง'
                }
            ];

            for (const project of seedData) {
                await pool.query(
                    'INSERT INTO projects (title, category, description, image, status) VALUES (?, ?, ?, ?, ?)',
                    [project.title, project.category, project.description, project.image, project.status]
                );
            }
            results.push(`Seeded ${seedData.length} projects`);
        } else {
            results.push(`Table already has ${count} projects. Skipping seed.`);
        }

        // 4. Return current data
        const [allProjects] = await pool.query('SELECT * FROM projects');

        return {
            status: 'success',
            messages: results,
            data: allProjects
        }

    } catch (error: any) {
        return {
            status: 'error',
            message: error.message
        }
    }
})
