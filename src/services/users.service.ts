import pool from "../db";

export class UsersService {

    async listAll() {
        const [rows] = await pool.query("SELECT * FROM users");
        return rows;
    }

    async getById(id: number) {
        const [rows]: any = await pool.query(
            "SELECT * FROM users WHERE id = ?",
            [id]
        );
        return rows[0];
    }

    async create(user: { name: string; email: string }) {
        try {
            const [result]: any = await pool.query(
                "INSERT INTO users (name, email) VALUES (?, ?)",
                [user.name, user.email]
            );
            const [rows]: any = await pool.query(
                "SELECT * FROM users WHERE id = ?",
                [result.insertId]
            );
            return rows[0];
        } catch (err: any) {
            if (err.code === "ER_DUP_ENTRY") {
                const e: any = new Error("Email ya registrado");
                e.status = 400;
                throw e;
            }
            throw err;
        }
    }

    async update(id: number, data: { name?: string; email?: string }) {
        const fields = [];
        const values: any[] = [];

        if (data.name) {
            fields.push("name = ?");
            values.push(data.name);
        }
        if (data.email) {
            fields.push("email = ?");
            values.push(data.email);
        }

        if (fields.length === 0) {
            const err: any = new Error("No hay campos para actualizar");
            err.status = 400;
            throw err;
        }

        values.push(id);
        await pool.query(
            `UPDATE users SET ${fields.join(", ")} WHERE id = ?`,
            values
        );

        const [rows]: any = await pool.query(
            "SELECT * FROM users WHERE id = ?",
            [id]
        );
        return rows[0];
    }

    async delete(id: number) {
        await pool.query("DELETE FROM users WHERE id = ?", [id]);
        return { deleted: true };
    }
}