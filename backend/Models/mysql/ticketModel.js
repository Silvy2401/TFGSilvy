import mysql from 'mysql2/promise';

const config = {
    host: 'localhost',
    user: 'root',
    port: '3306',
    password: '123456789',
    database: 'TFGSilvyDB'
};

const connection = await mysql.createConnection(config);

export class TicketModel {
    // Obtener todas las entradas de un usuario (compradas y no compradas)
    static async getByUserId({ userId }) {
        try {
            const [tickets] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, BIN_TO_UUID(usuario_id) usuario_id,
                        evento_id, evento_nombre, evento_fecha, evento_imagen,
                        precio, cantidad, fecha_compra, comprado
                 FROM entradas
                 WHERE usuario_id = UUID_TO_BIN(?)
                 ORDER BY fecha_compra DESC`,
                [userId]
            );

            return tickets;
        } catch (error) {
            throw new Error("Error al obtener entradas: " + error.message);
        }
    }

    // Obtener solo las entradas compradas
    static async getPurchasedByUserId({ userId }) {
        try {
            const [tickets] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, BIN_TO_UUID(usuario_id) usuario_id,
                        evento_id, evento_nombre, evento_fecha, evento_imagen,
                        precio, cantidad, fecha_compra
                 FROM entradas
                 WHERE usuario_id = UUID_TO_BIN(?) AND comprado = TRUE
                 ORDER BY fecha_compra DESC`,
                [userId]
            );

            return tickets;
        } catch (error) {
            throw new Error("Error al obtener entradas compradas: " + error.message);
        }
    }

    // Obtener el carrito del usuario
    static async getCartByUserId({ userId }) {
        try {
            const [cart] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, BIN_TO_UUID(usuario_id) usuario_id,
                        evento_id, evento_nombre, evento_fecha, evento_imagen,
                        precio, cantidad, fecha_agregado
                 FROM carrito
                 WHERE usuario_id = UUID_TO_BIN(?)
                 ORDER BY fecha_agregado DESC`,
                [userId]
            );

            return cart;
        } catch (error) {
            throw new Error("Error al obtener carrito: " + error.message);
        }
    }

    // Agregar entrada al carrito
    static async addToCart({ userId, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, currency }) {
        const [resultUUID] = await connection.query("SELECT UUID() uuid;");
        const [{ uuid }] = resultUUID;

        try {
            await connection.query(
                `INSERT INTO carrito (id, usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, currency)
                 VALUES (UUID_TO_BIN(?), UUID_TO_BIN(?), ?, ?, ?, ?, ?, ?, ?)`,
                [uuid, userId, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, currency || 'EUR']
            );

            return { id: uuid };
        } catch (error) {
            throw new Error("Error al agregar al carrito: " + error.message);
        }
    }

    // Eliminar entrada del carrito
    static async removeFromCart({ userId, itemId }) {
        try {
            await connection.query(
                `DELETE FROM carrito 
                 WHERE id = UUID_TO_BIN(?) AND usuario_id = UUID_TO_BIN(?)`,
                [itemId, userId]
            );

            return true;
        } catch (error) {
            throw new Error("Error al eliminar del carrito: " + error.message);
        }
    }

    // Comprar entradas del carrito
    static async purchaseFromCart({ userId }) {
        try {
            // Obtener items del carrito
            const [cartItems] = await connection.query(
                `SELECT BIN_TO_UUID(id) id, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, currency
                 FROM carrito
                 WHERE usuario_id = UUID_TO_BIN(?)`,
                [userId]
            );

            if (cartItems.length === 0) {
                throw new Error("El carrito está vacío");
            }

            // Insertar entradas compradas
            for (const item of cartItems) {
                const [resultUUID] = await connection.query("SELECT UUID() uuid;");
                const [{ uuid }] = resultUUID;

                await connection.query(
                    `INSERT INTO entradas (id, usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, currency, comprado)
                     VALUES (UUID_TO_BIN(?), UUID_TO_BIN(?), ?, ?, ?, ?, ?, ?, ?, TRUE)`,
                    [uuid, userId, item.evento_id, item.evento_nombre, item.evento_fecha, item.evento_imagen, item.precio, item.cantidad, item.currency || 'EUR']
                );
            }

            // Vaciar el carrito
            await connection.query(
                `DELETE FROM carrito WHERE usuario_id = UUID_TO_BIN(?)`,
                [userId]
            );

            return { ticketsPurchased: cartItems.length };
        } catch (error) {
            throw new Error("Error al realizar compra: " + error.message);
        }
    }
}
