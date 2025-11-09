import mysql from 'mysql2/promise';

const config = {
    host: 'localhost',
    user: 'root',
    port: '3306',
    password: '123456789',
    database: 'TFGSilvyDB'
};

const connection = await mysql.createConnection(config);

export class UserModel {
    static async create({ nombre, email, password }) {
        const [resultUUID] = await connection.query("SELECT UUID() uuid;");
        const [{ uuid }] = resultUUID;

        try {
            await connection.query(
                `INSERT INTO usuarios (id, nombre, email, password)
                 VALUES (UUID_TO_BIN(?), ?, ?, ?)`,
                [uuid, nombre, email, password]
            );

            const [user] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, nombre, email, fecha_registro 
                 FROM usuarios WHERE id = UUID_TO_BIN(?)`,
                [uuid]
            );

            return user[0];
        } catch (error) {
            throw new Error("Error al crear usuario: " + error.message);
        }
    }

    static async getById({ id }) {
        try {
            const [users] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, nombre, email, fecha_registro 
                 FROM usuarios WHERE id = UUID_TO_BIN(?)`,
                [id]
            );

            return users[0] || null;
        } catch (error) {
            throw new Error("Error al obtener usuario: " + error.message);
        }
    }

    static async getByEmail({ email }) {
        try {
            const [users] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, nombre, email, fecha_registro 
                 FROM usuarios WHERE email = ?`,
                [email]
            );

            return users[0] || null;
        } catch (error) {
            throw new Error("Error al obtener usuario por email: " + error.message);
        }
    }

    static async authenticate({ email, password }) {
        try {
            const [users] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, nombre, email, fecha_registro 
                 FROM usuarios WHERE email = ? AND password = ?`,
                [email, password]
            );

            return users[0] || null;
        } catch (error) {
            throw new Error("Error al autenticar usuario: " + error.message);
        }
    }

    static async getFavorites({ userId }) {
        try {
            const [favorites] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, BIN_TO_UUID(usuario_id) usuario_id, 
                        evento_id, evento_nombre, evento_fecha, evento_imagen, fecha_agregado
                 FROM eventos_favoritos 
                 WHERE usuario_id = UUID_TO_BIN(?)
                 ORDER BY fecha_agregado DESC`,
                [userId]
            );

            return favorites;
        } catch (error) {
            throw new Error("Error al obtener favoritos: " + error.message);
        }
    }

    static async addFavorite({ userId, evento_id, evento_nombre, evento_fecha, evento_imagen }) {
        const [resultUUID] = await connection.query("SELECT UUID() uuid;");
        const [{ uuid }] = resultUUID;

        try {
            await connection.query(
                `INSERT INTO eventos_favoritos (id, usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen)
                 VALUES (UUID_TO_BIN(?), UUID_TO_BIN(?), ?, ?, ?, ?)`,
                [uuid, userId, evento_id, evento_nombre, evento_fecha, evento_imagen]
            );

            return { id: uuid };
        } catch (error) {
            throw new Error("Error al agregar favorito: " + error.message);
        }
    }

    static async removeFavorite({ userId, eventoId }) {
        try {
            await connection.query(
                `DELETE FROM eventos_favoritos 
                 WHERE usuario_id = UUID_TO_BIN(?) AND evento_id = ?`,
                [userId, eventoId]
            );

            return true;
        } catch (error) {
            throw new Error("Error al eliminar favorito: " + error.message);
        }
    }
}
